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


<!-- ============================================ -->

# Shared elements (every page)

Build these as described in 01_PROJECT_BRIEF.md. Text is final; copy it exactly.

## Header (every page)

What College Is Really For

[Menu: Perspectives] I'm choosing a college · I'm in college · I'm a parent · I'm a counselor · I teach · I lead a college · I make policy

Understanding College · What Matters in College · The Research · About

## Footer (every page)

What College Is Really For

A public education program of **HigherEdImpact**, a 501(c)(3) nonprofit organization (EIN 87-2050100). No sign-up, no advertising.

Based on interviews with 1,000 college graduates, ages 25 to 65, from every kind of college, reported in Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021).

Understanding College · What Matters in College · The Research · About HigherEdImpact · The Book · Privacy

HigherEdImpact · 18670 Nixon Ave., West Linn, Oregon 97068 *(to be replaced with the P.O. box)* · Detweiler@higheredimpact.org · [higheredimpact.org](https://higheredimpact.org)

© 2026 HigherEdImpact. Research findings © Richard A. Detweiler.

## Shared by all seven audience pages

### The quiz block (top of the page)

The quiz runs in place at the top of the page, with no pop-up. The first question is visible as soon as the page loads.

*On the student, parent and counselor pages, result cards use plain headings ("What graduates told us", "Questions to ask", "Find out on your own") and put figures in a collapsed "The numbers" line. On the faculty, leaders and policy pages they keep "What the research found" with figures shown.*

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

*Small link under the quiz:* Skip the quiz and go to the recommendations

### The result card (after the last question)

The result appears at the top of the page and stays there. It is saved in the visitor's browser, so it is still there on a return visit.

The result card contains the result's title and lead, the finding, questions to ask, a way to check without asking anyone, "Try this one thing", the supporting research (collapsed), and any situation advice the visitor picked. Student, parent and counselor results use "What graduates told us", "Questions to ask" and "Find out on your own", with figures in a collapsed "The numbers" line; faculty, leader and policy results use "What the research found", "Ask these out loud" and "Check it without asking anyone".

Below the result, on every quiz:

- **Pull-out (collapsed): How to read these numbers.** A figure such as "24% more likely" compares two groups. If 57% of one group reports a higher income against 46% of another, the first group's rate is 24% higher than the second (57% divided by 46%). Statisticians call this the incident risk ratio, and the increase expressed as a percentage is the percent relative effect. The purpose of this statistic is not to predict how often an outcome will happen (if you do X, then Y will happen Z percent of the time) but to identify the experiences that make an outcome more likely. The bigger the number, the more substantial the effect. Think of it like a bet: if you were told that doing something in particular made you 24% more likely to win, would you do it? All reported effects are statistically significant. The study interviewed people once and asked them to look back, so it shows an association between experiences and outcomes, not proof of cause. However, extensive research by others supports the importance of these experiences, from neuroscience (as reported in the book) to the other studies cited on this site. Read how the study was done.
- This study compared graduates who had more or less of each college experience, at every kind of college; it did not compare kinds of colleges. The results held for graduates of all types of colleges, big and small, private and public, prestigious and not, liberal arts and not. The result shows a few findings; [What Matters in College](what-matters.html) shows them all, and The Research page explains more.
- [Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result:* copies a link that opens the page with this result showing, for a parent, a counselor or a friend.

### The sidebar (beside the recommendations, on laptop screens)

- **Your result:** the result title, with a link back to it. Before the quiz is taken: "Take the two-minute quiz".
- **The page's tool or download**, as one card.
- **Where to go next:** three links, one of them always [What Matters in College](what-matters.html) ("See all the findings").
- **Sources for this page:** opens the notes panel.

On a phone, the sidebar cards follow the recommendations.

### The notes panel

Every page that cites research has a notes panel. Note numbers are numbered from 1 on each page, in the order they first appear (quiz text included), and every study named in the text carries a number.

Readers can open the panel three ways, so no one has to know it is there:

- **The note numbers themselves.** Each small raised number is a link, underlined on hover and focus, with a tooltip ("See source"). Clicking it opens the panel scrolled to that source.
- **"Sources for this page" in the sidebar**, with a small book icon.
- **A visible "Sources for this page" link at the end of the page**, just above the footer, shown on phones as well.

The panel slides in from the side, lists the page's sources in number order, highlights the one that was clicked, and closes with an X, the Escape key or a tap outside it. With JavaScript off, the same list appears as a plain "Sources" section at the end of the page, and the note numbers link to it. It replaces the separate "Sources and notes" sections.


<!-- ============================================ -->

# Page file: Home

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/01_home.png. Every visible word below is final; copy it exactly.

*Address:* the site's home page, on the custom domain once chosen (the GitHub address forwards to it)

*Browser title:* What College Is Really For

*Search description:* What kind of college education lasts a lifetime? It's not the major or the ranking. It's what happens there. Two-minute quizzes for students, parents, counselors, faculty, college leaders and policymakers.

*Sharing card:* What kind of college education lasts a lifetime? · It's not the major. It's not the ranking. It's what happens there.

## What kind of college education lasts a lifetime?

### It's not the major. It's not the ranking. It's what happens there.

We asked 1,000 people, ten, twenty and forty years after college, about their college years and about their lives now. The ones who were leading, giving back, still curious, doing well and finding their lives worthwhile had something in common. It had less to do with where they went or what they majored in, and more to do with what happened to them there.

#### Start at the end *(beside the headline)*

Most people choose a college by starting with what is easiest to see: the name, the rank, the price, the first salary. Start at the other end.

**First,** picture the life you want: is it work you enjoy, people who count on you, a mind that stays curious, enough to live well, or a sense that it all means something?

**Second,** ask what kind of college experience leads there.

**Third,** look for the colleges where that happens, and only then choose.

### Where are you starting?

Each of these choices opens with a two-minute quiz. There are no wrong answers, and what you see next depends on what you say.

#### I'm choosing a college

"Who do I want to become, and which colleges will help me get there?"

[Link: Start the 2-minute quiz]

#### I'm in college

"Am I getting the part of college that lasts?"

[Link: Start the 2-minute quiz]

#### I'm a parent

"What do I hope college will give my child, for the rest of their life?"

[Link: Start the 2-minute quiz]

#### I'm a counselor

"How do I help each student find a college that's right for the life they want?"

[Link: Start the 2-minute quiz]

#### I teach

"Which parts of my teaching will still matter to students in thirty years?"

[Link: Start the 2-minute quiz]

#### I lead a college

"Do our budget and incentives protect and enhance what changes students' lives?"

[Link: Start the 2-minute quiz]

#### I make policy

"What should we assess and measure about college that is worthwhile over a lifetime?"

[Link: Start the 2-minute quiz]

*Layout: seven cards. On laptops, the three student-and-family cards (choosing, in college, parent) and the counselor card form the first row of four; the three professional cards (teach, lead, policy) form the second row.*

The Study

### One thousand graduates, looking back

- **1,000 graduates,** each interviewed one on one.[1]

- **Ages 25 to 65:** about ten, twenty and forty years after college.

- **Every kind of college:** public and private, large and small, selective and not.

- **Published by MIT Press** in 2021, and named by *Forbes* one of the best higher education books of that year.

*Reviewer quotes about the book go here (permission confirmed).*

[Link: What we know about what matters in college: all the findings] · [Link: How the study was done]

### What a good life after college looked like

The study looked at six parts of graduates' adult lives:

- **Leading:** leading groups, teams and organizations

- **Giving back:** volunteering, giving, voting

- **Still learning:** reading, studying and learning for the rest of their lives

- **A rich life:** arts, ideas and culture

- **Fulfillment:** a life that feels meaningful and satisfying

- **Doing well:** a good position and income

### The book

[Image: Cover of The Evidence Liberal Arts Needs]

Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021).

The research on this site is reported in this book. [Link: About the book and the study]

*Line under the book band:* What College Is Really For is a public education program of HigherEdImpact, a 501(c)(3) nonprofit. [Link: About HigherEdImpact]

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page):* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5.


<!-- ============================================ -->

# Page file: Choosing a College

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/02_choosing-a-college.png. Every visible word below is final; copy it exactly.

*Address:* choosing-a-college.html

*Browser title:* Choosing a College | What College Is Really For

*Search description:* A two-minute quiz for high school students. Figure out what you want college to do for you, and get questions to ask, whether or not you can visit.

For Students Choosing a College

## Rankings can't tell you what college will do for you.

Majors, price, location, dorms. They all matter. None of them tell you who you'll be at 28, or whether you'll love your work, have people who count on you, or feel like your life means something. Start with the life you want, then find the colleges that can help you build it.

#### Does a famous name matter? *(short panel under the headline)*

Researchers disagree, and both sides have evidence:

- **For most graduates, less than people think.** Stacy Dale and Alan Krueger followed earnings for more than 20 years. The earnings advantage of a more selective college was small once students' own abilities were taken into account.[1]

- **For some.** Raj Chetty, David Deming and John Friedman did find that attending an Ivy-Plus college rather than a flagship public university increases a student's chances of reaching the top 1% of earners and of working at a prestigious finance or consulting firm. Ivy-Plus graduates are also overrepresented among Fortune 500 chief executives. However, the great majority of those CEOs, 88.4%, did not attend an Ivy-Plus college, and graduating from an Ivy-Plus college had little effect on average earnings.[2] [Term: *Ivy-Plus* means the eight Ivy League universities plus Stanford, MIT, Duke and the University of Chicago.]

#### What do you want college to do for you?

Five questions, plus one optional. Two minutes. No sign-up, no wrong answers. You'll get your result, questions to ask colleges (including ones you can ask without visiting) and a scorecard for your list.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and see what matters

*The result card appears here after the quiz, followed by:*

### Two things you might be wondering about

*Two pull-outs side by side, each with its opening sentence always visible above it.*

*Always visible:* The price on a college's website is almost never the price you'll pay, and you can find your real price before you apply.

#### Pull-out (collapsed): What will it really cost?

Most students pay less than the posted price, often much less. At private nonprofit colleges, **9 in 10 first-year students get grants** from the college itself, and on average those grants cover more than half of the posted tuition.[3] [Term: a *grant* is money you don't pay back.] Some colleges with high posted prices cost students from lower-income families less than a public university does.

- **Net price calculator:** Every college has one on its website. Put in your family's information and it estimates what you'd pay after grants. [Term: *net price* is the posted price minus grants and scholarships.] Search for the college's name and "net price calculator."

- **College Scorecard (collegescorecard.ed.gov):** From the US Department of Education. It shows what families at your income level actually pay at each college, and how many students graduate.

- **FAFSA (studentaid.gov):** The Free Application for Federal Student Aid, the free form that decides federal grants, work-study jobs and loans; most states and colleges use it for their own aid too. [Link: What is the FAFSA? at studentaid.gov] [Term: *work-study* is a part-time campus job paid for partly by federal aid.]

*End of pull-out.*

*Always visible:* You're not behind. Lots of students figure this out without anyone at home who has done it, and five steps matter most.

#### Pull-out (collapsed): First in your family to go to college?

1. **Find someone to help you this year:** If you have a school counselor, say: "I want to go to college, and I'm the first in my family. What should I be doing now?" Counselors expect this question. If you can't get time with a counselor, see the box below this list.

2. **Try three net price calculators:** Include at least one private college you assumed was too expensive.

3. **Ask about fee waivers:** If money is tight, you can usually apply to colleges and take the SAT or ACT for free. Your counselor can request the waivers. [Term: a *fee waiver* lets you skip a fee you can't afford.]

4. **File the FAFSA early:** File in the fall of senior year as soon as it opens. Some aid runs out. [Term: the *FAFSA* (Free Application for Federal Student Aid) is the free form that decides federal grants, work-study jobs and loans; most states and colleges use it for their own aid too. File it at studentaid.gov, which also has step-by-step help. It opens each fall for the following school year.]

5. **Keep every path open:** Starting at a community college and transferring to a four-year college is a real path. So is a four-year college close to home. The questions on this site work for all of them.

**No counselor, or one with hundreds of students?** You can still get help, free:

- **A teacher, coach, librarian or family friend who went to college.** Ask: "Can you help me figure out where to apply and how to pay for it?" Most people are glad to be asked.
- **Free college advising programs.** The federal TRIO programs Upward Bound and Talent Search help students from lower-income families and first-generation students prepare for and apply to college. College Advising Corps places recent college graduates as advisers in many high schools. Ask at school whether either is there, or search for "college access program" and your town.
- **The colleges themselves.** Every admissions office has a counselor assigned to your area. Email them your questions; answering them is their job.
- **A nearby community college.** Its advising and financial aid offices will often help anyone in the community.
- **Trusted free websites:** studentaid.gov (federal financial aid) and collegescorecard.ed.gov (costs and graduation rates).

> "Since a child, I wanted to become a doctor, but many were not supportive. Repeatedly, I heard, 'You are black, poor, and a girl. Being a doctor doesn't happen to people like you.'" Her college education, she writes, "paved the way for me to sustain and ultimately become a physician." — Theressa, physician (*The Evidence Liberal Arts Needs*, p. 112)

*End of pull-out.*

### What graduates told us

We talked with 1,000 people who finished college ten, twenty and forty years ago.[4] The ones who were leading things, giving back, still learning, doing well and happy with their lives weren't mostly the ones from famous colleges or "safe" majors. They were the ones who had certain kinds of experience in college:

- **Professors who knew them.** Someone noticed them, talked with them outside class, and stuck with them. Many had a mentor whose influence lasted for years.

- **Room to explore.** They took lots of classes outside their major, including ones they never expected to like.

- **Classes that made them think.** They talked, wrote and argued, and they had to question their own ideas, not only memorize.

- **Being part of something.** A team, a club, a lab, a paper, a cause. Something they showed up for every week.

- **People unlike themselves.** Friends and classmates who saw the world differently.

The first and fourth of these, professors who know you and being part of something, are what the study calls **an authentic learning community**: a college where students and faculty are involved with one another outside class as well as in it. Of everything the study measured, it was the experience most consistently linked to every part of adult life.

> "I got to study the sciences while also jumping into the theater. I got to write my thesis on religion while studying abroad in the U.K. I was surrounded by an eclectic mix of peers who pushed me." — Steve, actor (*The Evidence Liberal Arts Needs*, p. 139)

These experiences happen at every kind of college. At some, they're built in; in the study, liberal arts colleges were on average twice as likely to provide them. At others, especially large universities, they're there, but you have to go looking for them.

**What these experiences were linked to:**

- **An authentic learning community** (professors who knew them, a mentor, being part of campus life): graduates were more likely to be leaders, to be civically involved, to keep learning, to be involved in the arts and culture, to feel fulfilled and, over a long career, to be successful.

- **A mentor whose influence lasted:** more likely to lead, to volunteer, to keep learning, to take part in culture and to feel fulfilled.

- **Room to explore:** more likely to earn more and, over a long career, to be successful. Major didn't predict long-term success.

- **Classes that made them think:** far more likely to feel their lives were fulfilling, and more likely to keep learning.

- **People unlike themselves:** more likely to lead and to keep learning.

*Always visible:* Want the specific percentages?

#### Pull-out (collapsed): The numbers behind this

- **An authentic learning community** (professors who knew them, a mentor, being part of campus life): graduates were 25% more likely to be leaders, 42% more likely to volunteer and 56% more likely to give a larger share of their income, 31% more likely to keep learning, 40% more likely to be involved in the arts and culture, and 46% more likely to say their lives felt fulfilling. Finally, over a long career, they were also 32% more likely to say they were successful.

- **A mentor whose influence lasted:** 26% more likely to be leaders, 28% more likely to volunteer, 23% more likely to keep learning, 31% more likely to be involved in culture and 34% more likely to feel fulfilled.

- **Room to explore** (more than half of classes outside the major): 24% more likely to earn more as adults, and 53% more likely to say they were successful and 72% more likely to earn more over a long career. Major didn't predict long-term success.

- **Classes that made them think:** graduates whose professors made them question their own arguments were 149% more likely (about two and a half times as likely) to say their lives felt highly fulfilling and 37% more likely to keep learning.

- **People unlike themselves:** frequent conversations with people of different beliefs and values: 26% more likely to be leaders and 38% more likely to keep learning.

"26% more likely" means leadership was 26% more common among graduates who had more of that experience than among those who had less of it. [See all the findings: What Matters in College](what-matters.html) · [Read how the study was done](the-research.html)

*End of pull-out.*

*Always visible:* These college experiences made an even bigger difference for students from families with the least money.

#### Pull-out (collapsed): If money is tight, this matters even more

Among graduates well into their careers who grew up in lower-income families, those who took more than half their classes outside their major were **72% more likely** to say they were successful and **75% more likely** to report a higher income. Those who had been part of an authentic learning community (close relationships with professors outside class, and a mentor) were **64% more likely** to say they were successful.[5] So when you compare colleges, don't just ask what it costs. Ask whether you'll get these experiences there.

*End of pull-out.*

### Your college timeline: what to do, and when

*Shown open as six steps across the page (two rows of three on a laptop), like the parent's timeline. A printable version is in the parent checklist.*

1. **Junior year: find your helpers.** Talk with your school counselor, or if you can't get time with one, a teacher, coach or one of the free programs in the "First in your family" box. Take this site's quiz, and try three net price calculators, including one at a private college you assumed was too expensive.

2. **Junior and senior years: visit.** Visit several colleges, in person if possible and online if not, to get a feel for the kind of college that fits you. Bring the questions from your quiz result, and ask students when a professor last talked with them outside class.

3. **Summer before senior year: make your list.** Build a balanced list: colleges you're likely to get into and can afford, some good matches, and a few reaches. Ask about fee waivers if money is tight.

4. **Fall of senior year: apply and file the FAFSA.** Send applications and file the FAFSA at studentaid.gov as soon as it opens; some aid runs out. Check whether any college also asks for the CSS Profile.

5. **Spring of senior year: compare offers.** Compare financial aid offers side by side on net price (cost minus grants and scholarships), not loans. If an offer falls short, ask the aid office to review it.

6. **The final choice.** Don't decide on cost, reputation or job preparation alone. Go back to the life you want, and ask which college is most likely to give you the experiences that make a lifelong difference.

### Can't visit? You can still find out

Most of what you need to know, you can find from home.

- **Virtual tours and online info sessions:** most colleges have both. Ask your quiz questions in the chat.

- **Talk to a real student:** many admissions offices will connect you with one by email or video. Ask the student, not the brochure.

- **Sit in online:** some colleges let you watch a class. Ask.

- **Read what students write:** the student newspaper, club pages and student government notes show what students actually do.

- **Fly-in programs:** some colleges pay travel costs for lower-income students to visit. Search for the college's name and "fly-in program," or ask your counselor.

### Before you fall for a campus

*Dealbreakers and good signs sit side by side.*

**Dealbreakers first:**

- Is this a place that will help me become who I want to be, not just get a degree?

- Can my family and I afford it all the way to graduation, after grants and scholarships?

- Does it have what I might study, with room to change my mind?

- Do students like me finish here? [Term: the *graduation rate* is the share of students who finish in four years, and within six years. Ask for the rates for students like you.]

- Will I feel like I belong, safe and supported?

- Are housing, health, disability and advising services good enough for what I need?

**Why belonging is a dealbreaker:** feeling that you belong isn't a luxury; it's essential. When you visit, in person or online, ask students: "When did you first feel at home here, and what helped?" Gregory Walton and Geoffrey Cohen found that a one-hour exercise, in which first-year students read how older students' worries about belonging had faded, reduced the racial gap in grades by about half through graduation. A 2023 study of nearly 27,000 students at 22 colleges and universities found a similar exercise raised the share who completed their first year full-time, especially for students from groups that had historically progressed at lower rates, and most at colleges that gave students real opportunities to belong.[6, 7]

**Good signs at any college:**

- Professors know students and talk with them outside class.

- In class, students talk, write, argue and solve problems.

- You have room to take classes outside your major.

- Students spend real time with people who think and live differently.

- You get to do real things: research, projects, internships, performances, service.

#### Pull-out (collapsed): Words colleges use (plain translations)

- **Major:** The subject you study most.

- **Elective:** A class you choose to take, not one your major requires.

- **General education:** Classes every student takes in different subjects, whatever the major.

- **Seminar:** A small class built on discussion.

- **Humanities:** Literature, history, philosophy, languages and the arts.

- **Liberal arts:** Not a list of majors. A way of learning: lots of subjects, small discussions, writing, and getting to know your professors.

- **Adviser:** The person who helps you choose classes and plan.

- **Mentor:** An adult who takes a lasting interest in you and your goals.

- **Office hours:** Set times when a professor is free to talk with any student, no appointment needed.

- **Internship:** A short job in a field you're curious about.

- **Common Data Set:** A standard report most colleges post online, with class sizes, costs and graduation rates.

*End of pull-out.*

### Your College Scorecard *(card linking to the tool page)*

Compare your top colleges on what you'll actually experience there, not what their websites say. Your quiz result is starred. There are questions for big universities, small colleges and community colleges, and you can add what matters most to you.

[Button: Open the College Scorecard] *(tools/college-scorecard.html)*

*Sidebar:* Your result · College Scorecard · Where to go next: What Matters in College (all the findings), In College (how to get these experiences wherever you go), Understanding College (kinds of colleges, in plain words) · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Stacy Dale and Alan B. Krueger, "Estimating the Effects of College Characteristics over the Career Using Administrative Earnings Data," *Journal of Human Resources* 49, no. 2 (2014): 323–358. **[2]** Raj Chetty, David J. Deming and John N. Friedman, "Diversifying Society's Leaders? The Causal Effects of Admission to Highly Selective Private Colleges," NBER Working Paper No. 31492 (July 2023). **[3]** National Association of College and University Business Officers, *2025 Tuition Discounting Study* (2026), as reported by Higher Ed Dive. **[4]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[5]** Richard A. Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021), pp. 162–166 and figures A5.6a to A5.6d; liberal arts colleges and the six experiences, pp. 191–192. **[6]** Gregory M. Walton and Geoffrey L. Cohen, "A Brief Social-Belonging Intervention Improves Academic and Health Outcomes of Minority Students," *Science* 331 (2011): 1447–1451. **[7]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[8]** Alexander W. Astin, *What Matters in College? Four Critical Years Revisited* (Jossey-Bass, 1993). **[9]** George D. Kuh, *High-Impact Educational Practices: What They Are, Who Has Access to Them, and Why They Matter* (AAC&U, 2008). **[10]** Ernest T. Pascarella and Patrick T. Terenzini, *How College Affects Students*, vol. 2 (Jossey-Bass, 2005). **[11]** Richard J. Light, *Making the Most of College: Students Speak Their Minds* (Harvard University Press, 2001). **[12]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[13]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993).


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person.

*Intro (shown above question 1):* What do you want college to do for you? — Five questions, plus one optional. Two minutes. There are no wrong answers, and you do not pick your own result. It comes from your answers.

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

### Question 1: Ten years from now, which of these would make you proudest?

- Running something I built, or helped build. [Leadership]

- Giving time or money to something bigger than me. [Civic Involvement]

- Still learning something new every year. [Continued Learning]

- A life with art, ideas and other cultures in it. [Cultural Involvement]

- Feeling like my life means something. [Fulfillment]

- Doing well enough to support the people I love. [Personal Success]

### Question 2: Which college story would make you say, "that is what I came for"?

- A professor asked me to lead a project, and I did it. [Leadership]

- I spent a semester working on a problem in the town around campus. [Civic Involvement]

- I took a class I never expected to like and it changed what I study. [Continued Learning]

- I argued about books, music and ideas I would never have found at home. [Cultural Involvement]

- I finally worked out what I actually care about. [Fulfillment]

- I got the internship, and then the offer. [Personal Success]

### Question 3: On a campus visit, what would you most want to see with your own eyes?

- Students running the clubs, the teams and the newspaper. [Leadership]

- Students working alongside people off campus. [Civic Involvement]

- A library or lab busy at night with students who want to be there. [Continued Learning]

- A concert, a gallery or a performance with students in the room. [Cultural Involvement]

- Students and professors talking about something that is not on the test. [Fulfillment]

- Students presenting real work to people from outside the college. [Personal Success]

### Question 4: What do you most want to be good at by the time you graduate?

- Getting people to work together. [Leadership]

- Making something better for the people around me. [Civic Involvement]

- Teaching myself whatever I need next. [Continued Learning]

- Being at home with any idea, culture or kind of person. [Cultural Involvement]

- Staying true to myself under pressure. [Fulfillment]

- Figuring out how things work and getting ahead. [Personal Success]

### Question 5: What scares you most about picking the wrong college?

- Being a number in a crowd where I can't make a mark. [Leadership]

- Four years in a bubble, cut off from the real world. [Civic Involvement]

- Learning things that may be out of date in ten years. [Continued Learning]

- A narrow program with no room for anything creative or new. [Cultural Involvement]

- Graduating with a degree and no idea what I want. [Fulfillment]

- Finishing without the skills or contacts to support myself. [Personal Success]

### Optional question: One more, if you like. What else is on your mind? Pick all that fit.

Not scored. It only adds advice to your result.

- How we'll pay for it [adds advice: Paying for it]

- Being the first in my family to go [adds advice: First in your family]

- Feeling like I belong, and finishing [adds advice: Belonging, and finishing]

- Getting in [adds advice: Getting in]

- Not getting my first choice [adds advice: If it is not your first choice]

### Tie-breaker (shown whenever two or more results tie): It's a free Saturday at college. Which one are you most likely to do?

- Run the meeting for a group I helped start. [Leadership]

- Show up for a community project off campus. [Civic Involvement]

- Go down a rabbit hole on something I just got curious about. [Continued Learning]

- Go to a show, an exhibit or a film I know nothing about. [Cultural Involvement]

- Have a long conversation with someone about what matters. [Fulfillment]

- Work on the project, portfolio or application that moves me forward. [Personal Success]

### Results

#### Leadership

**The Leader**

Your answers point to leadership. You want college to be a place where you put yourself in front of people, with something real to run.

*What graduates told us*

The graduates who ended up leading things, at work and in their communities, usually got their start in college, and not in class. They had a professor or mentor who took them seriously, and they got to run something real: a club, a team, a project. The study calls this kind of college an authentic learning community.

So the question isn't whether a college talks about leadership. It's whether students like you actually get to lead there.

*The numbers (collapsed):* Developing larger perspectives: 28% more likely to be leaders (discussing issues such as peace and justice with other students outside class, 27%; frequent conversations with people of different beliefs and values, 26%). An authentic learning community: 25% (a mentor with lasting impact, 26%; often talking with professors outside class about academic subjects, 22%, and about other subjects, 21%). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- Who runs the clubs, the teams and the newspaper here, students or staff?

- How does a first-year student end up leading something by sophomore year?

- How many professors will know my name by the end of my first year?

*Find out on your own*

- Open the student newspaper online and see whether students are writing about decisions, or only about events.

- Look at the student government minutes. Do they decide anything that costs money?

- Count the student organizations, then divide by enrollment. A big list at a huge college can mean fewer seats per student.

*If you can't visit*

- In an online information session, ask: "What is one thing a first-year student here is in charge of?"

- Ask admissions to connect you with a student leader by email, and ask how they got the role.

*Try this one thing:* On your next visit or virtual session, ask one student: "What is something students here decided that actually changed?" The pause before the answer tells you a lot.

*On your list*

- Look for honors colleges, residential learning communities and first-year leadership programs, where students run things early.

- Ask how many student organizations have a faculty adviser who meets with them, and whether first-year students sit on college committees.

- **For community college:** student government, Phi Theta Kappa (the community college honor society) and campus jobs are leadership seats with few competitors.

*Other research agrees (collapsed):* Alexander Astin's study of about 25,000 students at 309 institutions found the peer group to be the single most powerful influence on how students develop, with student-faculty interaction next.[8]

> Strengthening graduates’ readiness for the job market is not only appropriate, it is essential. But it is a floor, not a ceiling. — Richard A. Detweiler

#### Civic Involvement

**The Community Builder**

Your answers point to civic involvement. You want college to connect you to people beyond yourself, and to keep you connected after you leave.

*What graduates told us*

Graduates who were really involved in college, with professors and with other students outside class, were much more likely to be volunteering and giving back years later. So were graduates who talked with professors about life, not just coursework.

One honest note: voting wasn't linked to these college experiences. Volunteering and giving were.

*The numbers (collapsed):* An authentic learning community: 26% more likely to be civically involved, 56% more likely to give a larger share of income and 42% more likely to volunteer. Taking an active part in campus organizations: 30% (62% for giving). Talking with professors about things other than coursework: 37% more likely to volunteer. A mentor with lasting impact: 28% more likely to volunteer and 38% more likely to give. Living on campus: 27%. [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- What share of students do service learning or community-based work, and is it part of courses or added on top?

- Which community partners has the college worked with for more than five years?

- Is there funding for students who cannot afford to do unpaid community work?

*Find out on your own*

- Search the college site for "community partnership" and see whether the same organizations come up across several years.

- Look at whether service appears in course catalogs, not only in the admissions pages.

*If you can't visit*

- Search the college's news pages for "community partner" or "service learning" and look for projects that run year after year.

- Ask a current student by email: "What did you do off campus last semester?"

*Try this one thing:* Ask an admissions officer: "Name one thing students here did in this town last year that the town noticed." Specific answers are a good sign.

*On your list*

- Look for a center for civic engagement or community-based learning, and whether its courses count toward your degree.

- Ask whether service is built into courses or only into clubs.

- **For community college:** you are already in the community; ask about service-learning courses and paid community internships.

*Other research agrees (collapsed):* George Kuh found that service learning and other high-impact practices were tied to better grades and to students returning for a second year, with the largest benefits for underrepresented and low-income students.[9]

> I want to be someone my community can count on. Someone who gives back what was given to me. — A student, quoted by Richard A. Detweiler, Inside Higher Ed, September 2, 2026

#### Continued Learning

**The Lifelong Learner**

Your answers point to continued learning. You want college to leave you curious, not finished.

*What graduates told us*

The graduates who were still curious decades later, still reading, taking classes, learning new things, often started in small discussion classes early in college, working on questions with no single right answer.

Exploring paid off too. Taking lots of classes outside your major was linked to staying curious and, as a bonus, to earning more later.

*The numbers (collapsed):* Developing larger perspectives: 42% more likely to keep learning (discussing issues such as peace and justice with other students, 56%). Developing intellectual skills: 37% (examining the strengths and weaknesses of their own views, 37%; writing papers in most classes, 32%; questions with no single right answer, 25%). An authentic learning community: 31%. A major not tied to one job: 29%. Breadth: 29%. Engaging teaching: 29% (discussion seminars in the first two years, 25%; small first-year classes, 23%). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- How much of my degree can I take outside my major and still graduate in four years?

- How many of my first-year classes will have fewer than 20 students?

- Can I change my major in my second year without losing a semester?

*Find out on your own*

- Open the course catalog and add up the credits a major actually requires. Over half the degree is a warning sign for breadth.

- Look at the class-size table in the Common Data Set, which most colleges post online.

*If you can't visit*

- Download the course catalog and add up the credits your intended major requires.

- Find the Common Data Set online and check the share of classes with fewer than 20 students.

*Try this one thing:* Pick one major you are considering and one you would never choose. Read both sets of requirements. The college that makes it easy to take both is the one with room in it.

*On your list*

- Check how many credits the major requires, and look for honors seminars or first-year interest groups with small classes.

- Ask how many electives remain after the major and general education.

- **For community college:** choose general education courses that transfer, and pick the sections with the most discussion and writing.

*Other research agrees (collapsed):* Ernest Pascarella and Patrick Terenzini, reviewing decades of research, concluded that what students do in college matters far more than which college they attend.[10]

> A liberal education gives us a greater capacity to be good workers. But it will also give us the capacity to be good partners, friends, parents, and citizens. — Fareed Zakaria, In Defense of a Liberal Education, 2015

#### Cultural Involvement

**The Cultural Explorer**

Your answers point to cultural involvement. You want college to widen what you know, who you know and what you notice.

*What graduates told us*

Graduates who stayed connected to art, music, ideas and people from other cultures were more likely to have had small discussion classes early on, and to have spent real time with people whose backgrounds and beliefs were different from theirs.

It's not about how many concerts a college lists. It's whether you actually end up in the room with new ideas and new people.

*The numbers (collapsed):* Span of study: 42% more likely to be culturally involved (many humanities courses, 47%). Developing intellectual skills: 40% (writing papers in most classes, 49%). An authentic learning community: 40% (talking with professors about things other than coursework, 39%). A major not tied to one job: 36%. Engaging teaching: 25% (a large student role in discussion, 47%; discussion seminars early on, 37%). Larger perspectives: 22% (learning about people from other cultures, 39%). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- How do students here end up spending real time with people unlike themselves, not just passing them on a path?

- What share of students study abroad or take part in exchange programs, and what does it cost?

- Which courses are built around discussion rather than lecture?

*Find out on your own*

- Look at the events calendar for an ordinary week in November, not for admitted-students weekend.

- Check whether performances, galleries and lectures are open to all students or only to majors.

*If you can't visit*

- Look at the events calendar for an ordinary week in November, not admitted-students weekend.

- Ask in an online session: "What share of students study abroad, and what does it cost compared with a semester here?"

*Try this one thing:* Ask a current student: "When is the last time you changed your mind about something here, and what did it?"

*On your list*

- Ask whether first-year students get tickets, studio time or seats in small arts courses.

- Ask whether performances and studios are open to students outside the major.

- **For community college:** look at the arts and language courses that transfer, and at your city's museums and venues, which often have student prices.

*Other research agrees (collapsed):* Richard Light’s interviews with Harvard undergraduates found that students who did best got to know faculty, worked in groups, wrote a lot, and learned from peers unlike themselves outside class.[11]

> It’s in Apple’s DNA that technology alone is not enough. It’s technology married with liberal arts, married with the humanities, that yields us the result that makes our heart sing. — Steve Jobs, 2011

#### Fulfillment

**The Meaning Seeker**

Your answers point to fulfillment. You want college to help you work out who you are and what you are for.

*What graduates told us*

This is where the biggest difference in the whole study showed up, and it came from how people were taught. Graduates whose professors made them question their own arguments were about two and a half times as likely to say their lives felt deeply fulfilling.

Classes that talked about big questions, regardless of major (what's right, what matters, what a good life is), and professors who knew students by name pointed the same way.

*The numbers (collapsed):* Developing intellectual skills: 66% more likely to report highly fulfilled lives (examining the strengths and weaknesses of their own arguments, 149%; questions with no single right answer, 61%; writing papers in most classes, 51%). Span of study: 59% (philosophical and ethical questions in most classes, 59%). An authentic learning community: 46% (professors who mostly knew their first name, 67%; a mentor, 34%). A major not tied to one job: 44%. Engaging teaching: 33% (discussion seminars in the first two years, 61%). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- In a typical class here, who does most of the talking?

- Will I be asked to argue against my own position, and in which courses?

- How many of my professors will know my first name?

*Find out on your own*

- Ask to see a real syllabus from a first-year course. Look at whether the assignments have one right answer.

- Sit in on a class if you can, and count the minutes students speak.

*If you can't visit*

- Ask admissions for a real syllabus from a first-year course, or find one on a professor's web page.

- Ask whether you can watch a class online, and count the minutes students speak.

*Try this one thing:* Write down one thing you believe right now. Ask each college: "Which course here would make me defend that, and then attack it?"

*On your list*

- Look for first-year seminars, great-books or honors programs, and small upper-level courses in philosophy, religion or ethics.

- Ask which required courses deal with ethical and philosophical questions, and how they are taught.

- **For community college:** philosophy, ethics and literature courses are often small discussion classes; ask which ones transfer.

*Other research agrees (collapsed):* Gallup and Purdue found that graduates who had a professor who cared about them as a person, made them excited about learning and encouraged their hopes were more than twice as likely to be engaged at work and thriving in their lives.[12]

> Strengthening graduates’ readiness for the job market is not only appropriate, it is essential. But it is a floor, not a ceiling. — Richard A. Detweiler

#### Personal Success

**The Career Builder**

Your answers point to personal success. You want college to pay off. The evidence says it does, in a way most people get backwards.

*What graduates told us*

Here's what surprised people: a specialized program helped graduates get their first job, but that edge faded. Over a whole career, students who explored lots of subjects did better, and major didn't predict long-term success.

That was even more true for students who are most often told to play it safe: those from families with less money and those with lower test scores.

*The numbers (collapsed):* Across all ages, more than half of classes outside the major: 24% more likely to report a higher income (33% for graduates from lower-income families; 34% for graduates who entered with lower test scores). Over a long career: 53% more likely to report greater success and 72% more likely to report a higher income (72% and 75% for graduates from lower-income families). An authentic learning community, over a long career: 32% more likely to report greater success (64% for graduates from lower-income families). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- What share of students complete an internship or a research project, and is there money for students who cannot work unpaid?

- Where are your graduates ten years out, not six months out?

- How much of the degree can I take outside my major and still finish in four years?

*Find out on your own*

- Use the federal College Scorecard at collegescorecard.ed.gov for cost at your income level and completion rates.

- Run the net price calculator on each college’s own website before you fall in love with a sticker price.

*If you can't visit*

- In an online session, ask: "What share of last year's graduates had an internship, and how did they find it?"

- Look up the college's alumni on LinkedIn and see where graduates in your intended major work ten years out.

*Try this one thing:* Ask the career office one question: "What do you know about your graduates at age 35?" Colleges that track that far are thinking about your working life, not your first job.

*On your list*

- Ask what share of students in your intended major complete an internship or research project, and whether there is funding for unpaid ones.

- Ask how alumni networks help graduates find internships and first jobs, and for examples from the last two years.

- **For community college:** ask about transfer agreements with four-year colleges and the earnings of students who transferred and finished.

*Other research agrees (collapsed):* Stacy Dale and Alan Krueger tracked earnings for more than 20 years and found that, for most students, the effect of attending a more selective college fell close to zero once students’ own abilities and ambitions were accounted for; it remained for Black and Hispanic students and for students whose parents had less education.[1]

> I personally think there’s going to be a greater demand in 10 years for liberal arts majors than there were for programming majors and maybe even engineering. — Mark Cuban, 2017

### Situation advice (shown with the result when picked)

#### Paying for it

The price on the website is not the price most students pay. At private nonprofit colleges, about 9 in 10 first-year students receive grants from the college itself, and on average those grants cover more than half of published tuition.[3]

Run the net price calculator on each college’s own site, and check cost at your income level on **collegescorecard.ed.gov**. File the FAFSA at **studentaid.gov** as soon as it opens in the fall of senior year.

#### First in your family

You are not behind. Find one adult to help you this year: your school counselor if you can get time with one ("I want to go to college, and I am the first in my family. What should I be doing now?"), or, if not, a teacher, coach or librarian, a free program such as TRIO Upward Bound or Talent Search or College Advising Corps, or the admissions counselor each college assigns to your area. Ask about application and test fee waivers. Try three net price calculators, including one private college you assumed was too expensive. File the FAFSA early, because some aid runs out.

#### Belonging, and finishing

Vincent Tinto found that students are more likely to stay and finish when they are connected to both the academic and the social life of a college.[13] Ask each college what share of students *like you* graduate (the graduation rate, measured over four and six years), and what support exists in the first six weeks, when most students who leave decide to. Gregory Walton and Geoffrey Cohen found that a one-hour exercise, in which first-year students read how older students' worries about belonging had faded, reduced the racial gap in grades by about half through graduation.[6] A 2023 study of nearly 27,000 students at 22 colleges and universities found a similar exercise raised the share who completed their first year full-time, especially for students from groups that had historically progressed at lower rates, and most at colleges that gave students real opportunities to belong.[7]

#### Getting in

Build a list with colleges you are likely to get into and can afford, some matches, and a few reaches. Don't get hung up on prestige: Dale and Krueger found that for most students a more selective college made little difference to later earnings once their own abilities were considered, although it made some difference for Black and Hispanic students and for students whose parents had less education.[1]

#### If it is not your first choice

The study found that what students *did* in college mattered more than which college they attended. The five experiences on this site are available at every kind of institution. At larger or less personal places you may have to seek them out, through honors programs, office hours and campus involvement, but they are there. At smaller colleges, and especially liberal arts colleges, they are a normal part of almost everyone's experience; you would have to make an effort to avoid them.

### After the result (every quiz)

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result* copies a link that reopens this page with the same result showing, without the reader's individual answers.


<!-- ============================================ -->

# Page file: In College

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/03_in-college.png. Every visible word below is final; copy it exactly.

*Address:* in-college.html

*Browser title:* In College | What College Is Really For

*Search description:* A two-minute check for college students. See which parts of college that last you already have, and plan the rest, one semester at a time.

For College Students

## Am I getting the part of college that lasts?

Classes are the required part of college. The part that shapes the rest of your life mostly happens around them: professors who know you, classes outside your major, discussions that make you think, and the people and groups you're part of. It's how people find work they love, friends who last, and a sense of what they're here for.

#### What about getting a job? *(short panel beside the headline)*

You don't have to choose between a good job and a good life. The graduates we talked with who had these experiences were more likely to be doing well financially as adults, and also more likely to lead, give back, keep learning and feel their lives were worthwhile. A specialized course of study helped with the first job, but that edge faded, and over a whole working life, major didn't predict success.[1] Employers say they look first for people who can communicate, solve problems and adapt.[2]

> "My liberal arts education did not prepare me for one particular job or profession; it prepared me for any that I would choose once I truly found my passion." — Deborah, senior officer of a major corporation (*The Evidence Liberal Arts Needs*, pp. 162–163)

#### Check your college habits

Five questions, plus one optional. Two minutes. No answer here is a confession. Most students have some of these and not others.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and go to the five moves

*The result card appears here after the quiz, followed by:*

Five Moves

### The five moves that matter most

*Shown as five tabs. After the quiz, the moves you haven't made yet come first and are marked "Your next move".*

These work for every major, including engineering, nursing and business, and wherever you go to college.

#### 1. Get to know a professor

**Why it matters:** Many graduates had one professor who changed things for them: someone who noticed them, talked with them about more than the class, and kept in touch. Those mentors were linked to graduates becoming leaders, giving back and finding their lives fulfilling. [Term: a *mentor* is someone who takes a lasting interest in you and your goals, not only your grade.]

**Start small:** Go to office hours once with a real question: *"Can you help me understand one thing from Tuesday's class?"* Or look up something your professor wrote and ask a question about it. [Term: *office hours* are set times when a professor is free to talk with any student, no appointment needed.]

**If that's hard for you:**

- **At a big university:** Start with your TA (the teaching assistant, usually a graduate student who leads your section). They're often the bridge to the professor. Go to office hours in the first weeks, before the lines form.

- **Online or hybrid classes:** Use video office hours, or email one specific question and ask for a ten-minute call.

- **Short on time or commuting:** Stay two minutes after class, or email a thoughtful question.

- **At a smaller college:** Even if you feel intimidated, professors expect students to come by with questions and for conversation. It's part of how they see their job.

#### 2. Take classes way outside your major

**Why it matters:** Graduates who explored lots of subjects were more likely to keep learning their whole lives, and more likely to earn more later on, too. Plenty of them found what they loved in a class they never planned to take.

**Start small:** Save one elective next semester for something you're genuinely curious about. [Term: an *elective* is a class you choose rather than one your major requires.]

**If that's hard for you:**

- **Packed majors (engineering, nursing, accounting, education):** Use your required general education classes on purpose. [Term: *general education* is the set of classes every student takes in different subjects.] Pick the section with the most discussion and writing, in a subject far from your major.

- **Planning to transfer:** Check which classes count at the four-year college you might next attend before you choose. Many transfer as general education.

#### 3. Find classes that make you think for yourself

**Why it matters:** The biggest difference in the whole study showed up here. Graduates whose professors made them question their own arguments were about two and a half times as likely to say their lives felt deeply fulfilling.

**Start small:** In your next paper or problem set, add one paragraph that starts: *"The strongest argument against my view is..."*

**If that's hard for you:**

- **Mostly lectures and tests?** Take one seminar next term (a small class built on discussion), or start a study group that argues about the material.

#### 4. Be part of something

**Why it matters:** Moves 1 and 4 together are what the study calls an **authentic learning community**: professors and students involved with one another outside class as well as in it. Of everything the study measured, it was the experience most consistently linked to every part of adult life: graduates who had it were more likely to lead, volunteer and give, keep learning, take part in the arts and culture, feel fulfilled and, over a long career, be successful. Being part of something is also one of the biggest reasons students stay and finish.

**Start small:** Pick one group, team, campus job, lab or volunteer project, and show up every week.

**If that's hard for you:**

- **Commuting or working:** Choose one group that meets when you're already on campus, or a campus job with regular coworkers. Showing up every week matters more than joining a lot.

#### 5. Spend real time with people unlike you

**Why it matters:** Graduates who got to know people with different backgrounds and beliefs stayed more curious and more connected to the world for the rest of their lives.

**Start small:** Have lunch with, or team up on a project with, someone whose background or views are new to you.

> "We were not just a community but were more like a family. I learned from my mentors, and I too became a leader." — Anne, musician and music teacher (*The Evidence Liberal Arts Needs*, p. 146)

**What the five moves were linked to:**

- **1. Get to know a professor:** graduates with a mentor or regular conversations with professors were more likely to lead, to volunteer, to keep learning, to take part in culture, to feel fulfilled and, over a long career, to be successful.

- **2. Take classes way outside your major:** more likely to earn more and, over a long career, to be successful; also more likely to feel fulfilled, keep learning and take part in culture.

- **3. Find classes that make you think for yourself:** far more likely to feel fulfilled, and more likely to keep learning and take part in culture.

- **4. Be part of something:** together with move 1, an authentic learning community, linked to all six outcomes: leading, giving back, learning, culture, fulfillment and success.

- **5. Spend real time with people unlike you:** more likely to lead and to keep learning.

*Always visible:* Want the specific percentages?

#### Pull-out (collapsed): The numbers behind the five moves

- **1. Get to know a professor.** A mentor with lasting impact: 26% more likely to be leaders, 28% more likely to volunteer, 23% more likely to keep learning, 31% more likely to be involved in culture and 34% more likely to feel fulfilled. Talking with professors about things other than coursework: 37% more likely to volunteer, 31% more likely to keep learning and 39% more likely to be involved in culture.

- **2. Take classes way outside your major.** More than half of classes outside the major: 24% more likely to earn more as adults, and over a long career, 53% more likely to say they were successful and 72% more likely to earn more; 20% more likely to keep learning. Breadth overall: 59% more likely to feel fulfilled and 42% more likely to be involved in culture.

- **3. Find classes that make you think for yourself.** Made to question their own arguments: 149% more likely (about two and a half times) to say their lives felt highly fulfilling and 37% more likely to keep learning. Questions with no single right answer: 61% more likely to feel fulfilled. Writing papers in most classes: 51% more likely to feel fulfilled and 49% more likely to be involved in culture.

- **4. Be part of something.** An authentic learning community: 25% more likely to lead, 42% more likely to volunteer, 56% more likely to give a larger share of income, 31% more likely to keep learning, 40% more likely to be involved in culture, 46% more likely to feel fulfilled, and, over a long career, 32% more likely to be successful. Taking an active part in campus organizations: 30% more likely to be civically involved.

- **5. Spend real time with people unlike you.** Frequent conversations with people of different beliefs and values: 26% more likely to lead and 38% more likely to keep learning. Discussing issues such as peace and justice with other students: 27% more likely to lead and 56% more likely to keep learning.

[See all the findings: What Matters in College](what-matters.html) · [Read how the study was done](the-research.html)

*End of pull-out.*

*Always visible:* These moves made an even bigger difference for students from families with the least money.

#### Pull-out (collapsed): If money is tight, these moves matter even more

Among graduates well into their careers who grew up in lower-income families, those who took more than half their classes outside their major were **72% more likely** to say they were successful and **75% more likely** to report a higher income. Those who had been part of an authentic learning community (close relationships with professors outside class, and a mentor) were **64% more likely** to say they were successful.[1] Office hours, clubs and electives are free. They may be the best deal at your college.

*End of pull-out.*

### Already doing all five? *(shown first for quiz results of 8 to 10)*

Most students never get all of these. If you have, the next step is to go deeper and pass it on.

- **Make something with your name on it:** an independent study, an honors thesis, a summer research job or a creative project with a professor. Go in with a one-paragraph idea.

- **Lead something:** take a role with real decisions in a group you already belong to.

- **Mentor someone:** be a peer mentor, tutor or orientation leader.

- **Cross the line again:** take an upper-level class far from your major, or study away for a semester.

- **Look ahead:** ask your mentor to introduce you to two graduates doing work you're curious about, and ask what they wish they'd done in college.

### When college gets hard: four things to do first

*Shown as a highlighted card in the sidebar, before and after the quiz.*

If you're failing a class, overwhelmed, or wondering whether to drop out:

1. **Tell one professor or adviser right away:** Say: *"I'm struggling this term and I don't want to fall behind. What are my options?"* They hear this every week.

2. **Use tutoring and academic support:** It's free at almost every college. Students who use it are the ones who finish.

3. **Protect your credits:** Dropping one class before the deadline is far better than failing three. Talk to financial aid before you withdraw, because it can change your aid.

4. **Know that feeling you don't belong is common, and it passes.** Most students wonder at first whether they fit in, and for most the feeling fades as they find their people. In research by Gregory Walton and Geoffrey Cohen, Black first-year students who simply heard this from older students earned better grades all the way through graduation; a later study of nearly 27,000 students found the same message helped more students finish their first year.[3, 4] Find one group or one professor and keep showing up.

### Your One-Semester Plan *(card linking to the tool page)*

Turn the five moves into three things you'll actually do this semester, with dates. The plan starts with the moves you haven't made yet.

[Button: Open the One-Semester Plan] *(tools/semester-plan.html)*

*Sidebar:* When college gets hard · Your result · One-Semester Plan · Where to go next: What Matters in College (all the findings); show your plan to an adviser or a professor you trust; Understanding College (why exploring pays off) · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021), chapters 6 to 8 and appendix 5; success and income, pp. 162–166 and figures A5.6a to A5.6d. **[2]** Graduate Management Admission Council, *Corporate Recruiters Survey* (2026). **[3]** Gregory M. Walton and Geoffrey L. Cohen, "A Brief Social-Belonging Intervention Improves Academic and Health Outcomes of Minority Students," *Science* 331 (2011): 1447–1451. **[4]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[5]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[6]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[7]** Scott Freeman and others, "Active Learning Increases Student Performance in Science, Engineering, and Mathematics," *PNAS* 111, no. 23 (2014): 8410–8415.


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person.

*Intro (shown above question 1):* You picked the college. Now pick the experience. — Five questions. Two minutes. No answer here is a confession. Most students have some of these and not others.

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

### Question 1: Have you talked with a professor outside class this term, about anything?

- Yes, more than once, and not only about grades. [Strong, 2 points]

- Once, briefly. [Partway, 1 point]

- Not yet. [Not yet, 0 points]

### Question 2: How much of your coursework sits outside your major?

- About half or more. [Strong, 2 points]

- Some, mostly required general education. [Partway, 1 point]

- Almost none. My program is packed. [Not yet, 0 points]

### Question 3: In your classes, are you asked to defend a position and then attack it?

- Often. Discussion, writing and open-ended problems are normal here. [Strong, 2 points]

- In one or two classes. [Partway, 1 point]

- Rarely. It is mostly lectures and tests. [Not yet, 0 points]

### Question 4: Are you part of something on campus that meets regularly?

- Yes, and I show up every week. [Strong, 2 points]

- I signed up for something but rarely go. [Partway, 1 point]

- Not yet. [Not yet, 0 points]

### Question 5: Do you spend real time with people whose background or beliefs differ from yours?

- Yes, regularly, and it has changed how I think. [Strong, 2 points]

- Sometimes, in class or group work. [Partway, 1 point]

- Not really. I stay with people like me. [Not yet, 0 points]

### Optional question: One more, if you like. What is your situation?

Not scored. It reorders the advice so the usable part comes first.

- I'm at a big university [adds advice: At a big university]

- I commute, work, or both [adds advice: If you commute or work]

- My major leaves almost no free slots [adds advice: If your major leaves no free slots]

- I am struggling right now [adds advice: If you are struggling right now]

- My classes are online or hybrid [adds advice: Online or hybrid classes]

- I'm planning to transfer [adds advice: If you plan to transfer]

### Results (by total score, out of 10)

#### 8 to 10 points

**You're getting the part that lasts**

Your answers put you in the group that, in the study, looked most like graduates who did well decades later. Keep it, and deepen one thing.

*What graduates told us*

You already have what the graduates who did best had in common: professors who know you, classes beyond your major, classes that make you think, a group you're part of, and friends unlike you. Most students never get all of these.

*The numbers (collapsed):* A mentor with lasting impact: 26% more likely to lead, 28% more likely to volunteer, 34% more likely to feel fulfilled. More than half of classes outside the major: 24% more likely to earn more (and over a long career, 72%). Made to question their own arguments: 149% more likely to feel fulfilled. An authentic learning community: linked to all six adult outcomes, from 25% for leadership to 56% for giving. Conversations with people of different beliefs: 38% more likely to keep learning. [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- Which professor here would still remember me in ten years, and have I given them a reason to?

- What is the most ambitious project I could ask someone to supervise?

*Find out on your own*

- Look at whether your college offers independent study, honors theses or paid summer research, and what the deadline is.

*Try this one thing:* Ask one professor to supervise an independent study or research project next term. Go with a one-paragraph idea, not an empty question.

*Your next step:* The page opens at "Already doing all five?", with five ways to go deeper: a project with your name on it, leading something, mentoring someone, crossing the line again, and connecting it to work.

*Other research agrees (collapsed):* Gallup and Purdue found that only 3% of 30,000 graduates strongly agreed they had had all six of the key supportive and hands-on experiences in college.[5] If you have most of them, you are rare.

#### 4 to 7 points

**You're partway there**

You have some of it. The gap is usually one or two habits, and they are smaller than they look.

*What graduates told us*

You don't need all five at once. Each one, on its own, was linked to how graduates' lives turned out, so adding even one is worth it.

Lots of mentoring relationships started with a simple question about class.

*The numbers (collapsed):* Each move was linked to several outcomes on its own. A mentor with lasting impact: 26% more likely to lead, 28% more likely to volunteer, 34% more likely to feel fulfilled. More than half of classes outside the major: 24% more likely to earn more (and over a long career, 72%). Made to question their own arguments: 149% more likely to feel fulfilled. An authentic learning community: linked to all six adult outcomes, from 25% for leadership to 56% for giving. Conversations with people of different beliefs: 38% more likely to keep learning. Talking with professors about things other than coursework: 37% more likely to volunteer and 31% more likely to keep learning. [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- Which one of the five moves is missing for me right now?

- Who is the one professor I could go see this week?

*Find out on your own*

- Look up office hours for every course you are taking. Put one of them in your calendar.

*Try this one thing:* Go to office hours once with a real question: "Can you help me understand one thing from Tuesday?" Or, look up something the professor wrote and ask a question about it. That is the whole move.

*Other research agrees (collapsed):* Vincent Tinto found that students are more likely to stay and finish when they are connected to both the academic and the social life of a college.[6]

#### 0 to 3 points

**You've got the classes. Here's the part nobody told you about.**

Nothing here is a judgment. Most students are never told that the part that lasts happens around the classroom, not only in it.

*What graduates told us*

Nobody tells most students this: the part of college that shapes your life mostly happens around class, not in it, with professors and other students. Of everything the study measured, that was the experience most linked to how graduates' lives turned out.

It works for every major, and it mattered most for students from families with less money.

*The numbers (collapsed):* An authentic learning community (involvement with professors and other students outside class) was the only experience linked to all six adult outcomes: 25% more likely to lead, 26% more likely to be civically involved, 31% more likely to keep learning, 40% more likely to be involved in culture, 46% more likely to feel fulfilled, and over a long career, 32% more likely to be successful (64% for graduates from lower-income families). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- What is one class where I could ask the professor a question after the session ends?

- What is one group on campus that meets at a time I am already free?

*Find out on your own*

- Find your college’s list of student organizations and pick one that meets weekly.

*Try this one thing:* Pick one move, not five. Stay two minutes after class this week and ask one question. That is the first move, and it is free.

*Other research agrees (collapsed):* Scott Freeman and colleagues reviewed 225 studies and found that students in traditional lectures were about 1.5 times as likely to fail as students in classes built on active learning.[7] If your classes are passive, the work of staying engaged falls to you.

### Situation advice (shown with the result when picked)

#### At a big university

Start with your TA, who is often the bridge to the professor. Go to office hours in the first weeks before lines form. Look for honors sections, research programs and small seminars, which are where the small-college experience lives inside a large university.

#### If you commute or work

Stay two minutes after class, or email one thoughtful question. Ask for a five-minute video check-in. For involvement, choose one group that meets at a time you are already on campus. Consistency beats volume.

#### If your major leaves no free slots

Use your required general education courses deliberately instead of treating them as a checklist. One well-chosen requirement a term is still breadth. In the study, these links held for every kind of major, including engineering and professional programs.

#### If you are struggling right now

Three things, in order. Tell one professor or adviser this week: "I am struggling this term and I do not want to fall behind. What are my options?" Use tutoring, which is free at almost every college. And protect your credits: dropping one class before the deadline is far better than failing three. Talk to financial aid before withdrawing from anything. And remember that feeling you don't belong is common at first and usually passes; find one group or one professor and keep showing up.

#### Online or hybrid classes

Use video office hours, or email one specific question and ask for a ten-minute call. In discussion boards, reply to the post you disagree with, not the one you agree with. Look for one group, online or on campus, that meets at the same time every week.

#### If you plan to transfer

Check which courses count at the four-year colleges you're considering attending before you register; many breadth courses transfer as general education. Ask a professor you know now for a recommendation before you leave. At the new college, go to office hours in the first two weeks: transfer students often say this is when they most needed a contact.


### After the result (every quiz)

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result* copies a link that reopens this page with the same result showing, without the reader's individual answers.


<!-- ============================================ -->

# Page file: Parents

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/04_parents.png. Every visible word below is final; copy it exactly.

*Address:* parents.html

*Browser title:* Parents | What College Is Really For

*Search description:* For parents. What you hope college will give your child for the rest of their life, what it will really cost, and the questions to ask colleges and your child.

For Parents

## What do you hope college will give your child?

Ask parents what they want most for their children as adults, and the answers are remarkably consistent: to stand on their own, to have work they enjoy, to be honest and good to other people, and to have a life that feels worthwhile.[1] A college can help with all of it, or with very little of it. The difference is less about the name or the price, and more about what happens to your child there.

#### Two things to know first *(short panel beside the headline)*

- **Most families pay less than the posted price,** often much less. See "What will it really cost?" below.

- **You don't need to have gone to college to help.** The parent's timeline below shows what to do, and when, starting in junior year.

#### What matters most to you for your child?

Five questions, plus one optional. Two minutes. There are no wrong answers; every one of these hopes is reasonable.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and see what matters

*The result card appears here after the quiz, followed by:*

### What graduates' lives tell us

We talked with 1,000 college graduates, ten, twenty and forty years after they finished.[2] The ones who were standing on their own, doing work they cared about, leading and helping others, and finding their lives worthwhile had something in common. It wasn't mainly the college's name or their major. It was what happened to them there:

- **Professors who knew them** and talked with them outside class, often a mentor whose influence lasted.

- **Room to explore** many subjects, not only their major.

- **Classes that made them think,** question their own ideas, and write and argue.

- **Being part of something** on campus, week after week.

Professors who know students and real involvement in campus life are what the study calls **an authentic learning community**. Of everything it measured, this was the experience most consistently linked to every part of adult life, including, over a long career, success.

> "My professors were patient and gave unstintingly of their time, tutoring me so that I could pursue my desired major." — Bernadette, research scientist (*The Evidence Liberal Arts Needs*, p. 114)

These experiences can be found at every kind of college. At some they're built in; in the study, liberal arts colleges were on average twice as likely to provide them. At others, students have to go looking. That's why the questions you and your child ask matter.

**What these experiences were linked to:**

- **An authentic learning community** (professors who knew them, a mentor, being part of campus life): graduates were more likely to be leaders, to be civically involved, to keep learning, to be involved in the arts and culture, to feel fulfilled and, over a long career, to be successful.

- **A mentor whose influence lasted:** more likely to lead, to volunteer and to feel fulfilled.

- **Room to explore:** more likely to earn more and, over a long career, to be successful.

- **Classes that made them think:** far more likely to describe their lives as fulfilled, and more likely to keep learning.

*Always visible:* Want the specific percentages?

#### Pull-out (collapsed): The numbers behind this

- **An authentic learning community** (professors who knew them, a mentor, being part of campus life): graduates were 25% more likely to be leaders, 42% more likely to volunteer and 56% more likely to give a larger share of income, 31% more likely to keep learning, 40% more likely to take part in the arts and culture, 46% more likely to describe their lives as fulfilled, and, over a long career, 32% more likely to report greater success.

- **A mentor whose influence lasted:** 26% more likely to be leaders, 34% more likely to feel fulfilled, 28% more likely to volunteer.

- **Room to explore:** graduates who took more than half their courses outside their major were 24% more likely to report a higher income; over a long career, 53% more likely to report greater success and 72% more likely to report a higher income. A specialized major helped with the first job, but that edge faded.

- **Classes that made them think:** graduates made to examine their own arguments were 149% more likely (about two and a half times as likely) to describe their lives as highly fulfilled and 37% more likely to keep learning.

[See all the findings: What Matters in College](what-matters.html) · [Read how the study was done](the-research.html)

*End of pull-out.*

*Always visible:* For families with less money, these experiences made an even bigger difference.

#### Pull-out (collapsed): If money is tight, this matters even more

Among graduates well into their careers who grew up in lower-income families, those who took more than half their courses outside their major were **72% more likely** to report greater success and **75% more likely** to report a higher income. Those who had been part of an authentic learning community were **64% more likely** to report greater success.[3] A college that gives your child these experiences, and that you can afford, may matter most for families with the least.

*End of pull-out.*

Paying for College

### What will it really cost?

The price on a college's website is rarely what families pay.

*Three cards in a row, shown open.*

**Most families pay less.** At private nonprofit colleges, 9 in 10 first-year students get grants from the college itself, and those grants cover more than half of posted tuition on average.[4] [Term: a *grant* is money that doesn't have to be paid back.] Some selective private colleges cost lower-income families less than a regional state university.

**If money is tight, you may pay little or nothing.** Use each college's net price calculator early, with your child. [Term: a *net price calculator* is a form on every college's website that estimates what your family would pay after grants.] Ask the school counselor or the college admissions office about application and test fee waivers.

**If you will pay most of it, look for merit scholarships.** Many colleges offer substantial discounts based on grades or talent, regardless of family income. [Term: *merit aid* is based on grades or talent; *need-based aid* is based on what your family can afford.]

*Always visible:* Borrowing can make sense, within limits.

#### Pull-out (collapsed): About student loans, honestly

- **Rule of thumb:** Keep your child's total borrowing below what they expect to earn in their first year of work.

- **Federal loans first:** Federal Direct Loans have fixed rates and income-driven repayment protections. Avoid private loans with variable rates whenever possible. [Term: *income-driven repayment* sets monthly payments by what the borrower earns.]

- **Finishing on time saves money:** A college where students finish in four years often costs less than a cheaper college where they take five or six.

- **Loans are not aid.** They are cost moved later. Compare offers on net price, not on the total package.

*End of pull-out.*

#### Pull-out (collapsed): Other paths

Starting at a community college and transferring to a four-year college can cut costs sharply. Check out the transfer agreements a community college has with four-year colleges in advance. [Term: a *transfer* or *articulation agreement* says which community-college courses a four-year college will accept.] Apprenticeships, trade certifications and military benefits are real routes too. The questions on this site apply to any college your child considers along any of these paths.

*End of pull-out.*

### A parent's timeline: what to do, and when

*Shown open as six steps across the page (two rows of three on a laptop). Written for parents who did not go to college as well as those who did.*

1. **Junior year:** Meet your child's school counselor with your child. Say: "We want to plan for college. What should we be doing this year?" Try three net price calculators together, including one at a private college you assumed was too expensive.

2. **Junior and senior years: visit.** Visit several colleges with your child, in person if possible and online if not, to get a feel for the kind of college that fits. Ask questions, and encourage your child to ask their own (see "Visiting colleges" below).

3. **Summer before senior year:** Help your child make a balanced list: colleges they're likely to get into and can afford, some good matches, and a few reaches. Ask about fee waivers if needed.

4. **Fall of senior year:** File the FAFSA at studentaid.gov as soon as it opens. Some colleges also ask for the CSS Profile, a second aid form; check each college's aid page. [Term: the *FAFSA* (Free Application for Federal Student Aid) is the free form that decides federal grants, work-study jobs and loans; most states and colleges use it for their own aid too. File it at studentaid.gov, which also has step-by-step help. It opens each fall for the following school year.]

5. **Spring of senior year:** Compare financial aid offers side by side. Look at the net price (cost minus grants and scholarships), not the loans. If an offer falls short, call the aid office and ask whether it can be reviewed.

6. **The final choice:** Don't decide on cost, reputation or job preparation alone. Go back to the question you started with: what does your child want their life to be, and which college is most likely to give them the experiences that make a lifelong difference?

**If your child's school counselor isn't available** (many have several hundred students), you can still get free help: a teacher or coach who knows your child; federal TRIO programs such as Upward Bound and Talent Search, for lower-income and first-generation families; College Advising Corps advisers in many high schools; the admissions counselor each college assigns to your area; and the financial aid office at a nearby community college. The federal site studentaid.gov explains financial aid step by step.

### Visiting colleges, in person or online

A visit is where you find out whether a college offers the experiences that matter, not only whether the campus is pretty. Visit together if you can, and let your child lead.

- **Before you go:** each of you write down two questions. The quiz results on this site give your child some.

- **Talk to students, not only tour guides.** Ask: "When did a professor last talk with you outside class? What do you show up for every week?"

- **Sit in on a class** if you can, in person or online. Notice who does the talking.

- **Ask about belonging:** "Who notices if a first-year student is struggling or lonely, and what do they do?"

- **Afterward, ask your child first,** before you share your own view: "Could you see yourself there? Who did you meet that you'd want to know?"

- **Can't visit?** Virtual tours, online information sessions and a video call with a current student cover most of this. Some colleges pay travel costs for lower-income students; search the college's name and "fly-in program."

Questions Worth Asking

### Questions to ask colleges and your child

*Two columns side by side.*

**Questions to ask the college:**

1. How many professors will know my child by name by the end of the first year?

2. How much room is there to take courses outside the major and still graduate in four years?

3. What share of students do a research project or internship, and is there money for unpaid ones?

4. Where are your graduates ten and twenty years after graduation, not just six months out?

5. What share of students from families like ours graduate, and who notices if a student is struggling?

6. How do students and faculty spend time together outside class: advising, research, clubs, meals, events?

**Questions to talk about with your child:**

1. What kind of person do you want to be at 30?

2. What would make you feel your life was going well, ten years from now?

3. What is one thing you believe now that you'd like a college class to challenge?

4. What would you study if jobs weren't an immediate worry?

> "Each student has value; students are not just a number. The faculty and staff get to know you by name." — David, state legislator and nonprofit leader (*The Evidence Liberal Arts Needs*, p. 119)

### Take it with you

**Parent checklist (PDF, two pages):** the timeline, questions for colleges and your child, and a page for comparing aid offers. Print it or bring it to a counselor meeting.

[Button: Download the parent checklist] *(downloads/parent-checklist.pdf)*

[Card: Compare finalists with your child using the College Scorecard] *(tools/college-scorecard.html)*

*Sidebar:* Your result · Parent checklist (PDF) · College Scorecard · Where to go next: What Matters in College (all the findings); try three net price calculators with your child this month; Understanding College (a plain guide to kinds of colleges) · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Pew Research Center, "Parenting in America Today" (January 2023). **[2]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[3]** Richard A. Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021), pp. 162–166 and figures A5.6a to A5.6d; liberal arts colleges, pp. 191–192. **[4]** National Association of College and University Business Officers, *2025 Tuition Discounting Study* (2026), as reported by Higher Ed Dive. **[5]** Graduate Management Admission Council, *Corporate Recruiters Survey* (2026). **[6]** Ernest T. Pascarella and Patrick T. Terenzini, *How College Affects Students*, vol. 2 (Jossey-Bass, 2005). **[7]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[8]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[9]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[10]** World Economic Forum, *The Future of Jobs Report 2025* (2025).


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person.

*Intro (shown above question 1):* What should this investment buy? — Five questions, plus one optional. Two minutes. There are no wrong answers. Every one of these hopes is reasonable.

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

### Question 1: When you picture your child at 30, what matters most to you?

- They can support themselves without worry. [Security]

- They are still growing, still curious, still becoming someone. [Growth]

- They are doing something they believe in. [Purpose]

### Question 2: Which sentence would you most want to hear from them after first year?

- "I know what I am training for, and I am on track." [Security]

- "I took a class I never expected to love." [Growth]

- "I met a professor who made me think about what I am doing with my life." [Purpose]

### Question 3: Which worry keeps you up at night?

- That the money will not come back as a living. [Security]

- That they will coast through and come out unchanged. [Growth]

- That they will succeed at something that does not matter to them. [Purpose]

### Question 4: When you compare colleges, what do you look at first?

- Net price, graduation rate and what graduates earn. [Security]

- Class sizes, breadth of the curriculum and who teaches first-year courses. [Growth]

- Whether students and professors actually know one another. [Purpose]

- Honestly, I am not sure where to find those numbers. [not scored; adds advice: Where to find the numbers]

### Question 5: If your child wanted to change their major in year two, your first reaction would be:

- "Let us check what that does to the cost and the timeline." [Security]

- "Good. That means you are actually learning something about yourself." [Growth]

- "Tell me what changed your mind." [Purpose]

### Optional question: One more, if you like. What else is on your mind? Pick all that fit.

Not scored. It only adds advice to your result.

- How we will pay for it [adds advice: Paying for it]

- We are the first family in this [adds advice: First family through]

- We will likely pay close to full price [adds advice: If you will pay close to full price]

- Loans worry me [adds advice: About loans, honestly]

- My child’s well-being [adds advice: Well-being]

- AI and whether jobs will still be there [adds advice: AI and whether the jobs will be there]

- Whether college is the right path at all [adds advice: Other paths]

### Tie-breaker (shown whenever two or more results tie): Two colleges have admitted your child, and both are affordable. Which one do you lean toward?

- The one where graduates in my child's likely field find good jobs soonest. [Security]

- The one where my child would take the widest range of courses and be stretched the most. [Growth]

- The one where a professor already took the time to talk with my child. [Purpose]

### Results

#### Security

**Security first**

You want college to leave your child able to stand on their own. The evidence supports that goal, and points somewhere unexpected to reach it.

*What graduates told us*

Parents want their children to stand on their own, and so do we. The surprise in the research: a specialized major helped with the first job, but that edge faded. Over a whole career, graduates who studied widely did better, and major didn't predict long-term success.

It mattered most for families with the least room for error.

*The numbers (collapsed):* Across all ages, more than half of courses outside the major: 24% more likely to report a higher income (33% for graduates from lower-income families; 34% for those with lower entrance test scores). Over a long career: 53% more likely to report greater success and 72% more likely to report a higher income, and for those from lower-income families, 72% and 75%. An authentic learning community, over a long career: 32% more likely to report greater success (64% for lower-income families). [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- What is our net price after grants, each year, through graduation?

- What share of students like mine graduate in four years here?

- Where are your graduates ten years out, not six months out?

*Find out on your own*

- Run the net price calculator on every college’s site, including one private college you assumed was out of reach.

- Use collegescorecard.ed.gov for average cost at your income level and completion rates.

*Try this one thing:* Compare award letters on net price, which is cost minus free grants and scholarships. Loans are not aid, they are cost moved later.

*Other research agrees (collapsed):* A 2026 survey of corporate recruiters found the skills weighed most in hiring were communication (64%), problem-solving (62%) and adaptability (60%).[5]

#### Growth

**Growth first**

You want college to change your child, not just credential them. The study says the things that do that are specific and askable.

*What graduates told us*

The graduates who kept learning and growing all their lives often started in small discussion classes early in college, working on questions with no single right answer. Those same graduates were more likely to say their lives felt fulfilling.

*The numbers (collapsed):* Developing intellectual skills: 37% more likely to keep learning and 66% more likely to describe their lives as fulfilled. Discussion seminars in the first two years: 25% more likely to keep learning and 37% more likely to stay involved with arts, ideas and other cultures. Open-ended coursework: 61% more likely to describe their lives as highly fulfilled. Developing larger perspectives: 42% more likely to keep learning. [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- How many of my child’s first-year classes will have fewer than 20 students?

- Who teaches first-year courses here?

- How much of the degree can be taken outside the major and still finish in four years?

*Find out on your own*

- Look up the class-size table in the college’s Common Data Set, usually posted online.

- Add up the credits a major actually requires in the catalog. Over half the degree leaves little room.

*Try this one thing:* Ask for a real first-year syllabus. Look at whether the assignments have one right answer.

*Other research agrees (collapsed):* Ernest Pascarella and Patrick Terenzini concluded, after reviewing decades of research, that what students do in college matters far more than which college they attend.[6]

#### Purpose

**Purpose first**

You want your child to become someone others can count on. The study found that this comes largely from people, not programs.

*What graduates told us*

Graduates who had professors who knew them, and a mentor whose influence lasted, were more likely to become leaders, to give back, and to find their lives fulfilling. Being part of a community outside class pointed the same way.

*The numbers (collapsed):* An authentic learning community: 25% more likely to be leaders, 26% more likely to be civically involved (56% more likely to give a larger share of income, 42% more likely to volunteer), 46% more likely to describe their lives as fulfilled. Professors who mostly knew their first name: 67% more likely to describe their lives as highly fulfilled. A lasting mentor: 26% more likely to be leaders and 34% more likely to feel fulfilled. [See all the findings: What Matters in College](what-matters.html)

*Questions to ask*

- How many professors will know my child by name by the end of first year?

- How does a student here find a mentor, and who makes sure it happens?

- What share of students work closely with a faculty member on a project?

*Find out on your own*

- Ask to be put in touch with a current student by email. Ask them to name one adult on campus who knows them.

- Ask to be put in touch with the parent of a current student. Ask them: "Has your child found a professor or mentor who really knows them? What surprised you most about the college, and what would you do differently?"

- Look at whether advising is assigned once, or revisited every year.

*Try this one thing:* Leave three questions with your child: What kind of person do you want to be at 30? What do you believe now that you would like a class to test? What would you study if jobs were not the first concern?

*Other research agrees (collapsed):* Gallup and Purdue found that graduates who had a professor who cared about them, made them excited about learning and encouraged their hopes were more than twice as likely to be engaged at work and thriving.[7]

### Situation advice (shown with the result when picked)

#### Paying for it

Most families pay less than the published price. At private nonprofit colleges, about 9 in 10 first-year students get grants from the college, covering on average more than half of published tuition.[4] Compare award letters on net price, which is cost minus free grants, not cost minus loans.

#### First family through

You don't need to have gone to college to do this well. Junior year: talk with the school counselor (or, if you can't get time with one, a teacher, a TRIO or College Advising Corps adviser, or a college's admissions counselor for your area) and try three net price calculators together. Visit a few colleges, in person or online. Summer: build a balanced list and ask about fee waivers. Fall of senior year: file the FAFSA as soon as it opens. Spring: compare awards side by side on net price.

#### If you will pay close to full price

Ask what the money buys that a cheaper option does not: class sizes, who teaches first-year courses, how many professors will know your child, and what share of students complete research or internships with funding attached. Those are the things linked to outcomes decades later.

#### About loans, honestly

Keep total student borrowing below what your child expects to earn in their first year of work. Use federal Direct Loans before private loans, because of fixed rates and income-driven repayment. And note that a college where students finish in four years often costs less than a cheaper one where they take six.

#### Well-being

Ask what the counseling wait time is in October, not in June. Ask who notices when a student stops attending. Tinto’s work ties persistence to connection, and connection is also what protects students who are struggling.[8] Studies by Gregory Walton and colleagues found that helping new students see that worries about belonging are common and pass improved grades and first-year completion.[9]

#### AI and whether the jobs will be there

The World Economic Forum expects nearly 40% of the skills used at work to change by 2030.[10] A 2026 survey of corporate recruiters found employers weigh communication, problem-solving and adaptability most heavily in hiring.[5] Those are what a broad education builds, and they are the parts hardest to automate.

#### Other paths

Starting at a community college and transferring can cut degree costs substantially. Before enrolling, check the community college's transfer (articulation) agreements: written agreements that say which courses each four-year college will accept toward a degree, so credits aren't lost. Apprenticeships, trade certifications and military benefits are real routes. The questions on this site apply to any institution along any of these paths.

#### Where to find the numbers

**Net price calculator:** on every college’s own website, by law. **collegescorecard.ed.gov:** average cost at your income level, completion rates and earnings. **studentaid.gov:** the FAFSA. **Common Data Set:** search the college name plus "Common Data Set" for class sizes, retention and who teaches.

### After the result (every quiz)

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result* copies a link that reopens this page with the same result showing, without the reader's individual answers.


<!-- ============================================ -->

# Page file: Counselors

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/05_counselors.png. Every visible word below is final; copy it exactly.

*Address:* counselors.html *(an audience page like the other six; in the Perspectives menu as "I'm a counselor")*

*Browser title:* Counselors | What College Is Really For

*Search description:* For high school counselors, college access advisers and independent counselors. A two-minute quiz on how you help students choose, questions that work with any student, and a free counselor kit.

For School Counselors and College Advisers

## You might be the one adult who helps them choose a college by who they want to become.

Most counselors went into this work to change the course of a student's life. Then come the caseload, the deadlines, the testing duties and the families who arrive with a ranking and a price. This page is built for the time you actually have: a way to help each student start with the life they want, and the evidence to back you up.

#### What's your counseling instinct?

Five questions, plus one optional about your setting. Two minutes. There are no wrong answers; every approach here helps students.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and go to the recommendations

*The result card appears here after the quiz, followed by:*

### What graduates' lives tell your students

We talked with 1,000 college graduates, ten, twenty and forty years after they finished.[1] What students experienced in college mattered more for their adult lives than which college they attended or what they majored in:

- **Professors who knew them,** and often a mentor whose influence lasted.

- **Room to explore** many subjects.

- **Classes that made them think** and question their own ideas.

- **Being part of something** on campus.

- **Time with people unlike themselves.**

The first and fourth together are what the study calls **an authentic learning community**: professors and students involved with one another outside class as well as in it. It was the experience most consistently linked to every part of adult life, and the one most worth asking about.

These experiences can be found at every kind of college: built in at many small colleges (in the study, liberal arts colleges were on average twice as likely to provide them), available but often hunted for at large universities, and present in small sections and transfer-ready courses at community colleges. That gives you a way to talk with every student, whatever their list looks like.

> "Since a child, I wanted to become a doctor, but many were not supportive." Her college education, she writes, "empowered, prepared, and transformed me." — Theressa, physician (*The Evidence Liberal Arts Needs*, p. 112)

**What these experiences were linked to:**

- **An authentic learning community** (professors who knew them, a mentor, being part of campus life): graduates were more likely to be leaders, to be civically involved, to keep learning, to be involved in the arts and culture, to feel fulfilled and, over a long career, to be successful.

- **A mentor whose influence lasted:** more likely to lead, to feel fulfilled, to volunteer and to keep learning.

- **Breadth:** more likely to earn more and, over a long career, to be successful. Major was unrelated to long-term success.

- **Classes that made them think:** far more likely to report fulfilled lives, and more likely to keep learning.

- **Larger perspectives:** more likely to lead and to keep learning.

*Always visible:* Want the specific percentages?

#### Pull-out (collapsed): The numbers behind this

- **An authentic learning community:** graduates were 25% more likely to be leaders, 26% more likely to be civically involved (42% more likely to volunteer, 56% more likely to give a larger share of income), 31% more likely to keep learning, 40% more likely to be culturally involved, 46% more likely to report fulfilled lives, and, over a long career, 32% more likely to report greater success.

- **A mentor whose influence lasted:** 26% more likely to be leaders, 34% more likely to feel fulfilled, 28% more likely to volunteer, 23% more likely to keep learning.

- **Breadth:** more than half of courses outside the major: 24% more likely to report a higher income; over a long career, 53% more likely to report greater success and 72% more likely to report a higher income. Major was unrelated to long-term success.

- **Classes that made them think:** examining their own arguments: 149% more likely (about two and a half times as likely) to report highly fulfilled lives and 37% more likely to keep learning.

- **Larger perspectives:** conversations with people of different beliefs and values: 26% more likely to be leaders, 38% more likely to keep learning.

The study compared graduates who had more or less of each experience, at every kind of college. [See all the findings: What Matters in College](what-matters.html) · [Read how the study was done](the-research.html)

*End of pull-out.*

*Always visible:* For your students with the least money, these experiences made an even bigger difference.

#### Pull-out (collapsed): Lower-income students had the most to gain

Among graduates well into their careers who grew up in lower-income families, those who took more than half their courses outside their major were **72% more likely** to report greater success and **75% more likely** to report a higher income. Those who had been part of an authentic learning community were **64% more likely** to report greater success.[2] When a lower-income student compares colleges, the questions on this page matter as much as the net price.

*End of pull-out.*

*Always visible:* Families often ask about prestige. Here is what the research says.

#### Pull-out (collapsed): Does a famous name matter?

- **For most graduates, less than people think.** Stacy Dale and Alan Krueger followed earnings for more than 20 years. The earnings advantage of a more selective college was small once students' own abilities were taken into account.[3]

- **Top earnings and elite careers:** Raj Chetty, David Deming and John Friedman did find that attending an Ivy-Plus college rather than a flagship public university increases a student's chances of reaching the top 1% of earners and of working at a prestigious finance or consulting firm. Ivy-Plus graduates are also overrepresented among Fortune 500 chief executives. However, the great majority of those CEOs, 88.4%, did not attend an Ivy-Plus college, and graduating from an Ivy-Plus college had little effect on average earnings.[4] [Term: *Ivy-Plus* means the eight Ivy League universities plus Stanford, MIT, Duke and the University of Chicago.]

*End of pull-out.*

### Six questions that work with any student

*A card counselors can print or share.*

1. How many professors will know you by name by the end of your first year?

2. How much of your degree can you take outside your major and still finish in four years?

3. In a typical first-year class, who does the talking?

4. What share of students do research, an internship or a long project, and is there money for students who can't work unpaid?

5. What share of students like you graduate, and what will it cost you each year after grants?

6. How do students and professors spend time together outside class, and what would I be part of every week?

### Use it with students and families

- **Before a first college conversation:** ask the student to take the [Choosing a College](choosing-a-college.html) quiz (two minutes, no sign-up). The result names what they want college to do for them and gives them questions to ask. They can send you the result with the **Share my result** link.

- **With families:** the [Parents](parents.html) quiz and parent checklist start from what parents hope for their child, and work for families who have never been through college admissions.

- **For students who can't visit:** every student result includes questions they can answer from home.

- **For students building a list:** the [College Scorecard](tools/college-scorecard.html) works for any mix of large universities, small colleges and community colleges, and lets students add their own criteria.

- **With a big caseload:** the 30-minute group session in the kit runs the quiz with a whole class at once.

### The counselor kit

**Free to download, print and copy (PDF, eight pages):**

1. One-page overview of the study for counselors and colleagues.

2. Student handout: six questions to ask any college, with space for three colleges.

3. "Can't visit?" handout.

4. Family handout: the real price, the parent's timeline and questions to talk about at home.

5. First in the family: five steps, written to the student.

6. A 30-minute group session plan, with the quiz, a discussion and an exit question.

7. Words colleges use: a one-page glossary.

8. Links and QR codes to the quizzes and the College Scorecard.

[Button: Download the counselor kit] *(downloads/counselor-kit.pdf)*

*Sidebar:* Your result · Counselor kit (PDF) · What Matters in College (all the findings) · Student quiz · Parent quiz · College Scorecard · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[2]** Richard A. Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021), pp. 162–166 and figures A5.6a to A5.6d; liberal arts colleges, pp. 191–192. **[3]** Stacy Dale and Alan B. Krueger, "Estimating the Effects of College Characteristics over the Career Using Administrative Earnings Data," *Journal of Human Resources* 49, no. 2 (2014): 323–358. **[4]** Raj Chetty, David J. Deming and John N. Friedman, "Diversifying Society's Leaders? The Causal Effects of Admission to Highly Selective Private Colleges," NBER Working Paper No. 31492 (July 2023). **[5]** George D. Kuh, *High-Impact Educational Practices: What They Are, Who Has Access to Them, and Why They Matter* (AAC&U, 2008). **[6]** William Damon, *The Path to Purpose: How Young People Find Their Calling in Life* (Free Press, 2008). **[7]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[8]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[9]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[10]** American School Counselor Association, student-to-school-counselor ratio, 2024–25 (372 to 1; recommended 250 to 1).


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person. Scoring: the result with the most answers wins (the same "plurality" scoring as the Parents and College Leaders quizzes); ties go to the tie-breaker.

*Intro (shown above question 1):* What's your counseling instinct? — Five questions. Two minutes. There are no wrong answers; every approach here helps students.

*Shown with every question:* Pick the answer that is truest for you, even if it is not the one you think you should pick.

### Question 1: A student you've worked with for two years gets in. Which moment stays with you?

- The family realizing they could actually afford it. [Door Opener]

- The student getting into a college they thought was out of reach. [Matchmaker]

- The student explaining why that college fits who they want to be. [Guide]

- Hearing a year later that they're still there and doing well. [Finisher]

### Question 2: What frustrates you most each spring?

- Students who never filed the FAFSA. [Door Opener]

- Strong students who applied only to safe choices. [Matchmaker]

- Students choosing by brand name or where their friends are going. [Guide]

- Students choosing places where students like them rarely finish. [Finisher]

### Question 3: If you had one more hour with every senior, you'd spend it on:

- Aid forms and net price calculators. [Door Opener]

- Building a list with some real reaches on it. [Matchmaker]

- Asking what they want their life to look like at 30. [Guide]

- Checking graduation rates and support for students like them. [Finisher]

### Question 4: Which number would you most want your school to report?

- The share of seniors who enroll anywhere after high school. [Door Opener]

- The share attending colleges that match their academic record. [Matchmaker]

- The share who can say why they chose their college. [Guide]

- The share still enrolled in their second year of college. [Finisher]

### Question 5: What do families most need from you?

- Proof that college is possible for them. [Door Opener]

- Permission to aim higher. [Matchmaker]

- Help hearing what their child actually wants. [Guide]

- Honest information about who finishes where. [Finisher]

### Optional question: One more, if you like. What is your setting? Pick all that fit.

Not scored. It adds advice for your setting to your result.

- My caseload is over 350 students [adds advice: With a big caseload]

- Many of my students are first in their families to go to college [adds advice: With first-generation students]

- I work at an independent or private school [adds advice: At an independent or private school]

- I work for a college access program or independently [adds advice: In a college access program or independent practice]

### Tie-breaker (shown whenever two or more results tie): A senior has been admitted to two affordable colleges. Which question do you ask first?

- "Which one can your family pay for all four years?" [Door Opener]

- "Which one will challenge you the most?" [Matchmaker]

- "Which one fits who you want to become?" [Guide]

- "At which one do students like you finish?" [Finisher]

### Results

#### Door Opener

**The Door Opener**

You measure success by whether every student gets to an affordable next step after high school. That matters most for the students the study found had the most to gain.

*What graduates' lives tell us*

The experiences linked to good adult lives (professors who knew them, room to explore, classes that made them think, being part of something) can be found at every kind of college, including affordable ones close to home. Over a long career, graduates from lower-income families who studied broadly were 72% more likely to report greater success and 75% more likely to report a higher income, and those who had been part of an authentic learning community were 64% more likely to report greater success. [See all the findings: What Matters in College](what-matters.html)

*Questions to use with students*

- "Of the colleges you can afford, where will a professor know your name by the end of the first year?"

- "Which of these colleges has a group you'd show up for every week?"

*Try this one thing:* When a family compares aid offers, add one question to the net price, such as "Where will our child get a mentor?"

*In the counselor kit:* the family handout and the first-in-the-family steps.

*The research behind this (collapsed):* George Kuh found that high-impact practices such as first-year seminars, undergraduate research and service learning benefited low-income and underrepresented students most.[5]

#### Matchmaker

**The Matchmaker**

You push students to aim as high as their record allows. The evidence agrees that students should aim high, and suggests what "high" should mean.

*What graduates' lives tell us*

For most graduates, the earnings advantage of a more selective college was small once their own abilities were taken into account (Dale and Krueger).[3] Raj Chetty, David Deming and John Friedman found that attending an Ivy-Plus college rather than a flagship public university did increase a student's chances of reaching the top 1% of earners and of working at a prestigious finance or consulting firm, and Ivy-Plus graduates were overrepresented among Fortune 500 chief executives.[4] However, 88.4% of those CEOs did not attend an Ivy-Plus college, and graduating from one had little effect on average earnings. In this study, what students experienced mattered more than where they went: graduates made to examine their own arguments were about two and a half times as likely to report highly fulfilled lives.

*Questions to use with students*

- "Which of these colleges will challenge you the most, in class and out?"

- "Where will you get to do real research or a big project by junior year?"

*Try this one thing:* Add one "experience reach" to each strong student's list: a college known for close faculty contact and student research, whatever its ranking.

*In the counselor kit:* the student handout's six questions.

*The research behind this (collapsed):* Stacy Dale and Alan Krueger tracked earnings for more than 20 years; the effect of a more selective college remained for Black and Hispanic students and for students whose parents had less education.[3]

#### Guide

**The Guide**

You start with who the student wants to become. That is exactly where the research says to start.

*What graduates' lives tell us*

Graduates who led, gave back, kept learning and found their lives fulfilling were more likely to have had professors who knew them, room to explore, and classes that made them think. An authentic learning community, professors and students involved with one another outside class, was linked to all six adult outcomes. Major was unrelated to long-term success. [See all the findings: What Matters in College](what-matters.html) Students who know what they want college to do for them can look for those experiences anywhere.

*Questions to use with students*

- "What do you want to be true of your life at 30?"

- "Which of these colleges would help you become that person?"

*Try this one thing:* Have students take the Choosing a College quiz before your first meeting and bring their result.

*In the counselor kit:* the 30-minute group session plan.

*The research behind this (collapsed):* William Damon's research at Stanford found only about one in five young people had found a purpose they were committed to; most were still looking.[6] College is where many find it.

#### Finisher

**The Finisher**

You care whether students stay and graduate, not just whether they enroll. The experiences linked to finishing are the same ones linked to good lives after college.

*What graduates' lives tell us*

Vincent Tinto found that students persist when they are connected to both the academic and the social life of a college.[7] Gregory Walton and colleagues found that helping new students see that worries about belonging are common and pass improved grades and raised first-year completion, most at colleges that gave students real chances to belong.[8] In this study, an authentic learning community (close involvement with professors and other students outside class) was the experience most consistently linked to every adult outcome measured.

*Questions to use with students*

- "What share of students like you graduate here?"

- "Who would notice in the first six weeks if you were struggling?"

- "What would you be part of there every week?"

*Try this one thing:* For each student's top choice, look up the four- and six-year graduation rates for Pell Grant recipients, and talk about it together. [Term: *Pell Grants* are federal grants for students from lower-income families.]

*In the counselor kit:* the "Can't visit?" handout, which includes how to find graduation rates.

*The research behind this (collapsed):* Gallup and Purdue found that only 3% of 30,000 graduates had all six key supportive and hands-on college experiences.[9]

### Situation advice (shown with the result when picked)

#### With a big caseload

You may have little time with each senior; indeed, the national average is 372 students per counselor.[10] Use the 30-minute group session in the kit to run the student quiz with a group, and give every student the five-questions handout. Save one-on-one time for the families who need it most.

#### With first-generation students

Start with the first-in-the-family steps and the family handout. Tell families plainly that the posted price is rarely the real price, and that the experiences that matter most can be found at affordable colleges close to home.

#### At an independent or private school

Your families often arrive focused on selectivity. The prestige pull-out on this page sets out what the research says, on both sides. Use the Matchmaker and Guide questions to shift the conversation to what students will experience.

#### In a college access program or independent practice

Use the Choosing a College quiz as an intake tool, and the College Scorecard, with its write-in rows, to keep each student's list tied to what they said they want.

### After the result

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]


<!-- ============================================ -->

# Page file: Faculty

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/06_faculty.png. Every visible word below is final; copy it exactly.

*Address:* faculty.html

*Browser title:* Faculty | What College Is Really For

*Search description:* For professors, instructors and adjunct faculty, in person or online. Five teaching practices linked to graduates' lives decades later, mentoring that counts in a research career, a course self-audit and a workshop kit.

For Faculty

## Which parts of my teaching will still matter to students in thirty years?

Most professors did not choose this work only to cover content. They chose it to make a difference in students' lives.

#### Check your teaching practices

Five questions, plus one optional about where you teach. Two minutes. Answer for the course you teach most often.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and go to the five practices

*The result card appears here after the quiz, followed by:*

Evidence-Based Teaching

### Five practices that make a lasting difference

*Shown as five tabs, each with its figure set large. After the quiz, practices rated "Not yet" come first and are marked.*

In this study, specific teaching and mentoring practices were linked, decades later, to graduates who led, volunteered, kept learning, took part in culture, described their lives as fulfilled and, over a long career, were successful.[1] These practices matter for all students, and even more for students with the least. The figures below are the main ones for each practice; [See all the findings: What Matters in College](what-matters.html) has every finding.

#### Pull-out (collapsed): Who benefits most

Several links were stronger for graduates from lower-income families. Among graduates well into their careers who grew up in lower-income families, those who had been part of an authentic learning community (close relationships with professors outside class, and a mentor) were 64% more likely to report greater success, against 20% for those from higher-income families; those who took more than half their courses outside their major were 72% more likely to report greater success and 75% more likely to report a higher income. George Kuh's research on high-impact practices found the same pattern: underrepresented and low-income students benefited most.[2] [Term: *high-impact practices* are experiences such as first-year seminars, undergraduate research, writing-intensive courses and service learning that research links to learning and to students staying in college.]

*End of pull-out.*

#### 1. Know their names

**Why it matters:** Graduates whose professors knew their names were more likely to describe their lives as fulfilled, to give and volunteer, to keep learning and to earn an advanced degree.

#### Pull-out (collapsed): The numbers

Graduates whose professors mostly knew their first name were **67% more likely** to describe their lives as highly fulfilled, **51% more likely** to give a larger share of their income, **31% more likely** to keep learning, **22% more likely** to volunteer and **21% more likely** to earn an advanced degree.

*End of pull-out.*

**Ask yourself:** *How many names do I know by week four?*

**Adaptations across teaching contexts:**

- **Small class:** Use name cards or a seating chart for the first month.

- **Large course:** Use the photo roster, learn the names of students who speak, and ask teaching assistants to learn their sections. Ask for or use a name every time you call on someone.

- **Online or hybrid:** Ask students to keep their display name as the name they want to be called, open live sessions by greeting students by name, and reply to discussion posts by name.

- **Students who work or commute:** Arrive five minutes early and greet students by name as they come in.

- **Part-time faculty:** Names cost nothing and need no office. This is the most portable of the five.

#### 2. Talk with students outside class, and not only about the course

**Why it matters:** A mentor, and conversations with professors outside class about coursework and about life, were linked to every adult outcome the study measured: leading, volunteering and giving, continued learning, cultural involvement, fulfillment and, over a long career, success. Together with campus involvement, these make up what the study calls **an authentic learning community**, the only kind of experience linked to all six. Alexander Astin's study of 25,000 students found student-faculty interaction to be among the strongest influences on development.[3]

#### Pull-out (collapsed): The numbers

Graduates with a college mentor whose influence lasted were **26% more likely** to be leaders, **28% more likely** to volunteer, **38% more likely** to give a larger share of income, **23% more likely** to keep learning, **31% more likely** to be culturally involved and **34% more likely** to describe their lives as fulfilled; and, over a long career, **24% more likely** to report greater success. Graduates who often talked with professors outside class about non-academic subjects were **37% more likely** to volunteer, **31% more likely** to keep learning, **39% more likely** to be culturally involved and **25% more likely** to feel fulfilled; about academic subjects, **22% more likely** to lead, **29% more likely** to keep learning and **32% more likely** to feel fulfilled, and over a long career, **39% more likely** to report greater success.

*End of pull-out.*

**Ask yourself:** *Which students have I spoken with one-to-one this term?*

**Adaptations across teaching contexts:**

- **Small class:** Require one ten-minute office-hours visit from every student in the first three weeks.

- **Large course:** Hold small-group office hours for eight to ten students at a time, and ask teaching assistants or learning assistants to do the same.

- **Online or hybrid:** Schedule a ten-minute video check-in with each student in the first month, or with small groups in a large online course. Keep one evening slot for students in other time zones or with day jobs.

- **Students who work or commute:** Offer video office hours, early-morning or evening times, and the five minutes after class. When a student asks about the course, ask one question about their plans.

- **Part-time faculty:** Use a short video meeting or the minutes after class, and ask the department for a space to meet students.

#### 3. Make class time active

**Why it matters:** Discussion-based classes early in college, and a real student role in discussion, were linked to continued learning, cultural involvement and fulfillment. In science, engineering and mathematics, a review of 225 studies by Scott Freeman and colleagues found that students in traditional lectures were about 1.5 times as likely to fail as students in classes that used active learning.[4] [Term: *active learning* means students do something in class, such as answering, discussing or solving, rather than only listening.]

#### Pull-out (collapsed): The numbers

Graduates who took discussion-based seminars in their first two years were **25% more likely** to keep learning actively, **37% more likely** to stay closely involved in arts, ideas and other cultures, and **61% more likely** to describe their lives as highly fulfilled. Graduates who had a large role in discussion in most classes were **47% more likely** to be culturally involved and **51% more likely** to feel fulfilled; small first-year classes (twenty to thirty students or fewer) were linked to continued learning (**23%**) and fulfillment (**20%**).

*End of pull-out.*

**Ask yourself:** *Who did most of the talking in my last class?*

**Adaptations across teaching contexts:**

- **Small class:** Open each class with a question, and take answers before you give yours.

- **Large course:** Pose a question, have students answer, discuss it with a neighbor, and answer again. Richard Light's work popularized the one-minute paper at the end of class as a simple way to hear from everyone.[5]

- **Online or hybrid:** Use breakout rooms of three or four with one question and a two-minute report back. In a course with no live sessions, replace "post once, reply twice" with a discussion that requires students to change or defend a position after reading replies.

- **Students who work or commute:** Build the reading into class. Read a short passage together, then discuss it, rather than assuming it was done at home.

- **Part-time faculty:** All of these work in any room, with no extra preparation beyond the question.

#### 4. Give assignments with no single right answer

**Why it matters:** Coursework with no single right answer, and writing in most classes, were linked to fulfillment, cultural involvement and continued learning.

#### Pull-out (collapsed): The numbers

Graduates whose coursework often involved questions with no single right answer were **61% more likely** to describe their lives as highly fulfilled, **37% more likely** to be culturally involved, **25% more likely** to keep learning actively and **21% more likely** to earn an advanced degree. Being required to write papers in most classes was linked to fulfillment (**51%**), cultural involvement (**49%**) and continued learning (**32%**).

*End of pull-out.*

**Ask yourself:** *Which of my assignments could two good students answer differently?*

**Discipline-specific adaptations:**

- **Humanities and social sciences:** Replace one quiz with a short paper that takes a position.

- **Science, math and engineering:** Set a design problem, or ask students to explain why their approach is better than another one that also works.

- **Professional programs:** Use a case with competing goods. In nursing, a patient's wishes against a protocol. In business or accounting, a judgment call in reporting.

- **Online:** Open-ended assignments are also harder to answer with a generic AI response; ask students to apply the question to their own town, job or experience.

#### 5. Ask students to examine their own thinking

**Why it matters:** Being made to examine the strengths and weaknesses of one's own arguments was linked to the largest difference in the study: graduates were about two and a half times as likely to describe their lives as highly fulfilled. Discussing philosophical and ethical questions in most classes, in any field, pointed the same way.

#### Pull-out (collapsed): The numbers

Graduates whose professors made them examine the strengths and weaknesses of their own arguments were **149% more likely** to describe their lives as highly fulfilled (about two and a half times as likely, the largest difference in the study) and **37% more likely** to keep learning. Discussing philosophical and ethical questions in most classes, in any field, was linked to fulfillment (**59%**), cultural involvement (**30%**) and continued learning (**29%**).

*End of pull-out.*

**Ask yourself:** *Do my students ever have to argue against themselves?*

**Discipline-specific adaptations:**

- **Any course:** Add one line to every assignment: *"State the strongest objection to your answer."*

- **Science, math and engineering:** *"Where could this calculation or design go wrong?"*

- **Professional programs:** *"What would a skeptical colleague say about this decision?"*

> "Not just to memorize the facts, but to ask why and how." — Susan, physician, on what her professors asked of her (*The Evidence Liberal Arts Needs*, p. 131)

### At a research university: mentoring that counts in a research career

*Card below the five practices; also shown first after the quiz when the reader picks "I teach at a research university".*

The practice most strongly linked to graduates' leadership, a mentor whose influence lasted, is also the one research faculty are best placed to give. It does not have to compete with research.

- **Bring undergraduates into the lab or project.** Two or three undergraduates working with a graduate student or postdoctoral researcher on part of a real project is mentoring, training and research at once.

- **Teach a research course.** A course built around a real research question (often called a course-based undergraduate research experience, or CURE) gives a whole section of students the experience usually reserved for a few. It can also produce pilot data.

- **Co-author with students** when their work contributes, and say so in your annual report.

- **Count it.** Record mentoring in your tenure and promotion file as part of teaching: students supervised, theses, conference presentations and where those students went next. Many grant programs ask for broader impacts; undergraduate mentoring is one.

- **Share it.** Ask that advising and mentoring loads be tracked and balanced across the department (see below).

### Who carries this work

*A visible callout, not collapsed.*

**Belonging is part of the work.** In large first-year courses especially, students quietly wonder whether they belong. Gregory Walton and Geoffrey Cohen found that a one-hour exercise helping first-year students see that such worries are common and pass improved Black students' grades through graduation and cut the racial gap by about half; a 2023 study with nearly 27,000 students at 22 institutions found a similar exercise raised first-year completion.[6, 7] Telling your students, early in the term, that most students feel this way at first and that it passes is a small version of the same message.

Mentoring, advising and conversations outside class take time, and that time is not shared evenly. Studies of faculty workload find that women faculty do more of this kind of service than men,[8] and faculty of color often describe extra mentoring and service demands, sometimes called "cultural taxation." The work is rarely counted in tenure and promotion reviews. If these practices matter, departments and institutions need to recognize, share and reward them. The [College Leaders](college-leaders.html) page includes sample tenure and promotion language that counts this work as teaching.

> "They worked to teach the whole person, not just the journalist I would become." — Alison, journalist (*The Evidence Liberal Arts Needs*, p. 159)

### Take it with you

- **One Course, Five Checks (self-audit):** look at one course you teach against the five practices and pick one or two changes for next term. For your own reflection, not a performance review. It opens with your quiz ratings filled in. [Button: Open the self-audit] *(tools/course-self-audit.html)*

- **Faculty workshop kit (PDF):** a 60-minute session for a department meeting or teaching center: facilitator notes, a one-page handout of the five practices, the self-audit, and discussion prompts. [Button: Download the workshop kit] *(downloads/faculty-workshop-kit.pdf)*

*Sidebar:* Your result · Self-audit · Workshop kit (PDF) · Where to go next: What Matters in College (all the findings); share the self-audit with one colleague; College Leaders (budget and promotion) · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[2]** George D. Kuh, *High-Impact Educational Practices: What They Are, Who Has Access to Them, and Why They Matter* (AAC&U, 2008). **[3]** Alexander W. Astin, *What Matters in College? Four Critical Years Revisited* (Jossey-Bass, 1993). **[4]** Scott Freeman and others, "Active Learning Increases Student Performance in Science, Engineering, and Mathematics," *PNAS* 111, no. 23 (2014): 8410–8415. **[5]** Richard J. Light, *Making the Most of College: Students Speak Their Minds* (Harvard University Press, 2001). **[6]** Gregory M. Walton and Geoffrey L. Cohen, "A Brief Social-Belonging Intervention Improves Academic and Health Outcomes of Minority Students," *Science* 331 (2011): 1447–1451. **[7]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[8]** Cassandra M. Guarino and Victor M. H. Borden, "Faculty Service Loads and Gender: Are Women Taking Care of the Academic Family?" *Research in Higher Education* 58 (2017): 672–694.


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person.

*Intro (shown above question 1):* Which parts of your teaching show up thirty years later? — Five questions. Two minutes. This is for you, not for a review file.

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

### Question 1: By week four of a typical course, how many students do you know by name?

- Most of them. [Strong, 2 points]

- The ones who speak. [Partway, 1 point]

- Few or none. [Not yet, 0 points]

### Question 2: Do you talk with students outside class about things other than the course?

- Regularly, and with students who did not seek me out. [Strong, 2 points]

- Occasionally, usually when a student comes to me. [Partway, 1 point]

- Rarely. Office hours are mostly about grades. [Not yet, 0 points]

### Question 3: In your last class meeting, who did most of the talking?

- Students, for a substantial share of the time. [Strong, 2 points]

- Me, with some questions and discussion. [Partway, 1 point]

- Me, almost entirely. [Not yet, 0 points]

### Question 4: Could two strong students answer your main assignments differently and both be right?

- Yes. Open-ended work is central to the course. [Strong, 2 points]

- In one assignment or project. [Partway, 1 point]

- No. The work has one correct answer. [Not yet, 0 points]

### Question 5: Are students required to argue against their own position?

- Yes, it is built into assignments or discussion. [Strong, 2 points]

- Sometimes, informally. [Partway, 1 point]

- Not currently. [Not yet, 0 points]

### Optional question: One more, if you like. What is your teaching situation?

Not scored. It reorders the adaptations so the usable ones come first.

- Large lecture course [adds advice: In a large lecture]

- Mostly commuting or working students [adds advice: With commuting and working students]

- Part-time or adjunct, no office [adds advice: Teaching part-time, without an office]

- Science, engineering or mathematics [adds advice: In science, engineering and mathematics]

- Online or hybrid [adds advice: Online or hybrid]

- At a research university [adds advice: At a research university]

### Results (by total score, out of 10)

#### 8 to 10 points

**Your teaching is built on relationships**

What you already do is what the study found linked to graduates’ adult lives. The useful question now is who else gets to do it.

*What the research found*

Your relationships with students are the heart of it: knowing students and talking with them outside class were linked to every adult outcome the study measured. Several links were stronger for graduates from lower-income families, so this teaching does the most for the students with the least.

The five practices and what the study found for each:

- **Knowing names:** linked to fulfillment, giving and continued learning.
- **Talking with students outside class:** linked to leading, volunteering and giving, continued learning, cultural involvement, fulfillment and long-term success.
- **Active class time:** linked to continued learning, cultural involvement and fulfillment.
- **Open-ended assignments:** linked to fulfillment, cultural involvement and continued learning.
- **Examining their own thinking:** linked to the largest difference in the study, in fulfillment, and to continued learning.

*The numbers (collapsed):* **Knowing names:** 67% more likely to describe their lives as highly fulfilled, 51% more likely to give a larger share of income, 31% more likely to keep learning. **Talking with students outside class:** a mentor with lasting impact, 26% more likely to lead, 28% more likely to volunteer, 34% more likely to feel fulfilled; non-course conversations, 37% more likely to volunteer, 39% more likely to be culturally involved, 31% more likely to keep learning. **Active class time:** discussion seminars in the first two years, 25% more likely to keep learning, 37% more likely to be culturally involved, 61% more likely to feel fulfilled. **Open-ended assignments:** 61% more likely to feel fulfilled, 37% more likely to be culturally involved, 25% more likely to keep learning; writing papers in most classes, 51%, 49% and 32%. **Examining their own thinking:** 149% more likely to feel fulfilled, 37% more likely to keep learning.

[See all the findings: What Matters in College](what-matters.html)

*Ask these out loud*

- Which colleagues in my department carry most of the mentoring, and is it counted anywhere?

- What would it take to make one of these practices standard in our first-year courses?

*Check it without asking anyone*

- Look at your department’s tenure and promotion language. Does any of it describe what you actually do with students?

*Try this one thing:* Bring your completed self-audit to one department meeting. One colleague adopting one practice doubles the reach.

*Other research agrees (collapsed):* Studies of faculty workload find that women faculty do more of this kind of service than men, and faculty of color often describe extra mentoring demands, sometimes called cultural taxation.[8] The work is rarely counted.

#### 4 to 7 points

**You do some of this**

You already have part of it. The remaining practices are mostly changes in habit, not in workload.

*What the research found*

Each of the five practices was independently linked to adult outcomes, so adding one is worth doing on its own.

The five practices and what the study found for each:

- **Knowing names:** linked to fulfillment, giving and continued learning.
- **Talking with students outside class:** linked to leading, volunteering and giving, continued learning, cultural involvement, fulfillment and long-term success.
- **Active class time:** linked to continued learning, cultural involvement and fulfillment.
- **Open-ended assignments:** linked to fulfillment, cultural involvement and continued learning.
- **Examining their own thinking:** linked to the largest difference in the study, in fulfillment, and to continued learning.

*The numbers (collapsed):* **Knowing names:** 67% more likely to describe their lives as highly fulfilled, 51% more likely to give a larger share of income, 31% more likely to keep learning. **Talking with students outside class:** a mentor with lasting impact, 26% more likely to lead, 28% more likely to volunteer, 34% more likely to feel fulfilled; non-course conversations, 37% more likely to volunteer, 39% more likely to be culturally involved, 31% more likely to keep learning. **Active class time:** discussion seminars in the first two years, 25% more likely to keep learning, 37% more likely to be culturally involved, 61% more likely to feel fulfilled. **Open-ended assignments:** 61% more likely to feel fulfilled, 37% more likely to be culturally involved, 25% more likely to keep learning; writing papers in most classes, 51%, 49% and 32%. **Examining their own thinking:** 149% more likely to feel fulfilled, 37% more likely to keep learning.

[See all the findings: What Matters in College](what-matters.html)

*Ask these out loud*

- Which of the five practices is cheapest for me to add next term?

- What is actually stopping me: class size, room, time, or habit?

*Check it without asking anyone*

- Time yourself for one class meeting. Note the minutes students speak.

*Try this one thing:* Add one line to every assignment: "State the strongest objection to your answer." It costs one sentence of preparation.

*Other research agrees (collapsed):* Scott Freeman and colleagues reviewed 225 studies in science, engineering and mathematics and found students in traditional lectures were about 1.5 times as likely to fail as students in active-learning classes.[4]

#### 0 to 3 points

**Your teaching is built on content**

Content is not the problem. The study simply found that what students carry for decades came from how they were taught, and from being known.

*What the research found*

What students carry for decades came largely from how they were taught and from being known. Alexander Astin's study of about 25,000 students found student-faculty interaction among the strongest influences on how students develop.[3]

The five practices and what the study found for each:

- **Knowing names:** linked to fulfillment, giving and continued learning.
- **Talking with students outside class:** linked to leading, volunteering and giving, continued learning, cultural involvement, fulfillment and long-term success.
- **Active class time:** linked to continued learning, cultural involvement and fulfillment.
- **Open-ended assignments:** linked to fulfillment, cultural involvement and continued learning.
- **Examining their own thinking:** linked to the largest difference in the study, in fulfillment, and to continued learning.

*The numbers (collapsed):* **Knowing names:** 67% more likely to describe their lives as highly fulfilled, 51% more likely to give a larger share of income, 31% more likely to keep learning. **Talking with students outside class:** a mentor with lasting impact, 26% more likely to lead, 28% more likely to volunteer, 34% more likely to feel fulfilled; non-course conversations, 37% more likely to volunteer, 39% more likely to be culturally involved, 31% more likely to keep learning. **Active class time:** discussion seminars in the first two years, 25% more likely to keep learning, 37% more likely to be culturally involved, 61% more likely to feel fulfilled. **Open-ended assignments:** 61% more likely to feel fulfilled, 37% more likely to be culturally involved, 25% more likely to keep learning; writing papers in most classes, 51%, 49% and 32%. **Examining their own thinking:** 149% more likely to feel fulfilled, 37% more likely to keep learning.

[See all the findings: What Matters in College](what-matters.html)

*Ask these out loud*

- Whose names could I learn by week four if I used the photo roster?

- What is the one question I could open class with next week?

*Check it without asking anyone*

- Look at your syllabus. Is there a single assignment two good students could answer differently?

*Try this one thing:* Start with names. It costs nothing, needs no office, works in any room, and in the study it was linked to a 67% greater likelihood of graduates describing their lives as highly fulfilled.

*Other research agrees (collapsed):* George Kuh found that high-impact practices such as first-year seminars, undergraduate research and writing-intensive courses benefited low-income and underrepresented students most.[2]

### Situation advice (shown with the result when picked)

#### In a large lecture

Use the photo roster, learn the names of students who speak, and use a name, or ask for one, every time you call on someone. Hold small-group office hours for eight to ten students at a time. Pose a question, have students answer, discuss with a neighbor, then answer again.

#### With commuting and working students

Arrive five minutes early and greet students by name as they come in. Offer video office hours and early or late times. Build the reading into class: read a short passage together and discuss it, rather than assuming it was done at home.

#### Teaching part-time, without an office

Names cost nothing and need no office. So does one question at the start of class, and one added line on every assignment. Ask the department for a space to meet students; it is a reasonable request and it is the main structural barrier.

#### In science, engineering and mathematics

Set a design problem, or ask students to explain why their approach is better than another that also works. Add: "Where could this calculation or design go wrong?" Freeman and colleagues, reviewing 225 studies, found students in traditional lectures about 1.5 times as likely to fail as those in active-learning classes.[4]

#### Online or hybrid

Greet students by name in live sessions and reply to posts by name. Schedule a ten-minute video check-in with each student, or with small groups, in the first month. Use breakout rooms of three or four with one question. In courses with no live sessions, ask students to change or defend a position after reading replies, and set assignments that apply the question to their own town, job or experience.

#### At a research university

The practice most strongly linked to leadership, a lasting mentor, is the one research faculty are best placed to give. Bring two or three undergraduates into a project with a graduate student or postdoctoral researcher, teach one course built around a real research question, and record mentoring in your tenure and promotion file as teaching. The page's "Mentoring that counts in a research career" card opens first.


### After the result (every quiz)

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result* copies a link that reopens this page with the same result showing, without the reader's individual answers.


<!-- ============================================ -->

# Page file: College Leaders

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/07_college-leaders.png. Every visible word below is final; copy it exactly.

*Address:* college-leaders.html

*Browser title:* College Leaders | What College Is Really For

*Search description:* For presidents, provosts, deans, chairs and trustees: check whether budgets, incentives and measures support the student experiences linked to graduates' lives, at every kind of institution.

For College Leaders

## Your mission statement makes a promise. Does your budget keep it?

An analysis of 241 colleges' mission statements found them promising much the same things: leaders, engaged citizens, lifelong learners, fulfilled and successful people.[1] The question is what your institution rewards and funds.

#### Check your priorities

Five questions. Two minutes. Answer for how your institution behaves, not how it describes itself.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and go to the recommendations

*The result card appears here after the quiz, followed by:*

### Three things worth knowing

*Three cards in a row.*

- **Major matters less over time than what students experience.** Major was unrelated to long-term success; breadth was linked to higher income and, over a long career, greater success, especially for graduates from lower-income families. An authentic learning community (faculty who know students, mentoring, campus involvement) was the only experience linked to all six adult outcomes.

- **The experiences linked to good lives are also linked to staying.** Connection to academic and social life is associated with persistence and completion.

- **Many practices depend on how time and requirements are organized.** Protecting faculty time requires deciding what other work can be reduced, not simply adding new duties.

*Always visible:* Want the specific percentages?

#### Pull-out (collapsed): The numbers behind these three things

Major was unrelated to long-term success. Graduates who took more than half their courses outside their major were 24% more likely to report higher incomes; over a long career, 53% more likely to report greater success and 72% more likely to report a higher income (72% and 75% for graduates from lower-income families). An authentic learning community (faculty who know students, mentoring, campus involvement) was the only experience linked to all six adult outcomes.

*End of pull-out.*

#### Go deeper *(three cards that open)*

**The retention case.** The experiences linked to graduates' lives are also linked to whether students stay. Vincent Tinto found that students are more likely to persist when connected to both the academic and social life of the institution.[2] George Kuh found that first-year seminars, learning communities, undergraduate research and service learning were associated with better grades and returning for a second year, with the largest benefits for underrepresented, low-income and less-prepared students.[3] Gregory Walton and colleagues found that a brief exercise helping new students see that worries about belonging are common and pass raised first-year completion in a study of nearly 27,000 students at 22 institutions, most for students from groups that historically progressed at lower rates, and most at institutions that offered real opportunities to belong.[4] Every student who stays is a student who can graduate, and tuition the institution does not have to replace.

**Other research agrees.** Alexander Astin's study of about 25,000 students at 309 institutions found peer influence to be a powerful influence on development, with faculty interaction next.[5] Ernest Pascarella and Patrick Terenzini's review of decades of research concluded that what students do in college matters more than which college they attend.[6] Gallup-Purdue found that only 3% of graduates strongly agreed they had received all six key supportive and hands-on experiences.[7]

**It has been done, at every kind of institution.** George Kuh and colleagues studied 20 institutions whose graduation rates and student engagement were higher than predicted for the students they enrolled.[3, 8] They included research universities, regional universities, liberal arts colleges and historically Black universities. They described shared conditions such as a lived mission, focus on student learning, clear pathways to success and shared responsibility for educational quality. Examples from *Student Success in College* (2005) describe those institutions at the time of the study; they are not claims about their current practices.

> "From small classrooms that created an intimate learning environment to the support and mentorship of inspired administrators, caring staff, good teachers, and motivated faculty . . . college provided more than a degree—it provided me with knowledge, purpose, and a sense of civic responsibility." — John, state senator and member of Congress (*The Evidence Liberal Arts Needs*, p. 112)

Institutional Checklist

### Eight practices, many of which cost little in new money

*A 4-by-2 grid of tiles; the button opens the checklist with quiz answers carried over.*

1. Faculty and staff spend time with students outside class

2. Every student has at least one mentor

3. Major requirements leave room for broad study

4. Courses use discussion, writing, open-ended problems and other student-engaging methods

5. Students complete an internship, research project or other substantial experience

6. Students regularly work with people whose backgrounds and views differ

7. First-year courses give faculty time and space to know students

8. Alumni outcomes are known ten, twenty and thirty years out

[Button: Open the eight-practice checklist] *(tools/leaders-checklist.html)*

### If you are a dean or a department chair

Most of the eight practices are decided at your level, not the president's.

- **Class size where it counts:** cap first-year and gateway courses so a professor can know students, and put experienced faculty in them.

- **Room in the major:** review each major's required credits. If a major takes more than half the degree, ask what could become an elective.

- **Workload:** count advising, mentoring and supervising research as teaching in workload plans, and look at who is carrying it.

- **Hiring and review:** ask candidates how they mentor students; use the sample promotion and tenure language below in department criteria.

- **Part-time faculty:** give adjunct and part-time instructors a place to meet students and include them in advising conversations.

- **Know your numbers:** break out National Survey of Student Engagement results by department.

**Dean's briefing (slides and one-page summary):** ten slides and a one-page summary for a chairs' meeting or faculty assembly. [Button: Download the dean's briefing] *(downloads/deans-briefing.pdf)*

### At a research university, a highly selective college, or a smaller or liberal arts college

The study found these experiences at every kind of institution. The challenge differs by type.

- **Research universities:** the experiences exist, but often for a minority of students, such as those in honors programs or labs. Count how many undergraduates have a faculty mentor or a research experience by graduation, then set a goal for all of them. Course-based research, first-year seminars taught by senior faculty, and counting undergraduate mentoring in promotion reviews spread the experience without new buildings.

- **Highly selective colleges and universities:** students arrive well prepared, and the risk is that the institution takes credit for outcomes students would have reached anyway. The study's results are about what students experienced, not admission. Measure whether every student, including first-generation, lower-income and transfer students, gets faculty contact, mentoring and breadth, not only whether they graduate.

- **Public influence:** research universities and selective institutions shape how legislators, families and the press define a good education. Reporting on long-term outcomes, not only rankings and first-year salaries, helps every institution.

- **Smaller colleges and liberal arts colleges:** these experiences should already be happening for every student; in the study, liberal arts colleges were on average twice as likely to provide them. The task is to make sure that is true for every student, and to show it. Assess who misses out (often commuters, transfer students, students who work long hours, and some athletes); improve where needed; document both the experiences and alumni outcomes at ten, twenty and thirty years; and communicate the evidence to prospective families, donors and legislators, who rarely hear it.

One-page Board Summary

### What the evidence means for us

#### From mission to practice

Most mission statements promise some version of six outcomes. The study shows which college experiences were most linked to each. Read across from your own mission to the experiences it implies.

| If your mission promises… | The kinds of college experience most linked to it | For example |
| --- | --- | --- |
| **Leaders** | Developing larger perspectives; an authentic learning community | Discussing issues of significance (peace, justice, human rights) with other students outside class (27%); conversations with people of different beliefs and values (26%); a mentor with lasting impact (26%); talking with faculty outside class (21–22%) |
| **Engaged citizens** (giving and volunteering) | An authentic learning community | Active participation in campus organizations (30%; 62% for giving); faculty conversations beyond coursework (37% for volunteering); professors who know students' names (51% for giving); living on campus (27%); leading a campus organization (22%) |
| **Lifelong learners** | All six: a major not tied to one occupation, breadth, intellectual skills, engaging teaching, larger perspectives and an authentic learning community | Discussing issues of significance with other students (56%); examining one's own views (37%); writing papers (32%); faculty conversations beyond coursework (31%) |
| **Cultural and civic understanding** | All six, especially breadth, intellectual skills and an authentic learning community | Many humanities courses (47%); writing papers (49%); a large student role in discussion (47%); faculty conversations beyond coursework (39%); learning about people from other cultures (39%) |
| **Fulfilled, purposeful lives** | Intellectual skills, breadth, an authentic learning community, a major not tied to one occupation, engaging teaching | Examining the strengths and weaknesses of one's own arguments (149%); professors who know students' names (67%); discussion seminars early (61%); questions with no single right answer (61%); philosophical and ethical discussion (59%) |
| **Successful careers** | Breadth; an authentic learning community | More than half of courses outside the major (24% for higher income; over a long career, 53% for greater success and 72% for higher income); academic conversations with faculty (39% for success over a long career); all stronger for graduates from lower-income families |

[See all the findings: What Matters in College](what-matters.html)

**Then act on it:**

1. **Compare:** list the outcomes your mission promises, and the experiences linked to each.
2. **Assess:** estimate what share of your students get each experience, and which students miss out (the eight-practice checklist does this).
3. **Fill the gaps:** choose two experiences to strengthen this year.
4. **Document:** track the experiences (student engagement surveys, degree audits) and the outcomes (alumni surveys at ten, twenty and thirty years).
5. **Communicate:** tell prospective students, families, donors and legislators what your students experience and how your graduates' lives turn out.

#### Board summary

- **An authentic learning community** (faculty who know students, mentoring, campus involvement) was linked to all six adult outcomes: leadership, civic involvement, continued learning, cultural involvement, fulfillment and long-term success.

- **Teaching that develops intellectual skills,** especially examining the strengths and weaknesses of one's own arguments, was linked to fulfillment, cultural involvement and continued learning.

- **Breadth** was linked to higher income and, over a long career, to greater success, most of all for graduates from lower-income families.

- The same experiences are linked to students staying and graduating, and matter most for students who arrive with the least.

#### Pull-out (collapsed): The numbers for the board

- An authentic learning community: 25% more likely to lead, 26% more likely to be civically involved (56% more likely to give a larger share of income), 31% more likely to keep learning, 40% more likely to be culturally involved, 46% more likely to report fulfilled lives, and over a long career, 32% more likely to report greater success.

- Intellectual skills development: fulfillment 66%, cultural involvement 40%, continued learning 37%; examining one's own arguments, fulfillment 149%.

- More than half of courses outside the major: 24% more likely to report a higher income; over a long career, 72% (75% for graduates from lower-income families).

*End of pull-out.*

*Field:* **What this means for us**

*Field:* **What it will cost (budget neutral, reallocation, new investment)**

*Field:* **What we ask of the board**

[Button: Print] [Button: Copy text] [Button: Reset form]

### Resources for your team

*Four cards, each opening to text with a Copy button.*

#### A message for legislators and donors

A graduate's first-year earnings tell you about a first job, not a working life. Americans now in their early forties had already held an average of 9.4 jobs by age 38, about twenty years into their working lives, according to the Bureau of Labor Statistics.[9] The experiences studied (professors who know students, a mentor, broad study and teaching that makes students think) are linked to how graduates' lives turn out. We are measuring how many of our students get them, and working to make sure every student does.

#### Alumni survey: a template

Survey alumni ten, twenty and thirty years after graduation, not only in the first year or two, because the outcomes that matter (leadership, giving back, continued learning, fulfillment, career progress) take years to show. Ask the same questions of each group so you can compare across decades. Adapt and test the questions before use; they are modeled on the kinds of questions in the study, not its exact wording.

*Send to:* the classes of ten, twenty and thirty years ago, every year (for example, in 2027: the classes of 2017, 2007 and 1997).

**About adult life:**

- In the past five years, have you led a team, organization, project or group?

- In the past year, how much have you volunteered or given to charities or causes?

- Have you taken a course, earned a credential, or read or studied regularly to learn something new?

- How often have you attended arts events or discussed the arts and ideas?

- How meaningful and satisfying is your life today?

- What is your current position level and household-income range?

**About college** (the experiences most often linked to adult outcomes):

- How often did you talk with professors outside class about academic subjects? About other subjects?
- Did you have a college mentor who had a lasting impact on you?
- Did most of your professors know your first name?
- How actively did you take part in campus organizations? Did you lead one?
- How many years did you live in campus housing?
- How often did you discuss issues such as peace, justice or human rights with other students outside class?
- How often did you have conversations with people whose religious beliefs, political opinions or personal values differed from yours?
- Was learning about people from other cultures an important part of college for you?
- In most of your classes, were you required to write papers? To discuss philosophical or ethical questions? To examine the strengths and weaknesses of your own views? To work on questions with no single right answer?
- In your first two years, did you take discussion-based seminars? Did students have a large role in discussion in most classes?
- About what share of your courses were outside your major? How many were in the humanities?

#### Sample promotion and tenure language

> Teaching includes work with students outside class: advising and mentoring, supervising research and creative projects, and supporting learning beyond the course. Candidates should describe this work and its results, and reviewers should weigh it as part of teaching, not as service.

#### For enrollment and admissions leaders

Prepare tour guides and counselors to answer questions with specific, recent stories: who does the talking in class, what a first-year student can be in charge of, how many professors know students by name, and graduation rates for students who receive Pell Grants. Be ready to explain price and financial aid clearly, and to answer the questions on the site's [For Counselors](counselors.html) page.

On the student scorecard, a website claim alone counts as "Don't know yet." Cite the research as Richard A. Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021).

*Sidebar:* Your result · Eight-practice checklist · Dean's briefing (PDF) · Where to go next: What Matters in College (all the findings); share the Faculty page with deans and chairs; Policymakers (how legislators are being asked to think about evidence) · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[2]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[3]** George D. Kuh, *High-Impact Educational Practices: What They Are, Who Has Access to Them, and Why They Matter* (AAC&U, 2008). **[4]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[5]** Alexander W. Astin, *What Matters in College? Four Critical Years Revisited* (Jossey-Bass, 1993). **[6]** Ernest T. Pascarella and Patrick T. Terenzini, *How College Affects Students*, vol. 2 (Jossey-Bass, 2005). **[7]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[8]** George D. Kuh, Jillian Kinzie, John H. Schuh, Elizabeth J. Whitt and others, *Student Success in College: Creating Conditions That Matter* (Jossey-Bass, 2005). **[9]** Bureau of Labor Statistics, "From age 18 to 38, Americans born 1957–64 held more jobs than those born 1980–84," *The Economics Daily*, May 12, 2026. **[10]** Gallup and Strada Education Network, national alumni survey (2019), as cited in Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021), p. 191.


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person.

*Intro (shown above question 1):* Your mission statement makes a promise. Does your budget keep it? — Five questions. Two minutes. Answer as your institution behaves, not as it describes itself.

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

### Question 1: When you make the case to your board or donors, what do you lead with?

- Job placement and starting salaries. [Market]

- Our mission and the kind of graduates we aim to produce. [Mission]

- What students experience here day to day. [Experience]

### Question 2: If you had to cut 5% next year, in actual practice what would have to be protected last?

- Enrollment marketing and new programs with demand. [Market]

- The programs most tied to our identity. [Mission]

- Faculty time with students and small classes. [Experience]

### Question 3: What do tenure and promotion reward most in practice?

- Course load and enrollments. [Market]

- Research and teaching as each department defines them. [Mission]

- Teaching plus out-of-class mentoring and involvement with students. [Experience]

### Question 4: What do you measure and report about graduates?

- First-job placement and salary. [Market]

- Stories of notable alumni. [Mission]

- What students experienced, and how alumni are doing years later. [Experience]

### Question 5: How much of a student’s degree is designed to be taken outside the major?

- Most often less than a third. Major requirements dominate, even where an accreditor does not require it. [Market]

- About a third, mostly through a general education checklist. [Mission]

- Half or more by design, or, in licensed programs, breadth built into the major through courses outside the major, ethics, writing and connections among fields. [Experience]

### Optional question: One more, if you like. Which describes you? Pick all that fit.

Not scored. It reorders the page and adds advice to your result.

- President, provost or cabinet member [adds advice: For presidents and cabinets]

- Dean or department chair [adds advice: For deans and chairs]

- Trustee or board member [adds advice: For trustees]

- At a research university [adds advice: At a research university]

- At a highly selective institution [adds advice: At a highly selective institution]

- At a smaller college or liberal arts college [adds advice: At a smaller or liberal arts college]

### Tie-breaker (shown whenever two or more results tie): A donor gives your institution $1 million in unrestricted money for next year. Where is it most likely to go?

- A new program in a field with strong student demand. [Market]

- Strengthening the signature programs that define who we are. [Mission]

- Faculty time for mentoring, small seminars and student research. [Experience]

### Results

#### Market

**Market first**

Your institution responds to demand. That keeps the doors open. The risk is that the practices linked to graduates’ lives are exactly the ones that are hardest to count, and therefore first to be cut.

*What the research found*

In the study, specialized preparation helped graduates get a first job, but the advantage faded. Major was unrelated to long-term success. Graduates who took more than half their courses outside their major were 24% more likely to report higher incomes as adults; over a long career, 53% more likely to report greater success and 72% more likely to report a higher income (72% and 75% for graduates from lower-income families). [See all the findings: What Matters in College](what-matters.html)

Major requirements that crowd out breadth therefore trade a short-term recruiting message against a long-term outcome you will eventually be measured on.

*Ask these out loud*

- What share of our degrees leave room for more than half the credits outside the major?

- Which of our recent program additions produced net new students rather than redistributed ones?

*Check it without asking anyone*

- Run a registrar degree audit on credit distribution by program.

- Compare your NSSE items on faculty contact against your peer set.

*Try this one thing:* Add one retention line to the next program proposal template: what does this program do for students who are already here?

*Other research agrees (collapsed):* Vincent Tinto found students persist when connected to both the academic and the social life of an institution.[2] George Kuh found high-impact practices tied to better grades and second-year return, with the largest benefits for low-income and underrepresented students.[3] Every student who stays is tuition you do not have to replace.

#### Mission

**Mission first**

Your institution leads with what it believes. The evidence can turn that belief into something measurable, which is what boards and legislators increasingly require.

*What the research found*

The study found that an authentic learning community (involvement with faculty and other students outside class) was the only experience linked to all six adult outcomes: leadership (25%), civic involvement (26%), continued learning (31%), cultural involvement (40%), fulfillment (46%) and, over a long career, success (32%). [See all the findings: What Matters in College](what-matters.html)

Liberal arts colleges in the study were on average twice as likely to provide those six experiences. In a national Gallup study, 45% of graduates of colleges under 5,000 students said professors cared about them as a person, against 24% at larger institutions.[10]

*Ask these out loud*

- Which sentence in our mission statement can we show evidence for?

- What do we measure that a trustee would recognize as proof?

*Check it without asking anyone*

- Map each mission claim to one data source you already collect.

*Try this one thing:* Pick one mission promise and commit to reporting a number against it at the next board meeting.

*Other research agrees (collapsed):* Gallup and Purdue, surveying 30,000 graduates, found that only 3% strongly agreed they had had all six key supportive and hands-on experiences in college.[7] The promise is common; delivery is not.

#### Experience

**Experience first**

You already manage what the study says matters. The useful next question is coverage: which students get it, and which do not.

*What the research found*

Several links in the study were stronger for graduates from lower-income families (for example, an authentic learning community was linked to a 64% greater likelihood of success over a long career for them, against 20% for graduates from higher-income families), which means uneven delivery widens gaps rather than narrowing them.

Graduates with a lasting mentor were 26% more likely to be leaders and 34% more likely to report fulfilled lives. Graduates closely involved with faculty and students outside class were 56% more likely to give a larger share of income, 42% more likely to volunteer, 31% more likely to keep learning and 46% more likely to report fulfilled lives. [See all the findings: What Matters in College](what-matters.html)

*Ask these out loud*

- Which student populations are least likely to report a mentor?

- Who owns each of these practices, by name?

*Check it without asking anyone*

- Disaggregate your engagement data by Pell status, commuter status and first-generation status.

*Try this one thing:* Use the Institutional Health Checklist on this page and assign one accountable owner per practice before the next cabinet meeting.

*Other research agrees (collapsed):* Kuh and colleagues studied 20 institutions outperforming their predicted graduation rates.[8] Ursinus College required a two-semester Common Intellectual Experience of every first-year student. The University of Kansas made undergraduate teaching visible through awards and kept most undergraduate courses at 30 students or fewer.

### Situation advice (shown with the result when picked)

#### For presidents and cabinets

Take the eight-practice checklist to a cabinet meeting, assign one owner per practice, and bring the one-page board summary to the next board meeting. Ask for one number you don't have yet: the share of students with a faculty mentor by graduation.

#### For deans and chairs

Most of the eight practices are decided at your level: class caps in first-year and gateway courses, credits required by each major, how advising and mentoring count in workload, and promotion criteria. The dean's briefing (slides and one-page summary) is built for a chairs' meeting.

#### For trustees

Ask the administration three questions: what share of our students have a mentor, how much of the degree can be taken outside the major, and what we know about alumni ten, twenty and thirty years out. Ask for the answers by group: first-generation, Pell Grant, transfer and commuting students.

#### At a research university

The experiences often exist for a minority, in honors programs and labs. Count how many undergraduates get a mentor or research experience by graduation and set a goal for all of them. Course-based research and first-year seminars taught by senior faculty spread it without new buildings.

#### At a highly selective institution

Your students arrive prepared; the question is what the institution adds. Measure whether every student, including first-generation, lower-income and transfer students, gets faculty contact, mentoring and breadth, and report long-term outcomes, not only rankings and first salaries.


#### At a smaller or liberal arts college

These experiences should be happening for every one of your students; in the study, liberal arts colleges were on average twice as likely to provide them. Assess who misses out (often commuters, transfer students, students who work long hours, some athletes) and fill those gaps; document the experiences and your alumni's lives at ten, twenty and thirty years; and communicate the evidence to prospective families, donors and legislators.

### After the result (every quiz)

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result* copies a link that reopens this page with the same result showing, without the reader's individual answers.


<!-- ============================================ -->

# Page file: Policymakers

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/08_policymakers.png. Every visible word below is final; copy it exactly.

*Address:* policymakers.html

*Browser title:* Policymakers | What College Is Really For

*Search description:* For legislators, members of Congress, governing boards and policy staff. The outcomes a state needs from college, the experiences that produce them, how to measure them over a lifetime, a state brief and a federal staff memo.

For Legislators & Policymakers

## What does our state need its college graduates to become?

Ask what a state really wants from the public money it invests in higher education, and the answer is more than a first job. A state needs people who can **lead** in workplaces and communities; **citizens** who volunteer, give and take part; a workforce that **keeps learning** as jobs change; people engaged in the **culture** and ideas of their communities; residents whose lives feel **purposeful**; and graduates who are **successful** over a whole career. These six outcomes are exactly what the study behind this site measured, ten, twenty and forty years after college.[1]

State and federal accountability systems mostly count enrollment, completion and earnings in the first few years after college. Those measures set a floor: no student, and no taxpayer, should pay for a program that leaves graduates worse off over the longer term. But the public invests in college for the whole of a graduate's working and civic life. So the questions are which college experiences produce the outcomes a state needs, whether students are getting them, and how the state will know: ten, twenty and thirty years out, not only at graduation or in the first few years.

#### What a state can do *(short panel beside the headline)*

Five levers, most of them already in state hands:

1. **Report requests:** ask the higher education agency to report graduates' outcomes ten and twenty years after completion (earnings from state wage records, and civic and career measures from alumni surveys), rather than at graduation or in the first few years.

2. **Outcomes-based funding:** if your formula rewards completion or early earnings, add long-term outcomes as they become available, and in the meantime a measure of the student experiences linked to them, such as faculty contact or completion of a research project or internship.

3. **Transfer and credit rules:** make sure breadth courses transfer as general education, so community college students don't lose them.

4. **Need-based aid:** protect state grants that let lower-income students take unpaid internships and research positions.

5. **Data systems:** link education and wage records, and keep them, so the state can follow graduates across decades, not only into a first job.

#### Find your policy emphasis

Five questions. Two minutes. There are no wrong answers. Find out whether you lead with workforce, civic return or long-term economic resilience, and get recommendations in that order.

*The first question appears here. Full quiz text follows this page.*

*Small link:* Skip the quiz and go to the recommendations

*The result card appears here after the quiz, followed by:*

Policy Foundations

### Three things worth knowing

*Three cards with the figures set large.*

- **Major matters in the short term. College experiences matter over a career:** Specialized preparation helped graduates get their first jobs, but that advantage faded, and major was unrelated to long-term success. Graduates who took more than half their courses outside their major were **24% more likely to report higher incomes**; over a long career, **53% more likely** to report greater success and **72% more likely** to report a higher income.[2]

- **Graduates from lower-income families gained the most:** Over a long career, graduates from lower-income families who studied broadly were **72% more likely** to report greater success and **75% more likely** to report a higher income; those who had been part of an authentic learning community (close relationships with faculty outside class, a mentor) were **64% more likely** to report greater success.[3] George Kuh found the same pattern for high-impact practices, which benefited low-income and underrepresented students most.[4]

- **One kind of experience was linked to every outcome a state needs:** an authentic learning community, in which faculty and students are involved with one another outside class, was linked to leadership, civic involvement, continued learning, cultural involvement, fulfillment and long-term success. [See all the findings: What Matters in College](what-matters.html)

#### Pull-out (collapsed): The numbers

an authentic learning community, in which faculty and students are involved with one another outside class, was linked to leadership (25%), civic involvement (26%; 56% for giving a larger share of income and 42% for volunteering), continued learning (31%), cultural involvement (40%), fulfillment (46%) and, over a long career, success (32%).

*End of pull-out.*

- **Most of what matters for life impact is not expensive:** Faculty time, advising and room in curricula cost policy and planning rather than new buildings, and they are directly linked to college completion.

> "Each student has value; students are not just a number. The faculty and staff get to know you by name. Even years after graduation, I still see staff members that call me by name in the community." — David, state legislator and nonprofit leader (*The Evidence Liberal Arts Needs*, p. 119)

### In your state *(card; first for legislators and state staff)*

**Questions for hearings and agency oversight:**

1. *"What do we know about our graduates ten, twenty and thirty years out, and what would it take to find out?"*

2. *"How will we know whether programs that pass the four-year earnings test serve graduates well over a working life?"*

3. *"What outcomes are our colleges seeking to create: jobs, civic involvement, leaders, lifelong learners? And can they document that students are getting the college experiences linked to those outcomes?"*

4. *"Do state data show how many students have a faculty mentor, close involvement with faculty and other students outside class, or courses outside their major?"*

5. *"Which state programs pay for faculty contact and campus involvement for low-income students, and what is happening to their funding?"*

**State brief (PDF, two pages):** the evidence, the five levers, model report-request language and hearing questions, ready for a committee packet. [Button: Download the state brief] *(downloads/state-brief.pdf)*

### In Washington *(card; first for congressional staff)*

**The federal floor:** Under federal accountability rules, programs risk losing Direct Loan eligibility if graduates' median earnings four years out fall below those of high school graduates aged 25 to 34.[5] Early earnings measure only the entry point.

**Three ways to add the long view:**

1. **Define the purposes of higher education by the outcomes the nation needs:** leadership, civic involvement, continued learning, cultural involvement, fulfillment and long-term success, alongside employment, and recognize the college experiences linked to them (close involvement with faculty and students outside class, broad study, intellectual skills, engaging teaching and larger perspectives) in federal accountability and data collection.

2. **Fund high-impact student experiences:** Protect Federal Work-Study, TRIO and McNair Scholars programs, which pay for faculty mentoring and research for lower-income students.

3. **Ask accreditors for evidence of the experiences that matter:** Supplement completion rates with verified measures of an authentic learning community (faculty contact outside class, mentoring, campus involvement) and of engaging teaching, breadth and experiential learning.

**Federal staff memo (PDF, two pages):** a briefing memo for a member or committee, with the federal options above, the evidence and suggested questions. [Button: Download the federal staff memo] *(downloads/federal-staff-memo.pdf)*

### Policy Brief Generator *(card linking to the tool page)*

Build a one-page legislative report request or committee briefing on higher education outcomes ten, twenty and thirty years after graduation for your state, with model legislative language and a Copy button. It opens framed by your emphasis from the quiz.

[Button: Open the Policy Brief Generator] *(tools/policy-brief.html)*

*Sidebar:* Your result · State brief (PDF) · Federal staff memo (PDF) · Policy Brief Generator · Where to go next: What Matters in College (all the findings); College Leaders (low-cost institutional practice); The Research (methods) · Sources for this page

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page), including sources for the quiz results:* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[2]** Richard A. Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021), pp. 162–166 and figures A5.6a and A5.6d. **[3]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, figures A5.6c and A5.6d. **[4]** George D. Kuh, *High-Impact Educational Practices: What They Are, Who Has Access to Them, and Why They Matter* (AAC&U, 2008). **[5]** U.S. Department of Education, "Fact Sheet: Trump Administration Implements Accountability Provisions of Working Families Tax Cuts Act," June 29, 2026. **[6]** Graduate Management Admission Council, *Corporate Recruiters Survey* (2026). **[7]** Bureau of Labor Statistics, "From age 18 to 38, Americans born 1957–64 held more jobs than those born 1980–84," *The Economics Daily*, May 12, 2026. **[8]** World Economic Forum, *The Future of Jobs Report 2025* (2025). **[9]** Stacy Dale and Alan B. Krueger, "Estimating the Effects of College Characteristics over the Career Using Administrative Earnings Data," *Journal of Human Resources* 49, no. 2 (2014): 323–358. **[10]** Raj Chetty, David J. Deming and John N. Friedman, "Diversifying Society's Leaders? The Causal Effects of Admission to Highly Selective Private Colleges," NBER Working Paper No. 31492 (July 2023).


---

## Quiz: full text (data for the page's quiz file in src/data/, not page text)

The quiz runs in place at the top of the page, with no pop-up. Each answer is shown with what it counts toward in square brackets; quiz-takers don't see those labels. Answer order is shuffled for each person.

*Intro (shown above question 1):* What should the public be buying? — Five questions. Two minutes. There are no wrong answers.

*Shown with every question:* Pick the answer that is true for you, even if it is not the one you think you should pick.

### Question 1: What is the strongest argument for public investment in higher education?

- A workforce employers can hire. [Workforce-First]

- Citizens who participate, give and lead. [Civic-First]

- An economy that can absorb change without leaving people behind. [Resilience-First]

### Question 2: Which number would you most want in a committee report?

- Job placement and earnings in the first years after graduation. [Workforce-First]

- Alumni volunteering, giving and community leadership. [Civic-First]

- Earnings at ten and twenty years, and mobility across occupations. [Resilience-First]

### Question 3: A program passes the early-earnings test but graduates stall by year ten. Your response?

- The test worked. Entry-level outcomes are what we can verify. [Workforce-First]

- Earnings were never the whole public return in the first place. [Civic-First]

- The test is too short. We need the long horizon in statute. [Resilience-First]

### Question 4: Where would you put a marginal dollar?

- Programs aligned to in-demand occupations. [Workforce-First]

- Access and completion for underserved students. [Civic-First]

- Faculty contact, advising and experiential learning that keep students enrolled. [Resilience-First]

### Question 5: Which risk concerns you most over the next decade?

- Skills gaps that stall employers. [Workforce-First]

- Declining civic participation and trust. [Civic-First]

- Graduates trained narrowly for work that changes under them. [Resilience-First]

### Optional question: One more, if you like. Where do you work?

Not scored. It decides which card comes first.

- A state legislature or governor's office [shows first: In your state]

- Congress or a federal agency [shows first: In Washington]

- A state higher education board or system office [shows first: In your state]

### Tie-breaker (shown whenever two or more results tie): A constituent writes that her son's degree "didn't lead anywhere." What would you want to know first?

- Whether his program prepared him for jobs that were hiring. [Workforce-First]

- Whether college connected him to people and a community he could count on. [Civic-First]

- Whether he has been able to change course since, and what helped him do it. [Resilience-First]

### Results

#### Workforce-First

**Workforce first**

You want the public investment to produce employable graduates. The evidence agrees with the goal and complicates the method.

*What the research found*

Specialized preparation helped graduates get a first job, but that advantage faded. Graduates who took more than half their credits outside their major were 24% more likely to report a higher income as adults.

The effect was larger for the students public policy most intends to help: across all ages, 33% for graduates from lower-income families and 34% for those entering with lower test scores; and over a long career, graduates from lower-income families who studied broadly were 72% more likely to report greater success and 75% more likely to report a higher income. [See all the findings: What Matters in College](what-matters.html)

*Ask these out loud*

- How will we know whether programs that pass the four-year earnings test serve graduates well at ten and twenty years?

- Do our data show how many students complete credits outside their major?

*Check it without asking anyone*

- Compare your state wage-record horizon (how many years after graduation earnings are tracked) against the four-year federal threshold.

*Try this one thing:* Use the Policy Brief Generator to request earnings ten and twenty years after graduation, alongside the measures you already collect.

*Other research agrees (collapsed):* A 2026 survey of corporate recruiters found employers weigh communication (64%), problem-solving (62%) and adaptability (60%) most heavily in hiring.[6]

#### Civic-First

**Civic first**

You see the public return as citizenship, not only payroll. The study measured that directly.

*What the research found*

Graduates closely involved with faculty and other students outside class were 56% more likely to give a larger share of their income to nonprofits and 42% more likely to volunteer.

An honest limit: voting was not linked to the college experiences measured. Giving and volunteering were.

*Ask these out loud*

- Does any state report include alumni volunteering or giving?

- Which state or federal programs pay for faculty contact and campus involvement for low-income students, and what is happening to their funding?

*Check it without asking anyone*

- Review whether your state alumni survey, if any, asks about civic behavior.

*Try this one thing:* Add one civic measure to the Policy Brief Generator, so the civic return has a number next to the earnings number.

*Other research agrees (collapsed):* George Kuh found service learning and related practices tied to better grades and second-year persistence, with the largest benefits for underrepresented and low-income students.[4]

#### Resilience-First

**Resilience first**

You are measuring a working life, not an entry point. That is where the evidence is strongest.

*What the research found*

Americans now in their early forties had already held an average of 9.4 jobs by age 38, about twenty years into their working lives, according to the Bureau of Labor Statistics.[7]

The World Economic Forum expects nearly 40% of the skills used at work to change by 2030.[8] In the study, breadth, faculty contact and teaching that made students think were linked to adult income and to leadership, civic involvement, continued learning and fulfillment.

*Ask these out loud*

- What is the longest horizon in our current accountability statute, and what would it cost to extend it?

- Do we fund the practices linked to completion, or only the credentials linked to current demand?

*Check it without asking anyone*

- Check whether your state participates in multi-state wage data exchanges that extend the earnings horizon.

*Try this one thing:* Use the model report-request language in the Policy Brief Generator. It adds a long horizon without discarding the measures you already have.

*Other research agrees (collapsed):* Stacy Dale and Alan Krueger, tracking earnings for more than 20 years, found the effect of attending a more selective college fell close to zero once students’ own abilities and ambitions were accounted for.[9] Raj Chetty, David Deming and John Friedman found Ivy-Plus attendance raised the odds of reaching the top 1%, while the average effect across all graduates was small and not statistically significant.[10]

### After the result (every quiz)

[Button: See the recommendations] [Button: Copy my questions] [Button: Email this to me] [Button: Share my result] [Link: Retake the quiz]

*Share my result* copies a link that reopens this page with the same result showing, without the reader's individual answers.


<!-- ============================================ -->

# Page file: Understanding College

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/09_understanding-college.png. Every visible word below is final; copy it exactly.

*Address:* understanding-college.html

*Browser title:* Understanding College | What College Is Really For

*Search description:* How American colleges differ, where the liberal arts idea came from, what prestige and rankings do and don't tell you, and how to choose by evidence.

*Contents column (sticky, labeled; on a phone a Contents menu under the headline):* Five common misconceptions (linked from the top); The kinds of colleges; One idea, over time; What liberal arts means; The pressure to pay off; The case for liberal arts colleges; What employers say; What prestige does and doesn't do; What drives long-term outcomes; Read a college in ten minutes

*Under the headline:* Short on time? Start with [five things most people get wrong](#misconceptions).

Understanding College

## Four thousand colleges. One idea underneath almost all of them.

American colleges look wildly different from one another: a community college down the road, a state university with 40,000 students, a college of 1,500 on a hill. Underneath, most of them were built on the same idea about what an education is for. Knowing that idea, and knowing which colleges still practice it, is the most useful thing a person can learn before choosing one, working at one, or funding one.

### The kinds of colleges

**The point that matters:** the experiences linked to good lives after college can be found at every kind of institution. The odds of finding them without having to hunt are not the same everywhere: at liberal arts colleges these experiences are usually built into how the college works, and in the study liberal arts colleges were on average twice as likely to provide them.[1] At larger or more complex institutions they are often available too, but students may need to seek them out through honors programs, knocking on professors' doors, and pursuing involvement in cocurricular programs.[2] [Term: *cocurricular* means outside class but part of the education: clubs, research, service, performances, student government.]

*In plain terms: Colleges are built for different jobs. The label tells you what the place was designed to do, though of course they do vary. It does not tell you what a student will experience there.*

| Kind of college | What it was built to do | What it looks like |

| --- | --- | --- |

| **Research universities** | Create new knowledge and train researchers and professionals, alongside teaching undergraduates. | Large campuses, thousands of graduate students, faculty evaluated primarily on research and grants. Many have honors colleges and undergraduate research programs. |

| **Regional & comprehensive universities** | Serve a region with professional and practical degrees, alongside liberal arts programs. | Medium to large, often commuter-heavy, with master's degrees in business, education, and health fields. |

| **Liberal arts colleges** | Focus entirely or mostly on undergraduate education across arts, sciences, and humanities. | Small (usually under 3,000), residential, few or no graduate programs; faculty evaluated mostly on teaching and mentoring. |

| **Community colleges** | Provide accessible two-year degrees, career certificates, and transfer pathways close to home. | Non-residential, affordable, serving local communities with open or broad admissions. |

Other labels cut across these kinds: public or private, religious or secular, historically Black colleges and universities, tribal colleges, women's colleges, online universities. [Term: *selective* describes a college that admits a small share of applicants.] A historically Black college can be a liberal arts college or a research university.

### One idea, refined over millennia and nearly four centuries old in America

*In plain terms: The American college was never designed as job training. It was designed to prepare people to think, to take part in public life and to keep learning as the needs of the individual and of humanity change over time, so as to be successful in ways that benefit both the individual and society. That design is called the liberal arts, an education for the common good, and it is the root of almost every American bachelor's degree.*

*Shown as five dates running across the page.*

Graphic G2: Evolution of the Liberal Arts in America

**1636, Harvard founded:** The colonial model brings broad study in a close community where students and teachers lived and learned together.[3]

**1810, Prussian specialized model appears:** Prussia creates universities designed to serve the state through early, narrow specialization.[4]

**1828, the Yale Report:** Yale faculty famously reject the Prussian model, affirming that a republic needs broad minds, not narrow technicians.

**1862, Morrill Land-Grant Act:** [Term: *land-grant* universities were founded on federal land grants to teach agriculture and engineering alongside other subjects.] Expanded practical and agricultural education while preserving liberal arts foundations.

**1876, Johns Hopkins founded:** The modern American research university is born, combining German research with undergraduate broad education.

Source: Detweiler, *The Evidence Liberal Arts Needs*, ch. 3.

#### Pull-out (collapsed): Read full history: From ancient roots to general education

**Ancient roots.** Liberal arts education began in Greece about 3,500 years ago and evolved through Rome, North Africa and the Middle East, and Europe. Its purpose was to educate people for the common good: to benefit both the individual and important needs of society. Over that long span the subjects studied steadily grew, but the approach always involved a close relationship between teachers and students.[5]

Even as American higher education expanded to include engineering, business, and agriculture, an engineer, nurse or accountant was still expected to spend part of a bachelor's degree on writing, history, science and ideas outside the field. Unlike in most of the world, an aspiring physician or lawyer had to complete an undergraduate course of study before beginning professional education. General education requirements (the courses every student takes across different fields, whatever the major) at a comprehensive or research university are the liberal arts tradition, surviving under another name.

*End of pull-out.*

### What "liberal arts" means, and what it doesn't

*In plain terms: "Liberal arts" is not a list of majors. It is a way of being educated: what you study, and how.*

**Three common mistakes:** *(three cards in a row)*

- **"Liberal arts means the humanities."** It never did. The tradition has always included mathematics and the sciences. A physics major at a liberal arts college is getting a liberal arts education.

- **"Liberal arts means an education for nothing in particular."** Liberal arts means an education not tied to one job, which is a different thing. In the study behind this site, major was unrelated to long-term success.[6]

- **"Liberal arts has something to do with politics."** "Liberal" here comes from the Latin for "free." It meant the education suited to a free person who must make their own judgments.

*The six features of a liberal arts education, as defined and measured in the study.*

| | Feature | What it means | What the study asked about |

| --- | --- | --- | --- |

| **Content: what is studied** | 1. A major not tied to one occupation | Studying a field of knowledge, not training for one job title | Major field (arts, humanities, sciences, social sciences, as against vocational fields) |

| | 2. Span of study | Substantial study across many fields and seeing how they connect | Share of courses outside the major; courses in the humanities; discussing philosophical and ethical questions in most classes |

| | 3. Intellectual skills | Writing, reasoning and judgment | Writing papers in most classes; questions with no single right answer; examining the strengths and weaknesses of one's own views |

| **Context: how it is studied** | 4. Engaging teaching | Students doing the thinking, not only listening | Discussion-based seminars in the first two years; small first-year classes; a large student role in discussion |

| | 5. Larger perspectives | Serious engagement with people and ideas unlike one's own | Discussing issues such as peace, justice and human rights with other students; conversations with people of different beliefs and values; learning about other cultures |

| | 6. An authentic learning community | Faculty, staff and students involved with one another outside class as well as in it | Talking with professors outside class; a mentor with lasting impact; professors who know students' names; active part in, and leadership of, campus organizations; living on campus |

The research behind this site found that the lower half of that table, **the educational context**, and above all an authentic learning community, was the most consistently linked to how graduates' lives turned out.[7] A college can list every subject in the catalog and still not deliver an education that has a long-lasting impact on graduates' lives.

### The pressure to make college pay off fast

*In plain terms: College is expensive, so people reasonably ask what it pays. The trouble starts when the only answer anyone measures is the paycheck.*

Families are encouraged to compare starting salaries by major. Rankings count earnings soon after graduation. Lawmakers tie funding to job placement. Colleges respond the way any organization responds to what they are measured on: they add narrow career programs, enlarge majors until there is little room for anything else, and trim the parts of college that are hard to count, such as student time with faculty.

The evidence suggests the trade is a poor one. In the study behind this site, specialized preparation helped with the first job, but that advantage faded.[8] Graduates who took more than half their courses outside their major were **24% more likely to report higher incomes** later.[9]

*The two quotes sit side by side.*

> "Strengthening graduates' readiness for the job market is not only appropriate, it is essential. But it is a floor, not a ceiling." — Richard A. Detweiler[10]

> "I asked a group of students to describe the person they hoped to be ten years from now. One answered quietly: 'I want to be someone my community can count on. Someone who gives back what was given to me.' Around the table, nearly 20 students offered their own versions of the same answer, and not one mentioned salary, status or job title." — Richard A. Detweiler, *Inside Higher Ed*, September 2, 2026[11]

### The case for the liberal arts college

*In plain terms: The experiences that matter can happen anywhere. At a liberal arts college, they are the standard, not the exception.*

The study compared experiences, not kinds of colleges, and the experiences that mattered were linked to graduates' lives wherever they happened. A student at a large university who seeks them out can have them. The question for a student or family is where they are most likely to happen without having to search for them. On that question, the evidence is consistent.

**The odds are different.**

- **Twice as likely:** In the study, liberal arts colleges were on average twice as likely to provide the six experiences linked to graduates' lives. Engaging teaching was about three times as common, and an authentic learning community more than twice as common.[12]

- **45% against 24%:** In a Gallup-Strada national study, 45% of graduates of colleges with fewer than 5,000 students said "my professors care about me as a person."[13] At larger institutions, 24% did.[14]

- **3%:** In the Gallup-Purdue study of 30,000 graduates, only 3% had had all of the key supportive and hands-on experiences in college, such as a professor who cared about them, a mentor, deep involvement in campus activities and an internship.[15]

**Why the odds are different.** Liberal arts colleges are built around undergraduates. There are few or no graduate students competing for faculty time, and faculty are hired, reviewed and promoted mainly for teaching and working with undergraduates, not for research reputation. Their small scale makes it easier for professors to know students by name and for students to be part of the community, the experience most consistently linked to every adult outcome. And the whole design, breadth requirements, discussion-based classes, writing, residential life, delivers all six experiences together rather than one at a time.

**Two common worries, and what the evidence says.**

- **"Fewer majors to choose from."** True at many liberal arts colleges, and consistent with the study's finding that major was unrelated to long-term success while breadth was linked to higher income over a career.

- **"Only for wealthy families."** Many liberal arts colleges discount tuition heavily: at private nonprofit colleges, 9 in 10 first-year students receive grants from the college.[16] In 2019, 29.8% of students at the twelve liberal arts colleges in the study received Pell Grants, close to the national average of 32%.[17] Check the net price, not the posted price.

**When it may not be the right fit.** A student who already knows they want a specialized program a liberal arts college doesn't offer, who needs to live at home, or who thrives in a large and varied setting may be better served elsewhere, and can still seek out these experiences through honors programs, small seminars, research with faculty and campus involvement. What matters is getting the experiences, wherever that happens.

*The two short charts in this section and the next sit side by side.*

Graphic G3: "My professors care about me as a person"

Colleges under 5,000 students 45%

Larger institutions 24%

Forty-five percent of graduates from colleges with fewer than 5,000 students said their professors cared about them as a person, compared with 24% at larger institutions.

Source: Gallup, 2019, as cited in Detweiler, p. 191. [Term: *Gallup-Strada* is a national survey of college graduates by Gallup and the Strada Education Foundation.][13]

### What employers say

*In plain terms: Employers keep asking for the same things: people who can communicate, solve problems, think critically and adapt. Those are the abilities a broad education builds, and as AI takes over routine technical work, employers expect them to matter more.*

Graphic G4: Skills Employers Weigh Most in Hiring (2026 Corporate Recruiters Survey)[18]

Communication 64%

Problem-Solving 62%

Adaptability 60%

Employers weighed communication (64%), problem-solving (62%) and adaptability (60%) most in hiring.

Source: GMAC Corporate Recruiters Survey 2026.[18]

#### In their own words: leaders on the liberal arts *(a visible row of three quotes, no longer collapsed)*

> "It's in Apple's DNA that technology alone is not enough. It's technology married with liberal arts, married with the humanities, that yields us the result that makes our heart sing." — Steve Jobs, introducing iPad 2, 2011[19]

> "I personally think there's going to be a greater demand in 10 years for liberal arts majors than there were for programming majors and maybe even engineering." — Mark Cuban, 2017[20]

> "A liberal education gives us a greater capacity to be good workers. But it will also give us the capacity to be good partners, friends, parents, and citizens." — Fareed Zakaria, *In Defense of a Liberal Education*, 2015[21]

### What prestige does and doesn't do

*In plain terms: A famous name can matter, for some students and some careers. For most graduates, the research finds it matters less than people assume. Both findings are below.*

*Two columns: what the evidence says prestige does, and what it does not.*

**Where the evidence finds an advantage:**

- **Top earnings and elite careers:** Raj Chetty, David Deming and John Friedman found that attending an Ivy-Plus college rather than a flagship public university raised the odds of being among the highest 1% of earners and of working at the most prestigious finance or consulting firms.[22] [Term: *Ivy-Plus* means the eight Ivy League universities plus Stanford, MIT, Duke and the University of Chicago.]

- **Leadership in some fields:** The same researchers note that Ivy-Plus graduates are overrepresented among Fortune 500 chief executives; even so, 88.4% of those CEOs did not attend an Ivy-Plus college.[22]

- **Some students more than others:** Stacy Dale and Alan Krueger found that a more selective college raised later earnings for Black and Hispanic students and for students whose parents had less education.[23]

- **A few narrow fields** recruit heavily from a small set of colleges, such as some corporate law firms, investment banks and consulting firms.

**Where the evidence finds little or no advantage:**

- **Average earnings:** In the Chetty, Deming and Friedman study, the effect of Ivy-Plus attendance on graduates' average earnings was small and not statistically significant.[22]

- **Earnings over a career, for most students:** Dale and Krueger followed earnings for more than 20 years. Once students' own abilities and ambitions were taken into account, the earnings effect of attending a more selective college was close to zero for most students.[23]

**Rankings** combine measures such as reputation, resources, selectivity and graduation rates. They say a good deal about a college's wealth and standing, and little about what a given student will experience there.

**What both sides agree on:** what a student does at college matters wherever they go. The study behind this site measured that directly.

### What does drive long-term outcomes?

*In plain terms: How a student goes to college matters more than where.*

Three large bodies of research point the same way:

- **The study behind this site:** Among 1,000 graduates ages 25 to 65, an authentic learning community (involvement with faculty and other students outside class) was linked to all six adult outcomes, and broad study and courses that demanded thought were linked to most of them. Major was not. [See all the findings: What Matters in College](what-matters.html)

- **Gallup-Purdue:** Among nearly 30,000 graduates, supportive professors and experiential learning were tied to much higher odds of engagement at work and thriving in life.[15] Where graduates went to college made little difference.

- **Decades of scholarship:** Astin, Pascarella and Terenzini, Light, and Tinto each found that what students do in college, and with whom, matters more than institutional type or standing.[24, 25, 26] Gregory Walton and colleagues showed that a sense of belonging affects whether students stay and succeed: brief exercises helping new students see that worries about belonging are common and pass improved grades and first-year completion, most where colleges offered real opportunities to belong.[27, 28]

The links between these experiences and later success were strongest for graduates from lower-income families.

**On “fit”:** A college fits when a student is likely to have the educational experiences related to their long-term life goals, not simply when a campus tour feels right.

### Five things most people get wrong *(a grid of five myth-and-fact cards; linked from the top of the page)*

1. **"Your major determines your career."** Major was unrelated to long-term success for most graduates in the study. And people change jobs and careers often: Americans born in the early 1980s held an average of 9.4 jobs between ages 18 and 38, and those born from 1957 to 1964 held 12.7 jobs between 18 and 56 (12.8 for college graduates), according to the Bureau of Labor Statistics.[29, 30]

2. **"Rankings tell you which college is best."** Rankings weigh reputation, resources and selectivity. They say little about what a given student will experience.

3. **"A big university offers more."** It has more offers. Whether a given student gets any is a different question.

4. **"The sticker price is the price."** Most students pay less than published tuition. Compare the net price after grants.[31]

5. **"Liberal arts graduates can't get jobs."** Employers say the opposite, and long-term income evidence favors breadth.[32]

Evaluation Guide

#### How to read any college in ten minutes *(a full-width closing callout, also linked from Choosing a College)*

Whatever kind of college it is, six questions get past the brochure:

1. How many professors will know a first-year student by the end of the year?

2. How much of the degree can be taken outside the major?

3. In a typical class, who does the talking?

4. What share of students do research, an internship or a long project, and is there money for those who cannot work unpaid?

5. What share of students like this one finish, and what does it cost them after aid?

6. Is there an authentic learning community here? Do faculty and students spend time together outside class, does every student have a mentor or adviser who knows them, and what share of students are actively involved in campus life?

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page):* **[1]** Detweiler, *The Evidence Liberal Arts Needs* (MIT Press, 2021), pp. 191–192. **[2]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[3]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, ch. 3. **[4]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, ch. 3. **[5]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, ch. 2. **[6]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, p. 162. **[7]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, ch. 6. **[8]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, p. 164. **[9]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, p. 162. **[10]** Detweiler, "The Floor and the Ceiling," *HigherEdImpact Review*, 2024. **[11]** Richard A. Detweiler, "What Students Know About College That Critics Don't," *Inside Higher Ed*, September 2, 2026. **[12]** Detweiler, pp. 191–192 and appendix 3, p. 241. **[13]** Gallup and Strada Education Network, national alumni survey (2019), as cited in Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021), p. 191. **[14]** Gallup-Strada National Alumni Survey, 2019. **[15]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[16]** National Association of College and University Business Officers, *2025 Tuition Discounting Study* (2026), as reported by Higher Ed Dive. **[17]** Detweiler, p. 104; tuition discounting: National Association of College and University Business Officers, *2025 Tuition Discounting Study* (2026). **[18]** Graduate Management Admission Council, *Corporate Recruiters Survey* (2026). **[19]** Steve Jobs, Apple iPad 2 Launch Keynote, March 2, 2011. **[20]** Mark Cuban, Interview with Bloomberg, February 2017. **[21]** Fareed Zakaria, *In Defense of a Liberal Education* (W. W. Norton, 2015). **[22]** Raj Chetty, David J. Deming and John N. Friedman, "Diversifying Society's Leaders? The Causal Effects of Admission to Highly Selective Private Colleges," NBER Working Paper No. 31492 (July 2023). **[23]** Stacy Dale and Alan B. Krueger, "Estimating the Effects of College Characteristics over the Career Using Administrative Earnings Data," *Journal of Human Resources* 49, no. 2 (2014): 323–358. **[24]** Alexander W. Astin, *What Matters in College? Four Critical Years Revisited* (Jossey-Bass, 1993). **[25]** Ernest T. Pascarella and Patrick T. Terenzini, *How College Affects Students*, vol. 2 (Jossey-Bass, 2005). **[26]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[27]** Gregory M. Walton and Geoffrey L. Cohen, "A Brief Social-Belonging Intervention Improves Academic and Health Outcomes of Minority Students," *Science* 331 (2011): 1447–1451. **[28]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[29]** Bureau of Labor Statistics, "From age 18 to 38, Americans born 1957–64 held more jobs than those born 1980–84," *The Economics Daily*, May 12, 2026. **[30]** Bureau of Labor Statistics, "Baby boomers born from 1957 to 1964 held an average of 12.7 jobs from ages 18 to 56," *The Economics Daily*, January 3, 2024. **[31]** Higher Education Opportunity Act of 2008 (P.L. 110-315). **[32]** Association of American Colleges and Universities (AAC&U), *How College Contributes to Workforce Success*, 2021.


<!-- ============================================ -->

# Page file: What Matters in College

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/10_what-matters.png. Every visible word below is final; copy it exactly.

*Address:* what-matters.html *(in the main menu as "What Matters in College", between Understanding College and The Research; linked from every audience page)*

*Browser title:* What Matters in College: All the Findings | What College Is Really For

*Search description:* Every substantial finding from interviews with 1,000 college graduates: which college experiences were linked to leadership, civic involvement, continued learning, cultural involvement, fulfillment and success decades later.

*Layout: long-read template with a labeled contents column. The summary table sits at the top, full width; the detail by outcome follows as six sections. On a phone, the summary table becomes six cards, one per outcome.*

The Findings

## What we know about what matters in college

The audience pages on this site each highlight the findings that matter most for that reader. This page brings **all** of the study's substantial findings together in one place, so you can see the full pattern: which college experiences were linked to which parts of graduates' adult lives, ten, twenty and forty years after college.

**How to read it.** Each percentage compares graduates who had more of a college experience with graduates who had less of it, at every kind of college. "46% more likely" means the outcome was 46% more common among graduates with more of that experience. A finding is reported only if it is statistically significant (p < .05), at least a 20% difference, and consistent across the three age groups. A dash (—) means the link did not meet those tests. Findings on personal success over a long career come from a separate analysis of the oldest graduates (ages 55 to 65), who were well established in their careers. [Read how the study was done](the-research.html)

### The big picture

*A chart, full width, drawn as an image (SVG) in the style of figure 10.1 in the book. The group headings, Content and Context, are shaded bands, not rows of their own. Below it, for screen readers and copying, the same numbers as a simple table (hidden visually, available with a "Show as a table" link).*

The study looked at six kinds of college experience: three about **what is studied** (the content of an education) and three about **how it is studied** (the educational context).

[[IMAGE:big-picture.png]]

*Text version of the chart ("Show as a table"):*

| College experience | Leadership | Civic involvement | Continued learning | Cultural involvement | Fulfillment | Personal success (long term) |
| --- | --- | --- | --- | --- | --- | --- |
| Content · A major not tied to one occupation | — | — | 29% | 36% | 44% | — |
| Content · Span of study | — | — | 29% | 42% | 59% | 53% |
| Content · Intellectual skills | — | — | 37% | 40% | 66% | — |
| Context · Engaging teaching | — | — | 29% | 25% | 33% | — |
| Context · Larger perspectives | 28% | — | 42% | 22% | — | — |
| Context · An authentic learning community | 25% | 26% | 31% | 40% | 46% | 32% |

### What stands out

- **An authentic learning community was linked to every outcome.** Close relationships with professors outside class, a mentor, being known by name, and real involvement in campus life were the only kind of college experience substantially linked to all six parts of adult life. For personal success, the link appears among graduates well established in their careers (ages 55 to 65).

- **The educational context mattered as much as the content.** How students were taught and the community they were part of were linked to as many outcomes as what they studied.

- **Continued learning and cultural involvement were linked to all six kinds of college experience,** and fulfillment to five. The largest single difference in the study was in fulfillment: graduates whose professors made them examine the strengths and weaknesses of their own arguments were 149% more likely, about two and a half times as likely, to describe their lives as highly fulfilled.[1]

- **Major didn't predict long-term success.** A major not tied to one occupation had no effect, positive or negative, on income or position. Breadth did: studying widely was linked to higher income, especially over a long career.

- **The benefits were often larger for graduates from lower-income families.** Among graduates aged 55 to 65 from lower-income families, those who took more than half their courses outside their major were 72% more likely to report greater success and 75% more likely to report a higher income. Those who experienced an authentic learning community were 64% more likely to report greater success.

- **Background mattered for income and position, not for the rest.** Gender, race and ethnicity, and family income were linked to income and position, but generally not to leadership, civic involvement, continued learning, cultural involvement or fulfillment. Over a long career, only family income remained linked to success, and the college experiences above were linked to success for graduates from lower- and higher-income families alike, most strongly for those from lower-income families.

### What is an authentic learning community?

In the study, an authentic learning community meant a college where faculty, staff and students are involved with one another outside class as well as in it. It was measured by experiences such as:

- talking often with professors outside class, about coursework and about other things;

- having a college mentor whose influence lasted;

- most professors knowing the student's first name;

- taking an active part in, and leading, campus organizations;

- living in campus housing for three or more years;

- taking part in campus activism or causes.

Other research points the same way. Vincent Tinto found that students who are connected to both the academic and social life of a college are more likely to stay and finish.[2] Gregory Walton and Geoffrey Cohen found that a one-hour exercise helping first-year students see that worries about belonging are common and pass reduced the racial gap in grades by about half through graduation; a 2023 study with nearly 27,000 students at 22 colleges and universities found a similar exercise raised first-year completion, most for students from groups that had historically progressed at lower rates, and most at colleges that offered real opportunities to belong.[3, 4]

### The detail, outcome by outcome

*Six sections, each a short list: the composite finding for each kind of experience, then the specific experiences within it.*

#### Leadership

Leading groups, teams and organizations at work and in the community.

- **Developing larger perspectives: 28%.** Discussing issues such as peace, justice and human rights with other students outside class (27%); frequent conversations with people of different religious beliefs, political opinions or personal values (26%).

- **An authentic learning community: 25%.** Having a college mentor with lasting impact (26%); often talking with professors about academic subjects outside class (22%); often talking with professors about other subjects outside class (21%).

- Major, breadth, intellectual skills and engaging teaching were not substantially linked to leadership.

#### Civic involvement

Giving, volunteering and voting. Voting was not linked to any college experience; giving and volunteering were.

- **An authentic learning community: 26%** overall; **56%** more likely to donate a larger share of income; **42%** more likely to spend more time volunteering.

- **Specific experiences, overall:** taking an active part in campus organizations (30%); living in college housing (27%); often talking with professors about non-academic subjects outside class (23%); leading a campus organization (22%); a mentor with lasting impact (20%).

- **Donating a larger share of income:** taking an active part in campus organizations (62%); living on campus for at least three years (52%); most professors knowing the student's first name (51%); leading a campus organization (49%); a mentor with lasting impact (38%); a major not tied to one occupation (35%).

- **Time volunteering:** often talking with professors about non-academic subjects (37%); taking an active part in campus organizations (35%); leading a campus organization (32%); a mentor with lasting impact (28%); often talking with professors about academic subjects (23%); most professors knowing the student's first name (22%); living on campus for at least three years (20%).

#### Continued learning

Reading, studying, taking courses and keeping up with the world throughout life.

- **A major not tied to one occupation: 29%** (36% for majors other than business or accounting).

- **Span of study: 29%.** Discussing philosophical or ethical perspectives in most classes (29%); more than half of courses outside the major (20%).

- **Developing intellectual skills: 37%.** Professors encouraging students to examine the strengths and weaknesses of their own views (37%); writing papers in most classes (32%); coursework with questions that have no single right answer (25%).

- **Engaging teaching: 29%.** Discussion-based seminars in the first two years (25%); first-year classes of twenty to thirty students or fewer (23%).

- **Developing larger perspectives: 42%.** Discussing issues such as peace, justice and human rights with other students outside class (56%); frequent conversations with people of different beliefs and values (38%); learning about people from other cultures as a very important part of college (29%).

- **An authentic learning community: 31%.** Campus activism (32%); often talking with professors about non-academic subjects (31%); most professors knowing the student's first name (31%); often talking with professors about academic subjects (29%); a mentor with lasting impact (23%).

- **Earning an advanced degree:** discussing issues such as peace and justice with other students (46%); a mentor with lasting impact (24%); open-ended coursework (21%); discussion seminars (21%); professors knowing the student's first name (21%).

#### Cultural involvement

Taking part in the arts, ideas and other cultures.

- **A major not tied to one occupation: 36%.** Humanities and arts majors were 45% more likely to be culturally involved.

- **Span of study: 42%.** Many courses in the humanities (47%); discussing philosophical or ethical perspectives in most classes (30%).

- **Developing intellectual skills: 40%.** Writing papers in most classes (49%); open-ended coursework (37%).

- **Engaging teaching: 25%.** A large student role in discussion in most classes (47%); discussion seminars in the first two years (37%).

- **Developing larger perspectives: 22%.** Learning about people from other cultures (39%); discussing issues such as peace and justice with other students (33%); conversations with people of different beliefs and values (26%).

- **An authentic learning community: 40%.** Often talking with professors about non-academic subjects (39%); a mentor with lasting impact (31%); often talking with professors about academic subjects (28%); living on campus for at least three years (24%); campus activism (23%).

#### Fulfillment

Describing one's life as meaningful and satisfying.

- **A major not tied to one occupation: 44%.**

- **Span of study: 59%.** Discussing philosophical or ethical perspectives in most classes (59%); many courses in the humanities (41%).

- **Developing intellectual skills: 66%.** Professors encouraging students to examine the strengths and weaknesses of their own views (149%); coursework with questions that have no single right answer (61%); writing papers in most classes (51%).

- **Engaging teaching: 33%.** Discussion seminars in the first two years (61%); a large student role in discussion in most classes (51%); first-year classes of twenty to thirty students or fewer (20%).

- **An authentic learning community: 46%.** Most professors knowing the student's first name (67%); campus activism (39%); a mentor with lasting impact (34%); often talking with professors about academic subjects (32%); often talking with professors about non-academic subjects (25%); leading a campus organization (20%).

- Developing larger perspectives was not substantially linked to fulfillment (19%).

#### Personal success

Position and household income. Across all ages, none of the six kinds of college experience was linked to overall success, positive or negative; gender, race and ethnicity, and family income were. Two findings stand out:

- **Breadth and income.** Across all ages, graduates who took more than half their courses outside their major were **24% more likely** to report a higher income (34% for graduates with lower test scores; 33% for graduates from lower-income families).

- **Over a long career (graduates aged 55 to 65):** the gaps by gender and race disappeared, and only family income remained linked to success. Here, college experiences mattered:
  - More than half of courses outside the major: **53%** more likely to report greater success and **72%** more likely to report a higher income; for graduates from lower-income families, **72%** and **75%**.
  - An authentic learning community: **32%** more likely to report greater success (**64%** for graduates from lower-income families, 20% for higher-income families). Within it: often talking with professors about academic subjects (39%; 49% for lower-income families), about other subjects (25%; 33%), and a mentor with lasting impact (24%; 44%).

### Where to go next

- **[Choosing a College](choosing-a-college.html), [In College](in-college.html), [Parents](parents.html), [Counselors](counselors.html):** what these findings mean for choosing and making the most of college.

- **[Faculty](faculty.html), [College Leaders](college-leaders.html), [Policymakers](policymakers.html):** what they mean for teaching, institutions and public policy.

- **[The Research](the-research.html):** how the study was done.

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page):* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[2]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[3]** Gregory M. Walton and Geoffrey L. Cohen, "A Brief Social-Belonging Intervention Improves Academic and Health Outcomes of Minority Students," *Science* 331 (2011): 1447–1451. **[4]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505.


<!-- ============================================ -->

# Page file: The Research

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/11_the-research.png. Every visible word below is final; copy it exactly.

*Address:* the-research.html

*Browser title:* The Research | What College Is Really For

*Search description:* How the study behind this site was done (sample, measures, analysis and controls), what it found, what it cannot show, and how it fits with other research on college.

*Contents column (sticky, labeled):* How the study was done; Methods in detail; What was measured; What it found; What it cannot show; Other research; Why this matters now; Graduates in their own words; Cite the book

Methodology & Evidence

## Where this comes from

Everything on this site starts from one study, reported in Richard A. Detweiler's *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021). Here is how it was done and what it can and cannot tell you.

#### The comparison that matters *(a highlighted callout at the top of the page)*

**This study compares experiences, not kinds of colleges.** Every finding compares graduates who had more of a college experience (such as a mentor, broad study or discussion-based classes) with graduates who had less of it, whatever college they attended.

**Why that matters:** studies that compare kinds of colleges can't separate what a college does from who chooses to go there; students who pick a small college may differ from those who pick a large university. Comparing experiences avoids that problem, and it makes the findings useful to everyone. The experiences can be found, and built, at every kind of college: research universities, regional universities, community colleges and liberal arts colleges alike.

### How the study was done

*Four tiles in a row.*

- **Who:** Interviews with 1,000 college graduates from every kind of American college and university.[1]

- **Ages:** Three groups, about ten, twenty and forty years after graduation: 25 to 35, 36 to 45, and 55 to 65.

- **How:** Individual telephone interviews by trained interviewers.

- **What was asked:** What people did and experienced in college, and how they live now. The questions were about behavior, not opinions about whether college helped.

The research was carried out by **Art & Science Group**, an education research and consulting firm, which developed and pilot-tested the interview questions, drew the sample, and managed the interviews and the coding of answers. It was funded by the **Teagle Foundation** (New York) and the **Spencer Foundation** (Chicago), with additional support from the Great Lakes Colleges Association (Ann Arbor, Michigan).

### Methods in detail

*Shown open, as a two-column block on laptops: the four headings on the left, the text on the right.*

**The sample.** The 1,000 graduates came from two random draws:

- **600 from a national panel.** A panel is a large group of people, recruited by a polling organization to match the national population, who have agreed to take part in research; participants for a study are drawn from it at random. Graduates in the three age groups were selected at random until 600 interviews were complete. This group includes graduates of public and private, large and small, research and undergraduate, selective and non-selective institutions.

- **400 additional alumni.** Because most graduates of a typical college have had only some of the experiences studied, a national sample includes few people who had all of them. To widen the range of experience, 400 more graduates were selected at random from the 84,000 living alumni of twelve liberal arts colleges, where these experiences are common: Albion, Allegheny, Antioch, Denison, DePauw, Earlham, Hope, Kalamazoo, Kenyon, Ohio Wesleyan, Wabash and Wooster.

**The model.** The study measured six features of the American approach to undergraduate education, which is rooted in the liberal arts, in two groups:

- **What is studied (content):** study not tied to one occupation; study across the span of knowledge; developing intellectual skills such as writing and reasoning.

- **How it is studied (educational context):** engaging teaching; contact with larger perspectives, people and ideas unlike one's own; and an authentic learning community, in which faculty and students are involved with one another outside class as well as in it.

Statistical analyses assessed whether there were significant relationships between these aspects of educational content and context and six adult outcomes: leadership, civic involvement, continued learning, cultural involvement, fulfillment and personal success (position and income). All questions were about behavior, not attitudes or opinions. For example, participants were asked "How often did you talk with professors about academic subjects outside of class?", "How frequently did you have conversations with others of different religious, political or social beliefs?" and "Did you take more than half of your courses outside your major?" Examples of questions about adult life were "How many hours do you spend volunteering each month?", "How often do you mentor less experienced people?" and "In a typical day, how many hours do you spend listening to, watching or reading the news?"

**The analysis.** *(Reminder, repeated here: each comparison is between graduates with more and less of an experience, at every kind of college, never between types of colleges.)*

- **Higher and lower groups.** Because the questions used different kinds of answers (yes or no, frequency, hours), each answer was coded as above or below the median for the whole sample. The answers for each feature and each outcome were added into a composite score, which was split at the median again into a "higher" and a "lower" group. This approach loses some detail, which makes it harder, not easier, to find an effect.

- **Testing.** The share of graduates with a higher outcome was compared between those with higher and lower levels of each experience, using a chi-square test.

- **Size of the difference.** The difference is reported as an incident risk ratio: the share with the outcome in one group divided by the share in the other.

- **Three tests for reporting a result.** A finding is reported only if it is (1) statistically significant at the 5% level, two-tailed (p < .05; most were p < .001); (2) at least a 20% difference between the groups; and (3) consistent across all three age groups. Some statistically significant but smaller effects are therefore not reported.

**Background variables.** Before the main analyses, the study tested whether four background characteristics (gender, race and ethnicity, family socioeconomic status while in college, and SAT or ACT score) predicted the adult outcomes and so might explain the findings. They were generally not predictive of the outcomes reported, except personal success (income and position), which family background and test scores did predict. Because they rarely acted as confounders, most analyses are reported without statistical controls; the demographic results are in appendix 4.

**What the design cannot do.** The study is cross-sectional: each person was interviewed once, about the present and about college years earlier. Some questions (such as use of technology or service learning) could not be asked because they would not apply to older graduates. Appendix 1 of the book discusses the question of causation.

#### Pull-out (collapsed): Sample composition and demographics

**Where the graduates went to college:** 46% graduated from bachelor's colleges, 16% from master's universities and 33% from doctoral universities. 35% attended public institutions and 65% private ones. Enrollment ranged from under 1,500 students (13%) to over 20,000 (14%). 27% attended the most selective institutions, 58% moderately selective ones and 15% non-selective ones. Entrance test scores ranged from under 1100 on the SAT (27%) to over 1510 (7.5%).

**Who they were:** 58% women and 42% men; 89% white and 11% people of color. Full details are in *The Evidence Liberal Arts Needs*, chapter 5 and appendixes 2, 3 and 4.[2]

*End of pull-out.*

### What was measured

*Drawn as a diagram: the six college experiences on the left, linked to the six adult outcomes on the right.*

**The six college experiences** (three about content, three about context) are described in the table on [Understanding College](understanding-college.html) and, with every finding, on [What Matters in College](what-matters.html).

**The six adult outcomes:**

| Category | Outcome | Examples of what was asked |

| --- | --- | --- |

| **Life of Consequence** | Leadership | Leading organizations, teams, and community groups. |

| | Civic Involvement | Giving, volunteering, voting. |

| **Life of Inquiry** | Continued Learning | Continuing to read, take courses, and study regularly. |

| | Cultural Involvement | Attending arts, concerts, museums; discussing ideas. |

| **Life of Accomplishment** | Fulfillment | Describing life as meaningful and satisfying. |

| | Personal Success | Professional position level and household income. |

### What it found

**How to read these numbers:** A figure such as "24% more likely" compares two groups. For example, if 57% of one group reports a higher income compared with 46% of another, the first group's rate is 24% higher than the second's (57 divided by 46). Statisticians call this the *incident risk ratio*, and the increase expressed as a percentage (24%) is called the *percent relative effect*. All reported effects are statistically significant at the p < .05 level or better; most are significant at p < .001. *(Shown as plain text; the stray dollar signs on the live page are removed.)*

The complete results, every substantial finding for the six college experiences and six adult outcomes, are on **[What Matters in College](what-matters.html)**. In summary:

**1. An authentic learning community was linked to every outcome:** leadership (25%), civic involvement (26%; 56% for giving a larger share of income and 42% for volunteering), continued learning (31%), cultural involvement (40%) and fulfillment (46%), and, among graduates aged 55 to 65, personal success (32%; 64% for graduates from lower-income families).[3]

**2. Educational context was linked to leadership and civic involvement:** developing larger perspectives (28%) and an authentic learning community (25%) were linked to leadership; an authentic learning community, to giving and volunteering. Voting was not linked to any college experience.

**3. All six experiences were linked to continued learning and cultural involvement,** from 22% to 42% for the six composite measures, and up to 56% for specific experiences such as discussing issues of significance with other students.

**4. Content and teaching were linked to fulfillment:** intellectual skills development (66%), span of study (59%), an authentic learning community (46%), a major not tied to one occupation (44%) and engaging teaching (33%). Being made to examine the strengths and weaknesses of one's own arguments was linked to graduates being **149% more likely** to report highly fulfilled lives.

**5. Breadth was linked to higher income, while major was not:** graduates who took more than half their courses outside the major were **24% more likely** to report a higher income across all ages (33% for graduates from lower-income families; 34% for those with lower entrance test scores). Among graduates aged 55 to 65, they were **53% more likely** to report greater success and **72% more likely** to report a higher income; for those from lower-income families, **72%** and **75%**.

Graphic G1: Broad study (more than half of courses outside the major) and later success, graduates aged 55 to 65

Greater success, all graduates +53%

Greater success, lower-income families +72%

Higher income, all graduates +72%

Higher income, lower-income families +75%

Source: Detweiler, *The Evidence Liberal Arts Needs*, figure A5.6d.

### What it cannot show

*A callout beside the findings.*

The study interviewed people once and asked them to look back. It could not do a true experiment by assigning people to colleges at random. It shows an association between these experiences and outcomes, not a causal relationship. The book takes up this question directly and compares the findings with other widely cited and respected research.

### Other research points the same way

*Cards, three or four across.*

- **Alexander Astin**, *What Matters in College?* (1993).[4] About 25,000 students at 309 institutions. The peer group is the single most powerful influence on development; faculty interaction is next.

- **Ernest Pascarella and Patrick Terenzini**, *How College Affects Students* (1991, 2005).[5] Decades of review. What students do in college matters far more than which college they attend.

- **Richard Light**, *Making the Most of College* (2001).[6] Harvard interviews over years. Students who do best get to know faculty, study in groups, write, and learn from unlike peers outside class.

- **Vincent Tinto**, *Leaving College* (1987, 1993).[7] Students stay and persist when connected to both the academic and social life of a college.

- **Gallup and Purdue University**, *Great Jobs, Great Lives* (2014).[8] 30,000 graduates. Caring professors, mentors, long projects and deep involvement were linked to more than double the odds of later well-being and engagement at work.

- **Scott Freeman et al.**, "Active Learning in STEM," *PNAS* (2014).[9] 225 studies. Students in traditional lectures were 1.5 times as likely to fail as those in active learning classes.

- **George Kuh**, *High-Impact Educational Practices* (AAC&U, 2008).[10] Seminars, research and writing benefited low-income and underrepresented students the most.

- **Gregory Walton and Geoffrey Cohen**, "A Brief Social-Belonging Intervention," *Science* (2011), and **Walton, Mary Murphy, Christine Logel and others**, *Science* (2023).[11] A brief exercise helping new students see that worries about belonging are common and pass cut the racial gap in grades by about half through graduation, and, in a study of nearly 27,000 students at 22 institutions, raised first-year completion, most where colleges offered real opportunities to belong.[12]

### Why this matters now

Education in the liberal arts tradition has always aimed at the common good: lives that are good for the people living them and good for the society around them. This study shows what that looks like in practice. The experiences it examined were linked not only to graduates' income and careers but to their leadership, civic involvement, continued learning, cultural lives and fulfillment.

Those are the capacities people need in a world that keeps changing. Americans now in their early forties had already held an average of **9.4 jobs by age 38**, about twenty years into their working lives, according to the Bureau of Labor Statistics.[13] The World Economic Forum expects nearly **40% of the skills used at work to change by 2030**.[14]

### Graduates in their own words

The quotations on this site come from a separate set of first-person accounts. While the study was under way, the Council of Independent Colleges asked graduates to write about their undergraduate education; 85 graduates of 49 colleges wrote open-ended narratives, and the book uses excerpts to illustrate the interview findings.

### Cite the book

*A compact box with a Copy citation button.*

Detweiler, Richard A. *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*. Cambridge, MA: MIT Press, 2021. ISBN 9780262046169 (hardcover), 9780262366885 (ebook).

[Button: Copy citation]

*Sidebar (below the contents column):* What Matters in College: all the findings [Link: what-matters.html]

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page):* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5. **[2]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, ch. 5 and appendixes 2, 3 and 4. **[3]** Detweiler, Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment*, chapters 6 to 8 and appendix 5, figures A5.1 to A5.6. **[4]** Alexander W. Astin, *What Matters in College? Four Critical Years Revisited* (Jossey-Bass, 1993). **[5]** Ernest T. Pascarella and Patrick T. Terenzini, *How College Affects Students*, vol. 2 (Jossey-Bass, 2005). **[6]** Richard J. Light, *Making the Most of College: Students Speak Their Minds* (Harvard University Press, 2001). **[7]** Vincent Tinto, *Leaving College: Rethinking the Causes and Cures of Student Attrition*, 2nd ed. (University of Chicago Press, 1993). **[8]** Gallup and Purdue University, *Great Jobs, Great Lives: The 2014 Gallup-Purdue Index Report* (2014). **[9]** Scott Freeman and others, "Active Learning Increases Student Performance in Science, Engineering, and Mathematics," *PNAS* 111, no. 23 (2014): 8410–8415. **[10]** George D. Kuh, *High-Impact Educational Practices: What They Are, Who Has Access to Them, and Why They Matter* (AAC&U, 2008). **[11]** Gregory M. Walton and Geoffrey L. Cohen, "A Brief Social-Belonging Intervention Improves Academic and Health Outcomes of Minority Students," *Science* 331 (2011): 1447–1451. **[12]** Gregory M. Walton, Mary C. Murphy, Christine Logel and others, "Where and with whom does a brief social-belonging intervention promote progress in college?" *Science* 380 (2023): 499–505. **[13]** Bureau of Labor Statistics, "From age 18 to 38, Americans born 1957–64 held more jobs than those born 1980–84," *The Economics Daily*, May 12, 2026. **[14]** World Economic Forum, *The Future of Jobs Report 2025* (2025).


<!-- ============================================ -->

# Page file: About

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/12_about.png. Every visible word below is final; copy it exactly.

*Address:* about.html

*Browser title:* About | What College Is Really For

*Search description:* About HigherEdImpact, the 501(c)(3) nonprofit that publishes What College Is Really For, and its Managing Director, Richard A. Detweiler, author of The Evidence Liberal Arts Needs.

About

## About HigherEdImpact *(id="higheredimpact"; first on the page)*

HigherEdImpact is a 501(c)(3) nonprofit organization. Its mission is to provide research-based knowledge to assist colleges and universities employ impactful educational practices and develop effective educational programs, operations, and systems of lasting value.

### What College Is Really For: our public education program

What College Is Really For is HigherEdImpact's public education program. It shares research on the college experiences that make a lasting difference with everyone who shapes those experiences: the students and families who choose colleges, the counselors who advise them, and the faculty, leaders and policymakers who build them. When students and families know what to look for, colleges have more reason to provide it.

The site is free, requires no sign-up and carries no advertising. It turns research on 1,000 college graduates into two-minute quizzes, practical questions and free tools and guides for students, parents, counselors, faculty, college leaders and policymakers.

### Our other programs

*Four short cards in a row.*

- **Research:** studying which college experiences are linked to graduates' lives decades later, and sharing the findings.

- **Speaking and workshops:** for faculty, teaching and learning centers, counselor associations and conferences.

- **Testimony and briefings:** for legislators, members of Congress, their staff and governing boards.

- **Advising:** for presidents, provosts, deans, cabinets and boards.

### Organization

*A compact fact box.*

- **Organization:** HigherEdImpact, a 501(c)(3) nonprofit organization

- **EIN:** 87-2050100

- **Managing Director:** Richard A. Detweiler

- **Address:** 18670 Nixon Ave., West Linn, Oregon 97068 *(to be replaced with the P.O. box)*

- **Contact:** Detweiler@higheredimpact.org

- **Website:** [higheredimpact.org](https://higheredimpact.org)

- **Annual summary:** [Link: HigherEdImpact annual summary (PDF)] *(to be added: a one-page summary of the year's programs and finances)*

- **Board:** *(optional: names of board members or advisers)*

Our Managing Director

[Image: Richard A. Detweiler]

### Richard A. Detweiler, Managing Director

Social psychologist, college president emeritus, and researcher asking what parts of college still matter decades later.

Richard A. Detweiler, known to colleagues and students as Rick, is a social psychologist, a former professor and college president, and a researcher whose work asks a plain question: **which parts of college still matter decades later?**

Rick is Managing Director of **HigherEdImpact**, the nonprofit he founded to help institutions use evidence to fulfill their educational missions, and which publishes this site. He is President Emeritus of the Great Lakes Colleges Association (GLCA) and of Hartwick College. At the GLCA he founded the Global Liberal Arts Alliance, a partnership of 30 universities in 16 countries.

Early in his career at Drew University, he led the first initiative to provide a computer to every student at a liberal arts institution, a commitment he continued as President of Hartwick College. His book, *The Evidence Liberal Arts Needs*, was named by *Forbes* as one of the best higher education books of 2021. It reports a landmark study linking specific college experiences to how graduates' lives turn out.

Through HigherEdImpact, Rick speaks at colleges and universities and advises presidents and boards in the United States and abroad.

### Career milestones

Managing Director, HigherEdImpact

Helping higher education leaders and boards align operations and educational delivery with empirical evidence.

President Emeritus, Great Lakes Colleges Association (GLCA)

Led the consortium of 13 historic Midwestern liberal arts colleges; established the Global Liberal Arts Alliance spanning 30 institutions worldwide.

President Emeritus, Hartwick College

Served as Hartwick College's 10th president.

Vice President & Professor of Psychology, Drew University

Led the Computer Initiative, making Drew the first liberal arts institution in the nation to provide personal computers to all incoming students.

Founder, Global Liberal Arts Alliance

A partnership of 30 institutions in 16 countries.

Distinguished Fellow, Council on Library and Information Resources

Also served as interim president.

Education and service

PhD in Social Psychology from Princeton University; Peace Corps volunteer and trainer in the Eastern Caroline Islands. *(Build as written. Rick will confirm this line before launch.)*

The Book

### The Evidence Liberal Arts Needs

[Image: Cover of The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment]

Lives of Consequence, Inquiry, and Accomplishment (MIT Press, 2021)

The research on this site is reported in *The Evidence Liberal Arts Needs*. Based on interviews with 1,000 college graduates, ages 25 to 65, the book examines how specific college experiences relate to leadership, civic involvement, continued learning, cultural involvement, fulfillment and success in adult life. Its central finding is that what students experience in college often matters more than which college they attend or what they major in.

*Publisher's page:* [The Evidence Liberal Arts Needs at MIT Press](https://mitpress.mit.edu/9780262543101/the-evidence-liberal-arts-needs/) *(a plain text link, not a purchase button)*

### Work with HigherEdImpact *(id="work"; linked from every audience page)*

HigherEdImpact works with colleges, universities, state and federal policymakers and education organizations. Richard A. Detweiler leads each engagement.

*Three cards in a row.*

**Testimony and briefings.** For legislative committees, members of Congress and their staff, state higher education boards and governing boards: what the evidence says about measuring the long-term value of college, and how to add long-term measures to existing accountability systems.

**Speaking and workshops.** Keynotes and sessions for faculty, teaching and learning centers, counselor associations, conferences and alumni groups, built on the study's findings and on the practices on this site.

**Advising.** For presidents, provosts, deans, cabinets and boards: aligning budgets, promotion and tenure criteria, curriculum and reporting with the experiences linked to graduates' lives.

*If fees are charged:* Any fees support HigherEdImpact's free public programs, including this site.

[Button: Contact HigherEdImpact: Detweiler@higheredimpact.org] [Link: Visit higheredimpact.org]

*Each card has its own email link with a preset subject line:* "Testimony request", "Speaking invitation", "Advising inquiry". *This is the only place on the site that describes these services.*


<!-- ============================================ -->

# Page file: Privacy

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/13_privacy.png. Every visible word below is final; copy it exactly.

*Address:* privacy.html *(linked from every page's footer)*

*Browser title:* Privacy | What College Is Really For

*Search description:* How What College Is Really For handles your information: no accounts, no personal information collected, quiz answers kept on your own device.

*Layout: a single reading column, about 68 characters wide, with no sidebar. The short summary sits in a shaded box at the top.*

Privacy

## Your privacy

*Effective [date of publication].*

#### The short version *(shaded box)*

- You don't need an account, and we don't ask for your name, email or any other personal information.

- Your quiz answers and anything you type into the tools stay on your own device. We never see them.

- We count visits and quiz use in total, to see what is helpful, without identifying you.

- We don't sell or share information about visitors, and the site carries no advertising.

### Who we are

What College Is Really For is a free public education program of HigherEdImpact, a 501(c)(3) nonprofit organization (EIN 87-2050100), 18670 Nixon Ave., West Linn, Oregon 97068 *(to be replaced with the P.O. box)*. Questions about this page: Detweiler@higheredimpact.org.

### What stays on your device

When you take a quiz or use a tool (such as the College Scorecard or the One-Semester Plan), your answers are saved in your own web browser, using a feature called local storage. This lets you see your result again when you come back, and keeps what you typed if you leave a tool and return.

This information stays on your device. It is not sent to us or to anyone else.

**To delete it:** use the "Retake the quiz" link or a tool's "Reset" button, or clear this site's data in your browser's settings. Using a private or incognito window means nothing is kept after you close it.

### Share links

If you use "Share my result", the link you copy contains the name of your result (for example, "Fulfillment"), so the person you send it to can see the same result card. It does not contain your individual answers or anything that identifies you. You choose whether and with whom to share it.

### Copy and email buttons

"Copy my questions" copies your result to your device's clipboard. "Email this to me" opens your own email program with your result filled in. We don't receive or store the message or your email address.

### Visit counts

*(Build as written, with the placeholder marked. Rick decides before launch whether the site will count visits; if not, this section and the third bullet of the short version come out together.)*

We use [name of analytics service], a privacy-focused analytics service, to count page visits and how often quizzes are started, finished or skipped, links are shared and guides are downloaded. These counts are anonymous and combined: they do not identify you, do not follow you to other websites, and *(if the chosen service works this way)* do not use cookies. We use them only to improve the site.

### Advertising

The site shows no advertising. HigherEdImpact may advertise the site through Google search ads (for example, through the Google Ad Grants program for nonprofits). *If conversion tracking is turned on for those ads:* when you arrive from one of our ads, Google may use a cookie to tell us, in total, whether visitors from ads went on to take a quiz. Google's own privacy policy covers that information, and you can manage ad settings in your Google account.

### Services that help the site load

Like most websites, this site relies on a few outside services. Each receives the basic technical information any web request includes, such as your device's IP address and browser type, under its own privacy policy:

- **GitHub Pages** hosts the site *(update if the host changes)*.

- **Google Fonts** supplies the site's typefaces.

- **cdnjs (Cloudflare)** supplies the site's icons.

*Optional improvement:* serving the fonts and icons from the site itself would remove the last two.

### Links to other websites

The site links to other websites, such as the federal College Scorecard, studentaid.gov, research sources and the MIT Press page for the book. Those sites have their own privacy practices, which this page does not cover.

### Young people

The site is written for a general audience, including high school students. Because we don't collect personal information from anyone, we don't collect it from children. If you are under 13, ask a parent or guardian before using the site. *(The site is not directed to children under 13.)*

### If you contact us

If you email us, we use your message and email address only to reply, and we don't add you to any mailing list without asking.

### Changes to this page

If this page changes, we will update the date at the top.

### Questions

HigherEdImpact · 18670 Nixon Ave., West Linn, Oregon 97068 *(to be replaced with the P.O. box)* · Detweiler@higheredimpact.org


<!-- ============================================ -->

# Page file: Tool pages

Build this page as described in 01_PROJECT_BRIEF.md and 02_SHARED_ELEMENTS.md. Wireframe: wireframes/14_tools.png. Every visible word below is final; copy it exactly.

*Template for all five tool pages:* full width, no sidebar. A one-line back link to the audience page, the tool's title, "What it's for" and "How to use it", the form, then Print, Copy text, Download as PDF and Reset. Every form field has a visible label (the live forms have 44 unlabeled fields). Answers are saved in the browser. A print stylesheet fits the output on one page. If the visitor took the audience quiz, the tool opens with those answers filled in, and says so in one line with an "Undo" link.


## College Scorecard

*Address:* tools/college-scorecard.html · *Back link:* ← Choosing a College

*Filled in from the quiz:* "Your top result, {result}, is starred."

**What it's for:** Turn your visits, calls, virtual sessions and research into one page you can compare. It records what you found out about each college, not what the college says about itself.

**How to use it:** Write your finalists across the top and choose the kind of college for each (large university, small college, community college, other). Add up to four rows of your own at the bottom: anything that matters to you, such as a sport, a program, distance from home, or a place you can practice your faith. Gather evidence for each row and rate: Strong, Mixed, Weak, or Don't know yet. A claim on the college's website alone counts as "Don't know yet."

[Choice for each college: Large university / Small college / Community college / Other]

| Experience and measure | College 1 | College 2 | College 3 | College 4 |

| --- | --- | --- | --- | --- |

| **Dealbreakers:** Will it help me become who I want to be? Affordable after aid? Safe? Support services? | [Pass / Fail] | [Pass / Fail] | [Pass / Fail] | [Pass / Fail] |

| **Faculty contact:** Will professors know my name by the end of year one? | [Rating] | [Rating] | [Rating] | [Rating] |

| **Breadth:** Can I take more than half of my courses outside my major? | [Rating] | [Rating] | [Rating] | [Rating] |

| **Classroom discussion:** Do students do the talking in small classes? | [Rating] | [Rating] | [Rating] | [Rating] |

| **Community:** Do professors know students and spend time with them outside class? Are students involved in clubs, teams and community? | [Rating] | [Rating] | [Rating] | [Rating] |

| **Finishing:** What share of students like me graduate? | [Rating] | [Rating] | [Rating] | [Rating] |

| **My own:** [write in what matters to you] | [Rating] | [Rating] | [Rating] | [Rating] |

| **My own:** [write in what matters to you] | [Rating] | [Rating] | [Rating] | [Rating] |

| **My own:** [write in what matters to you] | [Rating] | [Rating] | [Rating] | [Rating] |

| **My own:** [write in what matters to you] | [Rating] | [Rating] | [Rating] | [Rating] |

**Types of questions to ask** *(shown under each row)*:

- **Faculty contact.** Are there honors sections or first-year seminars capped under 20, and can I get into them? Do professors or staff advise first-year students? Do full-time faculty teach first-year courses, and when are their office hours?

- **Breadth.** How many credits does my intended major require? How many electives are left after the major and general education?

- **Classroom discussion.** Are courses mostly lectures, or do most courses involve active student involvement? Which courses are taught as seminars or in small sections?

- **Community (campus life).** Do students and professors spend time together outside class? What groups or activities do students actually lead? What do students do on weekends? If you will be commuting, what groups meet at times commuting and working students can attend?

- **Finishing.** What share of students who receive Pell Grants graduate within four years? Within six years?

[Button: See all four side by side] [Button: Print] [Button: Copy text] [Button: Download as PDF] [Button: Reset]

## One-Semester Plan

*Address:* tools/semester-plan.html · *Back link:* ← In College

*Filled in from the quiz:* the moves rated "Not yet" or "Partway" are listed in the Move column, weakest first.

**What it's for:** Turn the five moves into three specific moves for this semester, with target dates and check-ins.

**How to use it:** For each move, name the person, course or group, the first step, and a date. Add two check-in dates.

| Move | Which of the five | My choice and first step | Target date |

| --- | --- | --- | --- |

| **Move 1** | [e.g. 1: Time with a professor] | [e.g. Dr. Rivera, Bio 110: ask about the immune lecture] | [e.g. By Sept 26] |

| **Move 2** | [e.g. 2: Broad elective] | [e.g. Register for Intro to Ethics] | [e.g. During registration] |

| **Move 3** | [e.g. 4: Campus group] | [e.g. Join the student newspaper staff] | [e.g. By Oct 10] |

*Field:* **Midterm check-in date** · *Field:* **End-of-term look back date**

*For students who rated all five Strong:* the Move column offers the "Already doing all five?" next steps instead: a project with your name on it, leading something, mentoring someone, crossing the line again, connecting it to work.

[Button: Print] [Button: Copy text] [Button: Download as PDF] [Button: Reset]

## One Course, Five Checks (self-audit)

*Address:* tools/course-self-audit.html · *Back link:* ← Faculty

*Filled in from the quiz:* the Rating column carries over the reader's quiz answers.

**What it's for:** Look at one course you teach against the five practices in the study, and identify one or two changes to try next term.[1] It is for your own use and reflection, not a performance review.

**How to use it:** Choose one course you teach often, and its format (in person, hybrid, online). Describe what happens now using evidence, rate each practice (Strong, Partway, Not yet), and commit to one change for next term. The examples change with the format chosen.

[Choice: In person / Hybrid / Online]

| Practice | What happens now (evidence) | Rating | One change for next term |

| --- | --- | --- | --- |

| **1. I know students' names** | [e.g. Learned 15 of 30 by midterm] | [Strong / Partway / Not yet] | [e.g. Use photo roster and name cards in week 1] |

| **2. I talk with students outside class** | [e.g. Only saw students about grade disputes] | [Strong / Partway / Not yet] | [e.g. Require a 5-minute check-in in the first 3 weeks] |

| **3. Class time is active** | [e.g. Lectured 45 of 50 minutes] | [Strong / Partway / Not yet] | [e.g. Add a 10-minute peer debate weekly] |

| **4. Assignments have no single right answer** | [e.g. Multiple-choice quizzes only] | [Strong / Partway / Not yet] | [e.g. Add an open design prompt to the final set] |

| **5. Students examine their own thinking** | [e.g. Not explicitly prompted] | [Strong / Partway / Not yet] | [e.g. Add "State the strongest objection"] |

[Button: Print] [Button: Copy text] [Button: Download as PDF] [Button: Reset]

## Eight-Practice Checklist

*Address:* tools/leaders-checklist.html · *Back link:* ← College Leaders

*Filled in from the quiz:* practices tied to the reader's quiz answers are marked "From your quiz".

*Layout fix:* the live checklist's right-hand column is cut off. Give the Practice column at least 240 pixels, or show one card per practice with its five fields in a single row; check every column at 1,440 and 1,024 pixels wide.

**What it's for:** See how many students get each of the eight practices, who owns each one, and what improving it would cost.

**How to use it:** Estimate how many students get each experience, name one accountable owner, identify the usual cost of improvement, and choose a next step. Unknown is a finding. Where possible, break results out for commuters, transfers, part-time and first-generation students.

Use Widespread for roughly three-quarters or more, Uneven when access depends on major or individual staff, Rare for roughly one-quarter or fewer, and Unknown when reliable data are unavailable. These are suggested starting points, not standards from the study.

| Practice | Share (%) | Rating | Owner | Cost of next step | Next step and date |

| --- | --- | --- | --- | --- | --- |

| Faculty and staff spend time with students outside class | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [Reallocate time / Budget neutral / Policy change / New investment] | [ ] |

| Every student has at least one mentor | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [Reallocate time / Budget neutral / Policy change / New investment] | [ ] |

| Major requirements leave room for broad study | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [Policy change / Budget neutral / Reallocate time / New investment] | [ ] |

| Courses use discussion, writing, open-ended problems and other student-engaging methods | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [Budget neutral / Reallocate time / Policy change / New investment] | [ ] |

| Students complete an internship, research project or substantial experience | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [New investment / Reallocate time / Budget neutral / Policy change] | [ ] |

| Students regularly work with people whose backgrounds and views differ | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [Budget neutral / Reallocate time / Policy change / New investment] | [ ] |

| First-year courses give faculty time and space to know students | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [Reallocate time / New investment / Budget neutral / Policy change] | [ ] |

| Alumni outcomes are known ten and twenty years out | [%] | [Unknown / Widespread / Uneven / Rare] | [ ] | [New investment / Reallocate time / Budget neutral / Policy change] | [ ] |

*Field:* **Groups least likely to get these experiences here**

[ ]

*Field:* **The two practices we will act on first**

[ ]

*Field:* **Unit (whole institution, school, department)** *(so deans and chairs can use it for their own unit)*

[Button: Print] [Button: Copy text] [Button: Download as PDF] [Button: Reset]

## Policy Brief Generator

*Address:* tools/policy-brief.html · *Back link:* ← Policymakers

*Filled in from the quiz:* the brief's opening paragraph and the order of measures follow the reader's emphasis (workforce, civic or resilience).

*Choice at the top:* **State** or **Federal** (the federal version frames the request around national purposes for higher education: the six life outcomes and the college experiences linked to them).

**What it's for:** Formulate a formal legislative report request or committee briefing on long-term higher education outcomes for your state.

| Measure | Why it matters | Collected? (Yes / Partly / No) | Who could collect it | Priority (1–5) |

| --- | --- | --- | --- | --- |

| **Earnings and employment ten, twenty and thirty years after graduation** | Early advantages by major fade; in most cases, major was unrelated to longer-term success. Outcomes at graduation or in the first few years miss this. | [Yes / Partly / No] | [Agency, institutions, survey partner] | [1–5] |

| **Share of credits taken outside the major** | Graduates who took more than half their courses outside the major were 24% more likely to report a higher income; over a long career, 72% more likely (75% for graduates from lower-income families). | [Yes / Partly / No] | [Agency, institutions, survey partner] | [1–5] |

| **Share of students with a mentor** | Graduates with a lasting mentor were 26% more likely to be leaders, 28% more likely to volunteer and 34% more likely to report fulfilled lives. | [Yes / Partly / No] | [Agency, institutions, survey partner] | [1–5] |

| **Student engagement survey results, including an authentic learning community** (faculty contact outside class, mentoring, campus involvement) | What students do in college matters more than where they enroll; an authentic learning community was linked to all six adult outcomes, and engagement is linked to finishing. | [Yes / Partly / No] | [Agency, institutions, survey partner] | [1–5] |

| **Alumni civic involvement ten, twenty and thirty years out: volunteering, giving, leadership** | A direct measure of public return over a lifetime. | [Yes / Partly / No] | [Agency, institutions, survey partner] | [1–5] |

**Model Legislative Report Request Language:**

"The [agency] shall report to the [committee] by [date], for each public institution: (a) median earnings of graduates ten and twenty years after completion, using state wage records, and thirty years after completion as records allow; (b) results of alumni surveys of the same graduates on leadership, civic involvement and continued learning; (c) the share of graduates who completed more than half of their credits outside their major; and (d) results of a student engagement survey on students' contact with faculty outside class, alongside the completion and early-earnings data already reported. Existing records and surveys shall be used wherever possible."

*Field:* **Our request**

[We ask [agency or system] to report [measure] for [institutions or sector] by [date], alongside the completion and early-earnings data already reported, so that the state can see the return on its investment over graduates' working lives.]

**For a hearing or floor statement:** "A first job is a floor, not a ceiling. Graduates who studied widely and had professors who knew them earned more, led more and gave more decades later, and the gains were largest for students from families with little money. We should keep holding colleges to the floor, and start measuring the rest."

[Button: Print] [Button: Copy text] [Button: Download as PDF] [Button: Reset]

*At the end of the page:* [Link: Sources for this page] *(opens the notes panel)*

*Notes panel (opened by any note number, by "Sources for this page" in the sidebar, or by the link at the end of the page):* **[1]** Richard A. Detweiler, *The Evidence Liberal Arts Needs: Lives of Consequence, Inquiry, and Accomplishment* (MIT Press, 2021); findings in chapters 6 to 8 and appendix 5.
