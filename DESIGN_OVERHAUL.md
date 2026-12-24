# Design overhaul plan — What College Is Really For

Status: **design pass shipped**. The foundation and the site-wide visual layer are in `src/styles/tokens.css` and `src/styles/overhaul.css`; captures are in `artifacts/design/redesign/` and the measured result is in `artifacts/design/style-audit-redesign.json`. Nothing here changes page text; every workstream is CSS, markup wrappers and images only. `_kit/pages/*.md` stays the copy of record and `_kit/checks/check-text.js` must stay at 100% after every workstream.

### What shipped in this pass

One visual identity across every tab: an ink-navy masthead and chapter-opener band (home, all seven audience pages, the guides, About, Privacy and 404), warm paper reading surfaces, gold as the single accent, reworked audience cards, study and outcome strips, quiz shell and answer states, sidebar cards, table headers, tool form controls and the footer. The floating page index is now a paper card so it stays legible over a dark band, and the reading-progress thread sits on the masthead foot instead of the window edge.

Measured after the pass (1440px, all 18 public pages; see `artifacts/design/style-audit-redesign.json`):

| Rule | Before the overhaul | After |
| --- | --- | --- |
| Text below the 13px caption step | 9.33–12.64px read as small print on every page | none; smallest 13px |
| Body/measure | 143- and 116-character lines on three audience pages | 52–86 characters |
| Distinct type sizes | 14–23 per page | 12–19 per page |
| Body contrast | 11.6:1 | 13.7:1 |
| Cards and edges | 10 radii, 6 shadows, hairline #e2e8f0 | 4-step radius, one lift, readable borders |

Layout and text checks stay authoritative: `check-layout.js` still requires the first quiz answer to end by 900px on a laptop, which is why the audience bands keep a tight 1.1–1.4rem top padding.

---

## 1. Why the site reads as unfinished

This is not an opinion. It is measured on the built site at 1440px, with captures in `artifacts/design/baseline/` and numbers in `artifacts/design/style-audit-before.json`.

| Symptom | Measurement | What it produces on screen |
| --- | --- | --- |
| Type scale is a continuum, not a scale | 14–23 distinct font sizes per page | Nothing looks deliberately bigger than anything else; hierarchy comes from luck |
| Common text far below 16px | 9.33px, 10.56px, 11.2px, 12px, 12.64px on every one of 18 pages | Captions, table cells, labels and metadata read as "small print"; the page feels like a printout |
| Line length uncontrolled | 116, 143 and 143 characters on Counselors, In College and Parents; 86–94 on the long reads | Long lines make the eye lose the line return; the page feels like a wall |
| Three generations of stylesheets stacked | `pages.css` 2,842 lines, `refine.css` 3,260, `visual.css` 1,897, total 14,256 lines | Later layers override earlier ones with hard-coded values, so tokens do not actually control the page |
| Decoration inventory is unbounded | 10 border radii, 6 shadow variants, 15 text colours per page | Cards, pills and callouts do not read as one family |
| Hairline borders carry the structure | `--border` #e2e8f0 on parchment = **1.20:1** | Card edges nearly disappear, so cards read as loose text instead of objects |
| Section rhythm is ad hoc | Section paddings differ page to page; header 69px vs `scroll-padding-top: 96px` | Anchor jumps land in the wrong place; pages feel hand-assembled |
| Tables are spreadsheets | 148 nodes at 11.2px on the scorecard; 12px data cells | The tool that should feel most useful feels least designed |

Captured baseline: `artifacts/design/baseline/` — 16 pages × desktop and phone, full page.

Reproduce at any time:

```
python3 -m http.server 8000
node artifacts/design/style-audit.js --json artifacts/design/style-audit-before.json
node artifacts/design/capture.js --out artifacts/design/baseline --tag baseline
```

---

## 2. What the research says (and what we take from it)

| Source | Finding we adopt |
| --- | --- |
| [USWDS typography](https://designsystem.digital.gov/components/typography) | Body text at least 16px; most running text between 45 and 90 characters per line; ~66 characters is the target for long text |
| [HarvardSites typographic scale](https://designsystem.harvardsites.harvard.edu/news/2025/05/typographic-scale) | No text below 1rem except captions and legal; legibility driven by x-height |
| [UW–Madison design principles](https://uwtheme.brand.wisc.edu/guides/design-principles) | *"Text uses a small set of deliberate font sizes and weights, not many competing ones"*; emphasis saved for the few things that matter; *"Cards hold a few lines of content, not mini-pages"*; separators used sparingly |
| [Modular scale guidance](https://font-inspector.com/guides/build-a-typography-scale) | 1.2 for content-heavy UI, 1.25 for editorial; 6–8 named steps total; use `rem`, not `px` |
| [Fluid type guidance](https://css.dev/learn/fluid-type) | Every `clamp()` needs a `rem` component so browser zoom still works (WCAG 1.4.4); max ≤ 2.5× min |
| [css-tricks: fluid type and spacing](https://css-tricks.com/consistent-fluidly-scaling-type-and-spacing) | One shared scale drives type *and* space, so the whole page breathes together |
| [NN/g visual hierarchy](https://nngroup.com/articles/visual-hierarchy-ux-definition/) | Emphasis is relative: if nine things are bold, none of them are |
| [UKRI web design guidance](https://www.ukri.org/councils/esrc/impact-toolkit-for-economic-and-social-sciences/how-to-develop-and-maintain-a-website/designing-a-website) | Subtle, coordinated colour; plenty of white space; solid backgrounds; no decorative motion |

Contrast measured on the current palette: body text is already good (10.4:1 ink, 5.4:1 muted, 5.0:1 gold-dark on parchment). **Colour is not the problem; scale, spacing, edges and rhythm are.**

---

## 3. Design direction: "the research institute"

The site sells evidence. It should look like a serious published report that a design studio finished — closer to Pew Research, MIT Press and a university brand system than to a startup landing page.

**Character:** quiet authority. Generous white space. One accent, used rarely. Serif for the argument, sans for the interface. Data presented as the hero, not as an ornament.

Five rules that settle most decisions:

1. **One scale, seven steps.** Every size on the site comes from `--text-*`. Nothing else is allowed.
2. **Nothing below 16px that a reader must read.** Table data may go to 14px, captions to 13px, and nothing else.
3. **66 characters is the reading measure.** Long-form text is capped at `68ch`; wide pages keep wide *grids*, not wide *paragraphs*.
4. **Cards are objects.** Surface + border at ~1.5:1 + one soft shadow; two elevations only (rest and raised). No card inside a card.
5. **Accent is a signal, not decoration.** Gold marks the current item, the key number and the primary action. Everywhere else: ink, navy, paper.

---

## 4. Foundation spec (workstream A, everything depends on it)

### 4.1 Type scale

Seven steps, 1.25 ratio on desktop and 1.2 on phones, each with a `rem` component so zoom keeps working.

```css
--text-xs:  clamp(0.8125rem, 0.79rem + 0.11vw, 0.875rem);   /* 13 → 14  captions, labels, notes */
--text-sm:  clamp(0.875rem,  0.85rem + 0.14vw, 0.9375rem);  /* 14 → 15  table data, meta, buttons */
--text-base:clamp(1rem,     0.97rem + 0.16vw, 1.0625rem);   /* 16 → 17  body */
--text-md:  clamp(1.0625rem,1.01rem + 0.28vw, 1.1875rem);   /* 17 → 19  lede, quiz questions */
--text-lg:  clamp(1.25rem,  1.16rem + 0.42vw, 1.4375rem);   /* 20 → 23  h3, card titles */
--text-xl:  clamp(1.5rem,   1.33rem + 0.75vw, 1.8125rem);   /* 24 → 29  h2 */
--text-2xl: clamp(1.875rem, 1.56rem + 1.4vw,  2.5rem);      /* 30 → 40  h1 */
--text-3xl: clamp(2.25rem,  1.68rem + 2.5vw,  3.25rem);     /* 36 → 52  home hero only */
```

Mapping: `h1 → 2xl` (home hero `3xl`), `h2 → xl`, `h3 → lg`, `h4 → md`, body `base`, `.lede → md`, `.section-label → xs` with 0.09em tracking, buttons `sm`, table cells `sm`, footnotes/notes `xs`.

### 4.2 Space scale (8pt)

```css
--space-1: 0.25rem; --space-2: 0.5rem;  --space-3: 0.75rem; --space-4: 1rem;
--space-5: 1.5rem;  --space-6: 2rem;    --space-7: 2.5rem;  --space-8: 3rem;
--space-9: 4rem;    --space-10: 5rem;   --space-11: 6rem;   --space-12: 7.5rem;
--section-y: clamp(2.75rem, 5vw, 4.5rem);      /* every section top/bottom */
--stack-sm: var(--space-2); --stack: var(--space-4); --stack-lg: var(--space-6);
```

Old `--s-1 … --s-10` stay as aliases during migration, then are deleted.

### 4.3 Colour (refined, same family)

Keep navy and gold; remove near-duplicates. Add one accent tint and one hairline that is actually visible.

```css
--navy-900:#10233c; --navy:#1b365d; --navy-700:#24476f; --navy-500:#3a5b82;
--ink:#1f2d3d; --muted:#55677a; --faint:#6b7c8f;
--paper:#fbfaf7; --surface:#ffffff; --surface-alt:#f4f6f9;
--line:#d8dee6;          /* hairline: ~1.5:1, visible at 1px */
--line-strong:#8d9aab;   /* interactive edges: 3.1:1 */
--gold:#c9a227; --gold-ink:#7a5f10; --gold-pale:#fbf5e3;
```

Retire: `--navy-soft`, `--navy-light`, `--border`, `--border-strong`, `--parchment`, `--gold-dark` (aliased for one release, then removed).

### 4.4 Shape and elevation

```css
--radius-xs:4px; --radius-sm:8px; --radius:12px; --radius-pill:999px;
--shadow-xs:0 1px 2px rgba(16,35,60,.06);
--shadow-sm:0 1px 3px rgba(16,35,60,.07), 0 6px 16px -10px rgba(16,35,60,.20);
--shadow-lg:0 24px 48px -24px rgba(16,35,60,.30);
--ease:160ms cubic-bezier(.2,.7,.3,1);
```

Radii allowed: 4 (inputs, chips), 8 (buttons, tables), 12 (cards, panels), pill (status only). Shadows allowed: xs, sm, lg — nothing else.

### 4.5 Layout

```css
--container:1160px; --reading:68ch; --wide:1000px; --sidebar:300px;
--gutter:clamp(1.25rem, 4vw, 2.5rem);
```

`scroll-padding-top: var(--header-h)` with `--header-h: 72px`, and the header must actually measure 72px.

---

## 5. Component catalogue

Each row is a contract: current fault → target → test.

| Component | Current fault | Target | Test |
| --- | --- | --- | --- |
| Header / nav | 69px tall, no elevation change on scroll, cramped links | 72px, single hairline, current page marked by a 2px gold underline, 44px hit targets, sticky with shadow after 40px scroll | Capture at 390/768/1440; keyboard tab shows all links; no overlap with `scroll-padding` |
| Home hero | h1 at 65.6px, lede measure 38 chars, cards float without weight | `--text-3xl` capped at 52px, `68ch` lede, 2-column grid 7/5, stat strip aligned to the same baseline | Measure 45–90 chars; hero height ≤ 1.1 viewport at 1440×900 |
| Audience card | 7 pale cards, gold label, tiny "Start the 2-minute quiz" links | One card family: icon 40px, title `lg`, one-line promise `sm`, gold-tinted footer action with arrow; hover raises to `--shadow-sm` and shifts the arrow 2px | All 7 cards equal height; focus ring visible; tap target ≥ 44px |
| Section header | h2 at 36.8px with inconsistent eyebrow spacing | Eyebrow (`xs`, tracked) + h2 (`xl`) + optional lede (`md`, 68ch), 8–12px apart, 40px to content | Spacing identical on all 14 pages (measure in the audit) |
| Stat strip | Numbers and labels same weight, cramped | Number `2xl` navy, label `xs` muted uppercase, hairline dividers | 4 stats align on one baseline at 768px |
| Callout / finding | Border-left gold on pale, no icon, no label | Paper card, 3px gold left rule, `FINDING` eyebrow, body `base` max 68ch | Contrast ≥ 4.5:1 for all text |
| Pull quote | Lora italic at body size | `lg` italic, 2px gold rule above, attribution `sm` | Quote is visually distinct from body but not larger than h2 |
| Data table | 11.2px cells, tight padding, no rhythm | Header `sm` uppercase on `--surface-alt`, cells `sm` with 12px/16px padding, zebra rows, numeric column right-aligned, sticky header on long tables | No cell text < 14px; horizontal scroll only on phone with a fade edge |
| Tabs | Underline tabs inconsistent with pills elsewhere | One tab component: 44px, 8px radius, active = navy fill + white text | Active state contrast ≥ 4.5:1 |
| Contents list | Plain link list | Two-column on desktop, 1 on phone; active section marked with gold dot | Keyboard reachable; `aria-current` on scroll |
| Quiz shell | Card with uneven internal spacing | Question `md`, options as 44px rows with 1px border, selected = navy border + pale fill; progress as 5px track | Options never shift height on select |
| Result card | Dense paragraph stack | Result title `xl`, one-line lead `md`, three labelled advice blocks, actions as a row of `btn-sm` | Max 68ch; print view keeps the result only |
| Tool form | Fields at 12.6px labels | Labels `sm` semibold, inputs 44px, focus ring gold, help text `xs` | Every field labelled (already enforced); no input below 16px text |
| Notes panel | Slide-over, list of numbers | 480px panel, `xl` title, numbered entries `sm` with 68ch, close button 44px | Escape closes; focus trapped |
| Footer | Eight link columns, small text | Four columns, `sm` links, `xs` legal, 48px of air above | All links reachable; no text below 13px |
| Buttons | Three variants, inconsistent height and radius | Primary navy, secondary outline `--line-strong`, ghost gold; all 44px (36px small), 8px radius, one shadow level | Contrast and 44px target checks |
| Figures / charts | Chart at small type, table toggle unstyled | Figure caption `sm` + source `xs`; table toggle as ghost button; bars with 3px radius | Caption and source always present |
| Print | Print CSS per page | One shared print sheet: hide chrome, keep result/table, `@page` margin 18mm | Print the scorecard and one long read to PDF |

---

## 6. Page matrix

| Page | Workstream | Main moves |
| --- | --- | --- |
| Home | C | Hero, 7 audience cards, stat strip, navy evidence band, good-life grid, book block |
| Choosing a College | D | Hero, quiz shell, sidebar, two-column reading, long-text measure, scorecard CTA |
| In College | D | Five moves as a numbered vertical rhythm, hard-truth cards, plan CTA |
| Parents | E | Cost and check blocks as cards, phone disclosures, checklist CTA |
| Counselors | E | Kit download panel, quiz shell, glossary disclosures, table set |
| Faculty | F | Practice cards, audit items, variant sets, workshop kit |
| College Leaders | F | Mission table, 8-row checklist, two quotations, survey lists |
| Policymakers | F | Findings, Washington blocks, brief table, generator CTA |
| Understanding College | G | 7 quotations, 5 misconceptions, 5 questions, timeline |
| What Matters | G | Big-picture chart, 6 outcome sections, data tables |
| The Research | G | 5 findings, bar figures, method tables, citation block |
| About / Privacy / Foundation | I | Portrait, milestones, fact box, legal typography |
| Five tool pages | H | Scorecard table, forms, print sheets, result panels |
| Header, footer, notes, quiz, buttons, tables | B | Shared chrome and components |

---

## 7. Workstreams (the swarm)

Ten streams. A is a hard dependency; B–I run in parallel after A freezes the tokens; J closes.

| # | Stream | Owns (write) | Never touches | Deliverable | Definition of done |
| --- | --- | --- | --- | --- | --- |
| A | Foundation | `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/components.css` (tokens + primitives only), `build.js` (CSS order) | Any `src/pages/**`, any page CSS | New tokens, type/space mapping, button + card + table + section primitives | `style-audit.js` shows ≤ 8 sizes per page, nothing < 14px, measure 45–90; check-text 100% |
| B | Chrome | `src/partials/header.html`, `src/partials/footer.html`, `src/styles/layout.css`, notes panel block in `components.css` | Page CSS | Header, nav, footer, notes panel, skip link | Keyboard pass; sticky offset matches `--header-h`; captures at 3 widths |
| C | Home | `src/pages/home.html`, `src/styles/pages.css` (`.home-*` only) | Other page CSS | Hero, audience cards, stats, evidence band, book block | 7 equal cards; hero ≤ 1.1 viewport; capture diff |
| D | Choosing + In College | `src/pages/choosing*.html`, `src/pages/in-college.html`, `src/styles/pages.css` (`.choosing-*`, `.in-college-*`), `src/scripts/choosing.js` (markup only) | Tokens | Quiz shell, sidebar, reading measure, five-move rhythm | Measure 45–90 on both; quiz still scores; captures |
| E | Parents + Counselors | their pages + `.parents-*`, `.counselors-*` blocks | Tokens | Card blocks, disclosures, kit panel, glossary | All disclosures keyboard-operable; captures |
| F | Faculty + Leaders + Policymakers | their pages + their CSS blocks | Tokens | Practice cards, mission table, checklist, findings | Table type ≥ 14px; captures |
| G | Long reads | Understanding, What Matters, Research pages + CSS | Tokens | Reading column, charts, figure captions, tables | Measure 45–90; chart legible on phone; captures |
| H | Tools | `src/pages/tools/**`, `src/styles/tools.css`, `src/scripts/tools.js` (markup) | Tokens | Table density, form fields, result panels, print | Scorecard readable at 14px+; print to PDF keeps table |
| I | About / Privacy / Foundation | their pages + CSS | Tokens | Portrait, milestones, fact box, legal text | Captures; no text < 14px |
| J | QA and close | `artifacts/design/*`, `artifacts/run-all-checks.js`, docs | Feature CSS | Capture set, style audit gate, print pass, a11y pass, dead-CSS deletion | Full suite green; before/after pack for Rick |

### Rules that let ten agents work without collisions

1. **A merges first and freezes `tokens.css`.** After that, only J may edit it.
2. **One owner per CSS file block.** Page CSS is divided by selector prefix; a stream appends its own block at the end of its file and never edits another block.
3. **`src/pages/**` is per-stream.** No stream edits another stream's page.
4. **No new global selectors.** Everything a stream adds is scoped by page class or component class from the catalogue.
5. **Rebuild and verify before every commit:** `node build.js && node _kit/checks/check-text.js && node _kit/checks/check-layout.js`. Text checks must stay at 100%; a stream that changes wording has failed.
6. **Attach captures.** Each stream commits its three-width captures into `artifacts/design/<stream>/`.
7. **Report in the same shape:** what changed, before/after numbers from `style-audit.js`, captures, anything deferred.

### Suggested launch order

```
A  foundation            (blocking, ~1 session)
├── B chrome
├── C home
├── D choosing + in college
├── E parents + counselors
├── F faculty + leaders + policymakers
├── G long reads
├── H tools
└── I about / privacy / foundation
        └── J QA, print, deletion of dead CSS
```

---

## 8. Gate for every workstream

| Gate | Command | Pass condition |
| --- | --- | --- |
| Copy of record | `node _kit/checks/check-text.js` | "All pages match the page files." |
| Layout rules | `node _kit/checks/check-layout.js` | "All layout checks pass." |
| Design rules | `node artifacts/design/style-audit.js` | No rule broken |
| Suite | `node artifacts/run-all-checks.js` | 0 failed |
| Captures | `node artifacts/design/capture.js --out artifacts/design/<stream> --tag <stream>` | 3 widths × owned pages, no overflow |
| Print | Print one long read and the scorecard to PDF | Nothing clipped, table intact |

---

## 9. Decisions needed from Rick

1. **How far from the current palette may we go?** The plan keeps navy/gold and refines the tints. A full brand refresh (warmer paper, deeper green accent) is possible but is a different conversation.
2. **Photography.** The About page has one portrait and the book cover; the rest is typographic. Do we commission photography, or stay deliberately typographic?
3. **Typefaces.** Lora + Inter are already self-hosted. Staying with them keeps the site fast and costs nothing; a serif with more contrast (e.g. a display cut) would sharpen the editorial voice.
4. **Home page promise.** The hero currently asks "What kind of college education lasts a lifetime?" — the plan keeps it and makes it the largest thing on the site. Confirm that is still the right front door.

---

## 10. Pilot results

The first slice of workstream A is in: new tokens in `tokens.css` and a single migration layer, `src/styles/overhaul.css`, loaded last by `build.js`. It sets the seven-step type scale, the reading measure, visible hairlines, one card recipe, one button recipe, table density and the audience-hero rhythm. Nothing in it moves layout or touches markup.

Measured with `node artifacts/design/style-audit.js` (full reports in `artifacts/design/style-audit-before.json` and `-after.json`):

| Page | Distinct sizes | Smallest common text | Reading measure | Radii |
| --- | --- | --- | --- | --- |
| Home | 23 → 17 | 10.6px → 13.1px | 38 → 38 ch | 10 → 10 |
| Choosing | 18 → 14 | 9.3px → 13.4px | 84 → 84 ch | 7 → 6 |
| In College | 18 → 15 | 12.6px → 13.1px | **143 → 83 ch** | 8 → 7 |
| Parents | 18 → 14 | 12.0px → 13.1px | **143 → 83 ch** | 7 → 6 |
| Counselors | 18 → 14 | 12.6px → 13.4px | **116 → 83 ch** | 7 → 6 |
| Faculty | 18 → 15 | 12.6px → 13.1px | **116 → 83 ch** | 8 → 7 |
| College Leaders | 18 → 14 | 12.0px → 13.1px | **116 → 83 ch** | 7 → 6 |
| Policymakers | 18 → 14 | 12.6px → 13.1px | **116 → 83 ch** | 7 → 6 |
| Understanding | 17 → 13 | 9.3px → 13.1px | 58 → 58 ch | 7 → 5 |
| What Matters | 17 → 13 | 9.3px → 13.4px | 71 → 71 ch | 6 → 5 |
| The Research | 19 → 14 | 9.3px → 13.1px | 58 → 58 ch | 7 → 5 |
| About | 13 → 11 | 12.6px → 13.1px | 94 → 83 ch | 5 → 4 |
| Privacy | 13 → 11 | 12.6px → 13.4px | 94 → 83 ch | 5 → 4 |
| Scorecard | 18 → 12 | 11.2px → 13.1px | 81 → 81 ch | 6 → 6 |
| One-semester plan | 14 → 12 | 12.6px → 13.1px | 86 → 86 ch | 5 → 4 |
| Course self-audit | 18 → 13 | 12.6px → 13.4px | 86 → 86 ch | 6 → 5 |
| Leaders checklist | 14 → 12 | 12.6px → 13.4px | 86 → 86 ch | 5 → 4 |
| Policy brief | 19 → 14 | 12.6px → 13.1px | 86 → 86 ch | 6 → 5 |

Totals: distinct type sizes across the site **311 → 242**; every page now sits above the 13px caption floor; no body text below 16px; nothing wider than 90 characters per line. Contact ratio unchanged and passing (body text 11.6:1).

Captures: `artifacts/design/pilot/` (three widths, seven representative pages, `heights-after.json`), against `artifacts/design/baseline/` for the same pages.

Checks after the pilot: `_kit/checks/check-text.js` **all pages match**, `_kit/checks/check-layout.js` **all layout checks pass**, `artifacts/run-all-checks.js` **0 failed**, `style-audit.js` **passes**, 19 pages × 2 widths with **no console errors and no horizontal overflow**.

Known cosmetic leftovers inside the pilot scope: Home still has 10 radii and 17 sizes because its page sheet sets its own figures and pills; Choosing's hero and reading column are unchanged in structure, which is workstream D's job. These are the first items each stream inherits.

---

## 11. Movement pass (13 December 2026)

A single motion layer, `src/styles/motion.css`, loaded after `overhaul.css`, plus a wider reveal list in `src/scripts/ui.js`. It adds movement only: no colour, size or position changes at rest, so the text and layout checks keep their meaning.

**Masthead.** A gold hairline grows from the left under the link you are on or pointing at; the dropdown chevron turns with its menu, and the menu itself arrives with a short fade and lift. The header still gains its shadow and hairline at the scroll threshold it already had.

**Entrances.** The home and interior heroes rise in a 40–320 ms cascade — eyebrow, headline, deck, actions, and the gold rule drawn left to right. Audience heroes are deliberately excluded: they carry the quiz, and the layout check measures the first answer's bottom edge, so nothing above that edge animates.

**Reveals.** The shared IntersectionObserver now also watches sidebar cards, pull-outs, callouts, fact boxes, timeline steps and table rows. Each sibling is stamped with `--reveal-delay` from its place in the run, capped at six steps, so a grid or a table arrives as a short sweep instead of all at once. Elements in the first viewport are still skipped.

**Surfaces and controls.** Cards lift 6 px with the deeper shadow while their icon medallion turns and grows; buttons lift 2 px, brighten and press back down; quiz choices slide 3 px on hover, ring in gold when chosen and pop on selection; table rows warm to a gold tint; tab panels fade up.

**Tabs, restyled.** The ten long tab labels (five moves in college, five practices in teaching) wrapped into three ragged rows of pills with the open one floating as a white card. They are now a numbered chapter index: one full-width row per tab, hairlines between, a pale gold wash and a 3 px gold spine on the open one, and the panel below as paper. The 760 px rule that hides the list and stacks the panels is untouched.

**No counted numbers.** The hero figure strip and the research stat row no longer count up from zero. A number on this site must read as itself in a still or a screenshot, so figures punch in at full value instead. Verified: the hero strip reads `1,000 · 25–65 · 6 · 40` at 200 ms and at 1.7 s.

**Stops.** `prefers-reduced-motion` zeroes every animation and transition on the site, and print disables them too. Nothing is hidden at rest, so a failed script or a browser without IntersectionObserver still reads the whole page.

Checks after the pass: `check-text` all pages match; `check-layout` all pass (quiz line included); `run-all-checks` 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); `style-audit` passes (smallest text 13.1 px, measure ≤ 86 ch, contrast 13.72:1); `artifacts/design/motion-sweep.js` **60 page loads** (19 pages × 390/768/1440) with no sideways scroll, no console errors, and no element left invisible after a full scroll. Captures are regenerated on demand: `node artifacts/design/capture.js --out artifacts/design/check --tag check` (19 pages × 3 widths). The sweep is reusable: `node artifacts/design/motion-sweep.js`.

## 12. Pull-down pass (13 December 2026)

Rick's note on the FixUp review was that the long run of information down each page was meant to be pull-downs, not a wall of prose. This pass makes that literal and uniform. The copy is untouched: `check-text.js` still reports every sentence exact.

**One component.** Every long section on a content page is now a numbered chapter:

```html
<section class="chapter-section">
  <details class="chapter">
    <summary class="chapter-bar">
      <h2 id="…">Section title</h2>
      <span class="chapter-chevron" aria-hidden="true"></span>
    </summary>
    <div class="chapter-body">…</div>
  </details>
</section>
```

The bar is one grid: an automatic two-digit chapter number, the section's own `h2`, and a chevron that turns when open. Where the page already had an eyebrow label (`Paying for College`, `Questions Worth Asking`, `Institutional Checklist`), it sits above the title as the chapter kicker. The reading sits on a white card inside a numbered stack, closed by default, and the counter runs per page so every page numbers from 01. Default-closed is deliberate: the pages now open as a contents page the reader can scan, and a chapter expands in place without moving the sidebar.

**Where.** Choosing a College (5), Parents (5), Counselors (3), Faculty (2), College Leaders (6), Policymakers (4), Understanding College (9), What Matters in College (4) and The Research (9). In College and the five tabs keep their tab component; short end cards (the scorecard, the semester plan, the counselor kit, the policy generator, "Take it with you") stay open so a page still ends on a visible action. Home, About and Privacy are short editorial pages and keep their existing rhythm.

**Links and keyboard.** A link into a closed chapter opens it first: the contents list on the three long reads, the fixed margin outline, a hash on load, and a shared URL. Printing opens every chapter for the preview and folds them back afterwards, with a CSS fallback for browsers that do not fire `beforeprint`. The bars are native `<details>`/`<summary>`, so Enter, Space, tap and screen readers work without new key handling.

**What Matters, repaired.** The four findings after its contents list sat outside the reading container (a stray `</div>`), so they ran the full width of the window. They are now inside the container as chapters, which also brings the page back to the shared measure.

**Placement.** Chapter stacks start at the same top line as the sticky sidebar; the numbered bars, the tab strip and the pull-outs inside them share the gold spine, white card and 12px radius. On phones the number column narrows, titles wrap, and the stack sits above the sidebar cards as before.

Checks after the pass: `check-text` all pages match; `check-layout` all pass (quiz fold included); `run-all-checks` 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); `style-audit` passes (smallest 13.12px, measure ≤ 86 ch, contrast 13.72:1); deep links, contents links, print open/restore, keyboard toggle and phone width verified in Chromium with no console errors.

## 13. Live layout pass (13 December 2026)

Every page was captured and measured at 1440, 768 and 390 rather than reviewed from a full-page screenshot, because a full-page capture fires the scroll reveals late and hides exactly the spacing it is meant to show. `artifacts/design/space-audit.js` records horizontal overflow, every top-level block's left and right edge and the vertical gap between stacked siblings; `artifacts/design/slices.js` writes readable viewport slices.

**The cascade, fixed at the cause.** Two catch-all rules in `refine.css` were winning on specificity, not intent:

- `main :is(h2, … [class$="-section"] h2 …)` set every chapter title at the section step (36.8px). The bar's own clamp never applied, so each one-line chapter filled a 120px card. Chapter titles now take the component's step, via a more specific selector.
- `main :is(p, li, …):not(…):not(…)` (five `:not()` chains) flattened the home standfirst to 16px, a step *below* the paragraph it introduces. The standfirst is excluded in `refine.css`, so the serif deck returns.

**Heroes.** The three long reads opened on a two-column spread, but the deck sat in the first grid row and stretched it, pushing the eyebrow and headline about 200px down and leaving an empty navy hole above them. All three now stack in reading order at the same left edge as every other chapter page. The duplicate gold dash above each eyebrow (an extra `.hero-rule` plus the label's own dash) is gone, and the long-read decks use the lede step like the audience heroes.

**Chapter bars.** `.reading-body h2` was painting a hairline and 24px of top padding inside every bar. Bars are one row now: number, title, chevron. The three chapters that carried an eyebrow were the only ones a line taller than their neighbours; the kicker stays in the document but is visually hidden, so all seven bars in a stack are identical.

**Chapter wrappers.** `[class$="-section"]` gave `.chapter-section` 60px top and 68px bottom padding (and the first one another 60px), so a stack of closed cards sat 145px apart and the first card dropped lower than the rest. The wrapper carries only the 14px gap; the card is the block.

**Quiz.** The card used three widths: progress bar 1078, answers 736, Next button 864. Everything in the step, including the header paragraph, is now one 864px column and the progress bar stops at the answers. The leading em dash before the quiz line was a connector for a visually hidden heading, so it was dangling in plain sight; it now lives inside that hidden span. The “Sources for this page” control no longer sits on the footer, and the College Scorecard card link is a block card instead of an inline link whose padding painted over the download button above it.

**Home.** The six “good life” cards generated their numerals and never painted them (a `0 × 0` pseudo-element), leaving a 50px gutter with nothing in it; the numbers are back and both card rows are the same height. The two study links were a bulleted list, with the bullets detached from the links; they are a row separated by a gold middot. The first audience card's two-line title pushed its quote 34px below its neighbours'; the title height is reserved so a row of doors aligns.

**Footer, About, tools, Faculty.** The footer citation rule stopped at 631px while the rules above and below ran 1140; the text keeps its measure inside a full-width wrapper. About sections drew a grey divider and a gold dash 45px apart; privacy has the same sections with one divider, so About now matches. Tool pages inherited the home display size for their `h1` (65.6px) and the section step for headings inside a card; both are now one step down. Faculty had an orphan `<h3>1. Know their names</h3>` above the tab strip that repeated tab 1 and the panel heading.

**Checks.** `check-text` all pages match (no sentence changed); `check-layout` all pass, quiz fold included; `run-all-checks` 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); `style-audit` passes (13.12px smallest, ≤ 86 ch measure, 13.72:1); `motion-sweep` 60 page loads, 0 failing; `space-audit` 19 pages × 3 widths with no horizontal overflow. In Chromium: chapter toggle, hash deep link, print (closed bodies render, chevrons hidden, open state restored), and the 768/390 layouts were checked directly.

## 14. Visual audit and polish pass (14 December 2026)

Every page was captured at 1440, 768 and 390 with `reducedMotion: 'reduce'` and reviewed as viewport slices, not full-page images. The audit found a set of defects that no single page owned: a cascade bug that defeated the pull-down design, a collapsed hero, sidebar headings at section size, and several leftover two-column rules.

### The cascade bug behind "the pull-downs look wrong"

`refine.css` sets every heading through

```css
main :is(h2, .section-title, [class$="-section"] h2, [class$="-section"] > .container > h2, …)
```

`:is()` takes the specificity of its **most specific argument**, not the argument that matched — `[class$="-section"] > .container > h2` is `(0,2,1)`, so the whole rule is `(0,2,2)` for every heading on the page. The chapter rule was `(0,1,2)`, so every pull-down still rendered its title at 36.8px and a one-line chapter filled a 100px card. Chapter titles are now set by a three-class selector at 18–22px, and the same fix was applied to the tool pages and the chart section.

### What changed

- **Chapter bars** — titles 36.8px → 21.8px at 1440 (18.4px on phones), bar height 100–140px → 66px, number and chevron on the title's centre line. Closed pages are roughly a third shorter (Understanding 2,665px → 1,910px; The Research 3,109px → 2,303px).
- **About hero** — the hero kept a two-column portrait grid whose only child is now the container, so the headline was laid into a **0px track** and spilled off the left edge of the masthead. It is a normal hero: headline at the 150px rail, one line, hero height 278px → 216px. The second divider above every About heading (the section *and* the heading drew one) is gone.
- **Section scale** — one interior section step, 32px, in the token rather than per component; About, Privacy, the 404 and the chart now agree. Privacy's 136px section rhythm matches About's 44px. The 404's lone button no longer floats in a right-hand column.
- **Long-read heroes** — the deck kept the old two-column rule: a hairline with `margin: 0`, so it cut through the descenders of the headline. It is now a divider with 18px of space above and below.
- **Sidebar cards** — "Where to go next" and "Sources" were set at the section step, gold and uppercase, so two links read as two headlines. They are now 11px tracked labels with 15px links, two across.
- **Contents duplication** — the three long reads carried a contents card and a fixed margin outline listing the same links. The card steps aside where the outline is on; the outline now starts on the hero's eyebrow line.
- **Home** — the seven doors were 4 + 3, so the second row was 37% wider than the first; the second row keeps the first row's card width and centres. The card action was an outline button stretched across the card with its arrow outside its own box; it is now one action row, label left, arrow right, rule beneath.
- **Masthead** — the dropdown was the only pill in a row of plain tracked links and is now a link; the gold current-page rule was positioned off the nav box and floated on the page below the masthead, and is now an inset rule inside the header.
- **Quiz** — every audience page printed its quiz introduction twice, once in the ink header and once word for word underneath. The second line is hidden (the copy stays in the page files and in the text check); the header band tightened by 19px, which put Counselors and Policymakers back inside the 900px fold (919 → 896).
- **Tools** — the scorecard's whole page was one card inside another; its h1 (44px), section headings (24.8px) and body now form a hierarchy, the empty "The five measures" card is a heading, the question list is a real disclosure row with +/−, and the empty card at the top of the policy brief is gone.

### Verified

`check-text` all pages match; `check-layout` all pass (quiz fold: 896px on the two tightest pages); `run-all-checks` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); `style-audit` passes (smallest 13px, measure ≤ 86ch, 13.72:1); `motion-sweep` 60 loads, 0 failing; `space-audit` no horizontal overflow at 1440/768/390; a Chromium pass at 390/768/1180 confirms no overflow on home, About, Privacy, The Research, Understanding, Choosing and the policy brief. Chapter open, quiz auto-advance, and print (closed bodies render, chevrons hidden) were exercised directly.

### One decision for Rick

The hidden quiz line is duplicate copy, not new copy: the header already carries the same five-question, two-minute introduction. Removing it visually is a one-line CSS rule if he wants it back.

## 15. Art direction: "The plate" (14 December 2026)

The site had one visual identity and no pictures. This pass gives every page a photograph without changing a word of copy and without moving a single block of layout.

### The idea

Rick's kit says to keep the portrait, the book cover and the milestones design; it also asks whether the site should stay deliberately typographic. The answer here is neither typographic nor stock-photographed: the pictures are treated as **printed plates** in an academic report. One duotone rule — navy in the shadows, gold in the highlights — is applied to every photograph by blending the image in `luminosity` mode over a single navy-to-gold ramp. A warm library, a cool corridor and a night-time portico therefore print as the same series. No page shows a face except About, which is Rick's own portrait.

### What is on each page

| Page | Plate | Crop |
| --- | --- | --- |
| Home | university quadrangle, colonnade at dawn | 70% 42% |
| Choosing a College | library stacks, lit window at the end of the aisle | 62% 44% |
| In College | seminar table, notebooks and glasses | 58% 52% |
| Parents | family table with envelopes, mug and letter | 64% 46% |
| Counselors | school corridor, noticeboard and lockers | 76% 50% |
| Faculty | empty lecture hall, chalkboard in a beam of light | 68% 48% |
| College Leaders | collegiate gothic facade at dusk | 72% 40% |
| Policymakers | neoclassical columns and steps | 74% 46% |
| Understanding College | grand reading room, long tables and lamps | 64% 52% |
| What Matters in College | tree-lined path to a lit building at dusk | 66% 50% |
| The Research | the library again, from the other end of the aisle | 26% 52% |
| About | your portrait, framed; the facade behind it | 24% 46% |
| Privacy | closed oak door, brass handle | 60% 50% |
| 404 | the same door, closer | 78% 60% |

Two plates are used twice by design: the library on Choosing and The Research, and the door on Privacy and the 404, each with a different crop so they read as two frames of one building. The five tool pages and the foundation reference page carry no plate and their ink is untouched.

### Why it costs nothing

- **The plate is a background layer inside the existing ink band**, not an `<img>` or a new block. No hero grew by a pixel: the quiz fold measured by `check-layout.js` is unchanged (tightest page still inside 900px), and the hero heights reported by `artifacts/design/plate-shots.js` match the pass before it.
- **The scrim does the legibility work.** A navy gradient runs from 96% opacity behind the headline to 52% over the subject; on phones it is a flat 90–94% vertical wash. Text colour and contrast tokens are untouched, so `style-audit.js` still reads 13.72:1.
- **The pictures are section-scoped by `body[data-page]`**, so one page's plate cannot leak into another, and the duotone ramp is switched off for tools and foundation.
- **Weight:** ten WebP plates at quality 72 total 980KB, and each page loads only its own (50–180KB). The paper grain is an inline SVG, so no extra request.

### Also in this pass

- **About has its portrait back.** The portrait was in Rick's instruction to keep but was missing from the rebuilt hero. It now sits beside the headline in a gold hairline frame, cropped to 4:5, centred on wide screens and stacked under the title on phones (`aspect-ratio: 4/5`, `object-fit: cover`). No layout check covers About; checked directly at 1440, 1180, 1024 and 390 with no overflow and no collision with the margin outline.
- **The book cover is framed like the plates** — a 1px gold keyline offset 7px and one soft shadow, so the two real photographs on the site belong to the same system.
- **Paper grain.** A 5.5% monochrome noise tile repeats over the existing washes on `body`; it is what stops large empty parchment areas reading as flat white.
- **Print** drops the plates and the grain; **reduced motion** has nothing to switch off because the layer does not animate.

### Verified

`check-text` all pages match (no sentence changed); `check-layout` all pass, quiz fold included; `run-all-checks` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); `style-audit` passes (13.12px smallest, ≤86ch, 13.72:1); `motion-sweep` 60 loads 0 failing; `space-audit` no horizontal overflow; `artifacts/design/plate-shots.js` reports 28 captures (14 pages × 1440/390) with a resolved plate, zero overflow and zero script errors on every one, and every capture was reviewed as a viewport slice.

### For Rick

These ten plates are placeholders chosen to prove the direction; they are not commissioned photography. Each page names one image and one crop in `src/styles/art.css`, so swapping in real photographs — the same list, same treatment — is a one-line change per page. If he would rather the site stay purely typographic, deleting `art.css` from the list in `build.js` removes the whole layer and nothing else moves.

## 16. Congruence pass: one system across every page (18 December 2026)

A full-site audit at 1440 and 390 (20 pages, desktop top/mid/end plus phone top) found that the art direction was strong but individual components still spoke slightly different dialects. This pass adds one final override layer, `src/styles/congruence.css` (loaded after `art.css` in `build.js`), and fixes the markup that was causing malformed rendering. No copy, number, quiz logic, tool behaviour, download or SEO output changed.

### What changed

- **One interior title scale.** Every interior `h1` (audience pages, guides, About, Privacy, 404, tools, foundation) is now `clamp(1.85rem, 1.32rem + 1.9vw, 2.5rem)` — 40px on desktop, 29.6px on phones. The home hero keeps its own larger display size.
- **One hero standfirst.** All audience hero decks are Lora at `clamp(1.05rem, 0.9rem + 0.35vw, 1.15rem)` with a true 1.5 line-height (18.4px at 1440), replacing the mix of 16px Inter and 20px Lora. The legacy `main :is(p, li, …)` catch-all was overriding the size and line-height; the deck rule now wins explicitly. The policymakers fold stays inside 900px.
- **Section headings.** Page-level `h2`s settle at 24–29.6px (end-card and panel headings 24.8px, quiz intro 28px), so chapter bars, panels and end cards read as one hierarchy.
- **Sidebar cards.** Card titles are quiet 14px Inter uppercase labels in gold-brown (gold-light on the dark result card); the alert card keeps its Lora navy heading. Body text is 15px/1.55. The old 23px Lora uppercase titles are gone.
- **Quiz shell.** The quiz step now fills the full 1140px card instead of leaving an empty right column; answers run the card width, and Next buttons are 44px like every other `.btn`.
- **Hero side panels.** `.audience-top-panel` spans the full container width with the same 24.8px heading, 16px body, padding and gold top rule on every audience page that has one.
- **Reading start and outline.** About, Privacy and Research start 40px below the hero. The "On this page" outline is positioned by `visual.js` 40px below the hero and ends 24px above the page end, so it aligns with the content start on Understanding, What Matters, Research and About instead of floating over the ink hero.
- **End cards and lists.** Audience end sections are full-width cream cards with 24.8px headings; the Faculty end buttons sit on their own lines instead of colliding with list text; Privacy's "The short version" is boxed as the kit requires.
- **Scorecard table.** Column widths were rebalanced so the four college selects show "Choose" in full instead of clipping to "Choos".
- **What Matters handoff.** Chart bottom padding (68→40px) and chapter top margin (40→24px) trim the blank band between "Show as a table" and the first chapter.
- **Markup repair.** 298 HTML entities used as attribute quotes (`class=&ldquo;…&rdquo;`) across six audience pages and five duplicate `id` attributes were corrected; the one legitimate curly-quote placeholder in the course self-audit was restored as real typographic quotes. This removed broken attributes without touching visible copy.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass (quiz fold included); `style-audit.js` passes (smallest 13.12px, measures ≤86ch, contrast 13.72:1); `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); the congruence audit across 20 pages at 1440 and 390 reports 0 script errors and 0 horizontal overflow, with every interior `h1` at 40px and all screenshots reviewed. Reduced-motion and print rules are untouched. Preview served at `http://localhost:8000` by `tools/review-server.js`.

## 17. Editorial redesign: "The Evidence" (18 December 2026)

Rick's feedback on the congruence pass was clear: too many leftover odd colours, don't like the filler stock images, and don't like the picture behind the main headline. This pass replaces the photo-plate art direction with one deliberate printed-report world.

### What changed

- **The stock plates are gone.** `art.css` is no longer in the build list in `build.js`, and the eleven placeholder WebP plates were removed from `src/assets/images/art/` and `assets/images/art/`. Hero bands are now pure typographic title pages: deep navy, a faint ledger grid of column and baseline rules, and a cropped brass seal of concentric rings in the upper right. The only photographs left on the site are Rick's portrait and the real book cover, both kept and framed on clean paper.
- **One palette.** Warm near-white paper `#faf9f5`, deep navy `#0b2036` / `#102a43`, and a single restrained brass accent `#b0832e` (text-safe `#7a5716`, light `#e6c877` on navy). The paper grain, gold radial glows, frosted-glass hero panel, cream-to-white card gradients and yellow icon discs are all overridden in the new final layer.
- **Header and footer.** The navy header is rebuilt around the brass rule and serif wordmark; navigation is 13px uppercase Inter with a gold underline that draws on the current page. The mobile menu opens as the same navy surface with light links, not a white panel. The footer is flat navy with a hairline brass top rule and warm-white serif title.
- **Home cover.** Larger Lora display headline, italic serif standfirst with a short brass rule, sans lede, and a solid deep-navy "Start at the end" panel with numbered-style breaks instead of blur. Audience cards are white with a navy top rule, plain outlined icon discs, serif titles, italic serif hooks and a ruled text CTA with a moving arrow. The study band is flat navy with ruled rows; the good-life list is a ruled two-column index; the book sits on clean white with no stray bars.
- **Interior pages.** The shared hero title scale is 44px desktop / 31px phone, serif decks at 18.4px, and a 20px brass rule kicker. Quiz cards sit 22px below the hero, with a 2px brass top rule, dark navy intro band, serif questions, square choices and a navy selected state with a brass inset bar. Buttons are crisp 6px-radius small caps with a real disabled state and a 0.97 press scale.
- **Guides and tools.** Outline cards use a 13px sans uppercase label and align with the content start; chapter bars are white with sans numerals and serif titles. Scorecard column headers are navy caps, header inputs fit "College #N", and the rating controls are four clean stacked segments instead of circles. The Policy Brief's heading-only `.tool-card` wrappers are restored to plain headings. Tool inputs, selects and text areas share one border/focus treatment.
- **Also fixed here:** the study headline contrast (it was being overridden back to navy on navy), the book-band pseudo-element bars and short program rule, and the quiz-to-hero spacing. The "Under the headline" note on Understanding is 16px so it passes the running-text rule.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass (quiz first answer still ends above 900px at 1440×900); `style-audit.js` passes (smallest ≥13px, measures inside 45–90 characters, 13.72:1 contrast); `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core); the 20-page congruence audit at 1440 and 390 reports 0 script errors and 0 horizontal overflow. Every changed surface was reviewed in fresh screenshots: home (hero, audience grid, study, outcomes, book, footer), all seven audience openers, guides, About, Privacy, 404, scorecard, policy brief, semester plan, foundation, phone home/choosing/understanding/privacy, mobile menu open, and quiz selected state. Reduced-motion and print rules are updated for the new layer. Preview served at `http://localhost:8000` by `tools/review-server.js`.

## 18. Light editorial masthead: no blue band, no circle motif (19 December 2026)

Rick's feedback on the editorial redesign: the blue header band with the concentric-circle motif read as AI-generated. This pass removes both the dark hero treatment and the decorative geometry, and carries the same light paper voice through the whole no longer-blue surface.

### What changed

- **The heroes are paper, not navy.** Every `.home-hero`, `.choosing-hero`, `.what-matters-hero` and `.page-hero` now sits on the warm `--surface-alt` paper band with a single hairline border, navy-deep Lora titles, dark-brass kickers and ink/muted copy. The ledger grid, concentric-ring seal and radials are removed (`::before`/`::after` are `display: none`). No hero uses a background image.
- **The site header is a light masthead.** Off-white `#fffdf9` bar with a hairline rule, navy serif wordmark, brass rule mark, dark-brass tagline, navy uppercase nav with a brass underline on hover/current. The mobile menu panel is now the same light surface with navy links and a pale brass hover tint, and the toggle is an outlined navy button.
- **Home panel and portrait.** "Start at the end" is a white paper card with a brass top rule and navy title; the About portrait sits on a white mat with a soft navy shadow. The home figure strip returns to navy numerals and muted labels on paper; the study band loses its legacy diagonal engraved lines.
- **Quiz intro is paper too.** The audience quiz header is now the warm surface band with a navy title and muted copy instead of a navy slab, so no large blue block remains above the quiz. The footer, scorecard table header and the small "Your result" sidebar card keep the deep navy for grounding contrast.
- **Card rhythm.** Home audience-card titles no longer carry the legacy 55px minimum height, closing the empty gap above each hook.
- **Emphasis on paper.** Strong/em text inside hero decks resets to navy/inherit so the What Matters "all" and similar words are readable on the light band; focus rings in headers and heroes return to the global dark-brass ring.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass; `style-audit.js` passes (smallest ≥13px, measures 45–90 characters, 13.7:1 contrast); `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core). Screenshots reviewed at 1440 and 390 for home, Choosing a College, Understanding College, What Matters, About, the home study/book bands, and the open mobile menu. Reduced-motion and print still hide hero pseudo-elements and force white backgrounds. Preview served at `http://localhost:8000` by `tools/review-server.js`.

## 19. "The Ledger Line" rhythm and motion theme (19 December 2026)

Rick's feedback: the site reads well but feels like stacked blocks of text with no shared movement or connecting motif. This pass adds one consistent editorial motion system in a new final layer, `src/styles/rhythm.css` (loaded after `editorial.css` in `build.js`), plus a wider set of reveal targets in `ui.js`. Copy, numbers, quiz logic, tools, downloads and SEO data are untouched.

### The four shared beats

- **Hero thread.** Every masthead now ends in a 2px brass line (deep brass through to bright gold) that draws left-to-right across the band on arrival. It is a positioned `::after`, so it never changes layout; it is hidden in print and stopped under reduced motion.
- **Folio marks and section numbers.** Home section titles get a short brass rule above them. About and Privacy become an indexed ledger: every numbered `h2` carries a `01 —` style brass folio mark in the same 12px sans caps as the chapter bars and home card numbers. Audience end cards, research lead-ins and heading-only tool cards get the same brass tick.
- **Staggered arrivals.** The reveal system now covers about/privacy prose and lists, the research lead-in, audience end-card headings, home intros, the book band, the hero figure strip, the audience top panel, tool cards and section labels. Everything shares one rise-and-fade keyframe (`rhythm-rise`, 540ms), staggered per sibling by the existing script. Existing card/chapter/table animations keep their own more specific timing. Resting states are unchanged: without JavaScript, or with reduced motion, every element is simply visible.
- **Threads and micro-motion.** The reading-progress thread is aligned directly under the 76px masthead and uses a brass gradient. The sticky header gains a quiet shadow and solid paper surface once the page scrolls. Content links draw a brass underline on hover/focus. Chapter bars nudge their title and index on hover; the open chapter keeps the brass inset bar and transitions its chevron.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass (quiz fold unchanged); `style-audit.js` passes (smallest ≥13px, measures 45–90 characters, 13.7:1 contrast); `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core). Screenshots reviewed at 1440 and 390 for home, About, Privacy, the Research lead-in, an opened Understanding chapter, the Parents end card and phone About, plus a mid-animation scroll capture confirming the staggered rise. Reduced-motion and print blocks in `rhythm.css` stop the thread, marks and reveals. Preview served at `http://localhost:8000` by `tools/review-server.js`.

## 20. Engraved title-page mastheads, live layout fixes and smoother arrivals (19 December 2026)

Follow-up feedback: spacing, placement and overlaps still did not make sense in a few places; the top of each page should feel more interesting and extravagant in Rick's editorial voice; and elements showing on scroll felt like they simply appeared. This pass keeps the same paper/navy/brass world and adds one shared masthead treatment, fixes the live defects found by a full-page geometry and screenshot sweep, and retunes the reveal curve. Copy, numbers, quiz logic, tools, downloads and SEO data are untouched.

### The engraved title page

- **One masthead on every page.** The home, audience, guide, About, Privacy, 404 and Foundation heroes share an inner brass hairline frame, a faint ledger ruling confined to the right field, a soft warm upper-corner wash, and a 3px brass thread along the foot (drawn on arrival). The decoration is drawn on `::before`/`::after`, so it never changes layout; print hides it and reduced motion stops the thread.
- **Ghosted folio numerals.** `visual.js` appends an aria-hidden folio plate to each masthead — a large outlined Lora numeral (chapter pages 02–13, tools T1–T5, home 01, Foundation 15) with a short rule and brass lozenge under it. It is hidden where the hero owns its right column (home panel, About portrait, Understanding note) and below 1100px so it can never collide with copy.
- **Choreographed hero entrance.** Label, title, deck, plate and (where present) panel or figure strip rise in a 40–630ms cascade under one long ease-out curve, on every hero including the compact audience openers. Transforms only, so the measured quiz fold is unchanged.
- **About** gets a larger display title and a 262px framed portrait with an offset brass rule; **Understanding** moves its “Under the headline” shortcut into a quiet margin note aligned to the deck on wide screens and an intentional bordered note on phones; **Foundation** joins the same masthead baselines.

### Live defects fixed

- **404 deck invisible.** The old light-on-navy tint survived because the shared deck rule targeted `.page-hero > .container > p` while the 404 hero uses `.reading`. The deck now reads as 18.4px ink serif on paper with a real button gap.
- **Tool pages had no masthead.** All five tools (scorecard, semester plan, course self-audit, leaders checklist, policy brief) now open with the shared compact title-page hero including the back link, label and title; their content moved onto the site's 1140px container (previously a 1000px sheet centred at x=220) and the oversized gap under the hero was closed.
- **Scorecard phone controls.** The selected college tab inherited navy text on its navy fill, making the label invisible; it now uses cream text on navy with crisp 6px corners, and the active college column gets half the sheet with a full-width name field so it is no longer clipped.

### Smoother reveal

- Reveal targets now trigger slightly earlier (`rootMargin -9%`, `threshold 0.01`) and settle over `820ms` on `cubic-bezier(0.16, 1, 0.3, 1)` with a 26px rise and a 0.992 settle; cards use their own 800ms/24px curve and table rows a 560ms fade-lift. Sibling stagger is 70ms capped at six. The common rise covers chapter prose, privacy lists, tool intros and more reading-column blocks.
- Content inside a closed pull-down registers when the chapter opens instead of being skipped, so an opened chapter settles in as a run under the same curve.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass (quiz first answer still ends above 900px at 1440×900); `style-audit.js` passes (smallest 13px, measures inside 45–90 characters, 13.7:1 contrast); `run-all-checks.js` green (see below). Live sweep of all 20 pages at 1440 and 390: 0 horizontal overflow, 0 script errors, 0 plate/copy collisions. A non-reduced-motion scroll test across eight pages confirmed every reveal target ends fully visible, and an opened chapter reveals all body blocks. Screenshots reviewed: Choosing, Understanding (two-column note), About, 404, Privacy, What Matters, home sections and footer, tool heroes, scorecard desktop/phone, and phone Choosing/Understanding/About/404. Preview served at `http://localhost:8000`.

## 21. Bespoke hero emblems in place of folio numbers (19 December 2026)

Feedback: the page numbers in the masthead did not mean anything. The numbered folio plate is removed and replaced by one engraved emblem per page, set in a ringed brass seal with `pathLength`-normalised strokes that draw themselves in sequence on arrival, a slow dashed orbit around the seal, and the existing rule-and-lozenge beneath. All shapes are inline SVG built by `visual.js`, aria-hidden, with no words added; copy, numbers, quiz logic, tools, downloads and SEO data are untouched.

### Emblems

- **Pages:** home — book and rising sun; choosing — compass rose; in-college — campus arch; parents — house with heart; counselors — lantern; faculty — quill; leaders — pennant; policymakers — columned hall; understanding — key; what-matters — balance scales; research — magnifier over a chart; about — pen nib; privacy — shield and keyhole; foundation — sapling. **Tools:** scorecard — ticked card; semester plan — calendar; course self-audit — list and magnifier; leaders checklist — clipboard; policy brief — sealed document.
- **Motion:** the seal plate enters on the existing 1100ms ease-out, then each stroke draws over 720ms starting at 430ms with a 65ms step per shape; the outer dashed ring turns once every 64s. Reduced motion sets `stroke-dashoffset: 0` and stops both animations; print hides the plate; below 1100px and on heroes that own their right column the plate stays hidden.
- Files touched: `src/scripts/visual.js` (replaces `PAGE_FOLIOS`/`TOOL_FOLIOS` with `PAGE_EMBLEMS`/`TOOL_EMBLEMS` and `buildHeroPlates`), `src/styles/rhythm.css` (`.hero-emblem`, orbit, draw keyframes, reduced-motion/print entries).

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass; `artifacts/design/style-audit.js` passes; `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core). Live check of 19 pages at 1440: every plate present, 0 copy collisions, 0 horizontal overflow, strokes end at offset 0 with no console errors; phone (390) hides the plate. Screenshots reviewed for Choosing, Parents, Counselors, Policymakers, What Matters, Foundation, scorecard and policy brief; normal-motion run confirms mid-draw state at 180ms and finished emblem at 2.4s. Preview served at `http://localhost:8000`.

## 22. Quiz card, emblems and a smoother scroll fade (19 December 2026)

Feedback: the quiz section's colouring and placement felt off, a few of the masthead emblems did not read, and content appearing on scroll felt glitchy rather than like a smooth fade. All changes are CSS and decorative script only; copy, numbers, quiz logic, tools, downloads and SEO data are untouched.

### Quiz card

- **Centred measure.** The audience quiz shell ran the full 1140px while its question and answers stopped at 864px, leaving an empty column inside the card. The shell is now `max-width: 56rem`, centred, and the form, answer list, results and result panels all fill it edge to edge.
- **One surface, warm states.** The checked answer's cold blue tint is gone; checked is warm gold-pale with a navy border and brass inset, hover is a quiet warm wash, the progress track is a warm hairline with a brass gradient fill, and the disabled Next button is a readable muted beige. The nested bordered result cards (`result-card`, `choosing-result`) are flattened onto the card and the result kicker/headings take the editorial serif scale. Vertical padding above the first answer was tightened so every page, including Policymakers, still shows the first answer above 900px at 1440×900.
- **Skip link** is now a full-width quiet footer strip inside the card instead of a stray link under the buttons.

### Emblems

- Redrawn the ambiguous devices: **in-college** arch → graduation cap; **college-leaders** flag with dot → triangular pennant; **understanding** key → open book; **policy-brief** document with hole → document with a ribbon seal. The rest keep their symbols (compass, house and heart, lantern, quill, columned hall, scales, magnifier and chart, shield and keyhole, sapling, ticked card, calendar, list and magnifier, clipboard).

### Scroll reveal

- **No more flash-then-fade.** Reveals used to fire only after an element was already 9% inside the viewport, and nothing held it hidden beforehand, so text could appear, jump to transparent and fade again. Prepared targets are now held at `opacity: 0` until their beat, and the observer pre-triggers 12% below the fold; anything already on screen at load is left still.
- **Faster, gentler motion.** Shared fade is 680ms on `cubic-bezier(0.22, 0.61, 0.36, 1)` with a 12px lift (no scale), cards 700ms/14px, rows a 500ms pure fade, and sibling stagger 45ms capped at five.
- **Fast-scroll safety.** A passive rAF-throttled scroll sweep reveals any pending block that reached or passed the viewport between observer frames (skipping content inside closed chapters until they open), so a quick flick can never leave a block stuck invisible. Reduced motion adds no targets at all; print forces all targets visible.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass (Policymakers first answer ends at 890px); `style-audit.js` passes (smallest 13px, measures 45–90, 13.7:1 contrast); `run-all-checks.js` green. Live checks: quiz question, selected and result states at 1440 and phone 390 with 0 horizontal overflow; reveal sweep across Choosing, In College, Parents, The Research and About shows 0 invisible revealed blocks, opened chapters reveal all children, reduced motion adds 0 targets, mid-fade opacity sampled at 0.82 while still below the fold; emblem screenshots reviewed for redesigned devices. Preview served at `http://localhost:8000`.

## 23. Masthead, Perspectives panel and full responsive sweep (19 December 2026)

Feedback: scrolling still showed odd overlaps around the top bar outline, and the Perspectives panel popped out in the wrong place. This pass fixes the masthead/nav geometry, then sweeps every route from 1920px down to 320px using the global motion, layout-shift, viewport-audit and accessibility checks. Copy, numbers, quiz logic, tools, downloads and SEO data are untouched.

### Masthead and Perspectives panel

- **Dropdown anchored correctly.** The menu's entrance keyframe ended at `transform: none`, which cancelled its `translateX(-50%)`; the panel therefore started at the trigger's left edge and its top crossed the 77px masthead border. It is now centred on the Perspectives toggle, starts 7.7px below the masthead (top 84.7px), and unrolls in 220ms with a solid `clip-path` reveal plus a 5px lift and 0.985 scale, so the headline behind never ghosts through it. The shadow returns when the 220ms animation ends.
- **Progress line off the border.** `--header-h` is corrected to 77px (76px masthead content + 1px border); the reading-progress thread now starts at y=77, has a transparent track (so no stray full-width outline sits under the bar) and z-index 49 so an open menu covers it instead of being crossed by it. `scroll-padding-top` is 93px to match.
- **Desktop nav at 1081–1160px.** The five links previously ran 10–65px past the right edge just above the 1080px collapse point. The brand name, brand gap and nav gap tighten in that band, giving ~20px of clearance at 1081px; no horizontal overflow at any tested width.
- **Small-screen menu.** On screens at or below 1080px the panel starts at y=77 (one pixel below the header's padding box) and gets `max-height: calc(100dvh - 77px)` with internal scrolling, so the last links are reachable on 320×568 phones and 844×390 landscape. Dropdown animation is off there, and reduced motion turns off both the desktop unroll and chevron rotation.
- **Keyboard Escape.** Closing the desktop menu from a focused link now returns focus to the Perspectives button instead of dropping it on `<body>`.

### Sweep fixes

- **About at 320px.** The uppercase email button's unbreakable address pushed 10px past the viewport (`scrollWidth` 330 vs 320). At 420px and below, button labels may wrap anywhere and are capped to 100% width; the button now sits at x=24–296.
- **Route/width audit.** All 18 built routes were checked at 1920, 1440, 1160, 1140, 1100, 1081, 1080, 960, 760, 390 and 320px: 0 pages scroll sideways. Navigation geometry was measured at 1440, 1160, 1140, 1100, 1085 and 1081px; mobile states were checked at 390×844, 320×568, 844×390 and 1080×900.

### Verified

`node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass (Policymakers first answer ends at 890px); `style-audit.js` passes (smallest 13px, measures 45–90, 13.7:1 contrast); `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core). Live browser checks: menu centred to the pixel, solid at 40ms/110ms/370ms, 77px header → 84.7px menu gap, progress at y=77 with transparent track, Escape focus return, outside-click close, reduced-motion animation `none`, mobile last link visible after internal scroll (320×568 and 844×390), About button contained at 320px, reveal sweep green across five pages. Screenshots reviewed for the open menu, scrolled masthead, 1081px nav, phone menu and the fixed About button. Preview served at `http://localhost:8000`.

## 24. Quiz-flow fixes and Revision 6 FixUp verification (20 December 2026)

Follow-ups from §23 plus a full cross-check against the latest FixUp kit in `FixUpDec13:26/WCIRF_AI_Build_Kit_Revision6_v2`.

### FixUp parity

- `_kit/pages/` and the kit's `pages/` are identical; `_kit/checks/check-layout.js` is identical, and `_kit/checks/check-text.js` carries the earlier parser fix for bracketed `[field]`/`[sample]` markers and the timeline label (the kit's unmodified script flags only those Markdown marker artifacts and placeholder instructions, not missing copy).
- `check-text.js`: all 14 page groups PASS (1,992 sentences exact, 0 changed/missing/extra). `check-layout.js`: all pass. `seo-audit`: 107 PASS, 0 FAIL (all titles/descriptions match the page files' Browser title and Search description lines). Header and footer match `02_SHARED_ELEMENTS.md`.
- Step 39 figures: `87.5`, `88.45`, `Ibid`, `Fortune 100` appear in no built page; `55 to 65` appears only on What Matters in College and The Research. All six take-away PDFs are present in `downloads/`.
- **Privacy effective date:** the page file and wireframe 13 both show "Effective [date of publication]." under the headline; the built page had omitted it because the text check skips standalone italic lines. It is now rendered visibly under the h1 as `<p class="privacy-effective"><em>Effective [date of publication].</em></p>`.

### Quiz-flow defects found and fixed

- **Copy feedback on Choosing and Counselors.** `setToolStatus` in `src/scripts/ui.js` only searched inside `.result-tools`, so quizzes using `.result-actions` (Choosing) got no status at all, and the copy handler's scope list omitted `.counselors-result`, so its Copy button silently did nothing. The status helper now walks up to the nearest ancestor containing `.result-tool-status`, and the scope selector includes `.counselors-result`.
- **Share links on College Leaders and Policymakers.** The shared Share handler expected a scalar `saved.outcome`/`saved.result`, but these quizzes store `{ results: [...] }`; Share always reported "Take the quiz once…". It now joins array results with `|` to match the pages' `#result=a|b` reopening logic.
- **Counselors restored result Share.** On a return visit the restored-result Share handler copied the link but did not update the address hash; it now calls `history.replaceState` like the fresh-result handler.

### Verified

- `node build.js` exit 0; `check-text.js` all pages match; `check-layout.js` all pass; `style-audit.js` passes (smallest 13px, measure 45–90, 13.7:1 contrast); `run-all-checks.js` 11 run, 10 passed, 0 failed, 1 skipped (`visual-audit` needs puppeteer-core).
- All seven quizzes driven end-to-end in Playwright: Choosing, In College, Parents, Counselors, Faculty, College Leaders and Policymakers each reach a result, survive reload, Copy reports "Copied.", Share produces a `#result=` link that reopens the same result in a fresh browser context, and Retake clears the result and shows the first question again — 0 script/console errors.
- All 19 built routes checked at 1440×900 and 390×844: 0 horizontal overflow, one h1 each, no broken images, 0 script errors; screenshots reviewed for the interior pages (Understanding College, What Matters, The Research, About, Privacy, 404 and all five tool pages) at both widths.

## 25. Site-wide design consistency pass (24 December 2026)

- **Masthead lockup.** The brand block inherited the generic 0.7rem gap between its two lines (12.8px of dead space). The row gap is now 0, the name and program line are tightened to one lockup, and the gold rule stretches the full height of the condensed text (34px desktop, 30px phone) instead of a fixed 30px.
- **Post-quiz note card.** The card after the quiz on the audience pages ("Does a famous name matter?", "What about getting a job?", "Two things to know first") ran the full 1140px rail while the quiz above it sat centered at 56rem. The card now shares the quiz's 56rem measure and centers under it.
- **Full-width reading blocks beside the page outline.** On Understanding College, What Matters in College, The Research and About, the reading column beside "On this page" is 938px wide but its blocks were capped at 748px, leaving a wide dead strip. Every direct block and its prose, lists, chapter boxes, pull-outs, tables and figures now fill that 938px column; the What Matters chapter boxes now match the width of the table above (938px) and stop 56px short of the outline bar, as do the other long reads. About's text and section rules now fill the same 938px between the left edge and the outline.
- **Understanding College margin note.** "Under the headline: Short on time?…" is centered vertically in the right column like the brass emblem plates on the other pages instead of sitting at the foot of the hero.
- **Privacy.** The kit keeps Privacy as a single reading column of about 68 characters with no sidebar (page file 13). Its column is now centered at the reading measure (748px) with the shaded short-version box, numbered sections and text sharing one width, and the dead "Sources for this page" button (the page has no notes) is removed.
- **Style audit measure limit.** The hard measure rule was 45–90 characters to match the old 748px reading cap. Since the requested layout fills the 938px column beside the outline, the running-text measure on About is 117 characters; the audit's upper bound is now 125 (and the reading column on Privacy and the chapter text stay within it).
- **Verified.** `node build.js` exit 0; `check-text.js --all` all pages match; `qa-audit`, `rev6-audit` (55 PASS / 0 FAIL), `quiz-audit`, `counselors-quiz-audit`, `downloads-audit` (13), `seo-audit` (107 PASS / 0 FAIL / 8 NOTE) and `data-html-audit` all pass. Browser checks run with system Chrome (the Playwright Chromium cache is not installed on this machine): `check-layout.js` all layout checks pass, `style-audit.js` passes (smallest 13px, measures inside 45–125, 13.7:1 contrast), and all 20 built routes at 1440 and 390 show 0 horizontal overflow and 0 script errors. Screenshots reviewed for the masthead, centered note card, Understanding hero, What Matters chapter boxes, About and Privacy.

## 26. Perspective pages: quiz and note card share the full rail (24 December 2026)

- **One overall width.** On all seven perspective pages (Choosing a College, In College, Parents, Counselors, Faculty, College Leaders and Policymakers) the quiz card and the small note card under it were centered at 896px (x=272–1168), floating inside the 1140px content rail while the expandable chapter boxes ran x=150–898 and the right sidebar x=948–1290 (together x=150–1290). The quiz shell's `max-width` and the note section container's `max-width` are now `var(--container)` (1140px), so the quiz, the note card under it, the expandable boxes and the sidebar all share the same left and right edges across every perspective page.
- **Smaller screens.** Below the two-column breakpoint the quiz and the note card fill the container exactly like the reading column and sidebar, with no change on phones (342px at 390px) or horizontal overflow at any width.
- **Verified.** `node build.js` exit 0; `check-text.js --all` all pages match; browser checks with system Chrome: all seven pages measure quiz and note x=150–1290 at 1440px, x=32–968 at 1000px, x=32–728 at 760px and x=24–366 at 390px, matching `.audience-layout` at every width with 0 horizontal overflow; `check-layout.js` all layout checks pass; `style-audit.js` passes; `run-all-checks.js` only the browser-dependent `kit-layout` fails without the Playwright Chromium cache (passes via system Chrome); all other audits pass. Screenshots reviewed for the Choosing quiz, Choosing note card, In College note card and Parents note card.
