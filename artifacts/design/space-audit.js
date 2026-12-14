/* Geometry audit: measures the rhythm of every page instead of eyeballing it.

   For each page and width it records:
     - horizontal overflow and elements breaking the viewport
     - the left and right edge of every top-level block, so a section that
       starts on a different column than its neighbours shows up
     - the vertical gaps between stacked siblings, so a page that mixes
       24px, 40px and 72px rhythm shows up
     - the width of the reading container on each page

   Usage:
     node artifacts/design/space-audit.js --out /tmp/space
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

var outDir = path.resolve(ROOT, arg('out', '/tmp/space'));
var only = arg('pages', '');
var base = arg('url', 'http://localhost:8000');
var shots = process.argv.indexOf('--no-shots') === -1;

var pages = PAGES.filter(function (pair) {
  if (!only) return true;
  return only.split(',').map(function (s) { return s.trim(); }).indexOf(pair[0]) !== -1;
});

fs.mkdirSync(outDir, { recursive: true });

function measure() {
  var result = {
    overflowX: document.documentElement.scrollWidth - window.innerWidth,
    height: document.documentElement.scrollHeight,
    breakers: [],
    edges: [],
    gaps: [],
    containers: []
  };

  var vw = window.innerWidth;

  // Anything that leaves the viewport horizontally (decorative pseudo art is
  // painted by backgrounds, so real boxes only).
  var all = document.querySelectorAll('body *');
  for (var i = 0; i < all.length; i += 1) {
    var el = all[i];
    var style = getComputedStyle(el);
    if (style.position === 'fixed') continue;
    if (style.display === 'none' || style.visibility === 'hidden') continue;
    if (!el.getClientRects().length) continue;
    var rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.right > vw + 2 || rect.left < -2) {
      result.breakers.push({
        sel: el.tagName.toLowerCase() + '.' + String(el.className).split(/\s+/).filter(Boolean).slice(0, 3).join('.'),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width)
      });
    }
  }

  var main = document.querySelector('main');
  if (!main) return result;

  // Top-level blocks of main and of the reading column.
  function collectEdges(root, label) {
    var kids = root.children;
    for (var k = 0; k < kids.length; k += 1) {
      var kid = kids[k];
      var st = getComputedStyle(kid);
      if (st.display === 'none' || !kid.getClientRects().length) continue;
      var r = kid.getBoundingClientRect();
      if (r.height < 4) continue;
      result.edges.push({
        scope: label,
        sel: kid.tagName.toLowerCase() + (kid.className ? '.' + String(kid.className).split(/\s+/).filter(Boolean).slice(0, 2).join('.') : ''),
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width)
      });
    }
  }

  collectEdges(main, 'main');

  var containers = main.querySelectorAll('.container');
  for (var c = 0; c < containers.length; c += 1) {
    var cr = containers[c].getBoundingClientRect();
    var cs = getComputedStyle(containers[c]);
    result.containers.push({
      cls: (String(containers[c].className).match(/container[^ ]*/) || ['container'])[0],
      left: Math.round(cr.left),
      right: Math.round(cr.right),
      width: Math.round(cr.width),
      maxWidth: cs.maxWidth
    });
  }

  // Vertical gaps between stacked siblings in article/reading/section bodies.
  var parents = main.querySelectorAll(
    '.reading-body, .privacy-body, .about-bio, .chapter-body, .audience-top-copy, .tool-page > .container, .chapter-section, .findings-body, .research-body'
  );
  for (var p = 0; p < parents.length; p += 1) {
    var parent = parents[p];
    var prev = null;
    var kids = parent.children;
    for (var q = 0; q < kids.length; q += 1) {
      var kid = kids[q];
      var st = getComputedStyle(kid);
      if (st.display === 'none' || !kid.getClientRects().length) continue;
      if (st.position === 'absolute' || st.position === 'fixed') continue;
      var r = kid.getBoundingClientRect();
      if (r.height < 2) continue;
      if (prev) {
        var gap = Math.round(r.top - prev.bottom);
        result.gaps.push({
          scope: (String(parent.className).match(/[a-z-]+(?:-body|-section|-copy)/) || ['body'])[0],
          between: prev.tag.toLowerCase() + '> ' + kid.tagName.toLowerCase() +
            (kid.className ? '.' + String(kid.className).split(/\s+/).filter(Boolean).slice(0, 2).join('.') : ''),
          gap: gap
        });
      }
      prev = { bottom: r.bottom, tag: kid.tagName };
    }
  }

  return result;
}

(async function () {
  var browser = await chromium.launch();
  var report = {};

  for (var i = 0; i < pages.length; i += 1) {
    var name = pages[i][0];
    var file = pages[i][1];
    report[name] = {};

    for (var w = 0; w < WIDTHS.length; w += 1) {
      var label = WIDTHS[w][0];
      var page = await browser.newPage({
        viewport: { width: WIDTHS[w][1], height: WIDTHS[w][2] },
        deviceScaleFactor: 1,
        reducedMotion: 'reduce'
      });
      await page.goto(base + '/' + file, { waitUntil: 'networkidle' });
      await page.waitForTimeout(150);
      report[name][label] = await page.evaluate(measure);
      if (shots) {
        await page.screenshot({
          path: path.join(outDir, name + '-' + label + '.png'),
          fullPage: true
        });
      }
      await page.close();
    }
    console.log('measured ' + name);
  }

  fs.writeFileSync(path.join(outDir, 'space.json'), JSON.stringify(report, null, 2));
  console.log('report -> ' + path.join(outDir, 'space.json'));
  await browser.close();
}()).catch(function (error) {
  console.error(error);
  process.exit(1);
});
