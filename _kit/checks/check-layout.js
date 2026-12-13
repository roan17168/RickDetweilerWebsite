#!/usr/bin/env node
'use strict';
/*
  check-layout.js — checks the Revision 6 layout rules in a real browser.

  Needs Playwright once:  npm install --no-save playwright && npx playwright install chromium
  Then, from the repository root, after `node build.js`:
    python3 -m http.server 8000      (in another window)
    node _kit/checks/check-layout.js                    (every audience page)
    node _kit/checks/check-layout.js in-college         (one page)
    BASE=http://localhost:3000 node _kit/checks/check-layout.js   (another address)

  Each line is PASS or FAIL with what was measured. Laptop = 1,440 × 900. Phone = 390 × 844.
*/
const { chromium } = require('playwright');
const BASE = (process.env.BASE || 'http://localhost:8000').replace(/\/$/, '');
const AUDIENCE = ['choosing-a-college', 'in-college', 'parents', 'counselors', 'faculty', 'college-leaders', 'policymakers'];
const LONG = ['understanding-college', 'what-matters', 'the-research'];
const TABS = { 'in-college': 5, 'faculty': 5 };
// forms that must live only on tool pages
const TOOL_FORMS = { 'in-college': 'semester plan', 'faculty': 'course self-audit', 'college-leaders': 'eight-practice checklist', 'policymakers': 'policy brief', 'choosing-a-college': 'college scorecard' };

(async function () {
  const only = process.argv.slice(2);
  const pages = only.length ? only : AUDIENCE.concat(LONG);
  const browser = await chromium.launch();
  let fails = 0;
  function line(ok, page, rule, detail) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + page.padEnd(22) + rule + (detail ? '  — ' + detail : '')); }

  for (const page of pages) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const pg = await ctx.newPage();
    const errors = [];
    pg.on('pageerror', function (e) { errors.push(e.message); });
    await pg.goto(BASE + '/' + page + '.html', { waitUntil: 'networkidle' });
    const m = await pg.evaluate(function () {
      function vis(e) { return !!(e && e.offsetParent !== null); }
      const radios = Array.from(document.querySelectorAll('main input[type=radio], main [role=radio]')).filter(vis);
      const firstQ = radios[0] ? radios[0].closest('fieldset, form, [role=radiogroup], [data-quiz-app]') || radios[0] : null;
      const qTop = firstQ ? Math.round(firstQ.getBoundingClientRect().top + scrollY) : null;
      const qBottomOfFirstAnswer = radios[0] ? Math.round(radios[0].getBoundingClientRect().bottom + scrollY) : null;
      const side = Array.from(document.querySelectorAll('main aside')).find(function (a) {
        const cs = getComputedStyle(a); return cs.position === 'sticky' || (a.parentElement && getComputedStyle(a.parentElement).position === 'sticky');
      });
      const sideText = side ? side.textContent.toLowerCase() : '';
      const tabs = document.querySelectorAll('[role=tablist] [role=tab]').length;
      const pullouts = document.querySelectorAll('main details').length;
      const terms = document.querySelectorAll('main .term, main [data-term], main button.term').length;
      const noteRefs = Array.from(document.querySelectorAll('main sup a[href^="#note-"], main a.source-note')).map(function (a) { return a.getAttribute('href'); });
      const noteItems = Array.from(document.querySelectorAll('[id^="note-"]')).map(function (li) { return '#' + li.id; });
      const unused = noteItems.filter(function (n) { return noteRefs.indexOf(n) === -1; });
      const dangling = noteRefs.filter(function (n) { return noteItems.indexOf(n) === -1; });
      const srcLinks = Array.from(document.querySelectorAll('a, button')).filter(function (e) { return /sources for this page/i.test(e.textContent); });
      const endLink = srcLinks.some(function (e) { return !e.closest('aside') && !e.closest('dialog'); });
      const forms = Array.from(document.querySelectorAll('main form textarea, main form input[type=date]')).filter(vis).length;
      const toc = Array.from(document.querySelectorAll('main nav, aside nav, nav')).filter(function (n) { return !n.closest('header') && !n.closest('footer') && n.querySelectorAll('a[href^="#"]').length >= 3; }).length;
      return { qTop, qBottomOfFirstAnswer, hasSide: !!side, sideText, tabs, pullouts, terms, noteRefs: noteRefs.length, noteItems: noteItems.length, unused, dangling, srcLinks: srcLinks.length, endLink, forms, toc };
    });

    if (AUDIENCE.indexOf(page) !== -1) {
      line(m.qBottomOfFirstAnswer !== null && m.qBottomOfFirstAnswer <= 900, page, 'Quiz: first question and first answer visible when the page opens (laptop)', m.qTop === null ? 'no quiz found' : 'question starts at ' + m.qTop + ' px, first answer ends at ' + m.qBottomOfFirstAnswer + ' px; must end by 900');
      line(m.hasSide, page, 'Sticky sidebar beside the recommendations');
      if (m.hasSide) {
        line(/your result|take the (two-minute )?quiz|take the check/.test(m.sideText), page, 'Sidebar: Your result card');
        line(/where to go next/.test(m.sideText), page, 'Sidebar: Where to go next');
        line(/all the findings/.test(m.sideText), page, 'Sidebar: See all the findings link');
        line(/sources for this page/.test(m.sideText), page, 'Sidebar: Sources for this page');
      }
      if (TABS[page]) line(m.tabs === TABS[page], page, 'Five tabs (role=tablist / role=tab)', m.tabs + ' found');
      if (TOOL_FORMS[page]) line(m.forms === 0, page, 'No ' + TOOL_FORMS[page] + ' form on the page (it lives on its tool page)', m.forms + ' form fields found');
    }
    if (LONG.indexOf(page) !== -1) line(m.toc > 0, page, 'Contents list of the page\'s sections');
    if (m.noteItems > 0 || m.noteRefs > 0) {
      // On audience pages, some notes are cited only inside quiz results, which are not on the page until the quiz is taken,
      // so only missing sources are checked there; check-text.js checks the note numbers in the text itself.
      const quizPage = AUDIENCE.indexOf(page) !== -1;
      line(m.dangling.length === 0 && (quizPage || m.unused.length === 0), page, quizPage ? 'Every note number on the page has a source' : 'Every note number has a source, and every source is used', (!quizPage && m.unused.length ? 'unused: ' + m.unused.join(' ') + ' ' : '') + (m.dangling.length ? 'no source for: ' + m.dangling.join(' ') : ''));
      line(m.endLink, page, '"Sources for this page" link at the end of the page (outside the sidebar)');
    }
    line(errors.length === 0, page, 'No script errors on load', errors.join(' | '));

    // return visit: take nothing, just reload with a saved state if the page saved one
    const stored = await pg.evaluate(function () { return Object.keys(localStorage).length; });
    if (stored) {
      errors.length = 0;
      await pg.reload({ waitUntil: 'networkidle' });
      line(errors.length === 0, page, 'No script errors on a return visit', errors.join(' | '));
    }

    // phone
    await pg.setViewportSize({ width: 390, height: 844 });
    await pg.reload({ waitUntil: 'networkidle' });
    const over = await pg.evaluate(function () { return document.documentElement.scrollWidth - innerWidth; });
    line(over <= 0, page, 'Phone: nothing scrolls sideways', over > 0 ? over + ' px too wide' : '');
    await ctx.close();
  }
  await browser.close();
  console.log('\n' + (fails ? fails + ' check(s) failed.' : 'All layout checks pass.'));
  process.exit(fails ? 1 : 0);
})();
