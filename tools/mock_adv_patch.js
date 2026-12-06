// Upgrades 15 of the 60 questions (25%) in each CBT-II mock (groupA / forest / pcdriver × Mocks 1–4) to ADVANCED level.
// Usage: node tools/mock_adv_patch.js   (idempotent: a question already marked level:"advanced" is rewritten the same way)
const fs = require("fs"), path = require("path");
const Q = (q, o, e) => ({ q, o, e }); // o[0] is the correct option
const S = "<br>";

// Common sections (Reasoning / Numerical / English) — same in all three tracks. Position = question number (1-based).
const COMMON = {
  1: {
    2: Q("Find the next letter in the series: Z, W, S, N, ?", ["H", "I", "G", "J"], "Positions 26, 23, 19, 14 fall by 3, 4, 5. Next fall is 6: 14 − 6 = 8 = H."),
    8: Q("What is the angle between the hour hand and the minute hand of a clock at 3:40?", ["130°", "120°", "140°", "150°"], "Angle = |30H − 5.5M| = |90 − 220| = 130°."),
    9: Q("Find the missing term: 8 : 63 :: 11 : ?", ["120", "121", "99", "132"], "8² − 1 = 63, so 11² − 1 = 120."),
    18: Q("A sum of money at compound interest amounts to ₹6,050 in 2 years and to ₹6,655 in 3 years. What is the rate of interest per annum?", ["10%", "11%", "9%", "12%"], "Interest for the 3rd year = 6655 − 6050 = 605 on ₹6,050 → 605/6050 = 10%."),
    20: Q("The price of sugar rises by 25%. By what percentage must a family reduce its consumption so that its expenditure on sugar does not change?", ["20%", "25%", "15%", "22.5%"], "Reduction = 25/(100 + 25) × 100 = 20%."),
    26: Q("Choose the word most similar in meaning to SURREPTITIOUS.", ["Secret", "Sudden", "Shameless", "Superior"], "Surreptitious = done secretly or stealthily."),
    28: Q("Choose the word most nearly OPPOSITE in meaning to LOQUACIOUS.", ["Reticent", "Garrulous", "Verbose", "Voluble"], "Loquacious = talkative. Reticent (reserved, saying little) is the opposite; the others are synonyms."),
    34: Q("Fill in the blank: No sooner ______ the alarm sound than the guards rushed to the gate.", ["did", "had", "was", "has"], "'No sooner' + did + base verb ('sound') … than. 'Had' would need 'sounded'."),
    37: Q("Choose the correct meaning of the idiom: To bell the cat", ["To take on a risky task for the common good", "To make a loud noise", "To catch a thief", "To warn a friend"], "From the fable: someone must bravely do the dangerous job that benefits everyone."),
    38: Q("Choose the one word for: Government by a small group of powerful people", ["Oligarchy", "Autocracy", "Plutocracy", "Monarchy"], "Oligarchy = rule by a few. Plutocracy = rule by the wealthy; autocracy = rule by one person.")
  },
  2: {
    1: Q("Find the next term in the series: 2, 3, 8, 27, 112, ?", ["565", "560", "570", "575"], "×1 + 1, ×2 + 2, ×3 + 3, ×4 + 4, so next = 112 × 5 + 5 = 565."),
    2: Q("Find the next term in the series: 4, 9, 25, 49, 121, ?", ["169", "144", "196", "225"], "Squares of consecutive primes: 2², 3², 5², 7², 11², next 13² = 169."),
    6: Q("20 December 2026 (the CBT-II date) is a Sunday. What day of the week will 20 December 2027 be?", ["Monday", "Tuesday", "Sunday", "Saturday"], "2027 is not a leap year, so 365 days = 52 weeks + 1 day. Sunday + 1 = Monday."),
    18: Q("A shopkeeper marks his goods 40% above cost price and allows a discount of 15%. What is his profit percentage?", ["19%", "25%", "21%", "17%"], "SP = 1.40 × 0.85 = 1.19 of CP → 19% profit."),
    20: Q("Two pipes can fill a tank in 12 hours and 15 hours. A third pipe can empty it in 20 hours. If all three are opened together, in how many hours will the tank be filled?", ["10", "8", "12", "9"], "1/12 + 1/15 − 1/20 = (5 + 4 − 3)/60 = 1/10 → 10 hours."),
    26: Q("Choose the word most similar in meaning to PROBITY.", ["Integrity", "Curiosity", "Investigation", "Probability"], "Probity = honesty and integrity. Do not confuse with 'probe'."),
    28: Q("Choose the word most nearly OPPOSITE in meaning to OBSEQUIOUS.", ["Haughty", "Servile", "Fawning", "Submissive"], "Obsequious = too eager to please (servile). Haughty (proud) is the opposite."),
    34: Q("Fill in the blank: Had he followed the instructions, he ______ the accident.", ["would have avoided", "avoided", "would avoid", "will have avoided"], "Third conditional (inverted 'Had he…'): would have + past participle."),
    37: Q("Choose the correct meaning of the idiom: To throw down the gauntlet", ["To issue a challenge", "To surrender", "To lose one's temper", "To give up a job"], "A knight threw down his glove to challenge an opponent."),
    38: Q("Choose the one word for: One who is present everywhere", ["Omnipresent", "Omnipotent", "Omniscient", "Omnivorous"], "Omnipresent = everywhere; omnipotent = all-powerful; omniscient = all-knowing.")
  },
  3: {
    2: Q("Find the missing term: B2, E5, J10, Q17, ?", ["Z26", "Y25", "X24", "Z25"], "Numbers are n² + 1 (2, 5, 10, 17, 26) and the letter is at that position: 26 = Z."),
    4: Q("A is the brother of B. C is the father of A. D is the brother of E. E is the daughter of B. How is D related to C?", ["Grandson", "Son", "Nephew", "Grandfather"], "B is C's child; E is B's daughter, so E is C's granddaughter and her brother D is C's grandson."),
    9: Q("In a certain code, RIVER is written as SKYIW. How will GUARD be written in that code?", ["HWDVI", "HWDUI", "HVDVI", "IWDVJ"], "Letters are moved +1, +2, +3, +4, +5: G→H, U→W, A→D, R→V, D→I."),
    17: Q("The average of 11 results is 50. The average of the first six is 49 and that of the last six is 52. What is the sixth result?", ["56", "54", "52", "58"], "6 × 49 + 6 × 52 − 11 × 50 = 294 + 312 − 550 = 56."),
    18: Q("A train crosses a 200 m long platform in 25 seconds and a pole in 15 seconds. What is the length of the train?", ["300 m", "250 m", "350 m", "200 m"], "L/15 = (L + 200)/25 → 25L = 15L + 3000 → L = 300 m."),
    26: Q("Choose the word most similar in meaning to EPHEMERAL.", ["Short-lived", "Eternal", "Ethereal", "Essential"], "Ephemeral = lasting a very short time."),
    28: Q("Choose the word most nearly OPPOSITE in meaning to MAGNANIMOUS.", ["Petty", "Generous", "Noble", "Liberal"], "Magnanimous = generous and forgiving. Petty (mean-minded) is the opposite."),
    34: Q("Fill in the blank: It is high time the authorities ______ strict action against offenders.", ["took", "take", "will take", "have taken"], "'It is high time' is followed by the past tense: took."),
    37: Q("Choose the correct meaning of the idiom: A Herculean task", ["A task needing enormous effort", "A task done by many people", "An easy task", "An ancient custom"], "From Hercules and his twelve labours: a very hard job."),
    38: Q("Choose the one word for: The practice of having more than one wife at a time", ["Polygamy", "Polyandry", "Monogamy", "Misogamy"], "Polygamy = more than one wife. Polyandry = more than one husband.")
  },
  4: {
    2: Q("Find the next term in the series: 7, 10, 16, 28, 52, ?", ["100", "96", "104", "76"], "Differences 3, 6, 12, 24 double each time; next difference 48: 52 + 48 = 100."),
    3: Q("If DUTY = 70 (the sum of the positions of its letters in the alphabet), what is PATROL?", ["82", "80", "84", "78"], "P16 + A1 + T20 + R18 + O15 + L12 = 82. (Check: D4 + U21 + T20 + Y25 = 70.)"),
    10: Q("A man is facing North. He turns 135° clockwise and then 180° anticlockwise. Which direction is he facing now?", ["North-West", "South-West", "North-East", "West"], "135° clockwise from North = South-East. Turning 180° from South-East gives North-West."),
    18: Q("In what ratio must rice costing ₹42 per kg be mixed with rice costing ₹54 per kg so that the mixture is worth ₹46 per kg?", ["2 : 1", "1 : 2", "3 : 2", "4 : 3"], "Alligation: (54 − 46) : (46 − 42) = 8 : 4 = 2 : 1."),
    19: Q("A can finish a work in 20 days. B is 25% more efficient than A. In how many days can they finish it working together?", ["8 8/9 days", "9 1/9 days", "10 days", "8 1/3 days"], "B takes 20/1.25 = 16 days. 1/20 + 1/16 = 9/80 → 80/9 = 8 8/9 days."),
    26: Q("Choose the word most similar in meaning to CIRCUMSPECT.", ["Cautious", "Rash", "Suspicious", "Circular"], "Circumspect = careful, considering all risks."),
    28: Q("Choose the word most nearly OPPOSITE in meaning to CANDID.", ["Evasive", "Frank", "Open", "Blunt"], "Candid = frank and open. Evasive (avoiding direct answers) is the opposite."),
    34: Q("Fill in the blank: Each of the boats ______ been checked by the Coast Guard before the patrol.", ["has", "have", "were", "are"], "'Each' takes a singular verb: has been checked."),
    37: Q("Choose the correct meaning of the idiom: To take the bull by the horns", ["To face a difficulty boldly", "To be very angry", "To take a risk for money", "To control an animal"], "It means dealing with a problem directly and courageously."),
    38: Q("Choose the one word for: Abnormal fear of water", ["Hydrophobia", "Claustrophobia", "Acrophobia", "Xenophobia"], "Hydro = water. Claustrophobia: closed spaces; acrophobia: heights; xenophobia: foreigners.")
  }
};

const SUBJ = {
  groupA: {
    1: {
      45: Q(`Arrange in chronological order:${S}1. St Francis Xavier arrives in Goa${S}2. Vasco da Gama reaches Calicut${S}3. The Goa Inquisition is established${S}4. Francisco de Almeida becomes the first Viceroy`, ["2 → 4 → 1 → 3", "4 → 2 → 1 → 3", "2 → 1 → 4 → 3", "2 → 4 → 3 → 1"], "Calicut 1498 → Almeida 1505 → Xavier 1542 → Inquisition 1560."),
      46: Q("Which of the following groups consists ONLY of talukas of the Novas Conquistas?", ["Pernem, Sattari, Quepem", "Bardez, Bicholim, Ponda", "Ponda, Salcete, Sanguem", "Tiswadi, Pernem, Canacona"], "Velhas Conquistas = Tiswadi, Bardez, Salcete. Novas Conquistas = Pernem, Bicholim, Sattari, Ponda, Sanguem, Quepem, Canacona."),
      47: Q(`Consider the following statements:${S}1. The 'Kristapurana' of Fr Thomas Stephens dates from 1616.${S}2. Garcia da Orta's 'Colóquios' was printed in Goa in 1563.${S}3. The Cuncolim revolt took place on 15 July 1583.${S}4. The decree banning Konkani (1684) was issued by the Marquis of Pombal.${S}Which of the statements are correct?`, ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: the 1684 decree was issued by the Count of Alvor. Pombal expelled the Jesuits in 1759."),
      50: Q(`Assertion (A): The Goa Inquisition lasted for more than two and a half centuries.${S}Reason (R): It was established in 1560 and finally abolished in 1812.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "1560 to 1812 is 252 years, which is exactly why A is true."),
      54: Q("The Jesuits were expelled from Goa in 1759 on the orders of —", ["The Marquis of Pombal", "The Count of Alvor", "The Marquis of Alorna", "Nuno da Cunha"], "Pombal, the Portuguese minister, expelled the Jesuits in 1759. Alvor banned Konkani (1684); Alorna took Tiracol (1746).")
    },
    2: {
      42: Q(`Arrange in chronological order:${S}1. Panjim declared the capital (Nova Goa)${S}2. Bernardo Peres da Silva becomes the first Goan-born Governor${S}3. Dipaji Rane's revolt at Nanuz fort${S}4. The Medical School is set up in Goa`, ["2 → 4 → 1 → 3", "4 → 2 → 1 → 3", "2 → 1 → 4 → 3", "2 → 4 → 3 → 1"], "1835 → 1842 → 1843 → 1852."),
      45: Q(`How many of the following statements are correct?${S}1. The Margao Massacre took place on 21 September 1890.${S}2. Mormugao harbour and the railway to the Deccan opened in 1888.${S}3. The British occupied Goa's forts from 1799 to 1813.${S}4. The Pinto Conspiracy (1787) was planned by the Pinto family of Candolim.`, ["All four", "Only one", "Only two", "Only three"], "All four statements are correct."),
      46: Q("Which of the following pairs is INCORRECTLY matched?", ["Vishwa Konkani Dis — 18 June", "Udentechem Sallok — first Konkani periodical, Pune, 1889", "Italian Bhurgo — first Tiatr, 1892", "Gazeta de Goa — first newspaper of Goa, 1821"], "Vishwa Konkani Dis is observed on 9 April. 18 June is Goa Revolution Day."),
      47: Q(`Assertion (A): Shenoi Goembab is called the father of modern Konkani literature.${S}Reason (R): He was born in Bicholim.`, ["Both A and R are true, but R is not the correct explanation of A", "Both A and R are true, and R is the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "Both facts are true, but his birthplace is not the reason for the title; his writing and work for Konkani are."),
      49: Q("Which two Konkani writers have received the Jnanpith Award?", ["Ravindra Kelekar and Damodar Mauzo", "Shenoi Goembab and Ravindra Kelekar", "Damodar Mauzo and Bakibab Borkar", "Bakibab Borkar and Ravindra Kelekar"], "Ravindra Kelekar (2006) and Damodar Mauzo (2021).")
    },
    3: {
      47: Q(`Arrange in chronological order:${S}1. Azad Gomantak Dal founded${S}2. Salazar's Colonial Act${S}3. Liberation of Dadra${S}4. Goa Congress Committee founded by T. B. Cunha`, ["4 → 2 → 1 → 3", "2 → 4 → 1 → 3", "4 → 1 → 2 → 3", "4 → 2 → 3 → 1"], "1928 → 1930 → 1947 → 1954."),
      48: Q(`Consider the following statements:${S}1. Dadra was liberated on 22 July 1954 by the United Front of Goans.${S}2. Silvassa was liberated on 2 August 1954 by the Azad Gomantak Dal.${S}3. The ICJ delivered its 'Right of Passage' judgment on 12 April 1960.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."),
      52: Q("The Goa Vimochan Sahayak Samiti was formed in 1955 at —", ["Pune", "Belagavi", "Bombay", "Margao"], "The GVSS, which organised the 1955 satyagrahas, was formed at Pune."),
      55: Q("Which of the following pairs is INCORRECTLY matched?", ["Karnail Singh Benipal — founder of the Azad Gomantak Dal", "Bala Raya Mapari — first martyr (Govt of Goa), 1955", "Dr Julião Menezes — Dr Lohia's host at Assolna", "Libia Lobo Sardesai — 'Voice of Freedom' radio"], "Karnail Singh Benipal, from Punjab, was martyred at Patradevi in 1955."),
      56: Q(`Assertion (A): 18 June is observed as Goa Revolution Day.${S}Reason (R): On 18 June 1946 Dr Ram Manohar Lohia defied the Portuguese ban and addressed a public meeting at Margao.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "The day commemorates Lohia's call for civil liberties at Margao on 18 June 1946.")
    },
    4: {
      46: Q("Who were the first Governor and the first Chief Minister of the State of Goa (1987)?", ["Gopal Singh and Pratapsingh Rane", "T. Sivasankar and Dayanand Bandodkar", "Gopal Singh and Shashikala Kakodkar", "K. P. Candeth and Pratapsingh Rane"], "T. Sivasankar and Bandodkar were the first Lt Governor and CM of the Union Territory (1962–63)."),
      47: Q(`Assertion (A): Portuguese rule over Goa lasted about 451 years.${S}Reason (R): Goa was conquered in 1510 and liberated in 1961.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "1961 − 1510 = 451 years."),
      48: Q(`Arrange in chronological order:${S}1. Goa Opinion Poll${S}2. Goa, Daman and Diu become a Union Territory (12th Amendment)${S}3. SS Sabarmati fired upon from Anjediv${S}4. Liberation of Goa`, ["3 → 4 → 2 → 1", "4 → 3 → 2 → 1", "3 → 2 → 4 → 1", "3 → 4 → 1 → 2"], "24 Nov 1961 → 19 Dec 1961 → 1962 → 16 Jan 1967."),
      49: Q(`How many of the following statements are correct?${S}1. T. Sivasankar was the first (civil) Lt Governor in 1962.${S}2. Dayanand Bandodkar became the first CM in 1963.${S}3. The anti-merger side won the Opinion Poll by 34,021 votes.${S}4. Goa University was set up in 1985 at Taleigao.`, ["All four", "Only one", "Only two", "Only three"], "All four statements are correct."),
      56: Q("Which of the following pairs is INCORRECTLY matched?", ["Churches and Convents of Goa — UNESCO World Heritage Site in 1961", "Konkani in the Eighth Schedule — 71st Amendment, 20 August 1992", "Statehood — 30 May 1987", "Official Language Act — 4 February 1987"], "The Churches and Convents became a World Heritage Site in 1986. 1961 is the year of liberation.")
    }
  },
  forest: {
    1: {
      41: Q(`Consider the following statements:${S}1. Goa is the smallest State of India by area.${S}2. Goa has 2 districts and 12 talukas.${S}3. Mormugao is the smallest taluka and Salcete the most populous.${S}4. The headquarters of North Goa district is Mapusa.${S}Which of the statements are correct?`, ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: the North Goa headquarters is Panaji."),
      42: Q("Which of the following pairs is INCORRECTLY matched?", ["Surla — smallest taluka of Goa", "Anmod Ghat — road to Belagavi via Mollem", "Chorla Ghat — road via Keri, Sattari", "Sonsogod — highest peak, Sattari"], "Surla is the highest village of Goa. Mormugao is the smallest taluka."),
      44: Q(`Assertion (A): The Zuari is the longest river in Goa.${S}Reason (R): The Zuari has the largest river basin in Goa.`, ["A is true, but R is false", "Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is false, but R is true"], "The Zuari is the longest river, but the largest basin (about 1,580 sq km) belongs to the Mandovi."),
      45: Q("Which of the following dam–taluka pairs is INCORRECTLY matched?", ["Salaulim — Ponda", "Anjunem — Sattari", "Amthane — Bicholim", "Chapoli — Canacona"], "Salaulim, Goa's largest dam, is in Sanguem taluka."),
      56: Q("Olive Ridley turtles nest on which of the following groups of Goan beaches?", ["Morjim, Agonda and Galgibag", "Calangute, Baga and Anjuna", "Morjim, Colva and Miramar", "Querim, Calangute and Polem"], "The turtle-nesting beaches are Morjim (Pernem), Agonda and Galgibag (Canacona).")
    },
    2: {
      43: Q(`Consider the following statements:${S}1. The Kushavati, Guleli and Uguem are tributaries of the Zuari.${S}2. The Valvanti, flowing past Sanquelim, is a tributary of the Mandovi.${S}3. The Galgibag is the southernmost river of Goa.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."),
      46: Q("Together, the Mandovi and the Zuari drain about what share of Goa's area?", ["69–70%", "40%", "50%", "85%"], "The two main rivers together drain about 69–70% of Goa."),
      50: Q("Which of the following pairs is INCORRECTLY matched?", ["Mayem Lake — Sattari taluka", "Nanda Lake — Ramsar site (2022)", "Dudhsagar — four-tiered, about 310 m", "Arvalem waterfall — Bicholim taluka"], "Mayem Lake is in Bicholim taluka."),
      53: Q(`Assertion (A): About 90% of Goa's rain falls between June and September.${S}Reason (R): During these months the moist South-West monsoon winds blow from the Arabian Sea onto the land.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "The South-West monsoon brings almost all of Goa's rain in these four months."),
      58: Q(`Consider the following statements about the Mhadei dispute:${S}1. The Mhadei Water Disputes Tribunal gave its award on 14 August 2018.${S}2. Goa was allocated 24 TMC of water.${S}3. Karnataka's diversion plans involve the Kalasa and Banduri streams.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct.")
    },
    3: {
      52: Q(`Arrange in chronological order:${S}1. Mollem declared a National Park${S}2. Nanda Lake becomes a Ramsar site${S}3. Bhagwan Mahaveer, Goa's first sanctuary, set up${S}4. Wildlife (Protection) Act enacted`, ["3 → 4 → 1 → 2", "4 → 3 → 1 → 2", "3 → 1 → 4 → 2", "3 → 4 → 2 → 1"], "1967 → 1972 → 1978 → 2022."),
      53: Q(`Consider the following statements:${S}1. As per ISFR 2023, about 61% of Goa's area is under forest.${S}2. In July 2023 the High Court ordered a tiger reserve to be notified covering the Mhadei area.${S}3. Cotigao Wildlife Sanctuary is in Canacona taluka.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."),
      55: Q("Which of the following pairs is INCORRECTLY matched?", ["Feni — GI tag in 2019", "Sorod — kharif paddy season", "Khazan — saline reclaimed fields", "Kulagar — garden plantations"], "Feni, Goa's first GI product, got the tag in 2009."),
      58: Q(`Assertion (A): Laterite is the commonest rock and soil of Goa's midland plateaus.${S}Reason (R): Laterite forms when heavy rain and high temperature leach away silica, leaving iron and aluminium oxides behind.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "Goa's hot, very wet climate leaches the rocks, producing the iron-rich red laterite that covers the plateaus."),
      59: Q("Which of the following gives Goa's three relief divisions in order from WEST to EAST?", ["Coastal plain → Midland plateau → Western Ghats", "Western Ghats → Midland plateau → Coastal plain", "Midland plateau → Coastal plain → Western Ghats", "Coastal plain → Western Ghats → Midland plateau"], "The sea is in the west and the Western Ghats form the eastern border.")
    },
    4: {
      53: Q(`Assertion (A): Goa has a tropical monsoon (Am) climate.${S}Reason (R): It is hot throughout the year and receives very heavy rain in one season.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "High temperatures all year plus a short, very wet season is what defines the tropical monsoon climate."),
      56: Q("Which of the following pairs is INCORRECTLY matched?", ["Mopa airport — inside INS Hansa", "Verna — largest industrial estate", "Zuarinagar — Zuari Agro Chemicals", "Dharbandora — Sanjivani sugar factory"], "Dabolim airport is inside the naval air station INS Hansa. Mopa is in Pernem."),
      58: Q(`How many of the following statements (Census 2011) are correct?${S}1. About 62.17% of Goa's population is urban.${S}2. Vasco da Gama is the largest city.${S}3. Salcete is the most populous taluka.${S}4. The population density is 394 per sq km.`, ["All four", "Only one", "Only two", "Only three"], "All four statements are correct."),
      59: Q(`Consider the following statements about Goa's islands:${S}1. There are more than 40 estuarine islands.${S}2. There are about 8 marine islands.${S}3. There are about 90 riverine islands.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three figures are correct."),
      60: Q(`Arrange in chronological order:${S}1. Atal Setu opened over the Mandovi${S}2. Goa Shipyard set up at Vasco${S}3. Mopa airport inaugurated${S}4. Kadamba Transport Corporation established`, ["2 → 4 → 1 → 3", "4 → 2 → 1 → 3", "2 → 1 → 4 → 3", "2 → 4 → 3 → 1"], "1957 → 1980 → 2019 → 2022.")
    }
  },
  pcdriver: {
    1: {
      42: Q("Which of the following pairs of MV Act sections is INCORRECTLY matched?", ["Section 66 — compulsory third-party insurance", "Section 3 — driving licence compulsory", "Section 4 — age limits for driving", "Section 39 — registration compulsory"], "Section 66 deals with permits. Compulsory third-party insurance is under Section 146."),
      43: Q(`Consider the following statements:${S}1. The MV Act, 1988 came into force on 1 July 1989.${S}2. The technical rules are in the Central Motor Vehicles Rules, 1989.${S}3. Documents shown through DigiLocker or mParivahan are legally valid.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."),
      47: Q("Which of the following number-plate pairs is INCORRECTLY matched?", ["Green plate, yellow letters — private electric vehicle", "Black plate, yellow letters — self-drive rental vehicle", "Blue plate — diplomatic vehicle", "White plate, black letters — private vehicle"], "A private EV has a green plate with WHITE letters; yellow letters on green mean a commercial EV."),
      49: Q("A person obtains a non-transport driving licence at the age of 42. For how long will it normally be valid?", ["10 years", "Till the age of 50", "5 years", "20 years"], "A licence obtained between 30 and 50 years of age is valid for 10 years."),
      55: Q(`Assertion (A): A learner cannot take the driving test on the day the learner's licence is issued.${S}Reason (R): The driving test can be taken only after 30 days from the issue of the learner's licence.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "The 30-day waiting period is the reason a learner must wait.")
    },
    2: {
      44: Q(`Consider the following statements (MV Act as amended in 2019):${S}1. Not wearing a seat belt: ₹1,000 (s.194B).${S}2. Driving while disqualified: ₹10,000 (s.182).${S}3. Repeat drunk driving: ₹15,000 and/or 2 years.${S}4. Driving without a licence: ₹500.${S}Which of the statements are correct?`, ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: driving without a licence attracts ₹5,000 (s.181)."),
      47: Q("Which of the following speed-limit pairs is INCORRECTLY matched?", ["Two-wheeler in a city — 80 km/h", "Car on an access-controlled expressway — 120 km/h", "Car on a four-lane highway — 100 km/h", "Car in a city — 70 km/h"], "The two-wheeler limit within city limits is 60 km/h."),
      48: Q("Which hand signal means 'I am going to turn left'?", ["Right arm extended and rotated anti-clockwise", "Left arm held straight out of the window", "Right arm extended, palm down, moved up and down", "Right arm raised vertically, palm forward"], "In India (right-hand drive) the driver signals a left turn by rotating the extended right arm anti-clockwise. Palm down, up and down = slowing down."),
      51: Q(`Assertion (A): A traffic policeman who breaks a traffic rule pays a higher penalty than an ordinary driver.${S}Reason (R): Section 210B makes an enforcing officer liable to twice the penalty for the offence.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "Section 210B doubles the penalty for those who enforce the Act."),
      59: Q(`Arrange in chronological order:${S}1. Enhanced penalties of the MV (Amendment) Act come into force${S}2. Red beacons on VIP vehicles abolished${S}3. Motor Vehicles Act, 1988 comes into force${S}4. High-security registration plates made mandatory for new vehicles`, ["3 → 2 → 4 → 1", "2 → 3 → 4 → 1", "3 → 4 → 2 → 1", "3 → 2 → 1 → 4"], "1 July 1989 → 1 May 2017 → April 2019 → 1 September 2019.")
    },
    3: {
      43: Q(`Consider the following statements about compensation:${S}1. No-fault liability for death is ₹5 lakh (s.164).${S}2. Compensation for death in a hit-and-run case is ₹2 lakh.${S}3. The Cashless Treatment Scheme 2025 covers up to ₹1.5 lakh for 7 days.${S}Which of the statements are correct?`, ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."),
      48: Q("Driving an uninsured vehicle (first offence) attracts which penalty, under which section?", ["₹2,000, Section 196", "₹5,000, Section 181", "₹1,000, Section 194B", "₹10,000, Section 194E"], "Uninsured vehicle: ₹2,000 (s.196). s.181 = no licence; s.194B = seat belt; s.194E = blocking an ambulance."),
      52: Q("Which of the following pairs is INCORRECTLY matched?", ["Section 164, MV Act — racing on public roads", "BNS Section 281 — rash driving on a public way", "BNS Section 106(1) — death by negligence, up to 5 years", "BNS Section 106(2) — hit-and-run, up to 10 years"], "Racing is under Section 189. Section 164 provides no-fault compensation (₹5 lakh for death)."),
      53: Q(`Assertion (A): A two-wheeler carrying a child below 4 years as pillion must not exceed 40 km/h.${S}Reason (R): A helmet is compulsory for every person above 4 years of age on a two-wheeler.`, ["Both A and R are true, but R is not the correct explanation of A", "Both A and R are true, and R is the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "Both are rules, but the helmet rule does not explain the 40 km/h limit for young children."),
      60: Q("Which of the following statements is NOT correct?", ["In adult CPR, 15 chest compressions are given for every 2 rescue breaths", "The first hour after a serious injury is called the golden hour", "112 is the national emergency response number", "A driver involved in an accident must report it to the police within 24 hours"], "The adult CPR ratio is 30 compressions : 2 breaths.")
    },
    4: {
      49: Q(`Consider the following statements:${S}1. The thermostat controls the flow of coolant to the radiator.${S}2. The alternator charges the battery.${S}3. Glow plugs help a diesel engine start in cold weather.${S}4. The catalytic converter is part of the cooling system.${S}Which of the statements are correct?`, ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: the catalytic converter is in the exhaust system."),
      54: Q("Which of the following symptom–cause pairs is INCORRECTLY matched?", ["Tyre worn on both edges — over-inflation", "Blue exhaust smoke — burning of engine oil", "Black smoke from a diesel vehicle — choked air filter / rich mixture", "Spongy brake pedal — air in the brake lines"], "Wear on both edges means under-inflation. Over-inflation wears the centre of the tread."),
      55: Q(`Assertion (A): Tyre pressure should be checked when the tyres are cold.${S}Reason (R): Air in a hot tyre expands and gives a falsely high reading.`, ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "Heat raises pressure, so a hot reading misleads; that is why tyres are checked cold."),
      57: Q("Which of the following pairs is correctly matched?", ["Camber, caster and toe — wheel alignment", "Wheel nuts — tightened one after another in a circle", "ABS — Automatic Brake System", "Hydraulic brakes — Boyle's law"], "Wheel nuts go in a criss-cross (star) pattern; ABS = Anti-lock Braking System; hydraulic brakes use Pascal's law."),
      60: Q(`Consider the following statements:${S}1. E20 petrol contains 20% ethanol.${S}2. Electric vehicles do not need engine-oil changes.${S}3. A red warning light on the dashboard means stop safely as soon as possible.${S}4. The blue high-beam indicator is a warning light.${S}Which of the statements are correct?`, ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: the blue high-beam indicator is only an information light.")
    }
  }
};

const dir = path.join(__dirname, "..", "questions");
let total = 0;
for (const track of ["groupA", "forest", "pcdriver"]) {
  for (let m = 1; m <= 4; m++) {
    const file = path.join(dir, `gssc_cbt2_${track}_mock${m}.js`);
    let src = fs.readFileSync(file, "utf8");
    const ctx = {}; new Function("ctx", src + ";ctx.q=questions;")(ctx);
    const reps = Object.assign({}, COMMON[m], SUBJ[track][m]);
    let n = 0;
    Object.keys(reps).map(Number).forEach((pos, j) => {
      const old = ctx.q[pos - 1], R = reps[pos];
      const letter = "ABCD"[(j * 3 + m + (j >> 2)) % 4]; // spread the correct answer over A–D
      const opts = R.o.slice(1); opts.splice("ABCD".indexOf(letter), 0, R.o[0]);
      const block = `    id: ${old.id}, section: ${JSON.stringify(old.section)},\n    text: ${JSON.stringify(R.q)},\n    options: ${JSON.stringify(opts.map((o, i) => "ABCD"[i] + ") " + o))},\n    answer: "${letter}",\n    explanation: ${JSON.stringify(R.e)},\n    level: "advanced"\n  }`;
      const re = new RegExp(`    id: ${old.id}, section:[\\s\\S]*?\\n  \\}`);
      if (!re.test(src)) throw new Error("not found " + file + " " + old.id);
      src = src.replace(re, () => block); n++;
    });
    fs.writeFileSync(file, src);
    const chk = {}; new Function("ctx", src + ";ctx.q=questions;")(chk);
    const adv = chk.q.filter(q => q.level === "advanced").length;
    if (chk.q.length !== 60 || adv !== 15) throw new Error(file + " count " + chk.q.length + " adv " + adv);
    total += n; console.log(path.basename(file), "advanced:", adv, "/ 60");
  }
}
console.log("replaced", total);
