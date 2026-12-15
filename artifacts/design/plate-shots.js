#!/usr/bin/env node
'use strict';
/*
  plate-shots.js — captures the art-direction pass for review.

  Writes one viewport slice per page at laptop and phone width into
  artifacts/design/plates/, and reports for each page: the plate the browser
  actually resolved, whether the band is still the same height as before the
  pass (quiz fold), and any horizontal overflow.

  Usage: node artifacts/design/plate-shots.js [page ...]
*/
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = (process.env.BASE || 'http://localhost:8000').replace(/\/$/, '');
const OUT = path.join(__dirname, 'plates');
const PAGES = [
  'index', 'choosing-a-college', 'in-college', 'parents', 'counselors', 'faculty',
  'college-leaders', 'policymakers', 'understanding-college', 'what-matters',
  'the-research', 'about', 'privacy', '404'
];

(async function () {
  const only = process.argv.slice(2);
  const pages = only.length ? only : PAGES;
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  let bad = 0;

  for (const page of pages) {
    for (const [tag, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]]) {
      const ctx = await browser.newContext({
        viewport: { width, height },
        reducedMotion: 'reduce',
        deviceScaleFactor: 1
      });
      const pg = await ctx.newPage();
      const errors = [];
      pg.on('pageerror', function (e) { errors.push(e.message); });
      await pg.goto(BASE + '/' + page + '.html', { waitUntil: 'networkidle' });
      await pg.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
      await pg.evaluate(function () { window.scrollTo(0, 0); });
      await pg.waitForTimeout(120);

      const m = await pg.evaluate(function () {
        const band = document.querySelector('.home-hero, .choosing-hero, .what-matters-hero, .page-hero');
        if (!band) return { band: null };
        const cs = getComputedStyle(band);
        const img = cs.backgroundImage;
        const plate = (img.match(/art\/[a-z]+\.webp/) || ['none'])[0];
        const blend = cs.backgroundBlendMode;
        const h1 = band.querySelector('h1');
        const radios = Array.from(document.querySelectorAll('main input[type=radio], main [role=radio]'))
          .filter(function (e) { return e.offsetParent !== null; });
        return {
          band: Math.round(band.getBoundingClientRect().height),
          plate: plate,
          blend: blend,
          h1: h1 ? Math.round(h1.getBoundingClientRect().height) : null,
          fold: radios[0] ? Math.round(radios[0].getBoundingClientRect().bottom + scrollY) : null,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
        };
      });

      const file = path.join(OUT, page + '-' + tag + '.png');
      await pg.screenshot({ path: file });
      const ok = m.band && m.overflow <= 0 && errors.length === 0 && m.plate !== 'none';
      if (!ok) bad++;
      console.log(
        (ok ? 'ok   ' : 'FAIL ') + page.padEnd(22) + tag.padEnd(8) +
        'plate=' + String(m.plate).padEnd(22) +
        'band=' + String(m.band).padEnd(5) +
        'fold=' + String(m.fold).padEnd(5) +
        'overflow=' + m.overflow +
        (errors.length ? '  errors: ' + errors.join(' | ') : '')
      );
      await ctx.close();
    }
  }

  await browser.close();
  console.log(bad ? bad + ' page(s) need attention' : 'all pages carry a plate, no overflow, no script errors');
  process.exit(bad ? 1 : 0);
})();
