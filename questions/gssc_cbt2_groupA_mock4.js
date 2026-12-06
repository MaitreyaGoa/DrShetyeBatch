// gssc_cbt2_groupA_mock4.js – Dr Shetye Academic Programme
// CBT 2 Group A Mock 4 · GSSC Advt. No. 2 of 2026 · CBT-II · Platoon Commander (Male) · Police Constable (Armed Police) · Assistant Superintendent (Male) · Warden (Male) · Matron (Female) · Lascar (Male) · Escort (Female)
// 60 Questions · 60 Marks · 75 Minutes · No negative marking · IDs 20821–20880
// Reasoning Q1–10 | Numerical Ability Q11–20 | English Q21–40 | History of Goa Q41–60 (RC Q21–25)

var RC_PASSAGES = {
  "passage_1": {
    title: "Passage",
    label: "Read the following passage carefully and answer Questions 21–25.",
    text: "India's long coastline was once regarded mainly as a frontier of trade and fishing, not of security. The attacks on Mumbai in 2008, in which the attackers arrived by sea, changed that perception sharply. The response since then has been to create layers of protection: the Navy watches the high seas, the Coast Guard patrols the waters closer to shore, and the coastal police of each state are responsible for the shallow waters and the landing points themselves.\n\nTechnology plays a part. Radar stations along the coast and automatic identification systems on vessels help authorities know who is moving at sea. But the sea is vast and small boats are many. The most valuable sensors are often human: fishermen who notice an unfamiliar boat, a vessel without the usual markings, or strangers who come ashore at an odd hour. Coastal security therefore depends on building trust with fishing communities and on making it easy for them to report what they see.\n\nA coastal police station that knows the local fishermen, holds regular meetings with them and acts promptly on their information will usually learn of trouble long before any radar can."
  }
};

var questions = [
  // ════════════════════════════════════════════════════════════
  // SECTION: Reasoning
  // ════════════════════════════════════════════════════════════
  {
    id: 20821, section: "Reasoning",
    text: "Find the next term in the series: 4, 18, 48, 100, 180, ?",
    options: ["A) 320", "B) 294", "C) 288", "D) 252"],
    answer: "B",
    explanation: "The terms are n³ − n² for n = 2 to 6, so the next is 7³ − 7² = 343 − 49 = 294."
  },
  {
    id: 20822, section: "Reasoning",
    text: "Find the next term in the series: 7, 10, 16, 28, 52, ?",
    options: ["A) 100","B) 96","C) 104","D) 76"],
    answer: "A",
    explanation: "Differences 3, 6, 12, 24 double each time; next difference 48: 52 + 48 = 100.",
    level: "advanced"
  },
  {
    id: 20823, section: "Reasoning",
    text: "If DUTY = 70 (the sum of the positions of its letters in the alphabet), what is PATROL?",
    options: ["A) 80","B) 84","C) 78","D) 82"],
    answer: "D",
    explanation: "P16 + A1 + T20 + R18 + O15 + L12 = 82. (Check: D4 + U21 + T20 + Y25 = 70.)",
    level: "advanced"
  },
  {
    id: 20824, section: "Reasoning",
    text: "If 'A # B' means A is the wife of B and 'A &amp; B' means A is the father of B, then in 'M # N &amp; O', how is M related to O?",
    options: ["A) Sister", "B) Daughter", "C) Mother", "D) Aunt"],
    answer: "C",
    explanation: "M is N's wife and N is O's father, so M is O's mother."
  },
  {
    id: 20825, section: "Reasoning",
    text: "Six boxes A, B, C, D, E and F are stacked one above another (position 1 is the bottom). B is at position 4. There are exactly two boxes between B and D. E is immediately above A. F is above C but below A. How many boxes are there between C and E?",
    options: ["A) 3", "B) 4", "C) 1", "D) 2"],
    answer: "A",
    explanation: "B = 4, so D = 1 (D cannot be at 7). A and E must be adjacent with C and F below A, so A = 5, E = 6, C = 2, F = 3. Between C (2) and E (6) lie F, B and A, which is 3 boxes."
  },
  {
    id: 20826, section: "Reasoning",
    text: "One evening, Ramesh and Suresh stand facing each other. Ramesh's shadow falls exactly to his right. Which direction is Suresh facing?",
    options: ["A) East", "B) West", "C) South", "D) North"],
    answer: "C",
    explanation: "In the evening the sun is in the West, so shadows fall East. If East is on Ramesh's right, he faces North, so Suresh, facing him, faces South."
  },
  {
    id: 20827, section: "Reasoning",
    text: "Statements: All lascars are swimmers. Some swimmers are divers. No diver is afraid of water.<br>Conclusions:<br>I. Some swimmers are not afraid of water.<br>II. Some lascars are divers.<br>III. All lascars being divers is a possibility.",
    options: ["A) All I, II and III follow", "B) Only I and III follow", "C) Only I follows", "D) Only I and II follow"],
    answer: "B",
    explanation: "The swimmers who are divers are not afraid of water, so I follows. II is not certain. III is possible, since nothing rules it out."
  },
  {
    id: 20828, section: "Reasoning",
    text: "Question: What is the code for 'safe' in a certain code language?<br>Statement I: 'safe and sound' is written as 'ta na ka'.<br>Statement II: 'sound sleep' is written as 'ka ri'.",
    options: ["A) Even both statements together are not sufficient", "B) Statement II alone is sufficient", "C) Both statements together are sufficient", "D) Statement I alone is sufficient"],
    answer: "A",
    explanation: "Together they show 'sound' = ka. But 'safe' and 'and' share 'ta' and 'na', which cannot be told apart."
  },
  {
    id: 20829, section: "Reasoning",
    text: "A clock shows 4:30. If the minute hand points towards North-East, in which direction does the hour hand point?",
    options: ["A) South", "B) East", "C) North-West", "D) North"],
    answer: "D",
    explanation: "At 4:30 the minute hand is 180° from the 12-mark and the hour hand 135°, so the hour hand is 45° anticlockwise of the minute hand. 45° anticlockwise from North-East is North."
  },
  {
    id: 20830, section: "Reasoning",
    text: "A man is facing North. He turns 135° clockwise and then 180° anticlockwise. Which direction is he facing now?",
    options: ["A) South-West","B) North-East","C) North-West","D) West"],
    answer: "C",
    explanation: "135° clockwise from North = South-East. Turning 180° from South-East gives North-West.",
    level: "advanced"
  },
  // ════════════════════════════════════════════════════════════
  // SECTION: Numerical Ability
  // ════════════════════════════════════════════════════════════
  {
    id: 20831, section: "Numerical Ability",
    text: "In an election between two candidates, a candidate who got 40% of the votes lost by 1,200 votes. How many votes were polled?",
    options: ["A) 6,000", "B) 5,000", "C) 4,800", "D) 3,000"],
    answer: "A",
    explanation: "The winner got 60%, so the margin is 20% = 1,200, giving 6,000 votes."
  },
  {
    id: 20832, section: "Numerical Ability",
    text: "By selling 33 metres of cloth, a merchant gains the selling price of 11 metres. What is his gain percentage?",
    options: ["A) 25%", "B) 50%", "C) 66⅔%", "D) 33⅓%"],
    answer: "B",
    explanation: "SP(33) − CP(33) = SP(11), so CP(33) = SP(22). Gain = 11/22 = 50%."
  },
  {
    id: 20833, section: "Numerical Ability",
    text: "A boat takes 3 hours more to go 36 km upstream than to come back downstream. If the stream flows at 3 km/h, what is the speed of the boat in still water?",
    options: ["A) 9 km/h", "B) 15 km/h", "C) 12 km/h", "D) 6 km/h"],
    answer: "A",
    explanation: "36/(b − 3) − 36/(b + 3) = 3 gives b² − 9 = 72, so b = 9. (Check: 36/6 − 36/12 = 3.)"
  },
  {
    id: 20834, section: "Numerical Ability",
    text: "A can do a work in 10 days and B in 15 days. They work on alternate days, A starting first. In how many days will the work be finished?",
    options: ["A) 6 days", "B) 13 days", "C) 11 days", "D) 12 days"],
    answer: "D",
    explanation: "Each 2-day cycle does 1/10 + 1/15 = 1/6. Six cycles (12 days) complete the work."
  },
  {
    id: 20835, section: "Numerical Ability",
    text: "The simple interest on a sum for 2 years is ₹800 and the compound interest for the same period at the same rate is ₹840. What is the rate of interest?",
    options: ["A) 5%", "B) 8%", "C) 10%", "D) 12%"],
    answer: "C",
    explanation: "One year's SI = 400. The extra 40 is interest on 400 for 1 year, so the rate = 40/400 = 10%."
  },
  {
    id: 20836, section: "Numerical Ability",
    text: "Three numbers are in the ratio 2 : 3 : 5 and the sum of their squares is 1,368. What is the largest number?",
    options: ["A) 35", "B) 20", "C) 25", "D) 30"],
    answer: "D",
    explanation: "4x² + 9x² + 25x² = 38x² = 1368, so x = 6 and the largest is 30."
  },
  {
    id: 20837, section: "Numerical Ability",
    text: "The average weight of A, B and C is 45 kg. The average of A and B is 40 kg and that of B and C is 43 kg. What is B's weight?",
    options: ["A) 28 kg", "B) 41 kg", "C) 31 kg", "D) 35 kg"],
    answer: "C",
    explanation: "A + B + C = 135, A + B = 80, B + C = 86. B = 80 + 86 − 135 = 31 kg."
  },
  {
    id: 20838, section: "Numerical Ability",
    text: "In what ratio must rice costing ₹42 per kg be mixed with rice costing ₹54 per kg so that the mixture is worth ₹46 per kg?",
    options: ["A) 1 : 2","B) 2 : 1","C) 3 : 2","D) 4 : 3"],
    answer: "B",
    explanation: "Alligation: (54 − 46) : (46 − 42) = 8 : 4 = 2 : 1.",
    level: "advanced"
  },
  {
    id: 20839, section: "Numerical Ability",
    text: "A can finish a work in 20 days. B is 25% more efficient than A. In how many days can they finish it working together?",
    options: ["A) 9 1/9 days","B) 8 8/9 days","C) 10 days","D) 8 1/3 days"],
    answer: "B",
    explanation: "B takes 20/1.25 = 16 days. 1/20 + 1/16 = 9/80 → 80/9 = 8 8/9 days.",
    level: "advanced"
  },
  {
    id: 20840, section: "Numerical Ability",
    text: "A card is drawn at random from a well-shuffled pack of 52 cards. What is the probability that it is a king or a heart?",
    options: ["A) 4/13", "B) 1/4", "C) 1/13", "D) 17/52"],
    answer: "A",
    explanation: "There are 4 kings and 13 hearts, with the king of hearts counted twice: 4 + 13 − 1 = 16. 16/52 = 4/13."
  },
  // ════════════════════════════════════════════════════════════
  // SECTION: English
  // ════════════════════════════════════════════════════════════
  {
    id: 20841, section: "English",
    passage: "passage_1",
    text: "Which of the following best expresses the main idea of the passage?",
    options: ["A) Fishermen should be stopped from going to sea", "B) Coastal security relies on layered agencies and, above all, on cooperation with fishing communities", "C) The Navy alone is responsible for coastal security", "D) Radar alone can secure the coastline"],
    answer: "B",
    explanation: "The passage describes the layers of protection and stresses that the most valuable sensors are human."
  },
  {
    id: 20842, section: "English",
    passage: "passage_1",
    text: "According to the passage, what changed the perception of India's coastline?",
    options: ["A) The growth of tourism", "B) The 2008 Mumbai attacks, in which attackers arrived by sea", "C) A dispute with a neighbouring country", "D) A cyclone that hit the coast"],
    answer: "B",
    explanation: "Stated in the first paragraph."
  },
  {
    id: 20843, section: "English",
    passage: "passage_1",
    text: "According to the passage, the coastal police are responsible for",
    options: ["A) the waters patrolled by the Coast Guard", "B) foreign ports", "C) the shallow waters and the landing points", "D) the high seas"],
    answer: "C",
    explanation: "Stated at the end of the first paragraph."
  },
  {
    id: 20844, section: "English",
    passage: "passage_1",
    text: "The statement 'The most valuable sensors are often human' means that",
    options: ["A) the observations of local people are a key source of information", "B) technology is useless at sea", "C) fishermen should be trained as radar operators", "D) radar is operated only by humans"],
    answer: "A",
    explanation: "Fishermen noticing unusual boats or people are the 'sensors'."
  },
  {
    id: 20845, section: "English",
    passage: "passage_1",
    text: "Which of the following can be inferred from the passage?",
    options: ["A) Coastal police stations need no contact with villagers", "B) Small boats are easy to track by radar", "C) Technology alone cannot guarantee coastal security", "D) Fishermen are a security threat"],
    answer: "C",
    explanation: "The sea is vast, small boats are many, and human information often comes first."
  },
  {
    id: 20846, section: "English",
    text: "Choose the word most similar in meaning to CIRCUMSPECT.",
    options: ["A) Cautious","B) Rash","C) Suspicious","D) Circular"],
    answer: "A",
    explanation: "Circumspect = careful, considering all risks.",
    level: "advanced"
  },
  {
    id: 20847, section: "English",
    text: "Choose the word most similar in meaning to VIGOUR.",
    options: ["A) Fear", "B) Energy", "C) Laziness", "D) Weakness"],
    answer: "B",
    explanation: "Vigour is physical or mental strength; energy."
  },
  {
    id: 20848, section: "English",
    text: "Choose the word most nearly OPPOSITE in meaning to CANDID.",
    options: ["A) Frank","B) Open","C) Blunt","D) Evasive"],
    answer: "D",
    explanation: "Candid = frank and open. Evasive (avoiding direct answers) is the opposite.",
    level: "advanced"
  },
  {
    id: 20849, section: "English",
    text: "Choose the word most nearly OPPOSITE in meaning to FEEBLE.",
    options: ["A) Strong", "B) Faint", "C) Weak", "D) Frail"],
    answer: "A",
    explanation: "Feeble means weak; its opposite is strong."
  },
  {
    id: 20850, section: "English",
    text: "Identify the part of the sentence that contains an error:<br>He swam (A) / more faster (B) / than (C) / the others. (D)",
    options: ["A) A", "B) B", "C) C", "D) D"],
    answer: "B",
    explanation: "Double comparative: use 'faster', not 'more faster'."
  },
  {
    id: 20851, section: "English",
    text: "Identify the part of the sentence that contains an error:<br>Neither the Coast Guard (A) / nor the police (B) / was informed (C) / about the boat. (D)",
    options: ["A) A", "B) B", "C) C", "D) D"],
    answer: "C",
    explanation: "With 'neither … nor', the verb agrees with the nearer subject, 'the police' (always plural): 'were informed'."
  },
  {
    id: 20852, section: "English",
    text: "Identify the part of the sentence that contains an error:<br>The fishermen (A) / have been warned (B) / not to venture (C) / in the sea today. (D)",
    options: ["A) A", "B) B", "C) C", "D) D"],
    answer: "D",
    explanation: "Movement takes 'into': 'not to venture into the sea'."
  },
  {
    id: 20853, section: "English",
    text: "Fill in the blank: The boat capsized ______ the coast of Canacona.",
    options: ["A) off", "B) at", "C) from", "D) of"],
    answer: "A",
    explanation: "'Off the coast' means at sea, near the shore."
  },
  {
    id: 20854, section: "English",
    text: "Fill in the blank: Each of the boats ______ been checked by the Coast Guard before the patrol.",
    options: ["A) have","B) were","C) has","D) are"],
    answer: "C",
    explanation: "'Each' takes a singular verb: has been checked.",
    level: "advanced"
  },
  {
    id: 20855, section: "English",
    text: "Fill in the blank: If the patrol ______ earlier, the smugglers would have been caught.",
    options: ["A) had arrived", "B) would arrive", "C) has arrived", "D) arrived"],
    answer: "A",
    explanation: "Third conditional: 'If + had + V3, would have + V3'."
  },
  {
    id: 20856, section: "English",
    text: "Choose the correct meaning of the idiom: To be all at sea",
    options: ["A) To be on a voyage", "B) To be in the Navy", "C) To be completely confused", "D) To be very happy"],
    answer: "C",
    explanation: "To be all at sea is to be confused and uncertain."
  },
  {
    id: 20857, section: "English",
    text: "Choose the correct meaning of the idiom: To take the bull by the horns",
    options: ["A) To be very angry","B) To take a risk for money","C) To face a difficulty boldly","D) To control an animal"],
    answer: "C",
    explanation: "It means dealing with a problem directly and courageously.",
    level: "advanced"
  },
  {
    id: 20858, section: "English",
    text: "Choose the one word for: Abnormal fear of water",
    options: ["A) Claustrophobia","B) Hydrophobia","C) Acrophobia","D) Xenophobia"],
    answer: "B",
    explanation: "Hydro = water. Claustrophobia: closed spaces; acrophobia: heights; xenophobia: foreigners.",
    level: "advanced"
  },
  {
    id: 20859, section: "English",
    text: "Choose the correct passive form of: The Coast Guard had rescued the fishermen.",
    options: ["A) The fishermen had been rescued by the Coast Guard.", "B) The fishermen have been rescued by the Coast Guard.", "C) The fishermen were rescued by the Coast Guard.", "D) The fishermen had rescued by the Coast Guard."],
    answer: "A",
    explanation: "Past perfect active becomes 'had been + V3'."
  },
  {
    id: 20860, section: "English",
    text: "Choose the correct indirect speech: He said, \"We must report the boat at once.\"",
    options: ["A) He told that they had to report the boat at once.", "B) He said that we must report the boat at once.", "C) He said that they must have reported the boat.", "D) He said that they had to report the boat at once."],
    answer: "D",
    explanation: "'Must' (obligation) usually becomes 'had to', and 'we' becomes 'they'."
  },
  // ════════════════════════════════════════════════════════════
  // SECTION: History of Goa
  // ════════════════════════════════════════════════════════════
  {
    id: 20861, section: "History of Goa",
    text: "Cabo de Rama fort in Canacona is traditionally linked by legend with",
    options: ["A) St. Francis Xavier", "B) Chhatrapati Shivaji", "C) the Kadamba king Jayakeshi", "D) Lord Rama, who is said to have stayed there during his exile"],
    answer: "D",
    explanation: "The headland and fort take their name from the legend that Rama stayed there during his exile."
  },
  {
    id: 20862, section: "History of Goa",
    text: "The name 'Reis Magos' (of the fort and church in Bardez) refers to",
    options: ["A) the royal navy", "B) the King of Portugal", "C) the Three Kings (the Magi)", "D) the three rivers"],
    answer: "C",
    explanation: "Reis Magos is Portuguese for the 'Three Wise Kings', the Magi of the Nativity story."
  },
  {
    id: 20863, section: "History of Goa",
    text: "The Basilica of Bom Jesus at Old Goa is regarded as a fine example of which architectural style?",
    options: ["A) Indo-Saracenic", "B) Gothic", "C) Dravidian", "D) Baroque"],
    answer: "D",
    explanation: "The Basilica, completed in 1605, is one of the best examples of Baroque architecture in India."
  },
  {
    id: 20864, section: "History of Goa",
    text: "The Chapel of St. Catherine at Old Goa was originally built on the orders of Afonso de Albuquerque to commemorate",
    options: ["A) his entry into Goa on St. Catherine's Day, 1510", "B) the death of King Manuel I", "C) the arrival of St. Francis Xavier", "D) the end of the Inquisition"],
    answer: "A",
    explanation: "Albuquerque retook Goa on St. Catherine's feast day (25 November 1510) and had a chapel built on the spot."
  },
  {
    id: 20865, section: "History of Goa",
    text: "Which of the following were the main causes of the decline of Old Goa as a city?",
    options: ["A) The shift of trade to Diu", "B) A Maratha conquest of the city", "C) An earthquake and a tsunami", "D) Repeated epidemics and the silting of the Mandovi"],
    answer: "D",
    explanation: "Cholera and malaria epidemics, together with the silting of the river, led the administration to move towards Panaji."
  },
  {
    id: 20866, section: "History of Goa",
    text: "Who were the first Governor and the first Chief Minister of the State of Goa (1987)?",
    options: ["A) Gopal Singh and Pratapsingh Rane","B) T. Sivasankar and Dayanand Bandodkar","C) Gopal Singh and Shashikala Kakodkar","D) K. P. Candeth and Pratapsingh Rane"],
    answer: "A",
    explanation: "T. Sivasankar and Bandodkar were the first Lt Governor and CM of the Union Territory (1962–63).",
    level: "advanced"
  },
  {
    id: 20867, section: "History of Goa",
    text: "Assertion (A): Portuguese rule over Goa lasted about 451 years.<br>Reason (R): Goa was conquered in 1510 and liberated in 1961.",
    options: ["A) Both A and R are true, but R is not the correct explanation of A","B) A is true, but R is false","C) A is false, but R is true","D) Both A and R are true, and R is the correct explanation of A"],
    answer: "D",
    explanation: "1961 − 1510 = 451 years.",
    level: "advanced"
  },
  {
    id: 20868, section: "History of Goa",
    text: "Arrange in chronological order:<br>1. Goa Opinion Poll<br>2. Goa, Daman and Diu become a Union Territory (12th Amendment)<br>3. SS Sabarmati fired upon from Anjediv<br>4. Liberation of Goa",
    options: ["A) 4 → 3 → 2 → 1","B) 3 → 2 → 4 → 1","C) 3 → 4 → 1 → 2","D) 3 → 4 → 2 → 1"],
    answer: "D",
    explanation: "24 Nov 1961 → 19 Dec 1961 → 1962 → 16 Jan 1967.",
    level: "advanced"
  },
  {
    id: 20869, section: "History of Goa",
    text: "How many of the following statements are correct?<br>1. T. Sivasankar was the first (civil) Lt Governor in 1962.<br>2. Dayanand Bandodkar became the first CM in 1963.<br>3. The anti-merger side won the Opinion Poll by 34,021 votes.<br>4. Goa University was set up in 1985 at Taleigao.",
    options: ["A) Only one","B) Only two","C) All four","D) Only three"],
    answer: "C",
    explanation: "All four statements are correct.",
    level: "advanced"
  },
  {
    id: 20870, section: "History of Goa",
    text: "Statehood for Goa in 1987, with Daman and Diu remaining a Union Territory, was granted under the",
    options: ["A) Government of Union Territories Act, 1963", "B) Goa, Daman and Diu Reorganisation Act, 1987", "C) Goa Official Language Act, 1987", "D) States Reorganisation Act, 1956"],
    answer: "B",
    explanation: "The Reorganisation Act, 1987 created the State of Goa and the separate UT of Daman and Diu."
  },
  {
    id: 20871, section: "History of Goa",
    text: "The mass satyagraha of 15 August 1955, in which volunteers from all over India marched into Goa, was organised under the banner of the",
    options: ["A) United Goans Party", "B) Azad Gomantak Dal", "C) Goa Vimochan Sahayak Samiti", "D) Goa Congress Committee"],
    answer: "C",
    explanation: "The Goa Vimochan Sahayak Samiti coordinated the 1955 satyagraha. The Azad Gomantak Dal followed armed methods."
  },
  {
    id: 20872, section: "History of Goa",
    text: "The ancient rock-cut caves at Rivona in Sanguem taluka are believed to have been associated with",
    options: ["A) the Adil Shahi army", "B) Buddhist monks", "C) Maratha soldiers", "D) Portuguese missionaries"],
    answer: "B",
    explanation: "The Rivona caves (also called Pandava caves) are thought to be early Buddhist monastic caves."
  },
  {
    id: 20873, section: "History of Goa",
    text: "The rock-cut caves at Lamgao, near Bicholim, are believed to be",
    options: ["A) Portuguese gunpowder stores", "B) colonial mining tunnels", "C) Maratha prisons", "D) early Buddhist caves"],
    answer: "D",
    explanation: "The Lamgao caves near Bicholim are among Goa's early rock-cut caves, generally linked with Buddhist monks."
  },
  {
    id: 20874, section: "History of Goa",
    text: "The Shri Ramnath temple at Ramnathi and the Shri Mahalakshmi temple at Bandora are both located in which taluka?",
    options: ["A) Salcete", "B) Pernem", "C) Bicholim", "D) Ponda"],
    answer: "D",
    explanation: "Ponda taluka (Antruz Mahal) has many of Goa's major temples, including Ramnath, Mahalakshmi, Nagesh, Mangueshi and Shantadurga."
  },
  {
    id: 20875, section: "History of Goa",
    text: "'O Heraldo', which became one of the earliest daily newspapers in Goa, was founded in",
    options: ["A) 1821", "B) 1961", "C) 1900", "D) 1843"],
    answer: "C",
    explanation: "O Heraldo was founded in 1900. It was originally in Portuguese and later moved to English."
  },
  {
    id: 20876, section: "History of Goa",
    text: "Which of the following pairs is INCORRECTLY matched?",
    options: ["A) Konkani in the Eighth Schedule — 71st Amendment, 20 August 1992","B) Churches and Convents of Goa — UNESCO World Heritage Site in 1961","C) Statehood — 30 May 1987","D) Official Language Act — 4 February 1987"],
    answer: "B",
    explanation: "The Churches and Convents became a World Heritage Site in 1986. 1961 is the year of liberation.",
    level: "advanced"
  },
  {
    id: 20877, section: "History of Goa",
    text: "Which of the following talukas was NOT part of the Portuguese 'Velhas Conquistas' (Old Conquests)?",
    options: ["A) Salcete", "B) Ponda", "C) Bardez", "D) Tiswadi"],
    answer: "B",
    explanation: "The Old Conquests were Tiswadi, Bardez, Salcete and Mormugao. Ponda was added in the 18th century as part of the New Conquests."
  },
  {
    id: 20878, section: "History of Goa",
    text: "Arrange the following events in chronological order:<br>1. Construction of the Chapel of St. Catherine<br>2. Viceroy moves his residence to Panaji<br>3. Founding of 'O Heraldo'<br>4. The 1955 mass satyagraha",
    options: ["A) 1 → 2 → 4 → 3", "B) 1 → 3 → 2 → 4", "C) 1 → 2 → 3 → 4", "D) 2 → 1 → 3 → 4"],
    answer: "C",
    explanation: "Chapel of St. Catherine (1510), Viceroy to Panaji (1759), O Heraldo (1900), satyagraha (1955)."
  },
  {
    id: 20879, section: "History of Goa",
    text: "Consider the following statements:<br>I. Opinion Poll Day (16 January) is observed in Goa as 'Asmitai Dis'.<br>II. Goa's Liberation Day is 19 December.<br>III. Goa became a state in 1961.<br>Which of the statements given above is/are correct?",
    options: ["A) I and III only", "B) I, II and III", "C) I and II only", "D) II and III only"],
    answer: "C",
    explanation: "I and II are correct. III is wrong: Goa was liberated in 1961 and became a state in 1987."
  },
  {
    id: 20880, section: "History of Goa",
    text: "The Archbishop of Goa and Daman also holds the honorary title of",
    options: ["A) Primate of Portugal", "B) Bishop of Lisbon", "C) Cardinal of Asia", "D) Patriarch of the East Indies"],
    answer: "D",
    explanation: "Since 1886 the Archbishop of Goa and Daman has held the title of Patriarch of the East Indies."
  }
];
