#!/usr/bin/env node
'use strict';
/*
  check-text.js — compares the built site with the Revision 6 page files.

  Usage, from the repository root, after `node build.js`:
    node _kit/checks/check-text.js                 (every page)
    node _kit/checks/check-text.js in-college      (one page)
    node _kit/checks/check-text.js in-college --all (list every difference, not only the first 25)
    node _kit/checks/check-text.js tools            (the five tool pages together)

  For each page it reads:
    - the built page at the repository root (for example in-college.html), and
    - the page's quiz data in src/data/ (for example src/data/in-college.json),
  and compares them with the page file in _kit/pages/.

  It reports:
    MISSING  sentences in the page file that are not on the built page (or are badly changed)
    CHANGED  sentences that are on the page but reworded
    EXTRA    sentences on the built page that are not in the page file (text someone wrote)
    FIGURES  percentages on the page that are not in the page file, and the reverse
    TERMS    term explanations in the page file that are not on the page

  A page passes when MISSING, CHANGED, EXTRA and FIGURES are all zero. Small differences
  in quotation marks, dashes and spacing are ignored. Headers, footers and the notes panel
  are ignored. No packages needed.
*/
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const KIT = path.join(__dirname, '..', 'pages');
const MAP = {
  'index': ['01_home', []],
  'choosing-a-college': ['02_choosing-a-college', ['choosing']],
  'in-college': ['03_in-college', ['in-college']],
  'parents': ['04_parents', ['parents']],
  'counselors': ['05_counselors', ['counselors']],
  'faculty': ['06_faculty', ['faculty']],
  'college-leaders': ['07_college-leaders', ['college-leaders']],
  'policymakers': ['08_policymakers', ['policymakers']],
  'understanding-college': ['09_understanding-college', []],
  'what-matters': ['10_what-matters', []],
  'the-research': ['11_the-research', []],
  'about': ['12_about', []],
  'privacy': ['13_privacy', []],
  'tools': ['14_tools', [], ['tools/college-scorecard', 'tools/semester-plan', 'tools/course-self-audit', 'tools/leaders-checklist', 'tools/policy-brief']]
};

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', mdash: '-', ndash: '-', hellip: '...', middot: '·', times: '×', eacute: 'é', rarr: '→', larr: '←' };
function unescape(s) {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, function (m, e) {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return Object.prototype.hasOwnProperty.call(ENT, e.toLowerCase()) ? ENT[e.toLowerCase()] : m;
  });
}
function norm(s) {
  s = unescape(s)
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, '-')
    .replace(/ /g, ' ').replace(/…/g, '...');
  s = s.replace(/\[\d+(, ?\d+)*\]/g, '').replace(/([.?!"]) \d{1,2}(?= [A-Za-z])/g, '$1').replace(/ ([.,;:])/g, '$1');
  return s.replace(/\s+/g, ' ').trim().toLowerCase();
}
function split(text) {
  const out = [];
  text.split('\n').forEach(function (line) {
    line.split(/(?<=[.?!:])\s+(?=[A-Z"“(])/).forEach(function (s) {
      s = norm(s);
      // [bracketed] text in the page files marks a field or a sample value, not copy
      if (/\[[^\]]*\]/.test(s)) return;
      if (s.length >= 25) out.push(s);
    });
  });
  return out;
}

// ---------- the page file ----------
const QSKIP = /^(## Quiz: full text|The quiz runs|Each answer is shown|Answer order|\*Share my result\*|### Results|### Situation advice|### After the result)/;
const SKIP = /^\*(Address|Browser title|Search description|Sharing card|Layout|Notes panel|At the end of the page|The first question|The result card|Two pull-outs|Shown(?! with every)|Dealbreakers and|Contents|Six sections|Summary table|Full quiz)/;
function kitParts(md) {
  const parts = md.split('\n---\n');
  const terms = [];
  function proc(t) {
    // [bracketed] spans mark a field or a sample value, not copy; collect the
    // terms first, then drop them.
    t = t.split('\n').filter(function (line) {
      const L = line.trim();
      return !(/^\[(?!Link:|Button:|Card:)/.test(L) && L.lastIndexOf(']') === L.length - 1);
    }).join('\n');
    const termsFound = [];
    t.replace(/\[Term: (.*?)\]/g, function (m, inner) { termsFound.push(norm(inner.replace(/\*/g, ''))); return m; });
    let prev;
    do { prev = t; t = t.replace(/\[(?!Link:|Button:|Card:)[^\[\]]*\](?!\()/gs, ''); } while (t !== prev);
    terms.push.apply(terms, termsFound);
    const lines = [];
    t.split('\n').forEach(function (raw) {
      let L = raw.trim();
      if (!L || L.startsWith('# Page file') || L.startsWith('Build this page')) return;
      if (SKIP.test(L) || QSKIP.test(L) || /^\*Template for/.test(L)) return;
      if (/^\*[^*].*\*$/.test(L) && (L.match(/\*/g) || []).length === 2 && !/^\*[^*]{1,40}:\*/.test(L)) return;
      if (/^\[Image:|^\[\[IMAGE/.test(L)) return;
      if (L.startsWith('|') && /^[|\-: ]+$/.test(L)) return;
      (L.match(/\[Term: (.*?)\]/g) || []).forEach(function (m) { terms.push(norm(m.slice(7, -1).replace(/\*/g, ''))); });
      L = L.replace(/\[Term: .*?\]/g, '')
        .replace(/\[(?:not scored;\s*)?adds advice:[^\]]*\]/g, '')
        .replace(/^\*(Shown with every question|Small link|Sidebar):\* ?/, '')
        .replace(/ · |, (?=[A-Z])/g, function (m) { return /^\*?Sidebar/.test(raw.trim()) ? '\n' : m; })
        .replace(/^Where to go next: /, '')
        .replace(/^\*[^*]{1,40}:\* ?/, '')
        .replace(/^### (Question \d+|Optional question|Tie-breaker[^:]*): /, '')
        .replace(/^\*Intro[^:]*:\* (.*?) — /, '$1\n')
        .replace(/\[(Button|Link|Card): ([^\]]*)\]/g, '\n$2\n')
        .replace(/\*\([^)]*\)\*/g, '')
        .replace(/^#+ (Pull-out \(collapsed\): )?/, '')
        .replace(/^\*(Always visible|Intro[^:]*|Your next step|The numbers \(collapsed\)|Other research agrees \(collapsed\)|Try this one thing|Situation advice|If you can't visit)[^:]*:\* ?/, '')
        .replace(/\[(Button|Link|Card): ([^\]]*)\]/g, '$2')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\[[A-Z][A-Za-z0-9 ,'&-]+\]/g, '')
        .replace(/\*\*/g, '').replace(/\*/g, '')
        .replace(/^(?:[-*>]\s+|\d+[.)]\s+|\|\s*)/, '')
        .replace('End of pull-out.', '');
      if (/^\*Field:/.test(raw.trim())) L = L.replace(/\*Field:\*/g, '').replace(/ · /g, '\n');
      L.split('|').forEach(function (cell) { lines.push(cell); });
    });
    return split(lines.join('\n'));
  }
  return { page: proc(parts[0]), quiz: proc(parts.slice(1).join('\n')), terms: terms, raw: md };
}

// ---------- the built page ----------
function siteText(page, datas) {
  const files = MAP[page][2] || [page];
  let html = files.map(function (f) {
    const fp = path.join(ROOT, f + '.html');
    if (!fs.existsSync(fp)) return '';
    const h = fs.readFileSync(fp, 'utf8'); const mm = h.match(/<main[\s\S]*<\/main>/); return mm ? mm[0] : h;
  }).join('\n');
  const termText = [];
  html = html.replace(/<(details|button|span)\b[^>]*class="[^"]*\bterm(-tip)?\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi, function (m, tag, tip, inner) {
    termText.push(unescape(inner.replace(/<[^>]+>/g, ' ')));
    return tag.toLowerCase() === 'details' ? ' ' : (tip ? ' ' : inner.replace(/<[^>]+>/g, ''));
  });
  html = html.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<sup[\s\S]*?<\/sup>/gi, '')
    .replace(/<\/?(p|li|h[1-6]|td|th|div|summary|br|dd|dt|figcaption|blockquote|section|aside|tr|caption|legend|label|span)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  let text = unescape(html).replace(/\[[^\]]*\]/g, ' ');
  datas.forEach(function (d) {
    const file = path.join(ROOT, 'src', 'data', d + '.json');
    if (!fs.existsSync(file)) return;
    (function walk(o) {
      if (typeof o === 'string') text += '\n' + o.replace(/<sup[\s\S]*?<\/sup>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\[[^\]]*\]/g, ' ');
      else if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { if (k !== 'scorecard' && k !== 'planCards') walk(o[k]); });
    })(JSON.parse(fs.readFileSync(file, 'utf8')));
  });
  return { text: text, terms: norm(termText.join(' | ')) };
}

// ---------- similarity ----------
function bigrams(s) { const b = new Map(); for (let i = 0; i < s.length - 1; i++) { const g = s.substr(i, 2); b.set(g, (b.get(g) || 0) + 1); } return b; }
function dice(a, b) {
  const A = bigrams(a), B = bigrams(b); let inter = 0, n = 0;
  A.forEach(function (v, k) { n += v; if (B.has(k)) inter += Math.min(v, B.get(k)); });
  B.forEach(function (v) { n += v; });
  return n ? 2 * inter / n : 0;
}
function best(s, pool) { let r = 0, w = ''; for (const p of pool) { const d = dice(s, p); if (d > r) { r = d; w = p; } } return [r, w]; }
const pct = function (t) { return new Set((t.match(/\d+(?:\.\d+)?%/g) || [])); };

// ---------- run ----------
const args = process.argv.slice(2);
const showAll = args.indexOf('--all') !== -1;
const only = args.filter(function (a) { return !a.startsWith('--'); });
const pages = only.length ? only : Object.keys(MAP);
let failed = 0;
const ALL_FLAT = fs.readdirSync(KIT).filter(function (f) { return f.endsWith('.md'); }).map(function (f) {
  const k = kitParts(fs.readFileSync(path.join(KIT, f), 'utf8'));
  return k.page.concat(k.quiz, k.terms).join(' | ');
}).join(' | ');
pages.forEach(function (page) {
  if (!MAP[page]) { console.log('Unknown page: ' + page); failed++; return; }
  if (!fs.existsSync(path.join(ROOT, (MAP[page][2] ? MAP[page][2][0] : page) + '.html'))) { console.log(page + ': not built yet'); failed++; return; }
  const kit = kitParts(fs.readFileSync(path.join(KIT, MAP[page][0] + '.md'), 'utf8'));
  const st = siteText(page, MAP[page][1]);
  const raw = st.text;
  const flat = norm(raw.replace(/\s+/g, ' '));
  const site = split(raw);
  const kitAll = kit.page.concat(kit.quiz);
  const kitFlat = kitAll.join(' ');
  const missing = [], changed = [];
  kitAll.forEach(function (s) {
    if (flat.indexOf(s) !== -1) return;
    const b = best(s, site);
    (b[0] >= 0.85 ? changed : missing).push([s, b[1]]);
  });
  const extra = site.filter(function (s) { return ALL_FLAT.indexOf(s) === -1 && best(s, kitAll)[0] < 0.85; });
  const kp = pct(kit.raw), sp = pct(raw);
  const figExtra = [...sp].filter(function (x) { return !kp.has(x); });
  const figMissing = [...kp].filter(function (x) { return !sp.has(x); });
  const terms = kit.terms.filter(function (t) { const tail = t.slice(-30); return flat.indexOf(tail) === -1 && st.terms.indexOf(tail) === -1; });
  const ok = !missing.length && !changed.length && !extra.length && !figExtra.length && !figMissing.length;
  if (!ok) failed++;
  console.log('\n' + (ok ? 'PASS ' : 'FAIL ') + page + `  (${kitAll.length - missing.length - changed.length} of ${kitAll.length} sentences exact; ${changed.length} changed; ${missing.length} missing; ${extra.length} extra; terms missing ${terms.length})`);
  const lim = showAll ? Infinity : 25;
  function list(label, arr, fmt) { if (!arr.length) return; console.log('  ' + label + ' (' + arr.length + ')'); arr.slice(0, lim).forEach(function (x) { console.log('    ' + fmt(x)); }); if (arr.length > lim) console.log('    … ' + (arr.length - lim) + ' more (use --all)'); }
  list('MISSING', missing, function (x) { return '- ' + x[0]; });
  list('CHANGED', changed, function (x) { return '- page file: ' + x[0] + '\n      built:     ' + x[1]; });
  list('EXTRA', extra, function (x) { return '+ ' + x; });
  if (figExtra.length) console.log('  FIGURES on the page but not in the page file: ' + figExtra.join(', '));
  if (figMissing.length) console.log('  FIGURES in the page file but not on the page: ' + figMissing.join(', '));
  list('TERMS missing', terms, function (x) { return '- ' + x; });
});
console.log('\n' + (failed ? failed + ' page(s) need work.' : 'All pages match the page files.'));
process.exit(failed ? 1 : 0);
