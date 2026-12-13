# Project brief: What College Is Really For, Revision 6 (fix-up of the current build)

Give this file to the AI assistant at the start of every working session, together with the page file for the task at hand.

## 1. What the site is

**What College Is Really For** is a free public education website published by HigherEdImpact, a 501(c)(3) nonprofit. It turns the findings of Richard A. Detweiler's book *The Evidence Liberal Arts Needs* (MIT Press, 2021) into practical help for seven audiences: students choosing a college, college students, parents, school counselors, faculty, college leaders and policymakers. The study behind it interviewed 1,000 college graduates about their college experiences and their lives ten, twenty and forty years later.

Every audience page opens with a two-minute quiz. The result leads the visitor to the recommendations, tools and downloads for them.

## 2. Where things stand, and the job

The site in this repository is already built and its visual design is finished. Most pages, though, were built from an older text (`What_College_Is_Really_For_Revised_Site_Text_2026-10-12_2.docx`) and checked against Revision 6 only for selected requirements. Home and Choosing a College follow Revision 6; In College, Parents, Faculty, College Leaders, Policymakers, Understanding College and The Research are mostly the older text; Counselors was built from the counselor kit PDF; and parts of What Matters in College, About and Privacy were written during the build. Most audience pages also lack the Revision 6 layout (quiz at the top, sticky sidebar, tabs).

**The job:** make every page match this kit, page by page, without changing the visual design.

**The page files in `_kit/pages/` are the only source for text.** The October 12 document, `Website_Layout_Review_Revision6.docx`, the `artifacts/*-source.txt` files and the current page text are no longer sources. Where they differ from the page files, the page files win.

### Keep

- **The visual design:** `src/styles/` (tokens, type scale, cards, `refine.css`, `visual.css`), the self-hosted fonts and the icons. Reuse existing classes; add new styles only for the building blocks in section 6 that don't exist yet.
- **The build:** `build.js` and `src/partials/`. Edit files in `src/`, then run `node build.js`. Never edit the generated pages at the repository root.
- **The quiz logic:** scoring, tie-breakers, saved results, Copy, Email and Share in `src/scripts/<page>.js`. Change what the quizzes say and where they appear, not how results are scored. If the kit's quiz needs a scoring change, ask first.
- **The tool pages** (`src/pages/tools/`, `src/scripts/tools.js`), the downloads (`src/downloads/`), the What Matters chart (`src/scripts/chart.js`, `src/data/big-picture.json`), the notes panel and the SEO layer.

### Change

- **Page text:** replace the text of each page body in `src/pages/<page>.html` with its page file, word for word.
- **Quiz text:** replace the text in `src/data/<page>.json` with the "Quiz: full text" section of the page file, word for word. Add fields where the kit has parts the data lacks, and render them in `src/scripts/<page>.js` in the kit's order.
- **Notes:** replace each page's entry in `siteNotes` in `build.js` with the page file's notes panel, in the same order and with the same numbers.
- **Layout:** add what section 6 lists to the six audience pages that lack it.

## 3. Rules that matter most

1. **The text is final. Copy it exactly.** Do not rewrite, shorten, summarize, merge, reorder or "improve" any sentence, heading, quiz question, answer or result. Do not keep text from the current pages that the page file doesn't have, and do not write new text, except labels for controls. If something seems wrong or missing, stop and ask; do not fix it silently.
2. **Never change a number.** Every percentage and figure in the page files was checked against the book. Do not round, recalculate, add or carry over figures.
3. **Instructions are not page text.** Anything in *italics followed by a colon* (for example *Layout:*, *Sidebar:*, *Always visible:*), anything in *italic parentheses* such as *(card linking to the tool page)*, and the markers in section 5 tell you how to build the page. They do not appear on it.
4. **Keep the build dependency-free.** Plain HTML, CSS and JavaScript, no frameworks, no new packages in the published site, nothing loaded from outside sites.
5. **Accessible and phone-friendly.** Every page must work at 1,440, 1,024 and 390 pixels wide, by keyboard alone, and with a screen reader (WCAG 2.1 AA). Existing focus, contrast and reduced-motion work must keep passing.
6. **One page or one task per session.** Say what you changed, run the checks in section 12, and stop.

## 4. Pages and where they live

| Page | Page file (text) | Page body | Quiz text | Quiz script | Notes (in `build.js`) |
| --- | --- | --- | --- | --- | --- |
| Home | pages/01_home.md | src/pages/home.html | – | – | `siteNotes.home` |
| Choosing a College | pages/02_choosing-a-college.md | src/pages/choosing-a-college.html | src/data/choosing.json | src/scripts/choosing.js | `siteNotes.choosing` |
| In College | pages/03_in-college.md | src/pages/in-college.html | src/data/in-college.json | src/scripts/in-college.js | `siteNotes['in-college']` |
| Parents | pages/04_parents.md | src/pages/parents.html | src/data/parents.json | src/scripts/parents.js | `siteNotes.parents` |
| Counselors | pages/05_counselors.md | src/pages/counselors.html | src/data/counselors.json | src/scripts/counselors.js | `siteNotes.counselors` |
| Faculty | pages/06_faculty.md | src/pages/faculty.html | src/data/faculty.json | src/scripts/faculty.js | `siteNotes.faculty` |
| College Leaders | pages/07_college-leaders.md | src/pages/college-leaders.html | src/data/college-leaders.json | src/scripts/college-leaders.js | `siteNotes['college-leaders']` |
| Policymakers | pages/08_policymakers.md | src/pages/policymakers.html | src/data/policymakers.json | src/scripts/policymakers.js | `siteNotes.policymakers` |
| Understanding College | pages/09_understanding-college.md | src/pages/understanding-college.html | – | src/scripts/understanding.js | `siteNotes.understanding` |
| What Matters in College | pages/10_what-matters.md | src/pages/what-matters.html | – | src/scripts/chart.js | `siteNotes['what-matters']` |
| The Research | pages/11_the-research.md | src/pages/the-research.html | – | – | `siteNotes.research` |
| About | pages/12_about.md | src/pages/about.html | – | – | `siteNotes.about` |
| Privacy | pages/13_privacy.md | src/pages/privacy.html | – | – | `siteNotes.privacy` |
| Tool pages (5) | pages/14_tools.md | src/pages/tools/*.html | (scorecard rows: `scorecard` in choosing.json; plan cards: `planCards` in in-college.json) | src/scripts/tools.js | the tools' own entries |
| Header, footer, quiz block, result card, sidebar, notes panel | 02_SHARED_ELEMENTS.md | src/partials/ and each page | | src/scripts/ui.js | |

The page titles and search descriptions are in the `pages` list in `build.js`; take them from each page file's *Browser title* and *Search description* lines.

Each page file has a wireframe in `wireframes/` showing the order and rough size of the blocks on a laptop and the order on a phone.

## 5. How to read the page files

| In the page file | What to build |
| --- | --- |
| `*Address:*`, `*Browser title:*`, `*Search description:*`, `*Sharing card:*` | The file name, title, description and sharing tags (in `build.js`). Not visible text. |
| `*Layout:* …` and other italic notes | Build instructions. Not visible text. |
| A short plain line just before the `##` headline (for example "For Students Choosing a College") | The small section label above the headline (`.section-label`). |
| `##` | The page's `<h1>`. Lower levels step down from there without skipping (`###` → h2, `####` → h3). |
| `#### Pull-out (collapsed): Title` … `*End of pull-out.*` | A collapsed pull-out, `<details class="pullout">`, as on Choosing a College. "Title" is its summary line; everything between is inside. |
| `*Always visible:* sentence` | The sentence shown above the next pull-out, outside it. |
| `[Term: *word* is explanation]` | A term explanation attached to the word just before it, `<details class="term">` as on Choosing a College. |
| `[Button: Label] *(target)*` | A button-styled link to the target. |
| `[Link: Label]` | A text link; its target is given nearby or obvious from context (ask if not). |
| `*Small link:* …` | A small text link, usually skipping past the quiz to the first recommendation. |
| `*Sidebar:* a · b · c` | The sidebar cards, in that order (section 6.3). |
| `[1]`, `[2, 5]` in text | Note references, `<sup><a class="source-note" href="#note-3" data-note="note-3" title="See source">3</a></sup>`. `[2, 5]` becomes two links. |
| `*Notes panel …:* **[1]** … **[2]** …` | The page's sources, in number order, for `siteNotes` in `build.js`. |
| `*At the end of the page:* [Link: Sources for this page]` | The visible link above the footer that opens the notes panel. |
| `> "Quotation" — Name, description (source)` | A pull quote. |
| Tables | Real HTML tables with header cells; on phones they scroll sideways inside their box or become cards where the page says so. |
| `[[IMAGE:big-picture.png]]` | The What Matters chart (section 8). |
| `[Image: …]` | An image, with that text as its alt text. |
| `## Quiz: full text` and what follows | The page's quiz data in `src/data/<page>.json`. It is not page text. |
| Square brackets after a quiz answer, `[Leadership]` or `[Strong, 2 points]` | What that answer counts toward (the outcome or the points). Hidden from quiz-takers. |
| `[adds advice: X]` | An optional-question answer that adds the situation advice titled X. |
| `*Intro (shown above question 1):* Heading — text` | The quiz's heading and introduction. |
| In each result: the bold title, the lead paragraph, then italic headed parts (*What graduates told us* / *What the research found*, *The numbers (collapsed)*, *Questions to ask*, *Find out on your own*, *If you can't visit*, *Try this one thing*, *On your list*, *Other research agrees (collapsed)*) | The result's fields. Keep every part, in this order. |
| Placeholders such as `[name of analytics service]`, `[date of publication]`, `*(to be replaced with the P.O. box)*` | Leave the placeholder visibly marked; Rick fills it in before launch. |

## 6. Layout: what to add

Choosing a College already has most of the audience-page layout. Use it as the pattern; the other six audience pages need the same.

### 6.1 Quiz at the top (all seven audience pages, including Choosing a College)

The first question is visible as soon as the page opens on a 1,440 × 900 laptop screen, answered in place with no pop-up. Today every audience page opens with a large hero and a "Take the quiz" button, and the quiz begins below the first screen (on Parents, about 4,000 pixels down).

- Put the quiz section directly under the headline and intro, or inside the hero beside them, so its first question and first answer end above 900 pixels. Keep the hero's side panel ("Does a famous name matter?", "What about getting a job?" and so on) beside the headline; if it would push the quiz down, move it to just below the quiz.
- Remove the "Take the quiz" button that jumps down to the quiz; the quiz itself is the first thing below the intro. Keep the small "Skip the quiz…" link under it.
- Nothing above the quiz previews the "right" answers.
- On phones, the order is headline, intro, quiz, then the side panel.

### 6.2 Two columns with a sticky sidebar (six pages that lack it)

In College, Parents, Counselors, Faculty, College Leaders and Policymakers get the same structure as Choosing a College: `.audience-layout` with `.audience-main` and `aside.audience-sidebar`. On laptops the sidebar stays in view while reading; below 1,024 pixels it moves after the main content.

### 6.3 Sidebar cards

From the page's `*Sidebar:*` line, in order: Your result (or "Take the two-minute quiz" before it is taken), the page's tool or download, Where to go next (three links, one always "See all the findings" → what-matters.html), and Sources for this page. Reuse the `.sidebar-card` markup and `data-sidebar-result` behaviour from Choosing a College.

### 6.4 Tabs (In College and Faculty)

The five moves (In College) and five practices (Faculty) are tabs on laptops and stacked sections on phones, replacing today's stacked collapsible cards. Use the WAI-ARIA tabs pattern (`role="tablist"`, `role="tab"`, `role="tabpanel"`, arrow keys move between tabs, Home and End go to the first and last). Without JavaScript, all panels show in order. After the quiz, the moves or practices answered "Not yet" or "Partway" come first and are marked "Your next move"; keep the existing sorting logic and point it at the tabs.

### 6.5 Summary, then numbers

Where the page file gives a summary in words followed by `*Always visible:* Want the specific percentages?` and a "The numbers…" pull-out, build exactly that: the summary in view, the figures collapsed. This applies to Choosing (done), In College, Parents, Counselors, Faculty (inside each tab), College Leaders and Policymakers.

### 6.6 Term explanations

Use the existing `<details class="term">` pattern from Choosing a College for every `[Term: …]` in the page files (In College, Parents, Counselors, Faculty and Understanding College have them).

### 6.7 Forms belong on the tool pages

Remove the One-Semester Plan form from In College, the course self-audit form from Faculty, the checklist from College Leaders and the brief from Policymakers. Each page keeps one card linking to its tool page, as Choosing a College does for the scorecard. The tool pages already work and pre-fill from the quiz.

### 6.8 Long-read pages

Understanding College, What Matters in College and The Research keep their current "On this page" outline. No change needed.

## 7. Notes panel (sources)

The notes system already works: `siteNotes` in `build.js` builds the panel, `<sup><a class="source-note">` opens it, and each page has a "Sources for this page" link. For every page:

- Replace the page's `siteNotes` entry with the page file's notes panel entries, keeping the page file's numbers. Notes are numbered from 1 on each page in the order they first appear, quiz text included.
- Put each `[n]` from the page file in the same place in the text, and in the quiz data where the quiz text has it.
- Remove notes and note numbers that the page file doesn't have.
- The sidebar's "Sources for this page" card and the link above the footer both stay.

## 8. The What Matters chart

Keep the current chart. Before calling the page done, check `src/data/big-picture.json` against the text table in pages/10_what-matters.md, cell by cell. The text table goes in a pull-out titled "Show as a table" under the chart. Everything else on the page comes from the page file. The current "What the chart says", "What stands out", "What this does not say" and outcome-by-outcome text were written during the build, and several of their figures are wrong, so replace them entirely.

## 9. Quizzes

For each audience page:

1. Replace the quiz text in `src/data/<page>.json` with the page file's quiz section, word for word: intro, the line shown with every question, questions, answers, optional question, tie-breaker, every part of every result, and situation advice.
2. Where a result in the kit has parts the data and script lack (for example "If you can't visit", "On your list", "The numbers", "Other research agrees"), add the fields and render them in the kit's order. Use the labels from 02_SHARED_ELEMENTS.md ("The result card").
3. If an answer's outcome or points in the kit differ from the data, stop and list the differences for Rick before changing anything.
4. Keep the result in place at the top of the page after the last question, saved for a return visit, with See the recommendations, Copy my questions, Email this to me, Share my result and Retake the quiz.
5. **Fix the In College return-visit error.** On a return visit or a shared result link, `applyPracticeState` in `src/scripts/in-college.js` (around line 184) reads `scores[index]` when the saved result has no scores, and the page throws "Cannot read properties of undefined". Guard for missing scores and keep the default order in that case. Check the other quiz scripts for the same pattern.
6. Run the repository's quiz audits (`node artifacts/quiz-audit.js`, `node artifacts/counselors-quiz-audit.js`) after each quiz, so every answer path still gives a valid result.

## 10. Publishing

GitHub Pages publishes the repository root, so everything there can be opened by anyone. Before launch, move these out of what is published:

- both Word documents, `PHASES.md`, `README.md` (or keep a short public one), the `artifacts/` folder, `src/`, `build.js`, `_kit/` and `foundation.html`.

The simplest way is to build into a `docs/` (or `site/`) folder and set GitHub Pages to publish that folder. Do this once, at the end, and confirm that each of those paths returns "not found" on the live site.

## 11. Rick decides before launch

- **Peace Corps line on About.** Build it as written. Rick will confirm it.
- **Visit counting.** The Privacy page file describes privacy-friendly visit counts with a placeholder name. Build it as written. If the site launches without them, Rick will say so and that section comes out.
- **"Forbes best higher education book of 2021"** is on the current About page but not in the page file. Leave it out unless Rick adds it.
- **The P.O. box, the sharing image, the annual summary PDF and the custom domain.**

## 12. Done means

A page is done when all of these are true:

1. `node build.js` runs without errors.
2. `node _kit/checks/check-text.js <page>` reports **PASS**: every sentence in the page file is on the page or in its quiz data, nothing extra, and every percentage matches. Fix every MISSING, CHANGED, EXTRA and FIGURES line it prints. If a reported difference looks wrong to you, ask rather than changing the page file.
3. `node _kit/checks/check-layout.js <page>` reports **PASS** for every line (needs a local server; see the script's first lines).
4. The repository's own suites still pass: `node artifacts/run-all-checks.js`. Where an old assertion encodes the October 12 text, update the assertion to the page file, and say which ones you changed.
5. The page is checked by hand at 1,440 and 390 pixels wide: take the quiz, reload, open a shared result link, open every pull-out, tab, term and note.
6. Search the built files: "87.5", "88.45" and "Ibid" appear nowhere; "55 to 65" appears only on What Matters in College and The Research.
