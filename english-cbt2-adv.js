/* english-cbt2-adv.js — ADVANCED questions for "English in 10 Days" (about 1 in 4 questions).
   For each day: 5 advanced questions are added at the end of Practice, 3 at the end of the Test.
   Each question: {q, o: [correct, …wrong], e, adv: 1}. Load after english-cbt2-data.js. */
(function () {
  var E = window.ENG10; if (!E) return;
  var A = {
    1: { p: [
      { q: "Choose the correct option: The committee ___ divided in their opinions about the new rule.", o: ["were", "was", "is", "has been"], e: "A collective noun takes a plural verb when its members act as individuals (here, they hold different opinions)." },
      { q: "Choose the correct option: He gave me ___ advice that saved my job.", o: ["a piece of", "an", "many", "a few"], e: "'Advice' is uncountable: say 'a piece of advice', never 'an advice' or 'many advices'." },
      { q: "Choose the correct articles: ___ Ganga is ___ holiest river of India.", o: ["The, the", "A, the", "The, a", "No article, the"], e: "Names of rivers take 'the', and a superlative ('holiest') also takes 'the'." },
      { q: "Choose the correct determiner: There is ___ hope of his recovery; the doctors have given up.", o: ["little", "a little", "the little", "few"], e: "'Little' means hardly any (negative sense). 'A little' would mean some hope. 'Few' is for countable nouns." },
      { q: "Identify the part of speech of the word in capitals: He ran FAST to catch the bus.", o: ["Adverb", "Adjective", "Noun", "Verb"], e: "'Fast' tells us how he ran, so it modifies the verb: an adverb. (In 'a fast train' it would be an adjective.)" }
    ], t: [
      { q: "Choose the correct option: The furniture in these rooms ___ been polished.", o: ["has", "have", "are", "were"], e: "'Furniture' is an uncountable noun and takes a singular verb." },
      { q: "Choose the correct articles: She is ___ honest officer and ___ asset to the department.", o: ["an, an", "a, an", "an, a", "a, a"], e: "'Honest' begins with a vowel sound (silent h) and 'asset' with a vowel: 'an' in both places." },
      { q: "Choose the correct option: ___ of the two candidates was selected, as both failed the test.", o: ["Neither", "None", "Either", "Both"], e: "For two persons in a negative sense use 'neither'. 'None' is for more than two." }
    ] },
    2: { p: [
      { q: "Choose the correct option: By the time the police arrived, the thieves ___.", o: ["had escaped", "escaped", "have escaped", "were escaping"], e: "Of two past actions, the earlier one takes the past perfect: had escaped." },
      { q: "Choose the correct option: By next March, he ___ in this office for ten years.", o: ["will have been working", "will work", "is working", "has been working"], e: "'By + future time' with a duration ('for ten years') needs the future perfect continuous." },
      { q: "Choose the correct option: The news ___ not as bad as we feared.", o: ["was", "were", "are", "have been"], e: "'News' looks plural but is singular." },
      { q: "Choose the correct option: Bread and butter ___ his usual breakfast.", o: ["is", "are", "were", "have been"], e: "Two nouns that together form one idea (one dish) take a singular verb." },
      { q: "Choose the correct option: If it ___ tomorrow, the parade will be cancelled.", o: ["rains", "will rain", "would rain", "rained"], e: "First conditional: 'if' + simple present, main clause 'will' + verb. Never 'will' in the if-clause." }
    ], t: [
      { q: "Choose the correct option: Each of the constables and officers ___ given a medal.", o: ["was", "were", "have been", "are"], e: "'Each' is singular and takes a singular verb, whatever follows 'of'." },
      { q: "Choose the correct option: I wish I ___ the answer yesterday.", o: ["had known", "knew", "know", "have known"], e: "A wish about the past takes the past perfect." },
      { q: "Choose the correct option: Not only the students but also the teacher ___ late today.", o: ["is", "are", "were", "have been"], e: "With 'not only … but also', the verb agrees with the nearer subject, 'the teacher' (singular, present)." }
    ] },
    3: { p: [
      { q: "Choose the correct preposition: The thief was charged ___ theft.", o: ["with", "of", "for", "about"], e: "We say 'charged with' an offence (but 'accused of')." },
      { q: "Choose the correct preposition: He is senior ___ me by three years.", o: ["to", "than", "from", "over"], e: "Senior, junior, superior, inferior and prior take 'to', not 'than'." },
      { q: "Choose the correct option: Hardly had he reached the station ___ the train left.", o: ["when", "than", "then", "that"], e: "'Hardly' and 'scarcely' pair with 'when'. 'No sooner' pairs with 'than'." },
      { q: "Choose the correct conjunction: He works hard ___ he may pass the exam.", o: ["so that", "lest", "unless", "until"], e: "'So that' shows purpose and is followed by may/might/can/could." },
      { q: "Choose the correct conjunction: Walk carefully ___ you should slip on the wet floor.", o: ["lest", "unless", "so that", "until"], e: "'Lest' means 'for fear that' and is followed by 'should'. It is already negative, so no 'not'." }
    ], t: [
      { q: "Choose the correct preposition: The officer was accused ___ negligence.", o: ["of", "with", "for", "on"], e: "Accused of; charged with." },
      { q: "Choose the correct option: No sooner did the bell ring ___ the students ran out.", o: ["than", "when", "then", "that"], e: "'No sooner' is always followed by 'than'." },
      { q: "Choose the correct preposition: She has been absent ___ duty since Monday.", o: ["from", "of", "in", "at"], e: "We say 'absent from' work, duty or school." }
    ] },
    4: { p: [
      { q: "Choose the correct passive form: Who wrote this letter?", o: ["By whom was this letter written?", "Who was this letter written?", "By whom this letter was written?", "Who has written this letter by?"], e: "'Who' becomes 'By whom', and the question keeps question order: 'was this letter written'." },
      { q: "Choose the correct passive form: Shut the door.", o: ["Let the door be shut.", "The door is shut.", "The door be shut.", "Let the door shut."], e: "An order in the passive: Let + object + be + past participle." },
      { q: "Choose the correct passive form: The police are interrogating the suspects.", o: ["The suspects are being interrogated by the police.", "The suspects are interrogated by the police.", "The suspects have been interrogated by the police.", "The suspects were being interrogated by the police."], e: "Present continuous → is/are + being + past participle." },
      { q: "Choose the correct active form: The thief was caught by the villagers.", o: ["The villagers caught the thief.", "The villagers had caught the thief.", "The villagers have caught the thief.", "The villagers were catching the thief."], e: "'Was caught' is simple past passive, so the active is simple past: caught." },
      { q: "Choose the correct passive form: They will have completed the bridge by June.", o: ["The bridge will have been completed by them by June.", "The bridge will be completed by them by June.", "The bridge would have been completed by June.", "The bridge will have completed by June."], e: "Future perfect → will have been + past participle." }
    ], t: [
      { q: "Choose the correct passive form: People say that he is honest.", o: ["He is said to be honest.", "He was said honest.", "It is said him honest.", "He is said being honest."], e: "'People say that he is…' → 'He is said to be…' (or 'It is said that he is honest')." },
      { q: "Choose the correct passive form: One should keep one's promises.", o: ["Promises should be kept.", "Promises should keep.", "One's promises are kept.", "Promises must have been kept."], e: "Modal passive: should + be + past participle. The vague agent 'one' is dropped." },
      { q: "Choose the correct passive form: Did he invite you to the party?", o: ["Were you invited by him to the party?", "Was you invited by him to the party?", "Had you been invited by him to the party?", "Were you being invited by him to the party?"], e: "Simple past question → Was/Were + subject + past participle. 'You' takes 'were'." }
    ] },
    5: { p: [
      { q: "Choose the correct indirect speech: He said, \"I have been working here since 2020.\"", o: ["He said that he had been working there since 2020.", "He said that he has been working here since 2020.", "He said that he was working there since 2020.", "He said that I had been working there since 2020."], e: "Present perfect continuous → past perfect continuous; 'here' → 'there'; 'I' → 'he'." },
      { q: "Choose the correct indirect speech: The officer said to the constable, \"Do not leave your post.\"", o: ["The officer ordered the constable not to leave his post.", "The officer told the constable do not leave his post.", "The officer ordered the constable to not leaving his post.", "The officer said the constable that he should not leave your post."], e: "A negative order: ordered/told + not to + verb; 'your' → 'his'." },
      { q: "Choose the correct indirect speech: She said, \"Alas! I have lost my purse.\"", o: ["She exclaimed with sorrow that she had lost her purse.", "She said alas that she has lost her purse.", "She exclaimed that alas she had lost her purse.", "She exclaimed with joy that she had lost her purse."], e: "'Alas' shows sorrow: 'exclaimed with sorrow'. The interjection is dropped; present perfect → past perfect." },
      { q: "Choose the correct indirect speech: He said to me, \"Where are you going tomorrow?\"", o: ["He asked me where I was going the next day.", "He asked me where was I going the next day.", "He asked me where I am going tomorrow.", "He said to me where I was going the next day."], e: "A question becomes a statement (subject before verb); 'tomorrow' → 'the next day'." },
      { q: "Choose the correct indirect speech: The teacher said, \"Let us begin the lesson.\"", o: ["The teacher proposed that they should begin the lesson.", "The teacher said let us begin the lesson.", "The teacher ordered to begin the lesson.", "The teacher proposed that let them begin the lesson."], e: "'Let us' (a proposal) → proposed/suggested that + they/we + should + verb." }
    ], t: [
      { q: "Choose the correct indirect speech: He said, \"May God bless you, my son.\"", o: ["He prayed that God might bless his son.", "He said that God may bless you, my son.", "He wished that God blessed his son.", "He prayed God bless his son."], e: "A prayer or wish → prayed/wished that …; 'may' → 'might'; 'my son' becomes the object." },
      { q: "Choose the correct indirect speech: She said, \"I must finish this report today.\"", o: ["She said that she had to finish that report that day.", "She said that she must finish this report today.", "She said that she has to finish that report today.", "She said that she had to finish this report today."], e: "'Must' (obligation) → 'had to'; 'this' → 'that'; 'today' → 'that day'." },
      { q: "Choose the correct indirect speech: The guard said, \"Will you show me your pass?\"", o: ["The guard asked if I would show him my pass.", "The guard asked will I show him my pass.", "The guard asked if I will show him my pass.", "The guard said if I would show him my pass."], e: "Yes/no question → asked if/whether; 'will' → 'would'; statement word order." }
    ] },
    6: { p: [
      { q: "Find the part with an error: (A) One of the most / (B) important thing / (C) in life is honesty. / (D) No error", o: ["B", "A", "C", "D"], e: "'One of the' is followed by a plural noun: one of the most important things." },
      { q: "Find the part with an error: (A) The Superintendent, together with / (B) his deputies, / (C) were present at the parade. / (D) No error", o: ["C", "A", "B", "D"], e: "'Together with', 'along with' and 'as well as' do not change the subject. The subject is 'The Superintendent' → was present." },
      { q: "Find the part with an error: (A) He is one of those officers / (B) who has / (C) never taken a bribe. / (D) No error", o: ["B", "A", "C", "D"], e: "'Who' refers to 'officers' (plural), so the verb is 'have'." },
      { q: "Improve the bracketed part: He has been ill (since three days).", o: ["for three days", "from three days", "before three days", "No improvement"], e: "Use 'for' with a period of time and 'since' with a point of time (since Monday)." },
      { q: "Find the part with an error: (A) I look forward / (B) to meet you / (C) at the training camp. / (D) No error", o: ["B", "A", "C", "D"], e: "In 'look forward to', 'to' is a preposition, so it takes the -ing form: to meeting you." }
    ], t: [
      { q: "Find the part with an error: (A) Unless you do not / (B) work hard, / (C) you will not pass. / (D) No error", o: ["A", "B", "C", "D"], e: "'Unless' already means 'if not'. Remove 'do not': Unless you work hard…" },
      { q: "Improve the bracketed part: The guard (did not knew) the visitor.", o: ["did not know", "had not knew", "not knew", "No improvement"], e: "After 'did', use the base form of the verb: did not know." },
      { q: "Find the part with an error: (A) Each of the three / (B) suspects have / (C) been questioned. / (D) No error", o: ["B", "A", "C", "D"], e: "'Each' takes a singular verb: each of the suspects has been questioned." }
    ] },
    7: { p: [
      { q: "Choose the word most similar in meaning to GREGARIOUS.", o: ["Sociable", "Greedy", "Gloomy", "Gracious"], e: "Gregarious = fond of company, sociable." },
      { q: "Choose the word opposite in meaning to FRUGAL.", o: ["Extravagant", "Thrifty", "Careful", "Simple"], e: "Frugal = careful with money. Its opposite is extravagant (wasteful). 'Thrifty' is a synonym." },
      { q: "One word for: a person who does not believe in the existence of God.", o: ["Atheist", "Theist", "Agnostic", "Pagan"], e: "Atheist = denies God's existence. An agnostic says it cannot be known; a theist believes." },
      { q: "Choose the correctly spelt word.", o: ["Accommodate", "Acommodate", "Accomodate", "Acomodate"], e: "Double c and double m: a-cc-o-mm-odate." },
      { q: "One word for: a speech delivered without preparation.", o: ["Extempore", "Soliloquy", "Monologue", "Rhetoric"], e: "Extempore = spoken without preparation. A soliloquy is speaking one's thoughts aloud alone." }
    ], t: [
      { q: "Choose the word most similar in meaning to ABATE.", o: ["Lessen", "Increase", "Abandon", "Hasten"], e: "Abate = become less intense (the storm abated)." },
      { q: "Choose the word opposite in meaning to ADVERSITY.", o: ["Prosperity", "Misfortune", "Hardship", "Calamity"], e: "Adversity = misfortune; its opposite is prosperity. The other options are synonyms." },
      { q: "Choose the correctly spelt word.", o: ["Surveillance", "Survelliance", "Surveilance", "Survaillance"], e: "Sur-veil-lance: 'veil' with double l after it." }
    ] },
    8: { p: [
      { q: "Choose the correct meaning of the idiom: To show the white feather", o: ["To show cowardice", "To surrender honourably", "To show off", "To make peace"], e: "To show the white feather = to behave like a coward." },
      { q: "Choose the meaning of the phrasal verb in capitals: The meeting was CALLED OFF due to rain.", o: ["Cancelled", "Postponed", "Announced", "Started"], e: "Call off = cancel. (Put off = postpone.)" },
      { q: "Choose the meaning of the phrasal verb in capitals: The new constable soon TOOK TO the job.", o: ["Began to like", "Started to dislike", "Left", "Imitated"], e: "Take to = begin to like something. (Take after = resemble.)" },
      { q: "Choose the correct meaning of the idiom: A wild goose chase", o: ["A futile search", "A hunting trip", "A clever plan", "A rapid escape"], e: "A wild goose chase = a useless search for something that cannot be found." },
      { q: "Fill in the blank: The investigating officer will look ___ the complaint carefully.", o: ["into", "after", "for", "up"], e: "Look into = investigate. Look after = take care of; look up = search in a book or list." }
    ], t: [
      { q: "Choose the correct meaning of the idiom: To be at daggers drawn", o: ["To be bitter enemies", "To be ready for war", "To be very brave", "To be in a hurry"], e: "At daggers drawn = in bitter conflict with each other." },
      { q: "Fill in the blank: Please put ___ the fire before you leave the camp.", o: ["out", "off", "up", "down"], e: "Put out = extinguish. Put off = postpone; put up = stay or erect." },
      { q: "Choose the correct meaning of the idiom: To have an axe to grind", o: ["To have a selfish motive", "To have a lot of work", "To be very angry", "To be a woodcutter"], e: "To have an axe to grind = to have a private, selfish reason for doing something." }
    ] },
    9: { p: [
      { q: "Rearrange: P: The officer rushed to the spot with his team. Q: A call came in about a fire at the market. R: Within an hour the fire was under control. S: On reaching there, he called the fire tenders.", o: ["QPSR", "QSPR", "PQSR", "QPRS"], e: "Call (Q) → officer rushes (P) → 'on reaching there' he calls tenders (S) → fire controlled (R)." },
      { q: "Rearrange: P: Its lighthouse, added in 1864, once guided ships. Q: It was built by the Portuguese in 1612. R: Fort Aguada stands at the mouth of the Mandovi. S: Today, it is one of Goa's most visited monuments.", o: ["RQPS", "RPQS", "QRPS", "RQSP"], e: "R names the fort, so it opens; Q and P use 'It/Its' for it; 'Today' (S) closes the story." },
      { q: "Fill in the blank: The suspect's alibi was so ___ that the investigators soon found holes in it.", o: ["flimsy", "sturdy", "credible", "genuine"], e: "'Found holes in it' tells us the alibi was weak: flimsy." },
      { q: "Fill in the blank: The new rules are meant to ___ accidents, not to punish drivers.", o: ["prevent", "provoke", "promote", "predict"], e: "Rules aim to stop accidents from happening: prevent." },
      { q: "Arrange the parts to form a sentence: P: to the police station / Q: the lost wallet / R: an honest boy / S: returned", o: ["RSQP", "RQSP", "SRQP", "RSPQ"], e: "Subject (R) + verb (S) + object (Q) + place (P): An honest boy returned the lost wallet to the police station." }
    ], t: [
      { q: "Rearrange: P: As a result, many fields were flooded. Q: Heavy rain lashed Goa for three days. R: The government announced compensation for the farmers. S: The rivers rose above the danger mark.", o: ["QSPR", "QPSR", "SQPR", "QSRP"], e: "Cause (Q) → rivers rise (S) → 'as a result' fields flood (P) → compensation (R)." },
      { q: "Fill in the blank: Despite the ___ weather, the rescue team reached the island.", o: ["inclement", "pleasant", "clement", "calm"], e: "'Despite' shows contrast, so the weather was bad: inclement (stormy)." },
      { q: "Arrange the parts to form a sentence: P: was awarded / Q: for his courage / R: the brave lascar / S: a medal", o: ["RPSQ", "RSPQ", "PRSQ", "RPQS"], e: "The brave lascar (R) was awarded (P) a medal (S) for his courage (Q)." }
    ] },
    10: { p: [
      { q: "Read: 'The constable could have ignored the crying child at the bus stand; his shift had ended an hour ago. Instead, he waited until her parents were found.'\nWhat does this tell us about the constable?", o: ["He was dutiful beyond his working hours", "He was paid overtime", "He was the child's relative", "He had nothing else to do"], e: "His shift had ended, yet he stayed: he cared about duty beyond his hours. Nothing is said about pay or relation." },
      { q: "Read: 'Tourism brings money to Goa, but it also brings garbage, traffic and rising prices. The challenge is to keep the first while controlling the rest.'\nThe writer's attitude to tourism is —", o: ["balanced", "hostile", "indifferent", "enthusiastic without reservation"], e: "The writer sees both benefits and problems and wants to keep one and control the other: a balanced view." },
      { q: "Read: 'Mangroves are often dismissed as useless swamps. Yet they shelter fish, protect the coast from storms and store large amounts of carbon.'\nThe word 'dismissed' here means —", o: ["regarded as unimportant", "sent away from a job", "allowed to leave", "forgotten completely"], e: "'Dismissed as useless' = treated as not worth attention. Context decides the meaning." },
      { q: "Read: 'Rules alone do not make roads safe. A driver who respects the rules only when a policeman is watching is not a safe driver.'\nWhich statement best expresses the writer's view?", o: ["Road safety depends on drivers' attitude, not only on rules", "More policemen should be posted on roads", "Rules about driving should be abolished", "Policemen are responsible for accidents"], e: "The writer says rules are not enough without the right attitude. Nothing is said about more police or abolishing rules." },
      { q: "Read: 'The old fort had survived cannon fire and storms for three centuries. It could not, however, survive neglect.'\nWhat can be inferred?", o: ["Lack of care damaged the fort more than war or weather", "Cannon fire destroyed the fort", "The fort was recently built", "Storms are the main danger to forts"], e: "'However' contrasts the threats it survived with the one it did not: neglect." }
    ], t: [
      { q: "Read: 'Ravi had studied for months, but on the day of the exam his hands trembled and his mind went blank.'\nRavi's problem was most likely —", o: ["exam anxiety", "lack of preparation", "illness", "poor eyesight"], e: "He had prepared for months; trembling hands and a blank mind point to anxiety." },
      { q: "Read: 'A good leader takes a little more than his share of the blame and a little less than his share of the credit.'\nThe statement suggests that a good leader is —", o: ["humble and responsible", "proud and ambitious", "careless about results", "afraid of mistakes"], e: "Accepting more blame (responsible) and less credit (humble)." },
      { q: "Read: 'Water that is wasted today is water borrowed from tomorrow.'\nThe tone of the sentence is —", o: ["cautionary", "humorous", "sarcastic", "celebratory"], e: "It warns against wasting water: a cautionary tone." }
    ] }
  };
  E.days.forEach(function (d, i) {
    var a = A[i + 1]; if (!a) return;
    a.p.forEach(function (q) { q.adv = 1; d.practice.push(q); });
    a.t.forEach(function (q) { q.adv = 1; d.test.push(q); });
  });
})();
