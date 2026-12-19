# Ministry of Welfare, Republic of Lindmark

Note: this is a manual copy of the repository on [GitLab](https://gitlab.com/window-ops-web/lindmark-ministry-of-welfare).

A static website for a fictional Nordic-style government ministry. It presents the Unconditional Universal Basic Needs Program: the law that creates it, its costing, the evidence from other countries, and the strongest objections to it, each with the ministry's response.

The Republic of Lindmark, its institutions, laws, people, votes and figures are invented. The cases on the World pages are real and link to their sources. The outlets, organizations and people on the News pages are invented, including those placed in real countries. The Republic of Fluid, treated on the Critiques pages as a foreign state, comes from an earlier fictional project by the same author. Its constitution, official summary, history and two economy pages are reproduced in `law/` in their original wording and spelling.

## Status

| Item | Value |
| - | - |
| Pages | 101 HTML pages in 10 sections |
| Country | Republic of Lindmark, 10,000,000 residents, 7 regions, capital Sundby |
| Currency | Lindmark krone (LK), shown with euro values at LK 11.20 per euro |
| Program | 31 needs in 8 groups, phased in from 2027 to 2033 |
| Law texts | Basic Needs Act, Revenue and Capital Controls Act, Cooperatives Coordination Act, three decrees; the Constitution of the Republic of Fluid, its official summary and three related texts |
| Language | US English, metric units |
| Site date | December 4, 2026 |

## Opening the site

Serve the folder with a web server such as Apache, with `index.html` as the directory index, and open the site root. Links to section front pages point to the folder (`program/`), so the server must return `index.html` for a folder. Nothing is loaded from other servers.

The `.htaccess` file tells browsers to check with the server before reusing a cached page, stylesheet or script, so changes show without a forced reload. It needs `mod_headers`; without it the file has no effect.

Opening `index.html` from the file system also works for reading single pages, but folder links then show a file listing.

## Layout

```
index.html        front page
program/          purpose, reasons, history of the idea, delivery, phase-in, basic needs and basic income, glossary
needs/            the 31 needs in 8 groups, one page per group
law/              the three Acts and three decrees, and the Fluid texts (public domain)
data/             costs, financing, balance, indicators, basket, phase-in, methodology, calculator, quiz
data/system-card/ PDFs and LibreOffice documents of the quiz's system card, made by tools/
world/            cash transfers, universal services, cooperatives, capital controls, implementing elsewhere
critiques/        14 objections with responses, and the stress tests
residents/        how to claim, the entitlement card, appeals, questions and answers
oversight/        consultation, committee opinions, audit office, ombudsman
news/             Ministry press releases and a press review of other publishers, 2025 to 2026
about/            about the site, sources, search
docs/             notes for editors, such as the quiz
css/              stylesheets
js/               site scripts, data, search index, vendored Chart.js
fonts/            Noto Sans and its license
svg/              icons, emblem, favicon and the map
tools/            system-card-pdfs.py and system-card-odt.py, which make the system card PDFs and .odt files
```

## Files in js/

| File | Role |
| - | - |
| `site.js` | Accessibility panel, side contents, search, back to top |
| `pretty-wrap.js` | Wrapping engine for browsers without `text-wrap: pretty`, such as Firefox: keeps the last word of a paragraph from standing alone on its line |
| `charts.js` | Draws the charts with Chart.js from `data.js` |
| `calc.js` | The entitlement and tax calculator |
| `quiz.js` | The quiz engine, see [docs/quiz.md](docs/quiz.md) |
| `quiz-questions.js` | The quiz questions and the text of its final screen, see [docs/quiz.md](docs/quiz.md) |
| `quiz-card.js` | The system card of the program in 25 languages, opened by the quiz, see [docs/quiz.md](docs/quiz.md) |
| `data.js` | Results of the costing model: costs, revenue, balance, scenarios, indicators and rates |
| `search-index.js` | Text of every page, used by the search |
| `chart.umd.min.js` | Chart.js 4.6.2 |

The charts and the calculator read `data.js`. The tables in the pages show the same figures as static HTML, so a change to a figure must be made in `data.js` and in every page that shows it.

## Editing

- HTML uses two-space indentation, no blank lines and one newline at the end of each file.
- CSS and the site's own JavaScript are formatted with Prettier at two-space indentation.
- Every amount in krone is followed by its euro value at the reference rate.
- Text follows US English spelling and uses metric units.
- After changing a page, update `js/search-index.js` if the change should be found by the search.
- Services outside this site, such as the civic portal or other parts of the Ministry, are written as pseudolinks: `<span class="plink">`, with a dashed underline and no target. Ordinary links have a solid underline and glossary terms a dotted one.

## Design

The look follows Nordic government sites: a plain header with the state emblem, a section bar, breadcrumbs, a list of contents on long pages that can be hidden and a dark footer. The typeface is Noto Sans and the accent color is forest green (`#1b6b3a`). Vertical spacing uses equal top and bottom margins, and the first and last child of every container lose their outer margin.

The Accessibility button in the header opens a floating panel for text size, color mode, currency, wider line spacing, the yellow focus highlight (off by default) and balanced line endings. Layout breakpoints are `@container page` queries on the root element, written in rem, so they move with the text size setting: at 150 percent text the page switches to its narrow layouts at widths 1.5 times larger, and on narrow screens the header brand grows with the text size only as far as the width allows, so the brand and the tool buttons keep one row. The currency choice shows amounts in LK and euro, LK only or euro only: `site.js` marks each pair written as "LK 1,600 (€143)", each table figure with its euro value below and each headline figure with its euro line, and `charts.js` redraws the money charts in euro. Amounts written in LK alone stay in LK. Settings, and whether the list of contents is hidden, are kept in `sessionStorage` for the browser tab, or in `localStorage` when the panel's "Remember settings on this device" switch is on.

The text column is 60rem wide on every page. On screens 96rem wide or more, the list of contents hangs in the left margin; on narrower screens it is a box above the text. Chart colors were checked for color vision deficiency in both color modes, and every chart has a table with the same figures.

The fonts and Chart.js come from npm (`@fontsource-variable/noto-sans`, `chart.js`). `fonts/` holds the Latin and Latin Extended subsets of Noto Sans as variable fonts, normal and italic, and the Cyrillic and Greek subsets, normal only.

## License

Copyright 2026 miculpionier ([miculpionier.ro](https://miculpionier.ro)).

| Part | License | File |
| - | - | - |
| Law texts: the Acts and decrees in `law/`, except the site template around them | Public domain, CC0 1.0 Universal | `LICENSE-CC0` |
| Texts of the Republic of Fluid in `law/fluid-*.html`, except the site template around them | Public domain, as published in the Register of the Republic of Fluid | |
| Other text, data and images: the other pages, `svg/`, `js/data.js`, `js/search-index.js`, `js/quiz-questions.js`, `js/quiz-card.js`, `data/system-card/` | Creative Commons Attribution-ShareAlike 4.0 International | `LICENSE` |
| Code: `js/site.js`, `js/pretty-wrap.js`, `js/charts.js`, `js/calc.js`, `js/quiz.js`, `css/`, `tools/` | GNU General Public License, version 3 or later | `COPYING` |
| Noto Sans | SIL Open Font License 1.1 | `fonts/LICENSE-Noto-Sans-OFL.txt` |
| Chart.js 4.6.2 | MIT License | `js/LICENSE-Chart.js-MIT.txt` |

Code files contain an `SPDX-License-Identifier: GPL-3.0-or-later` header. The law texts are dedicated to the public domain so that they can be copied, adapted and enacted anywhere, with no permission or credit required.
