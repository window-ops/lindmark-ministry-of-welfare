# Quiz: Who wants to become a huge company

A quiz on the program and this site at `data/quiz.html`, linked from the Data front page. Each correct answer moves the player up a prize ladder. Every prize is compared with what it pays for in the program, and the final screen sets the winnings, after the taxes of the Revenue Act, against the program's public cost.

## Files

| File | Role |
| - | - |
| `data/quiz.html` | The page, built from the calculator page |
| `js/quiz.js` | The engine: ladder, rounds, lifelines, comparisons, taxes, sounds and the final screen |
| `js/quiz-questions.js` | The rounds, the control questions, the surprise pool and the text of the final screen |
| `js/quiz-card.js` | The system card of the program in 25 languages |
| `css/components.css` | The styles, in the section headed "Quiz" |

`js/quiz.js` reads the program figures from `js/data.js`. Change a figure there and the comparisons and taxes follow.

## Rules

| Item | Value |
| - | - |
| Questions | 40, in 8 rounds of 5 |
| Goalposts | Questions 1 to 30 and 40. A wrong answer falls back to the last goalpost reached |
| Unprotected | Questions 31 to 39 |
| Ladder | LK 1,000 to LK 3.4 trillion (€304 billion) gross, rising by about 75 percent a step |
| Walking away | Keeps the prize of the last correct answer |
| Playing on | After a wrong answer, the player may take the fallback prize or keep playing for no prize. Still playing sets the prize to zero for the rest of the game, marks the missed questions in red on the track and rules out the certificate. The final screen counts the wrong answers |
| Control questions | 5 unscored checks at random points between questions 2 and 39, at least 6 questions apart, with no prize and no lifelines. A wrong one leaves the prize unchanged and withholds the certificate |
| Answer order | Shuffled for every game, so letters cannot be learned by heart |
| Full amount | At least LK 560 billion (€50 billion) kept after tax |

The top prize is set so that a person who wins it without a lifeline keeps just over LK 560 billion after income tax, the needs contribution and the first year of net wealth tax. Any lifeline pushes a person below that line. A company keeps the full amount either way, which shows how differently the two are taxed.

## Lifelines

Each lifeline can be used once and cuts the final gross. The cuts add up.

| Lifeline | Cut | Behavior |
| - | - | - |
| Remove one answer | 5 percent | Hides one wrong answer |
| Remove two answers | 10 percent | Hides two wrong answers, always leaving at least one |
| Audience opinion | 10 percent | Shows votes. The share for the right answer falls from 72 to 32 percent over the game, and on the last quarter of questions the audience favors a wrong answer about one time in three |
| Desk assistance | 15 percent | An issuing desk clerk names an answer. The clerk is wrong 5 percent of the time in the first half, 15 percent in the third quarter and 30 percent in the last quarter |

## Taxes

The player chooses at the start to play as a person or as a company.

- Person: municipal income tax, State income tax, the top-income surtax (section 3), the personal needs contribution (section 8) and one year of net wealth tax (section 16).
- Company: corporate income tax of 25 percent (section 23). The final screen also shows what is left if the company pays everything out: capital income tax on the dividends (sections 11 and 12) and one year of the owner's net wealth tax.

The Income Tax Act is not published on the site. The game assumes a municipal tax of 32 percent on all earned income and a State tax of 20 percent above LK 700,000, which with the 28 percent surtax give the top marginal rate of 80 percent in section 3(2) of the Revenue Act. The final screen says so.

## Comparisons

Every prize, and the amount kept at the end, is compared three ways:

1. Work at the median wage of LK 380,000 a year (from the Financing page), counted in days below a year and in years above.
2. The program: months of food credit for one resident, years of income support, residents fed for a year, days of the food credit for all residents, or years of the program's added public cost, depending on the size of the amount.
3. Every basic need for one resident, in months or years, for amounts below LK 1 billion; above that, the amount for each of the 10 million residents.

## Rounds

The rounds were set with the site's editor. Wrong answers follow Gapminder's approach: each is a common misconception or a plausible guess, so a right answer shows real understanding. The tone is plain, with the occasional wry wrong answer and never a mocking one.

| Round | Questions | Topic | Level |
| - | - | - | - |
| 1 | 1 to 5 | Welfare in general, from real history and trials covered by the site | Easy |
| 2 | 6 to 10 | The program and its 31 needs | Easy |
| 3 | 11 to 15 | Residents: claims, the card and appeals | Medium |
| 4 | 16 to 20 | Costs and financing | Medium |
| 5 | 21 to 25 | The law | Medium to hard |
| 6 | 26 to 30 | Evidence from abroad and critiques | Hard |
| 7 | 31 to 35 | Devices and digital rights | Hard, unprotected |
| 8 | 36 to 40 | Mastery: oversight, news, Fluid, and the 50 billion point in question 40 | Very hard |

When a page changes a figure that a question uses, update the question and its explanation.

## Questions

`js/quiz-questions.js` sets `window.LM_QUIZ` with four keys: `groups`, `controls`, `surprise` and `closing`.

Each group is one round:

```js
{
  title: "Welfare in general",
  from: 1,
  to: 5,
  level: "Easy",
  sources: ["program/glossary.html"],
  questions: [
    {
      q: "What does a means test check?",
      answers: ["Income or wealth", "Age", "Address", "Nationality"],
      correct: 0,
      explain: "A means test checks income or wealth to decide whether a person can receive a benefit. The program has none.",
      link: { href: "../program/glossary.html", text: "Glossary" },
    },
  ],
},
```

- `correct` is the index of the right answer, from 0 for A to 3 for D. Spread the right answers across A to D.
- `explain` is shown after the answer, with the `link` as "Read more". Links are relative to `data/`.
- `sources` lists the pages a round draws on. The engine does not read it.
- The questions are numbered in the order of the groups. The game starts only when 40 questions are in place; until then the intro says how many are ready.

`controls` holds the control questions, in the same format. They test the ideas the site is built on, such as the purpose of welfare, coreboot, a UL listing, an in-kind benefit and a cooperative, so that a player who answers by pattern or by memory of the wording gets caught. The game asks every one of them once, in a random order and at random points.

Wrong answers should be as long and as specific as the right one, so that length gives nothing away.

`surprise` holds the pool of the surprise round, in the same format. The question marked `fixed: true`, on Robodebt and the slogan of getting people off welfare and into work, is always asked; four more are drawn at random. The other questions cover the Cato study on welfare and work, the Dutch childcare benefits scandal, the SyRI judgment, Michigan's MiDAS system, OECD figures on non-take-up, less eligibility in the Poor Law of 1834, the welfare queen story, the British research on benefit sanctions and the game Scotty Goes to Centrelink. Each links to its source.

`closing` is the HTML of the end of the final screen: what 50 billion euros means for the program, the contrast between a donor and a public budget, and the studies on acceptable wealth.

## Sound

The music and effects are synthesized in the browser with the Web Audio API. No recording or music from a television show is used: the progression, the melodies and the timbres are original. The design follows the way quiz show scores work, with music under the whole game that rises a semitone with each question and a heartbeat pulse in the harder rounds.

| Moment | Sound |
| - | - |
| Play | A rising arpeggio into a full chord, with a low boom and a bell |
| Round screen | A bright chord and two bells |
| Question | A low boom and a falling sweep, then the music bed: a pad, a bass note and an arpeggio over a four-chord loop in a minor key |
| Rounds 1 and 2 | The bed at 92 beats a minute, a sparse arpeggio |
| Rounds 3 to 6 | 100 beats a minute and a faint lub-dub heartbeat |
| Rounds 7 and 8 | 108 beats a minute, a fuller arpeggio and a slightly stronger heartbeat |
| Choosing an answer | A pluck and a soft bell, pitched by letter |
| Final answer | The bed stops, a soft low thud, then a quiet swell that opens up while a faint heartbeat speeds up until the reveal |
| Right answer | A major chord with a run of bells; three more bells at a goalpost |
| Wrong answer | A soft low thud and a minor iv to i cadence |
| Lifeline | A noise sweep and a bell; the audience lifeline adds a murmuring crowd |
| Walking away | A gentle two-chord cadence |
| Question 40 | A fanfare |

Every cue is scored. The bed sets the key of the question, its tempo and its chords, a loop of i, VI, III and VII in a minor key. Cues that answer a click or a key play at once and use notes of the chord being played, and their later notes follow the bed's beat from that moment: the answer notes are the chord's root, third, fifth and octave; the final answer holds the tonic and fifth; a right answer resolves to the major tonic; a wrong answer plays iv to i; walking away plays IV to I in the major; lifelines ring the fifth of the key.

Each cue plays on a bus: one for the stings and chords between screens, one for choosing an answer and one for lifelines. A new cue cuts the cue still sounding on its bus with a fade of 60 ms, and a new question also cuts the answer and lifeline buses, as a broadcast game cuts its music when play moves on. A player who waits hears every cue to its end; a player who clicks through quickly hears each cue stop as the next starts, with no sounds piling up.

Every sound is kept in the background, with soft timbres and low levels, and runs through a compressor and a light generated room reverb. It starts only after the Play button, as browsers require, and the sound switch is kept for the browser tab.

## Surprise round and system card

The final screen offers five surprise questions, with no prize and no lifelines. Answering all five opens the system card and keeps it open in the browser (`localStorage` key `lm-quiz-card`), so the intro and the final screen offer it from then on.

The system card is a short summary of the program for courses, interviews or a wall: its purpose, four key figures, the five principles, six rights of every resident, the 31 needs in eight groups and four lessons the design keeps from the cases in the surprise round. A select chooses the language: 22 of the 24 official languages of the European Union, Bosnian, Serbian (Latin script) and Norwegian (Bokmål). Irish and Maltese are left out as their speakers also read English, and the translations could not be checked by a native speaker. English is the original; the other languages are automated translations, and the author is a Romanian speaker. The card screen says so above the language select, and the footer of every card says it in the card's language. Bosnian, Croatian and Serbian are separate versions, each in its own standard. Amounts follow each language's number format.

On screen, each page of the card is a framed panel, with an even gap between panels. "Print the card" copies the card under the page body and prints it alone on A4 with 20 mm margins on every side and 11 pt body text, the same size in every language; the card runs onto as many pages as it needs, two or three, and a proposal's second page starts on a new sheet. "Download as PDF" links to a ready PDF of the chosen language in `data/system-card/`, named `system-card-<code>.pdf`. The PDFs are made by `tools/system-card-pdfs.py`, which presses the page's own print button in Chromium for every language; run it again after any change to `js/quiz-card.js` or to the card styles, or the PDFs fall out of date. They show both currencies, whatever the currency setting.

"Download for LibreOffice (.odt)" links to an editable OpenDocument text file with the same name and content as the PDF, made by `tools/system-card-odt.py` with odfpy: A4, 20 mm margins, 11 pt text, real heading styles (Title, Heading 2, Heading 3), numbered and bulleted lists, and tables for the figures and the lessons. Each file sets its language for spelling and hyphenation; the sources are marked as English. While the card is addressed to a ministry, and only then, a note under the switches tells the reader to correct the language of the automated translation, and to add examples and problems from their own country, before using it. It also asks them to avoid filling it in mechanically: each reason, figure and safeguard is to be checked against the situation in their country, and changed or removed where it fails to hold. The placeholders, slot labels, instruction line and any empty slot are to be deleted, and the rest of the document edited wherever the additions call for it. While the fiction is still in, a second note above it suggests turning on "Leave out the fiction" before sending the proposal to a ministry. Every LibreOffice document opens with the same instructions in its own language, in a framed note to the editor that says to delete it before use; the sentence on placeholders appears only in proposals, which have them. Run the script again after any change to `js/quiz-card.js`. `fonts/` holds the Cyrillic and Greek subsets of Noto Sans for the Bulgarian and Greek cards.

Every language names a real ministry: the ministry responsible for social protection in a country where the language is official, checked in December 2026. English, which is official in several countries, offers a choice of recipient: the Department of Social Protection (Ireland), or a general proposal to "the ministry responsible for social protection", with no country named. Bosnian to the Federal Ministry of Labour and Social Policy (Federation of Bosnia and Herzegovina), Norwegian to the Arbeids- og inkluderingsdepartementet. A switch under the language select addresses the card to that ministry as a proposal: the top line reads "Proposal to the ..." in the card's language, with no "System card" after it and the footer adds that the document is unofficial and written by the author as a proposal. The card never names a real ministry as its issuer.

A proposal has a second page, "Why examine this proposal". It gives six reasons, each opening with a bold claim followed by a colon, each resting on published evidence from real systems and numbered against a list of eight sources: non-take-up (OECD), the withdrawal rate of means-tested aid (France), sanctions and conditionality (Welfare Conditionality project), cash transfers and work (Banerjee and others, 2017), housing aid passing into rents (Fack, 2006), and automated enforcement (Robodebt, MiDAS, the Dutch childcare benefits affair and SyRI). After the reasons comes "Local examples and arguments", a framed section left blank for the reader: a line telling them to add cases, figures and problems from their own country, each with its source, then three labelled slots (a local example, a local problem, a further argument) with ruled lines to write on in print. In the LibreOffice document each slot holds a placeholder that a click selects and typing replaces. The page then sets out four costs and risks (fiscal cost, capacity, choice, thin evidence) and proposes a feasibility study with national data before any pilot. The sources stay in English in every language.

A second switch, shown only for a proposal, leaves out the fiction. The card then names neither Lindmark nor its law, drops the model figures (the four headline numbers), and uses a purpose line and a footer that describe a program design for discussion, whose costs must be estimated with national data. The second page drops its opening sentence on the fictional model.

The files of a proposal are `system-card-<code>-ministry` and, without the fiction, `system-card-<code>-ministry-plain`; the general English proposal adds `-general` after `-ministry`. With the 25 cards, `data/system-card/` holds 77 PDFs and 77 LibreOffice documents.

`js/quiz-card.js` sets `window.LM_QUIZ_CARD.languages`, one entry per language: `code`, `name`, `kicker`, `title`, `purpose`, `figures` (4 pairs of value and label), `principlesH`, `principles` (5 pairs of name and text), `rightsH`, `rights` (6), `needsH`, `groups` (8 pairs of name and list of needs, 31 needs in all), `lessonsH`, `lessons` (4 pairs of case and answer), `footer` and `note`, the line on automated translation printed after the footer. The optional `ministry` holds the ministry's `country`, `name`, the top line `kicker` and the footer line `note`; English also has `ministryGeneral`, in the same form, for the general recipient. `why` holds the second page: `h`, `introFiction`, `introPlain`, `points` (6 pairs of claim and evidence), `risksH`, `risks` (4), `localH`, `localHint`, `localSlots` (3 labels), `nextH`, `next` and `sourcesH`, and also `plainPurpose` and `plainFooter`, which replace `purpose` and `footer` on the card without the fiction. `editNote` holds the note to the editor that opens the LibreOffice documents: `h`, `text`, and `proposal`, the sentence added in proposals. `window.LM_QUIZ_CARD.sources` holds the 8 sources, cited as [1] to [8].

## Focus mode

The "Hide the website" button, on the intro, in the bar above each question and on the final screen, hides the site header, the breadcrumbs, the page title, the introduction and the footer, as in a standalone quiz such as Gapminder's Worldview Upgrader. "Show the website" brings them back. The pressed button, or the question card under the bar, stays at the same place on the screen. The choice is kept for the browser tab.

The bar above each question sticks to the top of the window and squares its top corners while it is stuck. Its question and round text wraps; the safe amount and the two buttons wrap as one group.

## Accessibility

- Keys: A to D or 1 to 4 choose an answer. Enter on an answer chooses it and locks it in.
- Focus moves to each new question, round and result. Lifeline results and answer results are announced through a live region.
- The game ignores the reduced motion setting, as Gapminder's Worldview Upgrader does: the wait before the reveal and the pulse on the locked answer are part of the play.
- The certificate, for 40 correct answers without a lifeline and every control question right, prints on its own page.
- Amounts follow the currency choice in the Accessibility panel: LK and euro, LK only or euro only. Tight places, such as the bar above the questions, the prize ladder and the walk away button, show LK alone in the default setting.
- All quiz text, headings included, uses pretty wrapping. In browsers without `text-wrap: pretty`, such as Firefox and LibreWolf, `js/pretty-wrap.js` binds a lone last word to the one before it, the question (`.quiz-q`) included, and runs again on every new quiz screen, whenever a text block changes width without the window resizing (as when the quiz hides the website), and when the text size or spacing setting changes.
