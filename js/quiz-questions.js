/* Questions for "Who wants to become a huge company".
   Text: CC BY-SA 4.0, miculpionier (https://miculpionier.ro)
   Each group covers a range of questions. Each question has the question
   text "q", four answers, the index of the correct answer "correct" (0 to 3),
   a short explanation "explain" and a link to the page it comes from.
   "controls" holds the control questions, asked unscored at random points.
   "surprise" holds the pool for the optional surprise round after the game:
   the question marked "fixed" is always asked, with four others drawn at
   random. */
window.LM_QUIZ = {
  groups: [
    {
      title: "Welfare in general",
      from: 1,
      to: 5,
      level: "Easy",
      sources: ["program/glossary.html", "program/basic-needs-and-basic-income.html"],
      questions: [
        {
          q: "What does a means test check before a benefit is paid?",
          answers: ["Whether you really mean what you say", "Your income or wealth", "Your health", "How long you have lived in the country"],
          correct: 1,
          explain: "A means test checks income or wealth to decide whether a person can receive a benefit. Lindmark's program has none.",
          link: { href: "../program/glossary.html", text: "Glossary" },
        },
        {
          q: "Which 1942 report named five giants to defeat: want, disease, ignorance, squalor and idleness?",
          answers: ["The Beveridge Report", "The Marshall Plan", "The Treaty of Rome", "The Communist Manifesto"],
          correct: 0,
          explain: "The Beveridge Report of November 1942 became the plan for the British welfare state after the war. Lindmark took from it the absence of a means test.",
          link: { href: "../program/history.html", text: "History of the idea" },
        },
        {
          q: "In Finland's basic income experiment, how much did recipients work in the first year compared with the control group?",
          answers: ["Much less: most stopped looking for work", "Twice as much", "About the same: 49.6 days against 49.3", "Nothing at all"],
          correct: 2,
          explain: "Recipients worked 49.6 days on average in the first year, against 49.3 days in the control group: no measurable difference. They reported higher life satisfaction and less mental strain.",
          link: { href: "../world/cash-transfers.html", text: "Cash transfer trials" },
        },
        {
          q: "What separates a universal basic income from universal basic needs?",
          answers: ["A basic income goes only to the poor; basic needs go to every resident", "They are two names for one policy, used in different countries", "Basic needs pay more cash; a basic income pays it less often", "A basic income pays money; basic needs provide goods and services"],
          correct: 3,
          explain: "Both put a floor under living standards with no means test. A basic income hands over money; basic needs hand over food, energy, housing and other goods and services.",
          link: { href: "../program/basic-needs-and-basic-income.html", text: "Basic needs and basic income" },
        },
        {
          q: "Denmark had the highest tax-to-GDP ratio in the OECD in 2024. What was it?",
          answers: ["25.2 percent", "45.2 percent", "65.2 percent", "85.2 percent"],
          correct: 1,
          explain: "Denmark's ratio was 45.2 percent, against an OECD average of 34.1 percent. High taxes in the Nordic states go with high employment and low poverty.",
          link: { href: "../world/universal-services.html", text: "Universal services" },
        },
      ],
    },
    {
      title: "The program and its 31 needs",
      from: 6,
      to: 10,
      level: "Easy",
      sources: ["program/", "needs/", "program/timeline.html"],
      questions: [
        {
          q: "How many needs does the program guarantee?",
          answers: ["8", "12", "31", "100"],
          correct: 2,
          explain: "The Basic Needs Act lists 31 needs in eight groups, from food and water to a basic bank account.",
          link: { href: "../needs/", text: "Covered needs" },
        },
        {
          q: "A resident uses 3,000 kWh of electricity in a year. How much of it is free?",
          answers: ["All 3,000 kWh", "The first 1,100 kWh", "None: electricity is not covered", "The last 1,900 kWh"],
          correct: 1,
          explain: "Each entitlement covers a basic quantity free of charge. The first 1,100 kWh are free and the other 1,900 kWh are paid at the normal price.",
          link: { href: "../program/", text: "About the program" },
        },
        {
          q: "Which entitlement is paid in cash?",
          answers: ["Food, loaded each month as a credit on the card", "Shelter, paid to the resident to spend on any rent", "Clothing, paid once a year as a cash allowance", "Income support for residents who cannot work"],
          correct: 3,
          explain: "Thirty of the 31 entitlements are goods, services or credits that buy only one kind of goods. Income support for residents who cannot work is the only cash entitlement.",
          link: { href: "../needs/econ.html", text: "Economic security" },
        },
        {
          q: "Which entitlements start first, at 60 percent of their full level in 2027?",
          answers: ["Income support and the basic bank account", "Food and clothing credits in every region", "Shelter in the capital region first", "Electricity, heating and cooking gas"],
          correct: 0,
          explain: "Needs that cost little and reach residents with the least income start first. Food, clothing and energy start in 2028, and shelter comes last, region by region.",
          link: { href: "../program/timeline.html", text: "Phase-in schedule" },
        },
        {
          q: "When does the program reach its full level in every region?",
          answers: ["January 1, 2027", "January 1, 2030", "January 1, 2033", "Never: it stays a pilot"],
          correct: 2,
          explain: "The Acts enter into force on January 1, 2027, and all entitlements reach their full level in all regions on January 1, 2033.",
          link: { href: "../program/timeline.html", text: "Phase-in schedule" },
        },
      ],
    },
    {
      title: "Residents: claims, the card and appeals",
      from: 11,
      to: 15,
      level: "Medium",
      sources: ["residents/", "residents/entitlement-card.html", "residents/appeals.html"],
      questions: [
        {
          q: "What does the Agency see when you pay with the entitlement card?",
          answers: ["Every item you buy, kept for 24 months", "Where you are each time you pay", "How much the card spends at each shop", "What you buy, but only for food"],
          correct: 2,
          explain: "The Agency sees how much each card spends at each shop and never what you buy. The rule was tightened after 4,100 consultation responses raised privacy concerns.",
          link: { href: "../residents/entitlement-card.html", text: "Your entitlement card" },
        },
        {
          q: "How long does the Agency keep the records of card spending?",
          answers: ["3 months", "24 months", "10 years", "Forever"],
          correct: 1,
          explain: "Records of spending per shop are deleted after 24 months, under section 18 of the Basic Needs Act.",
          link: { href: "../residents/entitlement-card.html", text: "Your entitlement card" },
        },
        {
          q: "Which entitlement do you have to apply for?",
          answers: ["The food credit", "The shelter credit", "Free public transport", "Income support"],
          correct: 3,
          explain: "Every other entitlement starts by itself from the population register. Income support needs a statement from a doctor, or from the municipality for full-time carers.",
          link: { href: "../residents/how-to-claim.html", text: "How to claim" },
        },
        {
          q: "You appeal a decision that cuts your entitlement. What happens while you wait?",
          answers: ["The entitlement stays at its previous level", "The entitlement stops until the court decides", "You receive half", "You must pay a court fee first"],
          correct: 0,
          explain: "Section 31 of the Basic Needs Act keeps every disputed entitlement at its previous level until the review or the appeal is decided. The appeal is free.",
          link: { href: "../residents/appeals.html", text: "Appeals and complaints" },
        },
        {
          q: "Which of these can the Parliamentary Ombudsman not do?",
          answers: ["Investigate a complaint", "Criticize the Agency", "Recommend changes", "Change a decision"],
          correct: 3,
          explain: "The Ombudsman can investigate, criticize and recommend, but cannot change a decision. Review by the Agency and appeal to the Administrative Court do that.",
          link: { href: "../residents/appeals.html", text: "Appeals and complaints" },
        },
      ],
    },
    {
      title: "Costs and financing",
      from: 16,
      to: 20,
      level: "Medium",
      sources: ["data/costs.html", "data/financing.html", "data/balance.html"],
      questions: [
        {
          q: "The program is worth LK 1,567 billion (€140 billion) a year at full phase-in. How much of that is added public cost?",
          answers: ["All of it", "LK 951 billion (€85 billion)", "LK 551 billion (€49 billion)", "LK 56 billion (€5 billion)"],
          correct: 2,
          explain: "LK 951 billion is already spent on the same needs today, mostly health and schooling. The added cost from 2033 is LK 551 billion a year, 8.8 percent of GDP.",
          link: { href: "../data/costs.html", text: "Costs" },
        },
        {
          q: "What do employees pay as their personal needs contribution?",
          answers: ["3 percent of earned income above LK 300,000", "3 percent of all wages, from the first krone", "30 percent of earned income above LK 300,000", "Nothing: only employers pay, at 3.5 percent"],
          correct: 0,
          explain: "Employees pay 3 percent above LK 300,000 a year and employers 3.5 percent of wages. A worker on the median wage of about LK 380,000 pays LK 2,400 (€214) a year.",
          link: { href: "../data/financing.html", text: "Financing" },
        },
        {
          q: "With the top-income surtax, what is the highest marginal tax rate on earned income?",
          answers: ["50 percent", "65 percent", "80 percent", "100 percent"],
          correct: 2,
          explain: "The surtax adds up to 28 percent above LK 3 million a year, on top of the State and municipal income tax. The highest marginal rate is 80 percent.",
          link: { href: "../law/revenue-act.html", text: "Revenue and Capital Controls Act" },
        },
        {
          q: "What is the top rate of the net wealth tax?",
          answers: ["25 percent a year above LK 10 million", "2.5 percent a year above LK 200 million", "0.25 percent a year above LK 50 million", "12 percent once, when the owner dies"],
          correct: 1,
          explain: "The rates are 1 percent above LK 10 million, 1.8 percent above LK 50 million and 2.5 percent above LK 200 million, from 2028.",
          link: { href: "../law/revenue-act.html", text: "Revenue and Capital Controls Act" },
        },
        {
          q: "Without the second-round effects counted as revenue, when would the Stabilization Fund run out?",
          answers: ["Never", "By 2029", "By 2050", "By 2033"],
          correct: 3,
          explain: "The baseline counts LK 91.9 billion (€8.2 billion) a year of second-round effects. Without them the Fund would be exhausted by 2033, as the stress tests show.",
          link: { href: "../data/balance.html", text: "Balance and fund" },
        },
      ],
    },
    {
      title: "The law",
      from: 21,
      to: 25,
      level: "Medium to hard",
      sources: ["law/basic-needs-act.html", "law/revenue-act.html", "law/cooperatives-act.html", "law/entitlement-decree.html"],
      questions: [
        {
          q: "Which section of the Basic Needs Act forbids means tests, work requirements and behavior tests?",
          answers: ["Section 1", "Section 4", "Section 18", "Section 58"],
          correct: 1,
          explain: "Section 4, headed Unconditionality, forbids making any entitlement depend on a test of means, a requirement to work or seek work, or a test of behavior.",
          link: { href: "../law/basic-needs-act.html", text: "Basic Needs Act" },
        },
        {
          q: "What does section 5 of the Basic Needs Act say about lowering a standard?",
          answers: ["The Agency may lower any standard each January", "A standard may be halved whenever the Fund is in surplus", "Never below its 2027 level, except under section 45", "No standard may ever be raised above its 2027 level"],
          correct: 2,
          explain: "Every standard must be at least the one in force on January 1, 2027. A decree may raise a standard at any time, and may lower it only under the fallback rule in section 45.",
          link: { href: "../law/basic-needs-act.html", text: "Basic Needs Act" },
        },
        {
          q: "What is the basic quantity of drinking water?",
          answers: ["15 liters per resident per day", "50 liters per household per day", "1,500 liters per resident per day", "150 liters per resident per day"],
          correct: 3,
          explain: "The Entitlement Decree sets 150 liters per resident per day free of charge, to the Drinking Water Directive standard.",
          link: { href: "../needs/core.html", text: "Core survival needs" },
        },
        {
          q: "What happens to money in the Stabilization Fund above 6 percent of GDP?",
          answers: ["It is transferred to the Housing Investment Fund", "It is paid out to residents as a dividend", "It goes to the Central Bank's profits", "It is invested in foreign shares"],
          correct: 0,
          explain: "Section 44 sets a floor of 1.5 percent of GDP from 2030 and sends amounts above 6 percent to the Housing Investment Fund.",
          link: { href: "../law/basic-needs-act.html", text: "Basic Needs Act" },
        },
        {
          q: "Above what amount are inheritances and gifts taxed?",
          answers: ["Every krone, from the first", "LK 2 million per heir or recipient", "LK 2 billion per estate, shared among heirs", "They are not taxed at all"],
          correct: 1,
          explain: "Section 22 of the Revenue Act taxes amounts above LK 2 million at 20 percent, rising to 30 and 40 percent. Gifts from the same person are added up over ten years.",
          link: { href: "../law/revenue-act.html", text: "Revenue and Capital Controls Act" },
        },
      ],
    },
    {
      title: "Evidence from abroad and critiques",
      from: 26,
      to: 30,
      level: "Hard",
      sources: ["world/", "critiques/"],
      questions: [
        {
          q: "GiveDirectly's cash transfers in Kenya raised local economic activity by how much for each dollar transferred?",
          answers: ["About 24 cents", "Exactly one dollar", "About 2.4 dollars", "About 24 dollars"],
          correct: 2,
          explain: "The study in Econometrica estimated a local fiscal multiplier of about 2.4, and found prices rose very little. Lindmark's costing counts a smaller effect, because its economy has less spare capacity.",
          link: { href: "../world/cash-transfers.html", text: "Cash transfer trials" },
        },
        {
          q: "Which country required part of short-term foreign money to sit at the central bank without interest from 1991 to 1998?",
          answers: ["Switzerland", "Chile", "Japan", "Canada"],
          correct: 1,
          explain: "Chile's unremunerated reserve requirement made short-term inflows less attractive. Lindmark's capital flow measures draw on cases like it.",
          link: { href: "../program/glossary.html", text: "Glossary" },
        },
        {
          q: "What happened to Iran's cash transfers after 2011?",
          answers: ["They were doubled every year", "They were replaced by food stamps", "They became a basic income for all of Europe", "They lost much of their value to inflation"],
          correct: 3,
          explain: "A payment fixed in money can shrink without a vote when prices rise. Lindmark fixes quantities, so a cut needs a public decision by name.",
          link: { href: "../program/basic-needs-and-basic-income.html", text: "Basic needs and basic income" },
        },
        {
          q: "Which of these objections does the Ministry rate as a high remaining risk?",
          answers: ["Moral objections: something for nothing", "Inflation", "Fiscal cost: the program is unaffordable", "The Republic of Fluid"],
          correct: 2,
          explain: "Fiscal cost, capital flight and defense are a high remaining risk. Moral objections and the Republic of Fluid are rated low, and inflation medium.",
          link: { href: "../critiques/", text: "Critiques" },
        },
        {
          q: "What share of Singapore's residents lived in Housing and Development Board flats in financial year 2025?",
          answers: ["75.7 percent", "7.6 percent", "25 percent", "99 percent"],
          correct: 0,
          explain: "75.7 percent lived in HDB flats, down from a high of 88 percent in 2000. The model rests on State ownership of most land.",
          link: { href: "../world/universal-services.html", text: "Universal services" },
        },
      ],
    },
    {
      title: "Devices and digital rights",
      from: 31,
      to: 35,
      level: "Hard, unprotected",
      sources: ["law/device-specification.html", "needs/digital.html"],
      questions: [
        {
          q: "What firmware must the program's computers run where the hardware allows it?",
          answers: ["coreboot", "The manufacturer's BIOS, locked", "Android", "Whatever the shop installed"],
          correct: 0,
          explain: "The Device Specification requires coreboot, with its source and build instructions published for each model. The manufacturer's firmware is allowed only when coreboot models cannot meet demand.",
          link: { href: "../law/device-specification.html", text: "Device Specification" },
        },
        {
          q: "The Agency adds no setup screens to an operating system. Where do residents choose app stores, browser extensions and parental controls?",
          answers: ["In a government app", "At the issuing desk", "By email after delivery", "Nowhere: the defaults are final"],
          correct: 1,
          explain: "Choices the system's own setup does not offer are made at the issuing desk, with a plain explanation and a written record. Help at home is free on request.",
          link: { href: "../law/device-specification.html", text: "Device Specification" },
        },
        {
          q: "A computer still has less than 4 GB of memory after the upgrade. What happens to it?",
          answers: ["It is recycled at once, with its storage erased", "It is issued with Windows and a paid license", "It is sold abroad at cost, for testing", "It is issued as a quick research station"],
          correct: 3,
          explain: "It runs a light distribution for reading, documents and schoolwork. The resident may accept it or wait, and may exchange it later at no charge.",
          link: { href: "../law/device-specification.html", text: "Device Specification" },
        },
        {
          q: "The owner chooses F-Droid on a phone. What may the Agency do about checks that apps come from developers registered with Google?",
          answers: ["Register every F-Droid developer with Google", "Nothing", "Turn the check off or bypass it", "Remove F-Droid again"],
          correct: 2,
          explain: "The Agency may turn off or bypass the check by any method the system allows, and on its own builds there is no such check.",
          link: { href: "../law/device-specification.html", text: "Device Specification" },
        },
        {
          q: "How can a resident use the basic bank account with no phone at all?",
          answers: ["Web banking with a hardware token, the bank card and the counters", "Only through the bank's app, downloaded from Google Play", "It cannot: the account needs a phone that passes Google's check", "By post, with a paper form sent to the Postal Bank"],
          correct: 0,
          explain: "The account must work in full without a phone. Banks that check phones must use hardware attestation and accept the Agency's signing keys.",
          link: { href: "../law/device-specification.html", text: "Device Specification" },
        },
      ],
    },
    {
      title: "Mastery: oversight, news and the details",
      from: 36,
      to: 40,
      level: "Very hard, 36 to 39 unprotected, 40 a goalpost",
      sources: ["oversight/", "news/", "about/"],
      questions: [
        {
          q: "By what vote did the Riksting pass the Basic Needs Act on June 18, 2026?",
          answers: ["179 to 0", "90 to 89", "120 to 59", "97 to 78"],
          correct: 3,
          explain: "The Act passed by 97 votes to 78, with 4 members absent. The other two Acts passed by the same majority.",
          link: { href: "../program/timeline.html", text: "Phase-in schedule" },
        },
        {
          q: "How many responses did the green paper consultation of 2025 receive?",
          answers: ["412", "4,181", "41,812", "418,120"],
          correct: 2,
          explain: "It received 41,812 responses, 36,904 of them from individuals. 54 percent of individual respondents supported universal basic needs.",
          link: { href: "../oversight/consultation.html", text: "Consultation" },
        },
        {
          q: "Which assumption did the National Audit Office call optimistic?",
          answers: ["Counting second-round effects of 1.4 percent of GDP as revenue", "Valuing the krone at LK 11.20 per euro in every year", "Expecting the card system to pass its first load test", "Counting 10 million residents with no growth to 2036"],
          correct: 0,
          explain: "The Office recommended that the budget show the balance with and without second-round effects. The card system passed its first load test.",
          link: { href: "../oversight/audit-office.html", text: "National Audit Office" },
        },
        {
          q: "The Republic of Fluid adopted its third constitution by referendum in June 2026. What share of the votes did it win?",
          answers: ["50.1 percent", "64.1 percent", "81.4 percent", "99 percent"],
          correct: 1,
          explain: "The constitution passed on June 7, 2026 with 64.1 percent and came into force on July 7, 2026.",
          link: { href: "../critiques/fluid.html", text: "Republic of Fluid" },
        },
        {
          q: "A single fortune of LK 560 billion (€50 billion) is closest to which of these?",
          answers: ["A year of the food credit for the whole country", "One new phone for every resident, every year", "Lindmark's whole GDP for a year", "The program's whole added public cost for about a year"],
          correct: 3,
          explain: "The program's added public cost at full phase-in is LK 551.2 billion (€49.2 billion) a year, for food, housing, energy, care and the rest for 10 million residents. Lindmark's GDP is ten times larger.",
          link: { href: "../data/costs.html", text: "Costs" },
        },
      ],
    },
  ],
  controls: [
    {
      q: "What is the purpose of welfare?",
      answers: ["To protect everyone's living standards with a floor of security", "To pay people a wage for staying out of work", "To replace every private income with State payments", "To fund the companies that create the most jobs"],
      correct: 0,
      explain: "Welfare is the set of public measures that protect people's living standards: income when they cannot work, and the goods and services everyone needs. Lindmark's program guarantees a floor of 31 needs to every resident.",
      link: { href: "../program/", text: "About the program" },
    },
    {
      q: "What is coreboot?",
      answers: ["A Linux distribution made for older and slower computers", "Free firmware that starts a computer before its operating system", "An app store for phones that run without Google services", "A tool that erases a device's storage before it is returned"],
      correct: 1,
      explain: "coreboot is free firmware: the code that starts a computer before the operating system. The Device Specification requires it on the program's computers, with its source published.",
      link: { href: "../law/device-specification.html", text: "Device Specification" },
    },
    {
      q: "What does UL Listed mean on a device?",
      answers: ["The product runs only free software under an open license", "The product is sold with its bootloader unlocked by the maker", "UL has tested samples and found that the product meets safety standards", "The product is approved for sale in the European Union"],
      correct: 2,
      explain: "UL, founded in 1894 as Underwriters Laboratories, tests products against published safety standards. A UL Listed mark means samples of the product were tested and met the requirements.",
      link: { href: "https://en.wikipedia.org/wiki/UL_(safety_organization)", text: "UL (safety organization), Wikipedia" },
    },
    {
      q: "What is an in-kind benefit?",
      answers: ["A cash payment that rises each year with prices", "A benefit paid only to residents who are kind to others", "A tax refund paid to families with young children", "A good or a service given in place of money, such as a bus pass"],
      correct: 3,
      explain: "An in-kind benefit is a good or a service, such as healthcare or a bus pass, given in place of money. Thirty of the program's 31 entitlements are in kind.",
      link: { href: "../program/glossary.html", text: "Glossary" },
    },
    {
      q: "What is a cooperative?",
      answers: ["A business owned and controlled by its members, one vote each", "A company owned and run by the State for all residents", "A charity funded by donations from its richest supporters", "A shop that may sell only to residents with an entitlement card"],
      correct: 0,
      explain: "A cooperative is a business owned and controlled by its members, with one vote per member. The program buys food, clothing and devices from cooperatives at cost price.",
      link: { href: "../program/glossary.html", text: "Glossary" },
    },
  ],
  surprise: [
    {
      fixed: true,
      q: "Australia's government said it wanted to get people off welfare and into work. From 2016 its Robodebt scheme raised debts against people on benefits. How did it work out what they owed?",
      answers: ["It spread each person's yearly tax income evenly across fortnights", "It checked bank accounts for savings hidden from the agency", "It asked employers to report every payslip within a day", "It compared loyalty card spending with declared income"],
      correct: 0,
      explain: "Income averaging assumed steady pay. People with seasonal, casual or part-year work, often the same people who had moved from welfare into work, received debts they did not owe and had to disprove them. The Federal Court found the method unlawful in 2019, and the Royal Commission of 2023 called the scheme \"a crude and cruel mechanism, neither fair nor legal\". About 470,000 debts were issued wrongly. In Lindmark, no decision that ends, reduces or recovers an entitlement can be made by a computer system alone.",
      link: { href: "https://en.wikipedia.org/wiki/Robodebt_scheme", text: "Robodebt scheme, Wikipedia" },
    },
    {
      q: "A 2013 Cato Institute study found that welfare paid more than a minimum-wage job in 35 US states. What did its author propose?",
      answers: ["A higher minimum wage, so that work pays more", "Stricter work requirements, lower benefits and tighter eligibility", "A cash basic income for every adult", "Benefits paid only in kind, with no cash at all"],
      correct: 1,
      explain: "Michael Tanner wrote that he found no evidence of laziness among people on welfare, and that they respond rationally to incentives. His remedy was to make welfare less attractive, with stricter work requirements, fewer exemptions, lower benefits and tighter eligibility. Lindmark solves the same incentive problem from the other side: entitlements to goods and services continue when a person takes a job, so every hour of work adds income.",
      link: { href: "https://www.cato.org/commentary/why-get-welfare", text: "Why Get off Welfare?, Cato Institute" },
    },
    {
      q: "In the Dutch childcare benefits scandal, the tax administration wrongly accused about 26,000 parents of fraud between 2005 and 2019. What could be enough to make a family repay everything?",
      answers: ["A minor paperwork error, such as a missing signature", "A conviction for fraud in a criminal court", "An income rise of more than half in one year", "A move to another municipality without notice"],
      correct: 0,
      explain: "Families had to repay all the childcare benefit they had received, often tens of thousands of euros, because of small errors in their forms. Investigators found the procedure discriminatory against parents with foreign backgrounds. A parliamentary inquiry spoke of unprecedented injustice, and the Rutte cabinet resigned on January 15, 2021. In Lindmark, entitlements are never reduced as a penalty.",
      link: { href: "https://en.wikipedia.org/wiki/Dutch_childcare_benefits_scandal", text: "Dutch childcare benefits scandal, Wikipedia" },
    },
    {
      q: "In February 2020 a Dutch court stopped SyRI, a system that combined government data to score residents for the risk of benefit fraud. On what ground?",
      answers: ["It breached the right to private life in Article 8 of the European Convention on Human Rights", "It cost more to run than the fraud it found", "It ran on software from a company outside the European Union", "The Dutch parliament had never voted on it"],
      correct: 0,
      explain: "The Hague District Court found that the law behind SyRI struck no fair balance between fighting fraud and the private life of the people it scored, and that the model was too opaque for any auditor to check. In Lindmark, the Agency sees only how much each card spends at each shop, and it deletes the records after 24 months.",
      link: { href: "https://www.rechtspraak.nl/organisatie-en-contact/organisatie/rechtbanken/rechtbank-den-haag/nieuws/syri-legislation-in-breach-of-european-convention-on-human-rights", text: "The Hague District Court" },
    },
    {
      q: "From 2013 Michigan let a computer system called MiDAS decide unemployment fraud cases with no person checking them. What did a state review find?",
      answers: ["About 93 percent of the fraud findings it checked were wrong", "The system found fraud in fewer than 1 percent of claims", "Fraud fell by half once the system started", "The system saved more than it cost in its first year"],
      correct: 0,
      explain: "Between late 2013 and 2015, people lost benefits and faced penalties on the word of the system alone. A state review found an error rate of 93 percent, and Michigan later reversed tens of thousands of cases. The agency now has a person verify every fraud finding. Lindmark's rule goes further: no decision that ends, reduces or recovers an entitlement can be made by a computer system alone.",
      link: { href: "https://www.michiganpublic.org/politics-government/2016-12-16/state-review-93-of-state-unemployment-fraud-findings-were-wrong", text: "Michigan Public" },
    },
    {
      q: "Talk about welfare often turns to people who claim what they should not. An OECD review looked at the opposite. What share of people entitled to social assistance and housing benefits actually receive them?",
      answers: ["Typically between 40 and 80 percent", "Almost everyone, above 98 percent", "About 10 percent", "Exactly half, in every country studied"],
      correct: 0,
      explain: "The OECD found low take-up across countries and programs, typically 40 to 80 percent for social assistance and housing. Complex rules, missing information, the work of applying and stigma keep entitled people away. In Lindmark, residents apply for no entitlement except income support: the Agency issues the card from the population register.",
      link: { href: "https://www.oecd.org/en/publications/take-up-of-welfare-benefits-in-oecd-countries_525815265414.html", text: "Take-up of welfare benefits in OECD countries" },
    },
    {
      q: "England's Poor Law Amendment Act of 1834 set the principle of less eligibility. What did it require?",
      answers: ["Life on relief had to be worse than the life of the poorest independent worker", "Only people born in the parish could receive relief", "Relief had to fall each year a person received it", "Relief could go only to people over 60"],
      correct: 0,
      explain: "Relief came mainly through the workhouse, whose conditions were meant to deter anyone who could avoid it, so that only the destitute applied. The idea returns whenever benefits are kept low to keep work attractive. Lindmark sets its free basic amounts by need, and work adds income on top of them.",
      link: { href: "https://en.wikipedia.org/wiki/Less_eligibility", text: "Less eligibility, Wikipedia" },
    },
    {
      q: "In his 1976 campaign Ronald Reagan told audiences about a Chicago woman described as a welfare queen. What did the story do?",
      answers: ["It turned one exceptional fraud case into the picture of a typical recipient", "It started a federal inquiry that found fraud in most claims", "It led Congress to abolish cash welfare that year", "It showed that most recipients were older men"],
      correct: 0,
      explain: "The woman, Linda Taylor, was a real criminal with an exceptional record, and the story grew as it was being retold. The stereotype outlived the campaign and still shapes how people on benefits are portrayed. A universal program has no separate class of recipients to portray as every resident has the same card.",
      link: { href: "https://en.wikipedia.org/wiki/Welfare_queen", text: "Welfare queen, Wikipedia" },
    },
    {
      q: "Benefit sanctions cut payments when claimants miss job search duties. A five-year British study, the Welfare Conditionality project, followed claimants from 2013 to 2018. What did it find?",
      answers: ["Sanctions rarely moved people into lasting work and often caused hardship", "Sanctions doubled the number of claimants in work within a year", "Sanctions had no effect of any kind on claimants' lives", "Sanctions worked best for disabled claimants"],
      correct: 0,
      explain: "The study, led by the University of York, found that conditionality was largely ineffective at moving people into sustained paid work, while sanctions routinely led to hardship, debt and worse health. Lindmark's Basic Needs Act forbids work requirements and behavior tests in section 4.",
      link: { href: "https://www.york.ac.uk/news-and-events/news/2018/research/welfare-conditionality-is-ineffective/", text: "University of York" },
    },
    {
      q: "In Scotty Goes to Centrelink, a satirical game from 2022, you play as an Australian prime minister looking for work through the welfare system. How do you finish it?",
      answers: ["Deliver 20 CVs into trash bins while avoiding heads that repeat one slogan", "Fill in a single form with no mistakes", "Get through to Centrelink on the phone within an hour", "Repay a Robodebt debt before the deadline"],
      correct: 0,
      explain: "The heads repeat \"Get off welfare, get into work\" when you play as Scott Morrison, and \"Job Seeker - it's not enough to live off\" when you play as Anthony Albanese, added in an update of October 2022. The game's page says it will add each prime minister until one lifts welfare above the poverty line. Lindmark sets its basic quantities by need, in law.",
      link: { href: "https://colestia.itch.io/scotty-goes-to-centrelink", text: "Scotty Goes to Centrelink, itch.io" },
    },
  ],
  closing:
    '<h3>What LK 560 billion (€50 billion) means here</h3>' +
    "<p>A fortune of LK 560 billion (€50 billion) is about the size of the program's added public cost at full phase-in of LK 551.2 billion (€49.2 billion) a year, which pays for food, water, housing, energy, care, schooling, transport, devices, legal advice and income support for 10 million residents. One fortune of that size equals the whole program's extra cost for about a year.</p>" +
    "<h3>A donor and a budget</h3>" +
    "<p>A person or a company with LK 560 billion (€50 billion) to give decides alone what to fund, for how long and on what conditions, and may stop at any time. Nobody who depends on the gift can appeal against it.</p>" +
    '<p>The same sum spent by the State follows a different path. The Riksting passed the Basic Needs Act after a public consultation, by 97 votes to 78. The <a href="../oversight/audit-office.html">National Audit Office</a> audits the spending, the <a href="../oversight/ombudsman.html">Parliamentary Ombudsman</a> hears complaints, and every resident can <a href="../residents/appeals.html">appeal</a> a decision about their entitlements. The next Riksting can change the law, and voters can change the Riksting.</p>' +
    "<h3>How much wealth people find acceptable</h3>" +
    "<ul>" +
    '<li>In a representative Dutch survey, respondents placed a "riches line" between LK 11 million and LK 34 million (€1 million and €3 million), whatever their own income and education. Most did not want the government to enforce a limit, and many supported higher taxes on the very rich where the money improves the lives of the most vulnerable. <a href="https://link.springer.com/10.1007/s11205-020-02552-z">Robeyns and others, Social Indicators Research, 2021</a>.</li>' +
    '<li>A survey experiment with 3,954 participants in the United States and Germany found preferences for limits on top incomes and wealth in both countries, and a sizable minority that supports limits even where inequality is small. <a href="https://doi.org/10.1016/j.euroecorev.2025.105231">Ferreira and others, European Economic Review, 2026</a>.</li>' +
    '<li>A study of more than 4,300 people in 20 countries found that people in wealthy and more equal countries, such as Switzerland and Belgium, were more likely to call having too much money immoral. <a href="https://dornsife.usc.edu/news/stories/is-it-wrong-to-have-too-much-money-your-answer-may-depend-on-deep-seated-values-and-your-countrys-economy/">Trager and Atari, PNAS Nexus, 2025</a>.</li>' +
    '<li>Surveys across many countries found that 82 percent of respondents in high-income countries support a global tax on millionaires to fund low-income countries. <a href="https://news.cnrs.fr/print/2228">Fabre and others, Nature Human Behaviour, 2025</a>.</li>' +
    "</ul>" +
    '<p class="quiz-note">The game assumes rates for the State and municipal income tax, which are set in the Income Tax Act and not published on this site. The other rates come from the <a href="../law/revenue-act.html">Revenue and Capital Controls Act</a>.</p>',
};
