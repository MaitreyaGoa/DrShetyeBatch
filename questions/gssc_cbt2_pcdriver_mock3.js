// gssc_cbt2_pcdriver_mock3.js – Dr Shetye Academic Programme
// CBT 2 PC Driver Mock 3 · GSSC Advt. No. 2 of 2026 · CBT-II · Police Constable Driver (Grade-III)
// 60 Questions · 60 Marks · 75 Minutes · No negative marking · IDs 21001–21060
// Reasoning Q1–10 | Numerical Ability Q11–20 | English Q21–40 | Traffic Rules & Vehicle Maintenance Q41–60 (RC Q21–25)

var RC_PASSAGES = {
  "passage_1": {
    title: "Passage",
    label: "Read the following passage carefully and answer Questions 21–25.",
    text: "When a road accident occurs, the minutes that follow often decide whether a victim lives or dies. Severe bleeding, a blocked airway or a head injury can become fatal if treatment is delayed. Yet for years many bystanders hesitated to help, fearing that they would be dragged into police inquiries, made to wait at hospitals or even blamed for the accident. Drivers involved in a collision sometimes fled the scene, worried about an angry crowd, leaving the injured with no help at all.\n\nThe law has tried to change this. A person who helps an accident victim in good faith is now protected from harassment and need not disclose his identity if he does not wish to. Hospitals cannot refuse to treat an injured person or demand payment before giving emergency care. A driver, meanwhile, has a clear legal duty: to secure medical attention for the injured and to report the accident to the police.\n\nLaws, however, work only when people know about them. Many citizens still do not realise that they are protected. Spreading this awareness is a responsibility shared by the police, schools and the media, and it can save more lives than any single piece of equipment."
  }
};

var questions = [
  // ════════════════════════════════════════════════════════════
  // SECTION: Reasoning
  // ════════════════════════════════════════════════════════════
  {
    id: 21001, section: "Reasoning",
    text: "Find the next term in the series: 2, 10, 30, 68, 130, ?",
    options: ["A) 226", "B) 222", "C) 216", "D) 210"],
    answer: "B",
    explanation: "The terms are n³ + n for n = 1 to 5, so the next is 6³ + 6 = 222."
  },
  {
    id: 21002, section: "Reasoning",
    text: "Find the missing term: B2, E5, J10, Q17, ?",
    options: ["A) Y25","B) X24","C) Z25","D) Z26"],
    answer: "D",
    explanation: "Numbers are n² + 1 (2, 5, 10, 17, 26) and the letter is at that position: 26 = Z.",
    level: "advanced"
  },
  {
    id: 21003, section: "Reasoning",
    text: "If JEEP is coded as 16-5-5-10 (alphabet positions written in reverse order), how will TAXI be coded?",
    options: ["A) 9-1-24-20", "B) 9-24-20-1", "C) 9-24-1-20", "D) 20-1-24-9"],
    answer: "C",
    explanation: "TAXI = 20-1-24-9. Written in reverse order: 9-24-1-20."
  },
  {
    id: 21004, section: "Reasoning",
    text: "A is the brother of B. C is the father of A. D is the brother of E. E is the daughter of B. How is D related to C?",
    options: ["A) Son","B) Nephew","C) Grandson","D) Grandfather"],
    answer: "C",
    explanation: "B is C's child; E is B's daughter, so E is C's granddaughter and her brother D is C's grandson.",
    level: "advanced"
  },
  {
    id: 21005, section: "Reasoning",
    text: "Six vehicles (a truck, bus, car, jeep, van and bike) are parked in slots 1 to 6 in a row. The truck is at one end. The bus is two slots to the right of the car. The jeep is immediately to the right of the bus. The bike is in slot 3. The van is not next to the car. Which vehicle is in slot 6?",
    options: ["A) Bus", "B) Van", "C) Jeep", "D) Truck"],
    answer: "B",
    explanation: "The car cannot be in slot 1 (that would put the bus in slot 3, where the bike is), so car = 2, bus = 4, jeep = 5. Slot 1 is next to the car, so the van takes slot 6 and the truck slot 1."
  },
  {
    id: 21006, section: "Reasoning",
    text: "A car travels 10 km South, turns West and travels 10 km, turns North and travels 20 km, then turns East and travels 10 km. Where is it now with respect to its starting point?",
    options: ["A) At the starting point", "B) 10 km South", "C) 20 km North", "D) 10 km North"],
    answer: "D",
    explanation: "(0,−10) → (−10,−10) → (−10,10) → (0,10). It is 10 km North of the start."
  },
  {
    id: 21007, section: "Reasoning",
    text: "Statements: All trucks are heavy vehicles. Some heavy vehicles are tankers. No tanker is a bus.<br>Conclusions:<br>I. Some heavy vehicles are not buses.<br>II. Some trucks are tankers.<br>III. No truck is a bus.",
    options: ["A) Only I and III follow", "B) Only I and II follow", "C) All follow", "D) Only I follows"],
    answer: "D",
    explanation: "The heavy vehicles that are tankers cannot be buses, so I follows. II and III are possible but not certain."
  },
  {
    id: 21008, section: "Reasoning",
    text: "If J ≤ K &lt; L = M &gt; N ≥ O, which conclusions definitely follow?<br>I. L &gt; J<br>II. M &gt; O",
    options: ["A) Only II follows", "B) Both I and II follow", "C) Neither follows", "D) Only I follows"],
    answer: "B",
    explanation: "J ≤ K &lt; L gives L &gt; J. M &gt; N ≥ O gives M &gt; O."
  },
  {
    id: 21009, section: "Reasoning",
    text: "In a certain code, RIVER is written as SKYIW. How will GUARD be written in that code?",
    options: ["A) HWDUI","B) HWDVI","C) HVDVI","D) IWDVJ"],
    answer: "B",
    explanation: "Letters are moved +1, +2, +3, +4, +5: G→H, U→W, A→D, R→V, D→I.",
    level: "advanced"
  },
  {
    id: 21010, section: "Reasoning",
    text: "In the sequence below, how many 7s are immediately preceded by 3 and immediately followed by 5?<br>3 7 5 2 3 7 5 7 3 7 4 3 7 5",
    options: ["A) 3", "B) 2", "C) 4", "D) 5"],
    answer: "A",
    explanation: "The pattern '3 7 5' appears at the beginning, in the middle (3 7 5) and at the end, which is 3 times."
  },
  // ════════════════════════════════════════════════════════════
  // SECTION: Numerical Ability
  // ════════════════════════════════════════════════════════════
  {
    id: 21011, section: "Numerical Ability",
    text: "A car covers 400 km in 8 hours. If its speed is increased by 10 km/h, how much time will be saved on the same journey?",
    options: ["A) 40 min", "B) 1 h 30 min", "C) 1 h", "D) 1 h 20 min"],
    answer: "D",
    explanation: "The speed was 50 km/h and becomes 60 km/h. The time falls from 8 h to 6 h 40 min, saving 1 h 20 min."
  },
  {
    id: 21012, section: "Numerical Ability",
    text: "Bus fares are increased by 25% and, as a result, the number of passengers falls by 20%. What is the effect on revenue?",
    options: ["A) Increases by 25%", "B) Increases by 5%", "C) Decreases by 5%", "D) No change"],
    answer: "D",
    explanation: "1.25 × 0.80 = 1.00, so revenue is unchanged."
  },
  {
    id: 21013, section: "Numerical Ability",
    text: "Two cars start at 9 a.m. from towns 400 km apart and drive towards each other at 45 km/h and 55 km/h. At what time will they meet?",
    options: ["A) 2 p.m.", "B) 1:30 p.m.", "C) 1 p.m.", "D) 12 noon"],
    answer: "C",
    explanation: "Closing speed = 100 km/h, so they meet after 4 hours, at 1 p.m."
  },
  {
    id: 21014, section: "Numerical Ability",
    text: "A truck runs 5 km on 1 litre of diesel, and diesel costs ₹90 per litre. What is the fuel cost of a 350 km trip?",
    options: ["A) ₹6,000", "B) ₹7,000", "C) ₹6,300", "D) ₹5,400"],
    answer: "C",
    explanation: "Diesel needed = 70 litres, and 70 × 90 = ₹6,300."
  },
  {
    id: 21015, section: "Numerical Ability",
    text: "A vehicle covers equal thirds of a journey at 20 km/h, 30 km/h and 60 km/h. What is its average speed for the whole journey?",
    options: ["A) 30 km/h", "B) 35 km/h", "C) 40 km/h", "D) 36.7 km/h"],
    answer: "A",
    explanation: "Average speed = 3/(1/20 + 1/30 + 1/60) = 3/(6/60) = 30 km/h."
  },
  {
    id: 21016, section: "Numerical Ability",
    text: "A 300 m long train crosses a pole in 15 seconds. How long will it take to cross a bridge 450 m long?",
    options: ["A) 30 seconds", "B) 45 seconds", "C) 22.5 seconds", "D) 37.5 seconds"],
    answer: "D",
    explanation: "Speed = 20 m/s. To cross the bridge it covers 750 m: 750/20 = 37.5 s."
  },
  {
    id: 21017, section: "Numerical Ability",
    text: "The average of 11 results is 50. The average of the first six is 49 and that of the last six is 52. What is the sixth result?",
    options: ["A) 56","B) 54","C) 52","D) 58"],
    answer: "A",
    explanation: "6 × 49 + 6 × 52 − 11 × 50 = 294 + 312 − 550 = 56.",
    level: "advanced"
  },
  {
    id: 21018, section: "Numerical Ability",
    text: "A train crosses a 200 m long platform in 25 seconds and a pole in 15 seconds. What is the length of the train?",
    options: ["A) 300 m","B) 250 m","C) 350 m","D) 200 m"],
    answer: "A",
    explanation: "L/15 = (L + 200)/25 → 25L = 15L + 3000 → L = 300 m.",
    level: "advanced"
  },
  {
    id: 21019, section: "Numerical Ability",
    text: "Driving at 80% of his usual speed, a driver reaches his destination 30 minutes late. What is his usual travel time?",
    options: ["A) 3 hours", "B) 2 hours", "C) 2.5 hours", "D) 1.5 hours"],
    answer: "B",
    explanation: "At 4/5 of the speed, the time is 5/4 of usual. The extra 1/4 of the usual time is 30 min, so the usual time is 2 hours."
  },
  {
    id: 21020, section: "Numerical Ability",
    text: "The speeds of two vehicles are in the ratio 5 : 4. The first covers 300 km in 6 hours. How far does the second travel in 5 hours?",
    options: ["A) 180 km", "B) 250 km", "C) 200 km", "D) 240 km"],
    answer: "C",
    explanation: "First = 50 km/h, so second = 40 km/h, and 40 × 5 = 200 km."
  },
  // ════════════════════════════════════════════════════════════
  // SECTION: English
  // ════════════════════════════════════════════════════════════
  {
    id: 21021, section: "English",
    passage: "passage_1",
    text: "Which of the following best states the main idea of the passage?",
    options: ["A) Prompt help saves accident victims, and the law protects helpers and sets duties, but awareness is essential", "B) Bystanders should never help accident victims", "C) Drivers should flee from angry crowds", "D) Hospitals are responsible for all road accidents"],
    answer: "A",
    explanation: "The passage covers why help is delayed, how the law responds, and the need for awareness."
  },
  {
    id: 21022, section: "English",
    passage: "passage_1",
    text: "Why, according to the passage, did many bystanders hesitate to help accident victims?",
    options: ["A) They feared harassment, police inquiries or blame", "B) They were not allowed to touch victims", "C) They did not know first aid", "D) Hospitals were too far away"],
    answer: "A",
    explanation: "Stated in the first paragraph."
  },
  {
    id: 21023, section: "English",
    passage: "passage_1",
    text: "According to the passage, what is the legal duty of a driver involved in an accident?",
    options: ["A) To pay compensation on the spot", "B) To wait for the insurance company", "C) To secure medical attention for the injured and report the accident to the police", "D) To leave the scene immediately"],
    answer: "C",
    explanation: "Stated in the second paragraph."
  },
  {
    id: 21024, section: "English",
    passage: "passage_1",
    text: "What does the passage say about hospitals?",
    options: ["A) They can refuse to treat accident victims", "B) They cannot refuse emergency treatment or demand payment first", "C) They must report every helper's identity", "D) They treat only insured persons"],
    answer: "B",
    explanation: "Stated in the second paragraph."
  },
  {
    id: 21025, section: "English",
    passage: "passage_1",
    text: "The phrase 'in good faith', as used in the passage, means",
    options: ["A) for a reward", "B) on the orders of the police", "C) with a written guarantee", "D) with honest intentions"],
    answer: "D",
    explanation: "Acting in good faith means acting honestly, without any wrong motive."
  },
  {
    id: 21026, section: "English",
    text: "Choose the word most similar in meaning to EPHEMERAL.",
    options: ["A) Eternal","B) Ethereal","C) Essential","D) Short-lived"],
    answer: "D",
    explanation: "Ephemeral = lasting a very short time.",
    level: "advanced"
  },
  {
    id: 21027, section: "English",
    text: "Choose the word most similar in meaning to PROMPT.",
    options: ["A) Late", "B) Slow", "C) Quick", "D) Careless"],
    answer: "C",
    explanation: "Prompt means done without delay."
  },
  {
    id: 21028, section: "English",
    text: "Choose the word most nearly OPPOSITE in meaning to MAGNANIMOUS.",
    options: ["A) Generous","B) Noble","C) Petty","D) Liberal"],
    answer: "C",
    explanation: "Magnanimous = generous and forgiving. Petty (mean-minded) is the opposite.",
    level: "advanced"
  },
  {
    id: 21029, section: "English",
    text: "Choose the word most nearly OPPOSITE in meaning to ARRIVAL.",
    options: ["A) Approach", "B) Entry", "C) Landing", "D) Departure"],
    answer: "D",
    explanation: "The opposite of arrival is departure."
  },
  {
    id: 21030, section: "English",
    text: "Identify the part of the sentence that contains an error:<br>The injured was (A) / taken to (B) / the hospital (C) / immediately. (D)",
    options: ["A) A", "B) B", "C) C", "D) D"],
    answer: "A",
    explanation: "'The injured' (meaning injured people) is plural: 'The injured were taken'."
  },
  {
    id: 21031, section: "English",
    text: "Identify the part of the sentence that contains an error:<br>He drove (A) / very fastly (B) / on the highway (C) / last night. (D)",
    options: ["A) A", "B) B", "C) C", "D) D"],
    answer: "B",
    explanation: "'Fast' is both adjective and adverb; 'fastly' is not a word."
  },
  {
    id: 21032, section: "English",
    text: "Identify the part of the sentence that contains an error:<br>The driver, along with (A) / the conductor, (B) / have been (C) / suspended. (D)",
    options: ["A) A", "B) B", "C) C", "D) D"],
    answer: "C",
    explanation: "With 'along with', the verb agrees with the first subject: 'has been suspended'."
  },
  {
    id: 21033, section: "English",
    text: "Fill in the blank: The bus was overloaded ______ passengers.",
    options: ["A) of", "B) from", "C) by", "D) with"],
    answer: "D",
    explanation: "'Overloaded with' is the correct collocation."
  },
  {
    id: 21034, section: "English",
    text: "Fill in the blank: It is high time the authorities ______ strict action against offenders.",
    options: ["A) take","B) took","C) will take","D) have taken"],
    answer: "B",
    explanation: "'It is high time' is followed by the past tense: took.",
    level: "advanced"
  },
  {
    id: 21035, section: "English",
    text: "Fill in the blank: The truck driver was arrested ______ the spot.",
    options: ["A) in", "B) over", "C) on", "D) at"],
    answer: "C",
    explanation: "'On the spot' means immediately, at the scene."
  },
  {
    id: 21036, section: "English",
    text: "Choose the correct meaning of the idiom: To hit the road",
    options: ["A) To have an accident", "B) To repair a road", "C) To stop driving", "D) To set out on a journey"],
    answer: "D",
    explanation: "To hit the road means to start a journey."
  },
  {
    id: 21037, section: "English",
    text: "Choose the correct meaning of the idiom: A Herculean task",
    options: ["A) A task done by many people","B) A task needing enormous effort","C) An easy task","D) An ancient custom"],
    answer: "B",
    explanation: "From Hercules and his twelve labours: a very hard job.",
    level: "advanced"
  },
  {
    id: 21038, section: "English",
    text: "Choose the one word for: The practice of having more than one wife at a time",
    options: ["A) Polygamy","B) Polyandry","C) Monogamy","D) Misogamy"],
    answer: "A",
    explanation: "Polygamy = more than one wife. Polyandry = more than one husband.",
    level: "advanced"
  },
  {
    id: 21039, section: "English",
    text: "Choose the correct passive form of: The police will check all vehicles.",
    options: ["A) All vehicles will checked by the police.", "B) All vehicles will be checked by the police.", "C) All vehicles are checked by the police.", "D) All vehicles would be checked by the police."],
    answer: "B",
    explanation: "Future simple active becomes 'will be + V3'."
  },
  {
    id: 21040, section: "English",
    text: "Choose the correct indirect speech: The officer said to the driver, \"Show me your licence.\"",
    options: ["A) The officer ordered the driver that show him his licence.", "B) The officer asked the driver if he shows his licence.", "C) The officer said to the driver to show me your licence.", "D) The officer ordered the driver to show him his licence."],
    answer: "D",
    explanation: "A command becomes 'ordered/told + object + to + verb', with pronouns changed."
  },
  // ════════════════════════════════════════════════════════════
  // SECTION: Traffic Rules & Vehicle Maintenance
  // ════════════════════════════════════════════════════════════
  {
    id: 21041, section: "Traffic Rules & Vehicle Maintenance",
    text: "Under Section 129 of the Motor Vehicles Act, the requirement to wear a protective helmet does NOT apply to",
    options: ["A) a Sikh wearing a turban", "B) a person riding in a village", "C) a person riding below 40 km/h", "D) a pillion rider"],
    answer: "A",
    explanation: "Section 129 exempts a person of the Sikh faith wearing a turban."
  },
  {
    id: 21042, section: "Traffic Rules & Vehicle Maintenance",
    text: "When asked by a police officer in uniform, a driver is legally bound to produce",
    options: ["A) a character certificate", "B) only his Aadhaar card", "C) his driving licence and the vehicle's documents", "D) his bank passbook"],
    answer: "C",
    explanation: "Section 130 requires the driver to produce his licence, and the registration and other certificates, on demand."
  },
  {
    id: 21043, section: "Traffic Rules & Vehicle Maintenance",
    text: "Consider the following statements about compensation:<br>1. No-fault liability for death is ₹5 lakh (s.164).<br>2. Compensation for death in a hit-and-run case is ₹2 lakh.<br>3. The Cashless Treatment Scheme 2025 covers up to ₹1.5 lakh for 7 days.<br>Which of the statements are correct?",
    options: ["A) 1 and 2 only","B) 2 and 3 only","C) 1 and 3 only","D) 1, 2 and 3"],
    answer: "D",
    explanation: "All three statements are correct.",
    level: "advanced"
  },
  {
    id: 21044, section: "Traffic Rules & Vehicle Maintenance",
    text: "Under the amended MV Act, the penalty for driving a vehicle without registration (first offence) can be a fine of up to",
    options: ["A) ₹100", "B) ₹50,000", "C) ₹5,000", "D) ₹500"],
    answer: "C",
    explanation: "Section 192 provides a fine of up to ₹5,000 for a first offence."
  },
  {
    id: 21045, section: "Traffic Rules & Vehicle Maintenance",
    text: "Under the amended MV Act (2019), the penalty for overloading a goods vehicle is",
    options: ["A) ₹20,000 plus ₹2,000 per extra tonne", "B) ₹1,000 per extra tonne only", "C) ₹5,000 flat", "D) ₹500 only"],
    answer: "A",
    explanation: "Section 194 provides ₹20,000 plus ₹2,000 for each extra tonne, and the excess load must be removed."
  },
  {
    id: 21046, section: "Traffic Rules & Vehicle Maintenance",
    text: "Under the amended MV Act, carrying passengers beyond the permitted seating capacity attracts a fine of",
    options: ["A) ₹2,000 per extra passenger", "B) ₹200 per extra passenger", "C) ₹50 per extra passenger", "D) ₹10,000 flat"],
    answer: "B",
    explanation: "Section 194A provides ₹200 for each excess passenger."
  },
  {
    id: 21047, section: "Traffic Rules & Vehicle Maintenance",
    text: "Under the amended MV Act, using the horn needlessly or in a 'Silence Zone' (first offence) attracts a fine of",
    options: ["A) ₹10,000", "B) ₹1,000", "C) ₹100", "D) ₹25,000"],
    answer: "B",
    explanation: "Section 194F provides ₹1,000 for a first offence and ₹2,000 for a repeat offence."
  },
  {
    id: 21048, section: "Traffic Rules & Vehicle Maintenance",
    text: "Driving an uninsured vehicle (first offence) attracts which penalty, under which section?",
    options: ["A) ₹5,000, Section 181","B) ₹1,000, Section 194B","C) ₹2,000, Section 196","D) ₹10,000, Section 194E"],
    answer: "C",
    explanation: "Uninsured vehicle: ₹2,000 (s.196). s.181 = no licence; s.194B = seat belt; s.194E = blocking an ambulance.",
    level: "advanced"
  },
  {
    id: 21049, section: "Traffic Rules & Vehicle Maintenance",
    text: "At an uncontrolled road junction (with no signals or police), a driver should normally give way to",
    options: ["A) the faster vehicle", "B) the bigger vehicle", "C) traffic approaching from the right", "D) traffic approaching from the left"],
    answer: "C",
    explanation: "Under the Rules of the Road, give way to traffic from the right at uncontrolled intersections."
  },
  {
    id: 21050, section: "Traffic Rules & Vehicle Maintenance",
    text: "While entering a roundabout, a driver should give way to",
    options: ["A) no one; entering vehicles have priority", "B) vehicles waiting to enter", "C) pedestrians only", "D) vehicles already on the roundabout"],
    answer: "D",
    explanation: "Traffic already circulating on the roundabout has the right of way."
  },
  {
    id: 21051, section: "Traffic Rules & Vehicle Maintenance",
    text: "In India, what colour scheme is used on the number plates of commercial (transport) vehicles?",
    options: ["A) Black letters on a white background", "B) Black letters on a yellow background", "C) Yellow letters on a black background", "D) White letters on a green background"],
    answer: "B",
    explanation: "Commercial vehicles have yellow plates with black letters. Private vehicles have white plates with black letters."
  },
  {
    id: 21052, section: "Traffic Rules & Vehicle Maintenance",
    text: "Which of the following pairs is INCORRECTLY matched?",
    options: ["A) BNS Section 281 — rash driving on a public way","B) BNS Section 106(1) — death by negligence, up to 5 years","C) Section 164, MV Act — racing on public roads","D) BNS Section 106(2) — hit-and-run, up to 10 years"],
    answer: "C",
    explanation: "Racing is under Section 189. Section 164 provides no-fault compensation (₹5 lakh for death).",
    level: "advanced"
  },
  {
    id: 21053, section: "Traffic Rules & Vehicle Maintenance",
    text: "Assertion (A): A two-wheeler carrying a child below 4 years as pillion must not exceed 40 km/h.<br>Reason (R): A helmet is compulsory for every person above 4 years of age on a two-wheeler.",
    options: ["A) Both A and R are true, and R is the correct explanation of A","B) Both A and R are true, but R is not the correct explanation of A","C) A is true, but R is false","D) A is false, but R is true"],
    answer: "B",
    explanation: "Both are rules, but the helmet rule does not explain the 40 km/h limit for young children.",
    level: "advanced"
  },
  {
    id: 21054, section: "Traffic Rules & Vehicle Maintenance",
    text: "In a driving licence, the category 'MCWG' stands for",
    options: ["A) Medium Commercial Weight Goods", "B) Motor Car With Goods", "C) Motor Cycle With Gear", "D) Motor Cycle Without Gear"],
    answer: "C",
    explanation: "MCWG = Motor Cycle With Gear. MCWOG is without gear and LMV is Light Motor Vehicle."
  },
  {
    id: 21055, section: "Traffic Rules & Vehicle Maintenance",
    text: "On a tyre marked '195/65 R15', the number 15 indicates",
    options: ["A) the tyre width in mm", "B) the maximum speed", "C) the rim diameter in inches", "D) the aspect ratio"],
    answer: "C",
    explanation: "195 is the width in mm, 65 the aspect ratio (sidewall height as a % of width), R means radial, and 15 is the rim diameter in inches."
  },
  {
    id: 21056, section: "Traffic Rules & Vehicle Maintenance",
    text: "If a vehicle keeps pulling to one side while driving on a straight, level road, the most likely cause is",
    options: ["A) a weak battery", "B) incorrect wheel alignment or unequal tyre pressure", "C) low engine oil", "D) a dirty air filter"],
    answer: "B",
    explanation: "Misalignment or unequal pressure makes the vehicle drift to one side."
  },
  {
    id: 21057, section: "Traffic Rules & Vehicle Maintenance",
    text: "If the engine speed rises when the accelerator is pressed but the vehicle does not gain speed, the likely fault is",
    options: ["A) a slipping clutch", "B) a punctured tyre", "C) worn brake pads", "D) a discharged battery"],
    answer: "A",
    explanation: "A slipping clutch fails to transmit full engine power to the wheels."
  },
  {
    id: 21058, section: "Traffic Rules & Vehicle Maintenance",
    text: "When removing a vehicle battery, which terminal should be disconnected first?",
    options: ["A) The positive (+) terminal", "B) Both together", "C) Either, it does not matter", "D) The negative (−) terminal"],
    answer: "D",
    explanation: "Removing the negative (earth) terminal first avoids a short circuit if the spanner touches the body."
  },
  {
    id: 21059, section: "Traffic Rules & Vehicle Maintenance",
    text: "'Aquaplaning' (hydroplaning) occurs when",
    options: ["A) the windscreen gets fogged", "B) the radiator runs out of water", "C) a vehicle is washed in a river", "D) a layer of water builds up between the tyres and the road, causing loss of grip"],
    answer: "D",
    explanation: "At speed on wet roads, tyres can ride on a film of water and lose steering and braking control."
  },
  {
    id: 21060, section: "Traffic Rules & Vehicle Maintenance",
    text: "Which of the following statements is NOT correct?",
    options: ["A) In adult CPR, 15 chest compressions are given for every 2 rescue breaths","B) The first hour after a serious injury is called the golden hour","C) 112 is the national emergency response number","D) A driver involved in an accident must report it to the police within 24 hours"],
    answer: "A",
    explanation: "The adult CPR ratio is 30 compressions : 2 breaths.",
    level: "advanced"
  }
];
