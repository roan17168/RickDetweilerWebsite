# AI build kit: What College Is Really For, Revision 6 (version 2, for the current build)

This kit holds everything needed to bring the current website up to Revision 6: the final text of every page, the layout rules for this codebase, and two checks that tell you when a page is right. It contains no review notes and no change history.

Version 2 replaces the November 4 kit. The page text is the same, apart from two marked decisions for Rick (About and Privacy) and a new quiz-section heading. The brief, the steps and the checks are new, written for the site as it is now built (`build.js`, `src/pages`, `src/data`, `src/scripts`). The old "starting-fixes" folder has been removed; it was for the original code.

## What is in the kit

| File or folder | What it is | When to give it to the AI |
| --- | --- | --- |
| 01_PROJECT_BRIEF.md | Where things stand, the rules, where each page lives in `src/`, the layout to add, and what "done" means | Every session |
| 02_SHARED_ELEMENTS.md | Header, footer, quiz block, result card, sidebar, notes panel | Every session that changes a page |
| pages/ | The final text of each page, with its quiz | One page per session |
| wireframes/ | Each page's layout on a laptop and the order on a phone | With its page file |
| checks/check-text.js | Compares a built page (and its quiz data) with its page file, sentence by sentence and figure by figure | After every page |
| checks/check-layout.js | Checks the layout rules in a browser: quiz at the top, sidebar, tabs, forms, notes, phone width | After every audience page |
| assets/ | The big-picture chart image and the six PDFs, for reference (both are already in the site) | Only if needed |
| ALL_IN_ONE.md | The brief, shared elements and every page in one file | Only for tools that prefer one file |

## How to use it

Follow *Revision 6 Fix-Up: Step-by-Step Guide* (the Word document sent with this kit). Copy this folder into the repository as **_kit** (with the underscore). The guide's prompts and the checks expect it there. Remove it before launch.

## Running the checks

From the repository root, after `node build.js`:

```
node _kit/checks/check-text.js              every page
node _kit/checks/check-text.js parents      one page
node _kit/checks/check-text.js parents --all   every difference, not only the first 25
node _kit/checks/check-text.js tools        the five tool pages
```

For the layout check, start a local server in another window (`python3 -m http.server 8000`), install Playwright once (`npm install --no-save playwright && npx playwright install chromium`), then:

```
node _kit/checks/check-layout.js            every audience and long-read page
node _kit/checks/check-layout.js faculty    one page
```

A page is finished only when both checks print PASS for it.
