/* Viewport slices for visual review: readable screenshots instead of a
   ten-thousand-pixel full-page capture.

   Usage:
     node artifacts/design/slices.js --page index --width 1440 --out /tmp/slices
     node artifacts/design/slices.js --page parents --width 390 --step 760
*/

'use strict';

var fs = require('fs');
var path = require('path');
var chromium = require('playwright').chromium;

var ROOT = path.resolve(__dirname, '..', '..');

function arg(name, fallback) {
  var i = process.argv.indexOf('--' + name);
  return i === -1 ? fallback : process.argv[i + 1];
}

var pageName = arg('page', 'index');
var width = Number(arg('width', 1440));
var height = Number(arg('height', 900));
var step = Number(arg('step', Math.round(height * 0.92)));
var outDir = path.resolve(ROOT, arg('out', '/tmp/slices'));
var tag = arg('tag', '');

var FILES = {
  index: 'index.html',
  'choosing-a-college': 'choosing-a-college.html',
  'in-college': 'in-college.html',
  parents: 'parents.html',
  counselors: 'counselors.html',
  faculty: 'faculty.html',
  'college-leaders': 'college-leaders.html',
  policymakers: 'policymakers.html',
  'understanding-college': 'understanding-college.html',
  'what-matters': 'what-matters.html',
  'the-research': 'the-research.html',
  about: 'about.html',
  privacy: 'privacy.html',
  foundation: 'foundation.html',
  'college-scorecard': 'tools/college-scorecard.html',
  'semester-plan': 'tools/semester-plan.html',
  'course-self-audit': 'tools/course-self-audit.html',
  'leaders-checklist': 'tools/leaders-checklist.html',
  'policy-brief': 'tools/policy-brief.html'
};

fs.mkdirSync(outDir, { recursive: true });

(async function () {
  var browser = await chromium.launch();
  var page = await browser.newPage({
    viewport: { width: width, height: height },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce'
  });
  await page.goto('http://localhost:8000/' + FILES[pageName], { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);

  var total = await page.evaluate(function () { return document.documentElement.scrollHeight; });
  var index = 1;
  for (var y = 0; y < total; y += step) {
    await page.evaluate(function (top) { window.scrollTo(0, top); }, y);
    await page.waitForTimeout(250);
    var file = path.join(outDir, pageName + '-' + width + (tag ? '-' + tag : '') + '-' + String(index).padStart(2, '0') + '.png');
    await page.screenshot({ path: file });
    index += 1;
  }
  console.log(pageName + ': ' + (index - 1) + ' slices of ' + width + 'x' + height + ' -> ' + outDir);
  await browser.close();
}()).catch(function (error) {
  console.error(error);
  process.exit(1);
});
