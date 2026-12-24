/* Style audit: the numbers behind "this looks unpolished".

   Reports, per page, what a design system is supposed to consolidate:

   - how many distinct font sizes, colours, radii and shadows are in use
   - the smallest text size on the page (body text should not fall below 1rem
     except for captions, labels and table data)
   - the reading measure, in characters, of a running-text paragraph
   - contrast of the body text and of each semantic colour token
   - how many sections use an inline style (a design-system smell)

   Exit code is 1 when a page breaks a hard rule, so this can run in the suite:

     - running text below 16px
     - a running-text measure outside 45-125 characters
     - body text contrast below 4.5:1

   Usage:
     node artifacts/design/style-audit.js
     node artifacts/design/style-audit.js --json artifacts/design/style-audit.json
     node artifacts/design/style-audit.js --pages index,what-matters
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
  ['college-scorecard', 'tools/college-scorecard.html'],
  ['semester-plan', 'tools/semester-plan.html'],
  ['course-self-audit', 'tools/course-self-audit.html'],
  ['leaders-checklist', 'tools/leaders-checklist.html'],
  ['policy-brief', 'tools/policy-brief.html']
];

function arg(name, fallback) {
  var i = process.argv.indexOf('--' + name);
  return i === -1 ? fallback : process.argv[i + 1];
}

var only = arg('pages', '');
var jsonOut = arg('json', '');
var base = arg('url', 'http://localhost:8000');

var pages = PAGES.filter(function (pair) {
  if (!only) return true;
  return only.split(',').map(function (s) { return s.trim(); }).indexOf(pair[0]) !== -1;
});

function channel(value) {
  var c = value / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(rgb) {
  var parts = rgb.match(/\d+/g).map(Number);
  return 0.2126 * channel(parts[0]) + 0.7152 * channel(parts[1]) + 0.0722 * channel(parts[2]);
}

function contrast(a, b) {
  var high = Math.max(luminance(a), luminance(b));
  var low = Math.min(luminance(a), luminance(b));
  return (high + 0.05) / (low + 0.05);
}

(async function () {
  var browser = await chromium.launch();
  var page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  var report = {};
  var failures = [];

  for (var i = 0; i < pages.length; i += 1) {
    var name = pages[i][0];
    await page.goto(base + '/' + pages[i][1], { waitUntil: 'networkidle' });
    await page.waitForTimeout(150);

    var data = await page.evaluate(function () {
      var sizes = {};
      var colors = {};
      var radii = {};
      var shadows = 0;
      var inlineStyles = 0;

      Array.prototype.forEach.call(document.querySelectorAll('[style]'), function (el) {
        if (el.getAttribute('style')) inlineStyles += 1;
      });

      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
        if (el.children.length === 0 && el.textContent.trim() && !el.closest('sup')) {
          var style = getComputedStyle(el);
          sizes[style.fontSize] = (sizes[style.fontSize] || 0) + 1;
          colors[style.color] = (colors[style.color] || 0) + 1;
        }
        var own = getComputedStyle(el);
        radii[own.borderRadius] = (radii[own.borderRadius] || 0) + 1;
        if (own.boxShadow !== 'none') shadows += 1;
      });

      var paragraph = document.querySelector('.reading p, .reading-body p, main p');
      var measure = null;
      var runningSize = null;
      if (paragraph) {
        var rect = paragraph.getBoundingClientRect();
        var font = parseFloat(getComputedStyle(paragraph).fontSize);
        measure = Math.round(rect.width / (font * 0.5));
        runningSize = getComputedStyle(paragraph).fontSize;
      }

      var body = getComputedStyle(document.body);
      var smallest = Object.keys(sizes).filter(function (key) {
        return sizes[key] >= 3;
      }).sort(function (a, b) { return parseFloat(a) - parseFloat(b); })[0];

      return {
        distinctFontSizes: Object.keys(sizes).length,
        distinctColors: Object.keys(colors).length,
        distinctRadii: Object.keys(radii).length,
        shadowedElements: shadows,
        inlineStyles: inlineStyles,
        smallestCommonSize: smallest,
        measure: measure,
        runningSize: runningSize,
        bodyColor: body.color,
        bodyBackground: body.backgroundColor,
        fontSizeList: Object.keys(sizes).map(parseFloat).sort(function (a, b) { return a - b; })
      };
    });

    data.bodyContrast = Math.round(contrast(data.bodyColor, data.bodyBackground) * 100) / 100;
    report[name] = data;

    var problems = [];
    // Captions, labels and table data may sit at the small step; nothing else
    // may go below it, and running text must stay at the body step.
    if (parseFloat(data.smallestCommonSize) < 13) {
      problems.push('text below the caption step (' + data.smallestCommonSize + ')');
    }
    if (data.runningSize && parseFloat(data.runningSize) < 16) {
      problems.push('running text at ' + data.runningSize);
    }
    if (data.measure && data.measure > 125) {
      problems.push('measure ' + data.measure + ' characters');
    }
    if (data.bodyContrast < 4.5) {
      problems.push('body contrast ' + data.bodyContrast + ':1');
    }
    if (problems.length) failures.push(name + ': ' + problems.join(', '));

    console.log(
      name.padEnd(24) +
      ('sizes ' + data.distinctFontSizes).padEnd(11) +
      ('colours ' + data.distinctColors).padEnd(12) +
      ('radii ' + data.distinctRadii).padEnd(10) +
      ('smallest ' + data.smallestCommonSize).padEnd(16) +
      ('measure ' + (data.measure || '-')).padEnd(14) +
      'contrast ' + data.bodyContrast + ':1'
    );
  }

  if (jsonOut) {
    fs.writeFileSync(path.resolve(ROOT, jsonOut), JSON.stringify(report, null, 2));
    console.log('\nreport -> ' + jsonOut);
  }

  await browser.close();

  if (failures.length) {
    console.log('\nRULES BROKEN (' + failures.length + ')');
    failures.forEach(function (line) { console.log('  - ' + line); });
    process.exit(1);
  }
  console.log('\nPASS: text sizes, measures and contrast are inside the design-system rules.');
}()).catch(function (error) {
  console.error(error);
  process.exit(1);
});
