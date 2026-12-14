/* Movement pass sweep: every built page at phone, tablet and laptop width.
   Checks: sideways scroll, console/page errors, and that no reveal animation
   leaves an element invisible after the page has been scrolled through. */

'use strict';

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const BASE = 'http://localhost:8000/';
const WIDTHS = [390, 768, 1440];

const pages = fs.readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .map((f) => f)
  .concat(fs.readdirSync(path.join(ROOT, 'tools'))
    .filter((f) => f.endsWith('.html'))
    .map((f) => 'tools/' + f))
  .sort();

(async () => {
  const browser = await chromium.launch();
  let failures = 0;

  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    for (const page of pages) {
      const tab = await context.newPage();
      const errors = [];
      tab.on('console', (message) => {
        if (message.type() === 'error') errors.push('console: ' + message.text());
      });
      tab.on('pageerror', (error) => errors.push('pageerror: ' + error.message));

      const response = await tab.goto(BASE + page, { waitUntil: 'load' });
      await tab.waitForTimeout(500);

      /* Walk the page so every IntersectionObserver fires. */
      await tab.evaluate(async () => {
        const step = Math.round(window.innerHeight * 0.8);
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 250));
      });
      /* Long enough for the slowest staggered reveal (600ms + 330ms delay)
         to finish after the final scroll position triggers it. */
      await tab.waitForTimeout(1600);

      const report = await tab.evaluate(() => {
        const doc = document.documentElement;
        const invisible = Array.from(document.querySelectorAll('.audience-card, .sidebar-card, .pullout, .callout, .fact-box, .chart-card, .study-fact'))
          .filter((node) => Number(getComputedStyle(node).opacity) < 0.9);
        const animated = Array.from(document.querySelectorAll('*')).filter((node) => {
          const style = getComputedStyle(node);
          return style.animationName && style.animationName !== 'none';
        }).length;
        return {
          overflow: doc.scrollWidth - doc.clientWidth,
          invisible: invisible.length,
          invisibleSample: invisible.slice(0, 3).map((n) => n.className),
          animated
        };
      });

      const problems = [];
      if (report.overflow > 1) problems.push('overflow ' + report.overflow + 'px');
      if (report.invisible) problems.push('invisible after reveal: ' + report.invisibleSample.join(', '));
      if (errors.length) problems.push(errors.slice(0, 2).join(' | '));
      if (response && response.status() >= 400) problems.push('status ' + response.status());

      if (problems.length) {
        failures += 1;
        console.log('FAIL ' + String(width).padEnd(5) + page.padEnd(34) + problems.join('; '));
      } else {
        console.log('pass ' + String(width).padEnd(5) + page.padEnd(34) + 'animated:' + report.animated);
      }
      await tab.close();
    }
    await context.close();
  }

  await browser.close();
  console.log('\n' + pages.length * WIDTHS.length + ' page loads, ' + failures + ' failing.');
  process.exit(failures ? 1 : 0);
})();
