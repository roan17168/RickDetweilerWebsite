/* Screenshot harness for the design overhaul.

   Every workstream runs this before and after its change, so the review has a
   real picture of what moved. It writes full-page captures at three widths and
   a small JSON of page heights, so a redesign that silently grows every page by
   800px is visible.

   Usage:
     node artifacts/design/capture.js --out artifacts/design/pilot --tag after
     node artifacts/design/capture.js --out artifacts/design/pilot --tag after --pages index,choosing-a-college

   Requires a local server on http://localhost:8000 (python3 -m http.server 8000)
   and Playwright (already used by the layout check).
*/

'use strict';

var fs = require('fs');
var path = require('path');
var chromium = require('playwright').chromium;

var ROOT = path.resolve(__dirname, '..', '..');

var PAGES = [
  ['index', 'index.html'],
  ['choosing-a-college', 'choosing-a-college.html'],
  ['in-college', 'in-college.html'],
  ['parents', 'parents.html'],
  ['counselors', 'counselors.html'],
  ['faculty', 'faculty.html'],
  ['college-leaders', 'college-leaders.html'],
  ['policymakers', 'policymakers.html'],
  ['understanding-college', 'understanding-college.html'],
  ['what-matters', 'what-matters.html'],
  ['the-research', 'the-research.html'],
  ['about', 'about.html'],
  ['privacy', 'privacy.html'],
  ['foundation', 'foundation.html'],
  ['college-scorecard', 'tools/college-scorecard.html'],
  ['semester-plan', 'tools/semester-plan.html'],
  ['course-self-audit', 'tools/course-self-audit.html'],
  ['leaders-checklist', 'tools/leaders-checklist.html'],
  ['policy-brief', 'tools/policy-brief.html']
];

var WIDTHS = [
  ['desktop', 1440, 900],
  ['tablet', 768, 1024],
  ['phone', 390, 844]
];

function arg(name, fallback) {
  var i = process.argv.indexOf('--' + name);
  return i === -1 ? fallback : process.argv[i + 1];
}

var outDir = path.resolve(ROOT, arg('out', 'artifacts/design/captures'));
var tag = arg('tag', 'current');
var only = arg('pages', '');
var base = arg('url', 'http://localhost:8000');

var pages = PAGES.filter(function (pair) {
  if (!only) return true;
  return only.split(',').map(function (s) { return s.trim(); }).indexOf(pair[0]) !== -1;
});

fs.mkdirSync(outDir, { recursive: true });

(async function () {
  var browser = await chromium.launch();
  var heights = {};

  for (var i = 0; i < pages.length; i += 1) {
    var name = pages[i][0];
    var file = pages[i][1];
    heights[name] = {};

    for (var w = 0; w < WIDTHS.length; w += 1) {
      var width = WIDTHS[w][0];
      var page = await browser.newPage({
        viewport: { width: WIDTHS[w][1], height: WIDTHS[w][2] },
        deviceScaleFactor: 1
      });
      await page.goto(base + '/' + file, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      var height = await page.evaluate(function () {
        return Math.round(document.documentElement.scrollHeight);
      });
      heights[name][width] = height;
      await page.screenshot({
        path: path.join(outDir, name + '-' + width + '-' + tag + '.png'),
        fullPage: true
      });
      await page.close();
    }
    console.log('captured ' + name);
  }

  var report = path.join(outDir, 'heights-' + tag + '.json');
  fs.writeFileSync(report, JSON.stringify(heights, null, 2));
  console.log('\n' + pages.length + ' pages x ' + WIDTHS.length + ' widths -> ' + path.relative(ROOT, outDir));
  console.log('heights -> ' + path.relative(ROOT, report));
  await browser.close();
}()).catch(function (error) {
  console.error(error);
  process.exit(1);
});
