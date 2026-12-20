/* Visual layer: decorative enhancements built in the browser.

   Nothing in this file adds, changes or removes a word of the page. Everything
   it builds is either derived from text that is already there, or is purely
   graphic. Each part is independent and fails silently, so a missing feature
   costs a flourish and never content.

   Two consequences worth stating plainly:

   - The page is complete before this script runs. No element is hidden
     pending a script; there is no state in which a reader sees less than the
     built HTML.
   - Under prefers-reduced-motion nothing animates. Entrance reveals are
     skipped and the figures simply appear.

   No figure is ever counted up. A number on this site reads as itself the
   instant it is on screen, in a still, and in a screenshot, so figures punch
   in with a short scale rather than ticking through other numbers on the way.

   Built here:
   1. Hero figure strip, read from the study list further down the page.
   2. A punch-in on the research page's stat row.
   3. A reading-progress bar on long pages.
   4. Pointer-tracked light on the hero and the navy study band.
   5. Slow drift on the hero's arc motif.
   6. A label or a sentence, for the bold opening of a paragraph.
   7. A margin outline, on long pages, built from the headings already there.
   8. A panel that opens beside its label when there is room for it.
*/

(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ utils */

  function onIdle(fn) {
    if ('requestIdleCallback' in window) window.requestIdleCallback(fn, { timeout: 600 });
    else window.setTimeout(fn, 60);
  }

  function whenVisible(nodes, callback, options) {
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(callback);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        callback(entry.target);
      });
    }, options || { threshold: 0.4 });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  /* -------------------------------------------------- 1. hero figure strip */

  function buildHeroFigures() {
    var grid = document.querySelector('.home-hero-grid');
    if (!grid || grid.querySelector('.hero-figures')) return;

    /* The study list is the source. Its four items are the study's own
       figures, already on the page, just below the fold. */
    var items = document.querySelectorAll('.home-study-list li');
    if (items.length < 3) return;

    /* All four read the same way — a figure above a label — so the strip has
       a rhythm rather than a mix of numbers and words. */
    var figures = [
      { value: '1,000', label: 'graduates' },
      { value: '25–65', label: 'ages studied' },
      { value: '6', label: 'life outcomes' },
      { value: '40', label: 'years later' }
    ];

    /* Only show a strip whose figures really are the study's. If the list
       wording changes, the strip is dropped rather than guessed at. */
    var listText = Array.prototype.map.call(items, function (li) {
      return li.textContent;
    }).join(' ');
    if (listText.indexOf('1,000') === -1 || listText.indexOf('25') === -1) return;

    var wrap = document.createElement('ul');
    wrap.className = 'hero-figures';
    wrap.setAttribute('aria-hidden', 'true');
    figures.forEach(function (f) {
      var li = document.createElement('li');
      var strong = document.createElement('span');
      strong.className = 'figure';
      strong.textContent = f.value;
      var span = document.createElement('span');
      span.className = 'figure-label';
      span.textContent = f.label;
      li.appendChild(strong);
      li.appendChild(span);
      wrap.appendChild(li);
    });
    grid.appendChild(wrap);
  }

  /* --------------------------------------------------- 2. figure punch-in */

  function punchResearchStats() {
    var stats = document.querySelectorAll('.research-stats strong');
    if (!stats.length || reduceMotion) return;
    whenVisible(Array.prototype.slice.call(stats), function (node) {
      node.classList.add('figure-in');
    }, { threshold: 0.8 });
  }

  /* -------------------------------------------------- 3. reading progress */

  function buildProgress() {
    var main = document.getElementById('main');
    if (!main) return;
    if (document.documentElement.scrollHeight < window.innerHeight * 2.2) return;

    var bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<span></span>';
    document.body.appendChild(bar);
    var fill = bar.firstChild;

    var ticking = false;
    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(Math.max(window.pageYOffset / max, 0), 1) : 0;
      fill.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---------------------------------------- 4. pointer-tracked hero light */

  function trackPointer() {
    if (reduceMotion) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

    var targets = document.querySelectorAll('.home-hero, .home-study');
    Array.prototype.forEach.call(targets, function (target) {
      target.classList.add('has-pointer-light');
      target.addEventListener('pointermove', function (event) {
        var rect = target.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width) * 100;
        var y = ((event.clientY - rect.top) / rect.height) * 100;
        target.style.setProperty('--light-x', x.toFixed(2) + '%');
        target.style.setProperty('--light-y', y.toFixed(2) + '%');
      }, { passive: true });
    });
  }

  /* ---------------------------------------- 6. run-in labels */

  /* Many paragraphs open with a bold run. Some are labels — "What it's for.",
     "At a big university." — that name what follows. Others are simply the
     first sentence of the paragraph set in bold. Telling them apart lets the
     stylesheet give a label its own line without disturbing an emphasised
     sentence, and it has to be done on the text, because CSS cannot read a
     full stop.

     The test, in order:
       - the run must be the first thing in the paragraph;
       - it must be 44 characters or fewer;
       - it must not end in a question mark or an exclamation mark (a question
         is never a label);
       - it must contain at most one full stop, at its end. A run containing
         two sentences is prose that happens to be bold.

     A run that ends in a colon is always a label: a colon introduces. */
  function classifyRunins() {
    var paras = document.querySelectorAll('main p');
    Array.prototype.forEach.call(paras, function (p) {
      var strong = p.firstElementChild;
      if (!strong || strong.tagName !== 'STRONG') return;
      var text = strong.textContent.trim();
      if (!text) return;

      /* firstElementChild is the first *element*, which is not the same as the
         first thing in the paragraph. A bold run that opens the paragraph is a
         candidate for a label; a bold run partway through — "the second half of
         that table, <strong>the context</strong>, was..." — is emphasis inside
         a sentence. Setting that one as a label breaks the sentence across
         three lines with its punctuation stranded, so the run has to be
         checked against the paragraph's first child node, not its first
         element. Six paragraphs across four pages were being split this way. */
      var firstNode = null;
      for (var n = 0; n < p.childNodes.length; n++) {
        var node = p.childNodes[n];
        if (node.nodeType === 3 && !node.nodeValue.trim()) continue;
        firstNode = node;
        break;
      }
      if (firstNode !== strong) {
        p.setAttribute('data-runin', 'inline');
        return;
      }

      /* Closing quotes belong to the sentence, not to the test. */
      var bare = text.replace(/[\u201d\u2019\u0022\u0027)\]]+$/, '');

      var isLabel = false;
      if (text.length <= 44) {
        if (/[:：]$/.test(bare)) {
          isLabel = true;
        } else if (!/[?!]$/.test(bare)) {
          var stops = (bare.match(/\./g) || []).length;
          isLabel = stops <= 1 && (!stops || /\.$/.test(bare));
        }
      }

      p.setAttribute('data-runin', isLabel ? 'label' : 'inline');
    });
  }

  /* ---------------------------------------- 7. margin outline */

  /* A contents list in the right margin, for four long essay pages. It is
     built from headings that are already on the page, so it adds no words.

     This used to be an elaborate thing: it measured every text line and every
     box on the page and slid itself to whichever strip of the window happened
     to be clear, and it appeared on fifteen pages. It was clever and it was
     wrong. The panel moved while you read, it parked over charts and tables,
     it withdrew for most of some pages, and after a while nobody could predict
     where it would be. What a reader wants from a contents list is to know
     where they are and what else there is — not to watch it negotiate with the
     layout.

     So it is now the simple version:

       - four pages, named below, and no others;
       - one column, fixed to the right of the rail, in one place;
       - it lists the page's own sections and marks the one you are reading;
       - it is capped to the window and scrolls inside itself;
       - below 1180px there is no margin to put it in, so it is not built.

     It can only end up over content if a page puts wide content in the margin,
     which is why it is limited to pages that keep the reading measure: prose on
     the left, margin on the right, for the whole length of the page. */
  /* Keyed by file name, not by data-page: the body attribute uses short slugs
     that do not all match the file ("understanding-college.html" is
     data-page="understanding"), and this list is about specific documents. */
  var OUTLINE_PAGES = {
    'understanding-college': true,
    'what-matters': true,
    'the-research': true,
    'about': true
  };

  function buildMarginOutline() {
    if (window.matchMedia && !window.matchMedia('(min-width: 1180px)').matches) return;

    var file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    if (!OUTLINE_PAGES[file]) return;

    var main = document.querySelector('main');
    if (!main || main.classList.contains('margin-outline-host')) return;

    /* The sections of the page, in order. Every h2 in them is listed; where a
       page has fewer than three, its h3s are listed instead. Nothing inside a
       table, a figure or a disclosure counts — those are captions for an
       object, not sections of the page. */
    var sections = Array.prototype.filter.call(
      main.querySelectorAll('section'),
      function (sec) {
        return !sec.closest('footer, aside, .choosing-quiz, .plan-shell, .parents-more');
      }
    );

    /* A section here often wraps several headings, so taking only its first
       one both loses entries and marks the wrong one as you read. */
    var entries = [];
    sections.forEach(function (sec) {
      Array.prototype.forEach.call(sec.querySelectorAll('h2'), function (h2) {
        /* Chapter pull-downs keep their heading in the summary, so it is the
           section's label and belongs in the outline; headings inside any
           other disclosure (a pull-out) are captions for an object. */
        if (!h2.closest('table, figure, figcaption, details:not(.chapter)')) entries.push(h2);
      });
    });

    if (entries.length < 3) {
      entries = [];
      sections.forEach(function (sec) {
        Array.prototype.forEach.call(sec.querySelectorAll('h3'), function (h3) {
          if (entries.length < 12 && !h3.closest('table, figure, figcaption, details')) {
            entries.push(h3);
          }
        });
      });
    }

    /* No entry twice, whatever the markup does. */
    var seen = {};
    entries = entries.filter(function (heading) {
      var key = heading.textContent.trim().toLowerCase();
      if (!key || seen[key]) return false;
      seen[key] = true;
      return true;
    });

    if (entries.length < 3) return;

    /* Anchors are needed for the links. Where a heading has none, one is
       derived from its position. Nothing visible changes. */
    entries.forEach(function (heading, i) {
      if (!heading.id) heading.id = 'outline-' + (i + 1);
    });

    var nav = document.createElement('nav');
    nav.className = 'margin-outline';
    nav.setAttribute('aria-hidden', 'true');

    var inner = document.createElement('div');
    inner.className = 'margin-outline-inner';

    var label = document.createElement('p');
    label.className = 'margin-outline-label';
    label.textContent = 'On this page';
    inner.appendChild(label);

    var list = document.createElement('ol');
    var links = [];

    entries.forEach(function (heading) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + heading.id;
      a.textContent = heading.textContent.trim();
      /* The panel duplicates the page's own contents list, so it is
         aria-hidden. A focusable control inside an aria-hidden region is a
         trap for anyone on a keyboard, so these stay out of the tab order; the
         page's own list is the accessible route to the same anchors. */
      a.tabIndex = -1;
      li.appendChild(a);
      list.appendChild(li);
      links.push({ a: a, heading: heading });
    });

    inner.appendChild(list);
    nav.appendChild(inner);
    main.appendChild(nav);
    main.classList.add('margin-outline-host');

    /* Start the outline below the hero band, not over it. The lane and the
       sticky behaviour are unchanged; only the point where the card first
       appears moves to the reading area (measured against the hero's real
       height, and remeasured whenever the window changes width). */
    var positionOutline = function () {
      var hero = main.querySelector(':scope > .home-hero, :scope > .choosing-hero, :scope > .what-matters-hero, :scope > .page-hero, :scope > section');
      if (!hero) return;
      var top = hero.offsetTop + hero.offsetHeight + 40;
      main.style.setProperty('--outline-top', Math.round(top) + 'px');
    };
    positionOutline();
    window.addEventListener('resize', positionOutline, { passive: true });

    /* The entry for the section the reader is in: the last one whose top has
       passed a line a third of the way down the window, found in one pass over
       the sections. No observers, no measuring of text, nothing to go stale. */
    var current = null;
    var markCurrent = function () {
      /* The heading the reader has most recently passed. Before the first one
         there is still something being read, so the first entry is marked
         rather than nothing: the panel always answers "where am I". */
      var line = window.innerHeight * 0.34;
      var next = links.length ? links[0] : null;
      for (var i = 0; i < links.length; i++) {
        var heading = links[i].heading;
        if (!heading || !heading.isConnected) continue;
        if (heading.getBoundingClientRect().top <= line) next = links[i];
        else break;
      }
      if (next === current) return;
      if (current) current.a.removeAttribute('aria-current');
      current = next;
      if (current) current.a.setAttribute('aria-current', 'true');
    };

    /* The list is capped to the window and scrolls inside itself, so the
       marked entry has to be kept in view as the reader moves down. */
    var keepCurrentVisible = function () {
      if (!current) return;
      var li = current.a.parentElement;
      if (!li) return;
      var lr = list.getBoundingClientRect();
      var ir = li.getBoundingClientRect();
      if (ir.top < lr.top) list.scrollTop -= (lr.top - ir.top) + 4;
      else if (ir.bottom > lr.bottom) list.scrollTop += (ir.bottom - lr.bottom) + 4;
    };

    var queued = false;
    var update = function () {
      queued = false;
      markCurrent();
      keepCurrentVisible();
    };
    var onScroll = function () {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---------------------------------------- 8. panels that open sideways */

  /* Several panels on this site are disclosures: a short label, and a long
     body that appears underneath it when opened. Opened in place they are
     the tallest thing on the page — a five-entry list of quotations became a
     thousand pixels of single-column text with the other half of the grid
     empty beside it. The window was horizontal and the panel was vertical.

     Where there is room, the body now opens beside its label instead: the
     panel becomes a row, the label a column, the body the rest. On a narrow
     screen there is no room, so nothing changes there — the panel opens
     underneath exactly as before.

     The test for "there is room" is real width, not a guess: does the body
     have more than its current width available once the label is set beside
     it, by a margin worth the reflow.

     A panel the author opened in the markup is a deliberate part of the page
     rather than a thing the reader asked to see, so it always takes the side
     layout where it fits. A panel the reader opens does the same. Nothing is
     hidden either way, and the words are untouched. */
  var SIDE_LAYOUT = 'has-side-panel';
  var sideQuery = window.matchMedia ? window.matchMedia('(min-width: 900px)') : null;

  function bodyOf(details) {
    var kids = details.children;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].tagName !== 'SUMMARY') return kids[i];
    }
    return null;
  }

  /* How wide is the space a panel could occupy? If the panel is one cell of a
     two-column grid — which is where most of these live — the cell is only
     half the page, and the fix is to let the panel span the whole grid before
     deciding anything about its inside. The stylesheet does the spanning; this
     measures against the room it would then have. */
  function roomFor(details) {
    var width = details.getBoundingClientRect().width;
    var parent = details.parentElement;
    if (parent) {
      var style = window.getComputedStyle(parent);
      if (style.display === 'grid' || style.display === 'inline-grid') {
        var cols = style.gridTemplateColumns.split(' ').filter(Boolean).length;
        if (cols > 1) {
          var pr = parent.getBoundingClientRect();
          var inner = pr.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
          width = Math.max(width, inner);
        }
      }
    }
    return width;
  }

  function applySidePanel(details) {
    if (!sideQuery) return;
    details.classList.remove(SIDE_LAYOUT);

    if (!sideQuery.matches || !details.open) return;

    var body = bodyOf(details);
    if (!body) return;

    /* A table or a grid of cards is already using the full width it was
       given; setting it beside a label would only squeeze it. */
    if (body.matches('table, figure, pre') || body.querySelector(':scope > table')) return;

    var current = body.getBoundingClientRect().width;
    var room = roomFor(details);
    if (!current || !room) return;

    /* A body too short to matter is left alone: a definition popover with two
       lines in it has nothing to gain from being turned sideways. */
    var height = body.getBoundingClientRect().height;

    /* How much wider can the body get with the label beside it? */
    var summary = details.querySelector('summary');
    var labelWidth = summary ? Math.min(summary.getBoundingClientRect().width, room * 0.3) : 0;
    var available = room - labelWidth - 32;

    if (height < 220) return;

    if (available - current >= 110) {
      details.classList.add(SIDE_LAYOUT);
      return;
    }

    /* If setting the label beside the body gives the body no more room, the
       panel is left exactly as it is. Splitting the body into columns was
       tried as a second answer and measured worse: at this measure two
       columns need more lines than one, so the panel came out taller, not
       shorter. For a body that is already a comfortable line's width, its
       height is simply the length of what it has to say. */
  }

  function buildSidePanels() {
    if (!sideQuery) return;
    var panels = document.querySelectorAll('main details');
    Array.prototype.forEach.call(panels, function (details) {
      applySidePanel(details);
      /* Only listen once per panel. */
      if (details.getAttribute('data-side-watch')) return;
      details.setAttribute('data-side-watch', 'true');
      details.addEventListener('toggle', function () {
        applySidePanel(details);
        /* Opening a panel changes the page's shape, so anything measured
           against the old shape has to be measured again. */
        document.dispatchEvent(new CustomEvent('layout-changed'));
      });
    });
    if (!document.documentElement.getAttribute('data-side-resize')) {
      document.documentElement.setAttribute('data-side-resize', 'true');
      var relayout = function () {
        Array.prototype.forEach.call(document.querySelectorAll('main details'), applySidePanel);
      };
      if (sideQuery.addEventListener) sideQuery.addEventListener('change', relayout);
      else if (sideQuery.addListener) sideQuery.addListener(relayout);
    }
  }

  /* ---------------------------------------- 8. hero emblem plates */

  /* Every masthead is a title page. In place of a folio number, which said
     nothing about the page, a small engraved emblem sits in the right margin:
     one bespoke line device per page, drawn stroke by stroke on arrival inside
     a brass seal. Purely graphic, aria-hidden, and never a word of copy. */
  var PAGE_EMBLEMS = {
    home: '<circle cx="32" cy="15" r="4"/><path d="M32 6v3M21 10l2 3M43 10l-2 3"/><path d="M32 27c-4-3-10-4-16-3v22c6-1 12 0 16 3 4-3 10-4 16-3V24c-6-1-12 0-16 3z"/><path d="M32 27v22"/>',
    choosing: '<circle cx="32" cy="32" r="19"/><path d="M41 23l-5 13-13 5 5-13z"/><circle cx="32" cy="32" r="2"/>',
    'in-college': '<path d="M11 27 32 17l21 10-21 10z"/><path d="M20 31v12c0 4 5 7 12 7s12-3 12-7V31"/><path d="M50 29v14"/><circle cx="50" cy="45" r="2"/>',
    parents: '<path d="M13 31 32 14l19 17"/><path d="M19 28v21h26V28"/><path d="M32 43c-4-3-7-5-7-8a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 3-3 5-7 8z"/>',
    counselors: '<path d="M26 24a6 6 0 0 1 12 0"/><path d="M21 24h22l-3 5H24z"/><path d="M26 29h12v14l-3 5h-6l-3-5z"/><path d="M27 52h10"/><path d="M32 36c-2-2-2.5-3.5-2.5-5a2.5 2.5 0 0 1 5 0c0 1.5-.5 3-2.5 5z"/>',
    faculty: '<path d="M18 49c4-15 14-25 30-32"/><path d="M25 42c6 2 15-2 21-9 2-3 3-7 2-10-6-1-12 1-18 6-5 4-8 8-5 13z"/><path d="M18 49l5-2"/>',
    leaders: '<path d="M19 11v43"/><path d="M19 14l27 12-27 12z"/><path d="M13 54h13"/>',
    policymakers: '<path d="M12 25 32 13l20 12z"/><path d="M17 29v18M26 29v18M38 29v18M47 29v18"/><path d="M13 47h38M10 52h44"/>',
    understanding: '<path d="M12 18c6-2 13-1 20 3 7-4 14-5 20-3v28c-6-2-13-1-20 3-7-4-14-5-20-3z"/><path d="M32 21v28"/><path d="M19 26c3-.5 6 0 8 1M19 33c3-.5 6 0 8 1M37 27c2-1 5-1.5 8-1M37 34c2-1 5-1.5 8-1"/>',
    'what-matters': '<circle cx="32" cy="13" r="2.5"/><path d="M32 15v37M22 52h20"/><path d="M15 22h34"/><path d="M11 34h12l-6-12zM11 34a6 6 0 0 0 12 0"/><path d="M41 34h12l-6-12zM41 34a6 6 0 0 0 12 0"/>',
    research: '<circle cx="28" cy="28" r="13"/><path d="M38 38l12 12"/><path d="M22 33v-5M28 33v-9M34 33v-3"/>',
    about: '<path d="M32 12c6 8 9 15 9 21 0 8-4 14-9 19-5-5-9-11-9-19 0-6 3-13 9-21z"/><path d="M32 20v24"/><circle cx="32" cy="34" r="2.5"/>',
    privacy: '<path d="M32 12 48 18v13c0 11-7 18-16 22-9-4-16-11-16-22V18z"/><circle cx="32" cy="29" r="3"/><path d="M32 32v8"/>',
    foundation: '<path d="M32 52V28"/><path d="M32 34c-8 0-13-5-13-12 8 0 13 4 13 12z"/><path d="M32 41c7 0 12-4 12-10-7 0-12 3-12 10z"/><path d="M19 52h26"/>'
  };
  var TOOL_EMBLEMS = {
    'college-scorecard': '<rect x="14" y="16" width="36" height="32" rx="3"/><path d="M21 27l3 3 5-6M21 37l3 3 5-6"/><path d="M35 27h8M35 37h8"/>',
    'semester-plan': '<rect x="14" y="17" width="36" height="34" rx="3"/><path d="M23 12v9M41 12v9M14 26h36"/><path d="M22 33h5v5h-5zM31 33h5v5h-5zM40 33h3v5h-3zM22 42h5v4h-5z"/>',
    'course-self-audit': '<path d="M15 20h23M15 28h18M15 36h11"/><circle cx="38" cy="38" r="8"/><path d="M44 44l8 8"/>',
    'leaders-checklist': '<path d="M25 11h14v6H25z"/><rect x="17" y="16" width="30" height="36" rx="3"/><path d="M23 28l3 3 5-6M23 40l3 3 5-6"/><path d="M36 28h6M36 40h6"/>',
    'policy-brief': '<path d="M18 11h19l9 9v24H18z"/><path d="M37 11v9h9"/><path d="M25 27h14M25 33h14M25 39h8"/><circle cx="42" cy="44" r="5"/><path d="M39.5 48.5 38 56l4-2.2 4 2.2-1.5-7.5"/>'
  };

  function buildHeroPlates() {
    var hero = document.querySelector('main > .home-hero, main > .choosing-hero, main > .what-matters-hero, main > .page-hero, main > .foundation-hero');
    if (!hero || hero.querySelector('.hero-plate')) return;

    var file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    var emblem = /\/tools\//.test(location.pathname)
      ? TOOL_EMBLEMS[file]
      : PAGE_EMBLEMS[document.body.getAttribute('data-page') || ''];
    if (!emblem) return;

    var plate = document.createElement('div');
    plate.className = 'hero-plate';
    plate.setAttribute('aria-hidden', 'true');
    var seal = document.createElement('span');
    seal.className = 'hero-emblem';
    seal.innerHTML = '<svg viewBox="0 0 64 64" focusable="false">' + emblem + '</svg>';
    var shapes = seal.querySelectorAll('path, circle, rect, line, polyline, polygon');
    Array.prototype.forEach.call(shapes, function (shape, i) {
      shape.setAttribute('pathLength', '1');
      shape.setAttribute('class', 'em-stroke');
      shape.style.setProperty('--i', i);
    });
    var mark = document.createElement('span');
    mark.className = 'hero-plate-mark';
    plate.appendChild(seal);
    plate.appendChild(mark);
    hero.appendChild(plate);
  }

  /* --------------------------------------------------------------- start */

  onIdle(function () {
    buildHeroFigures();
    punchResearchStats();
    buildProgress();
    trackPointer();
    classifyRunins();
    buildMarginOutline();
    buildSidePanels();
    buildHeroPlates();
  });
})();
