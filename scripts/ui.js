(function () {
  'use strict';

  function motionBehavior() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  document.documentElement.classList.add('js');

  /* Remember which disclosures the author opened in the markup, before any
     script closes or reorders them. The visual layer uses this to decide
     whether a panel opens beside its label or underneath it. Recorded here
     because this file runs before the page-specific scripts, and it is the
     only point at which the authored state is still true. */
  Array.prototype.forEach.call(document.querySelectorAll('details'), function (details) {
    details.setAttribute('data-authored-open', details.hasAttribute('open') ? 'true' : 'false');
  });

  var page = document.body.getAttribute('data-page');
  if (page) {
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      if (link.getAttribute('data-nav') === page) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* Mobile navigation */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (!open) closeDropdown();
    });
  }

  /* Perspectives dropdown */
  var dropdown = document.querySelector('.nav-dropdown');
  var dropToggle = document.querySelector('.nav-dropdown-toggle');
  var dropMenu = document.querySelector('.nav-dropdown-menu');

  function closeDropdown() {
    if (!dropdown || !dropToggle) return;
    dropdown.classList.remove('is-open');
    dropToggle.setAttribute('aria-expanded', 'false');
  }

  if (dropdown && dropToggle && dropMenu) {
    dropToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = dropdown.classList.toggle('is-open');
      dropToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (event) {
      if (!dropdown.contains(event.target)) closeDropdown();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var focusInMenu = dropMenu && dropMenu.contains(document.activeElement);
    closeDropdown();
    if (nav && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.focus();
      }
      return;
    }
    /* Closing with Escape from inside the menu returns focus to its button
       instead of dropping it onto the document body. */
    if (focusInMenu && dropToggle) dropToggle.focus();
  });

  document.querySelectorAll('[data-unbuilt]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
    });
  });

  /* Masthead: the header gains a shadow and a gold hairline once the page has
     scrolled away from the top, so it separates from the paper beneath it. */
  var header = document.querySelector('.site-header');
  if (header) {
    var lastStuck = null;
    var syncHeader = function () {
      var stuck = (window.pageYOffset || document.documentElement.scrollTop || 0) > 8;
      if (stuck === lastStuck) return;
      lastStuck = stuck;
      header.classList.toggle('is-stuck', stuck);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* Reveal on entry: as an element first comes into view it plays a short
     rise. This is decoration only. The class it sets (.reveal-in) triggers a
     CSS animation and has no hidden resting state, so if this script never
     runs, or IntersectionObserver is missing, every element is simply
     visible. Reduced-motion users are skipped entirely. */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealTargets = document.querySelectorAll([
      '.home-section > .container > h2', '.home-section .section-label', '.audience-card',
      '.home-study-list li', '.home-good-life-list li', '.book-band',
      '.choosing-section > .container > h2', '.research-section > .container > h2',
      '.understanding-section > .container > h2', '.about-section > .container > h2',
      '.study-fact', '.chart-card',
      /* Added in the movement pass: the cards, pull-outs and table rows that
         carry most of the reading below the fold. */
      '.sidebar-card', '.pullout', '.callout', '.fact-box', '.timeline li',
      '.chapter', '.data-table tbody tr',
      /* The rhythm pass: every prose block and panel joins the same arrival. */
      '.about-section > *', '.privacy-section > *', '.research-lead > *',
      '.reading-body > p', '.choosing-section > h2', '.choosing-section > .container > h2',
      '.home-audiences-intro', '.home-outcomes-intro', '.home-study-links', '.home-program-line',
      '.hero-figures li', '.audience-top-panel', '.book-band',
      '.tool-card', '.tool-page .section-label',
      /* The title-page pass: prose inside chapters and the remaining tool
         and reading-column blocks join the same eased arrival. */
      '.chapter-body > p', '.chapter-body > ul', '.chapter-body > ol', '.chapter-body > h3',
      '.chapter-body > blockquote', '.chapter-body > .tool-questions', '.chapter-body > .chart-table-wrap',
      '.tool-page > .container > p', '.choosing-section > p', '.research-section > p',
      '.reading-body > ul', '.reading-body > ol', '.privacy-body > section > p',
      '.privacy-body > section > ul', '.foundation-section > *'
    ].join(','));

    if (revealTargets.length) {
      /* Start the reveal while the element is still below the fold, so the
         fade is already underway by the time it enters the screen. A
         negative bottom margin (the old setting) fired only once the element
         was already visible, which made text flash on, jump back to
         transparent and fade again. */
      var pending = [];
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) reveal(entry.target);
        });
      }, { rootMargin: '0px 0px 12% 0px', threshold: 0.01 });

      var reveal = function (node) {
        if (node.classList.contains('reveal-in')) return;
        node.classList.add('reveal-in');
        revealObserver.unobserve(node);
        var at = pending.indexOf(node);
        if (at !== -1) pending.splice(at, 1);
      };

      /* A fast flick can carry a block past the pre-trigger line between
         frames, so the observer never reports it; without this sweep it would
         stay held at opacity 0 until the reader scrolled back up. Any pending
         block that has reached the viewport (or been passed) is revealed. */
      var sweepQueued = false;
      var sweep = function () {
        sweepQueued = false;
        for (var i = pending.length - 1; i >= 0; i--) {
          var node = pending[i];
          if (!node.isConnected) {
            pending.splice(i, 1);
            continue;
          }
          if (node.closest && node.closest('details:not([open])')) continue;
          var rect = node.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.12 || rect.bottom < 0) reveal(node);
        }
      };
      var onSweep = function () {
        if (sweepQueued) return;
        sweepQueued = true;
        window.requestAnimationFrame(sweep);
      };
      window.addEventListener('scroll', onSweep, { passive: true });
      window.addEventListener('resize', onSweep, { passive: true });

      Array.prototype.forEach.call(revealTargets, function (node) {
        /* Content inside a closed pull-down has no box on screen yet; it joins
           the reveal when the chapter opens. Everything else already on
           screen at load stays still: the first view is complete immediately,
           and only content the reader scrolls to fades in. */
        var inClosedDetails = node.closest && node.closest('details:not([open])');
        if (!inClosedDetails && node.getBoundingClientRect().top < window.innerHeight) return;

        /* A group arrives as one eased run: each revealed sibling is delayed
           by its place in the run, capped so a long list does not crawl. */
        var earlier = 0;
        var previous = node.previousElementSibling;
        while (previous) {
          if (previous.classList.contains('reveal-target')) earlier += 1;
          previous = previous.previousElementSibling;
        }
        node.classList.add('reveal-target');
        pending.push(node);
        if (earlier) {
          node.style.setProperty('--reveal-delay', Math.min(earlier, 5) * 45 + 'ms');
        }
        revealObserver.observe(node);
      });
    }
  }

  /* Notes panel: a native modal dialog supplies background inertness, focus confinement, Escape and focus return. */
  var panel = document.getElementById('notes-panel');
  var lastFocus = null;
  var closeButton = panel ? panel.querySelector('[data-notes-close]') : null;

  function openNotes(id) {
    if (!panel) return;
    lastFocus = document.activeElement;
    if (!panel.open) {
      if (typeof panel.showModal === 'function') panel.showModal();
      else panel.setAttribute('open', '');
    }
    if (closeButton) closeButton.focus();
    setNotesEdges();
    if (id) {
      var target = document.getElementById(id);
      if (target) {
        window.setTimeout(function () {
          target.scrollIntoView({ block: 'center', behavior: motionBehavior() });
          setNotesEdges();
          target.classList.add('is-highlighted');
          window.setTimeout(function () { target.classList.remove('is-highlighted'); }, 2200);
        }, 220);
      }
    }
  }

  function restoreNotesFocus() {
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    lastFocus = null;
  }

  function closeNotes() {
    if (!panel || !panel.open) return;
    if (typeof panel.close === 'function') panel.close();
    else panel.removeAttribute('open');
    restoreNotesFocus();
  }

  /* The sources list is longer than any window: thirty-two entries against
     roughly eight hundred pixels. The scrollbar in this browser is an overlay
     that fades out, so the drawer gives no sign that it continues past the
     fold, and a reader can reasonably conclude the rest are simply absent.
     The panel carries a class while there is more to reach, and fades the list
     at the edge it continues past. Nothing is added to the page; the class is
     only a state. */
  var notesList = panel ? panel.querySelector('.notes-list') : null;

  function setNotesEdges() {
    if (!notesList) return;
    panel.classList.toggle('has-more-below', notesList.scrollTop + notesList.clientHeight < notesList.scrollHeight - 2);
  }

  if (panel) {
    panel.addEventListener('close', restoreNotesFocus);
    panel.addEventListener('click', function (event) {
      if (event.target === panel) closeNotes();
    });
  }

  if (notesList) {
    notesList.addEventListener('scroll', setNotesEdges, { passive: true });
    window.addEventListener('resize', setNotesEdges);
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(setNotesEdges).observe(notesList);
    }
  }


  function setToolStatus(button, message) {
    var scope = button.parentElement;
    var status = null;
    while (scope && scope !== document.body) {
      status = scope.querySelector('.result-tool-status');
      if (status) break;
      scope = scope.parentElement;
    }
    if (status) status.textContent = message;
  }

  function copyResultText(text, button) {
    var fallback = function () {
      var area = document.createElement('textarea');
      area.className = 'clipboard-fallback';
      area.value = text;
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
      document.body.removeChild(area);
      setToolStatus(button, ok ? 'Copied.' : 'Could not copy automatically. Select the questions and copy them.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        setToolStatus(button, 'Copied.');
      }).catch(fallback);
    } else {
      fallback();
    }
  }

  document.addEventListener('click', function (event) {
    var copy = event.target.closest('[data-result-copy]');
    var email = event.target.closest('[data-result-email]');
    if (!copy && !email) return;    var button = copy || email;
    var scope = button.closest('.quiz-results, .in-college-result, .faculty-result, .leaders-results, .policymakers-results, .counselors-result');
    var source = scope ? scope.querySelector('.result-copy-source') : null;
    if (!source) return;
    var text = source.textContent.trim();
    if (!text) return;
    if (copy) {
      copyResultText(text, button);
      return;
    }
    window.location.href = 'mailto:?subject=' + encodeURIComponent('My questions from What College Is Really For') +
      '&body=' + encodeURIComponent(text);
  });

  /* Share my result: copies a link that reopens the page with the same result showing,
     without the reader's individual answers. The result is stored on this device under
     the page's result key; the link carries only the result name, and on arrival the page
     rebuilds that result from its own data. */
  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-result-share]');
    if (!button) return;
    var key = button.getAttribute('data-result-share-key');
    if (!key) return;
    var slug = null;
    try {
      var raw = window.localStorage ? window.localStorage.getItem(key) : null;
      var saved = raw ? JSON.parse(raw) : null;
      if (saved && Array.isArray(saved.results)) {
        slug = saved.results.join('|') || null;
      } else {
        slug = saved ? (saved.outcome || saved.result || null) : null;
      }
    } catch (error) {
      slug = null;
    }
    var status = button.parentNode ? button.parentNode.querySelector('.result-tool-status') : null;
    if (!slug) {
      if (status) status.textContent = 'Take the quiz once, then this link will reopen your result.';
      return;
    }
    var link = String(window.location.href).split('#')[0] + '#result=' + encodeURIComponent(slug);
    var done = function (copied) {
      if (status) {
        status.textContent = copied
          ? 'Link copied. It reopens this result without your answers.'
          : 'Copy this link: ' + link;
      }
    };
    try {
      window.history.replaceState(null, '', link);
    } catch (error) {
      // The link is still offered for this page view.
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(function () { done(true); }, function () { done(false); });
    } else {
      var area = document.createElement('textarea');
      area.value = link;
      document.body.appendChild(area);
      area.select();
      var copied = false;
      try { copied = document.execCommand('copy'); } catch (copyError) { copied = false; }
      document.body.removeChild(area);
      done(copied);
    }
  });

  var advancingChoice = null;

  document.addEventListener('click', function (event) {
    if (event.detail === 0) return;
    var choice = event.target.closest('.quiz-choice');
    if (!choice || choice.querySelector('input[type="checkbox"]')) return;
    var form = choice.closest('form.quiz-form');
    if (!form) return;
    var submit = form.querySelector('button[type="submit"]');
    if (!submit) return;
    if (advancingChoice === choice) return;
    advancingChoice = choice;
    window.setTimeout(function () {
      advancingChoice = null;
      if (!submit.disabled && document.documentElement.contains(submit)) submit.click();
    }, 180);
  });

  /* Chapter pull-downs: a link into a closed chapter (the contents list, a
     margin-outline link, or a shared URL with a hash) opens the chapter that
     holds the target before the browser scrolls to it. Without this, a link
     to a heading would land on a closed bar and appear to do nothing. */
  function openChaptersFor(target) {
    var node = target;
    while (node && node !== document.body) {
      if (node.tagName === 'DETAILS' && node.classList.contains('chapter')) node.open = true;
      node = node.parentElement;
    }
  }

  function openChaptersForHash() {
    var id = window.location.hash ? window.location.hash.slice(1) : '';
    if (!id) return;
    try { id = decodeURIComponent(id); } catch (error) { /* keep the raw value */ }
    var target = document.getElementById(id);
    if (target) openChaptersFor(target);
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var id = link.getAttribute('href').slice(1);
    if (!id) return;
    try { id = decodeURIComponent(id); } catch (error) { /* keep the raw value */ }
    var target = document.getElementById(id);
    if (target) openChaptersFor(target);
  }, true);

  window.addEventListener('hashchange', openChaptersForHash);
  openChaptersForHash();

  /* Print shows the whole document, so every chapter opens for the print
     preview and folds back afterwards. */
  var chapters = Array.prototype.slice.call(document.querySelectorAll('details.chapter'));
  var openedForPrint = [];
  window.addEventListener('beforeprint', function () {
    openedForPrint = chapters.filter(function (chapter) { return !chapter.open; });
    openedForPrint.forEach(function (chapter) { chapter.open = true; });
  });
  window.addEventListener('afterprint', function () {
    openedForPrint.forEach(function (chapter) { chapter.open = false; });
    openedForPrint = [];
  });

  var mobileDisclosures = document.querySelectorAll('[data-mobile-close]');
  if (mobileDisclosures.length) {
    var mobileQuery = window.matchMedia('(max-width: 760px)');
    var syncMobileDisclosures = function () {
      Array.prototype.forEach.call(mobileDisclosures, function (details) {
        details.open = !mobileQuery.matches;
      });
    };
    syncMobileDisclosures();
    if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncMobileDisclosures);
    else if (mobileQuery.addListener) mobileQuery.addListener(syncMobileDisclosures);
  }

  /* Revision 6 tabs. One component for In College and Faculty: WAI-ARIA tabs
     on a laptop, stacked sections on a phone, all panels in order without
     JavaScript. A page script can move a panel to the front and mark it. */
  var tabGroups = document.querySelectorAll('[data-tabs]');
  var tabSelectors = new Map();

  Array.prototype.forEach.call(tabGroups, function (group) {
    var list = group.querySelector('[role="tablist"]');
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });

    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus && tabs[index]) tabs[index].focus();
    }

    select(0, false);
    tabSelectors.set(group, select);

    /* Below 760 pixels the panels stack in order, so every one shows. The site
       rule [hidden] { display: none !important } means the attribute has to come
       off, not be overridden in CSS. */
    var phoneQuery = window.matchMedia('(max-width: 760px)');
    var syncPhone = function () {
      if (phoneQuery.matches) {
        panels.forEach(function (panel) { if (panel) panel.hidden = false; });
      } else {
        select(0, false);
      }
    };
    syncPhone();
    if (phoneQuery.addEventListener) phoneQuery.addEventListener('change', syncPhone);
    else if (phoneQuery.addListener) phoneQuery.addListener(syncPhone);

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        select(next, true);
      });
    });
  });

  window.WCIRF_UI = window.WCIRF_UI || {};

  /* The note that sits below every quiz result. The text is fixed by the shared
     elements, so it lives here once rather than in each quiz script. */
  window.WCIRF_UI.readingNote = function () {
    return '<details class="pullout"><summary>How to read these numbers</summary><div class="pullout-body">' +
      '<p>A figure such as &ldquo;24% more likely&rdquo; compares two groups. If 57% of one group reports a higher income against 46% of another, the first group&rsquo;s rate is 24% higher than the second (57% divided by 46%). Statisticians call this the incident risk ratio, and the increase expressed as a percentage is the percent relative effect. The purpose of this statistic is not to predict how often an outcome will happen (if you do X, then Y will happen Z percent of the time) but to identify the experiences that make an outcome more likely. The bigger the number, the more substantial the effect. Think of it like a bet: if you were told that doing something in particular made you 24% more likely to win, would you do it? All reported effects are statistically significant. The study interviewed people once and asked them to look back, so it shows an association between experiences and outcomes, not proof of cause. However, extensive research by others supports the importance of these experiences, from neuroscience (as reported in the book) to the other studies cited on this site. <a href="the-research.html">Read how the study was done</a>.</p>' +
      '</div></details>' +
      '<p>This study compared graduates who had more or less of each college experience, at every kind of college; it did not compare kinds of colleges. The results held for graduates of all types of colleges, big and small, private and public, prestigious and not, liberal arts and not. The result shows a few findings; <a href="what-matters.html">What Matters in College</a> shows them all, and The Research page explains more.</p>';
  };

  /* Move the tab with this key to the front, say it is the reader's next move,
     and show it. Called by a quiz script after a result. */
  window.WCIRF_UI.showTab = function (key, mark) {
    var tab = document.querySelector('[role="tab"][data-tab-key="' + key + '"]');
    if (!tab || !tab.parentNode) return;
    var group = tab.closest('[data-tabs]');
    var list = tab.parentNode;
    list.insertBefore(tab, list.firstChild);
    var panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (panel && panel.parentNode) {
      var first = panel.parentNode.querySelector('[role="tabpanel"]');
      if (first) panel.parentNode.insertBefore(panel, first);
    }
    if (mark && !tab.querySelector('.tab-next')) {
      var badge = document.createElement('span');
      badge.className = 'tab-next';
      badge.textContent = 'Your next move';
      tab.appendChild(badge);
    }
    if (group && tabSelectors.has(group)) tabSelectors.get(group)(0, false);
  };

  /* Cite the book: copy the citation paragraph above the button. */
  document.querySelectorAll('[data-copy-citation]').forEach(function (button) {
    button.addEventListener('click', function () {
      var section = button.closest('section') || document;
      var source = section.querySelector('#cite-the-book p') || button.closest('p').previousElementSibling;
      var status = button.parentNode.querySelector('.result-tool-status');
      var citation = source ? source.textContent.replace(/\s+/g, ' ').trim() : '';
      var done = function (ok) {
        if (status) status.textContent = ok ? 'Citation copied.' : 'Copy this citation: ' + citation;
      };
      if (!citation) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(citation).then(function () { done(true); }).catch(function () { done(false); });
      } else {
        done(false);
      }
    });
  });

  /* The chart's numbers as a table, opened from the "Show as a table" link. */
  document.querySelectorAll('[data-chart-table]').forEach(function (link) {
    var table = document.getElementById('chart-table');
    if (!table) return;
    table.hidden = true;
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var opening = table.hidden;
      table.hidden = !opening;
      link.setAttribute('aria-expanded', String(opening));
      link.textContent = opening ? 'Hide the table' : 'Show as a table';
      if (opening) {
        var heading = table.querySelector('caption');
        if (heading) heading.focus();
      }
    });
  });

  /* Delegated so source notes injected after the quiz runs (result text,
     "Other research agrees" pullouts, counselor notes) open the sources
     panel too. Static links keep working, and dynamically rendered ones
     are covered without rebinding. */
  document.addEventListener('click', function (event) {
    var openButton = event.target && event.target.closest ? event.target.closest('[data-notes-open]') : null;
    if (openButton) {
      event.preventDefault();
      openNotes(openButton.getAttribute('data-note-target'));
      return;
    }
    var noteLink = event.target && event.target.closest ? event.target.closest('[data-note]') : null;
    if (noteLink) {
      event.preventDefault();
      openNotes(noteLink.getAttribute('data-note'));
    }
  });

  if (closeButton) closeButton.addEventListener('click', closeNotes);

  // Fallback only: native <dialog> closes on Escape through its cancel event.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && panel && panel.open) closeNotes();
  });
})();
