// tet_ctet_p1_m1_kon.js – Dr Shetye Academic Programme · ExcelBicholim
// CTET Paper I Mock 1 (Konkani) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 30901–31050
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "c1_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–39.", text: "When the first rain falls on the dry earth of Goa in June, a smell rises from the ground that almost everyone recognises and loves. Scientists have a name for it: petrichor. For a long time people wondered what caused it. We now know that during dry weather, some plants release oils that collect on rocks and soil. At the same time, tiny bacteria living in the soil produce a substance called geosmin. When raindrops hit the ground, they trap little bubbles of air that burst and throw these substances into the air as a fine mist. That is the smell we breathe in.\nHuman beings are remarkably sensitive to geosmin. Our noses can detect it even when only a few molecules are mixed with billions of molecules of air. Some researchers believe that this sensitivity helped our ancestors find water. Others think it is simply a happy accident.\nWhatever the reason, the smell of first rain is woven into songs, poems and memories across India. For farmers, it signals the time to sow. For children, it is the start of paper boats and puddles. For many of us who live in cities, it is a brief reminder that we are still connected to the earth beneath the concrete." },
  "c1_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 40–45.", text: "My grandmother's hands are maps of the years,\nLined with laughter, creased with tears;\nThey knead the dough, they pat my head,\nThey tuck me warmly into bed.\n\nThey cannot read the printed page,\nBut they can read my every rage;\nThey smooth it out like rumpled sheets,\nAnd fold it into quiet sleeps." },
  "c1_kon_passage_k1": { title: "Passage", label: "सकयलो उतारो वाचून प्रस्नांचीं जापो दियात. (Q76–83)", text: "गोंयांत शिगमो हो वसंत रुतूंतलो एक व्हडलो उत्सव. फाल्गुन म्हयन्यांत गांवांनी ढोल-ताशे वाजतात आनी लोक रंगीत कपडे न्हेसून नाचतात. घोडेमोडणी आनी रोमटामेळ हीं शिगम्याचीं खाशेलपणां. शेतकार आपलीं शेतां कापून जाल्या उपरांत ह्या उत्सवांत आनंदान वांटो घेतात.\nआतां शारांनी शिगम्याचीं व्हडलीं मिरवणुकोय जातात. तातूंत पुराणांतल्यो कथा दाखोवपी चित्ररथ आसतात. पूण गांवांतलो शिगमो आजूनय आपलें पोरनें रूप सांबाळून आसा. थंय सगळ्यो जाती, सगळे धर्माचे लोक एकठांय येतात." },
  "c1_kon_passage_k2": { title: "Passage", label: "सकयलो उतारो वाचून प्रस्नांचीं जापो दियात. (Q84–90)", text: "आमच्या घरा फाटल्यान एक ल्हानशें माडांचें भाट आसा. म्हजो आजो दर सकाळीं थंय वता आनी माडांक उदक घालता. तो सांगता, \"माड हो कल्पवृक्ष. ताचो दरेक भाग आमच्या उपेगाक पडटा.\" नाल्ल्याचें उदक पियेतात, खोबरें जेवणांत घालतात, सुंबाक दोरी करतात आनी झांपांनी घराचें छप्पर करतात.\nआजो म्हाका माडाचेर चडपाक शिकयना, कारण तें धोक्याचें. पूण तो म्हाका माड कसो लावचो आनी ताची राखण कशी करची तें शिकयता." }
};

var questions = [
  {
    id: 30901, section: "Child Development & Pedagogy",
    text: "\"Children are not miniature adults.\" This statement implies that",
    options: ["A) children should be taught adult content in smaller amounts", "B) children cannot think at all", "C) children's thinking and needs differ in kind, not just in degree, from those of adults", "D) children should be treated exactly like adults"],
    answer: "C",
    explanation: "Childhood is a distinct stage with its own ways of thinking and feeling."
  },
  {
    id: 30902, section: "Child Development & Pedagogy",
    text: "Which of these is an example of a gross motor skill?",
    options: ["A) Writing letters", "B) Hopping on one foot", "C) Threading beads", "D) Buttoning a shirt"],
    answer: "B",
    explanation: "Gross motor skills use large muscles of the arms, legs and trunk."
  },
  {
    id: 30903, section: "Child Development & Pedagogy",
    text: "Which statement about the relationship between development and learning is correct?",
    options: ["A) Development and learning are interrelated and influence each other", "B) Development is completed before a child enters school", "C) Learning has no effect on development", "D) Development stops when learning begins"],
    answer: "A",
    explanation: "Learning supports development and development makes new learning possible."
  },
  {
    id: 30904, section: "Child Development & Pedagogy",
    text: "The family is called the primary agent of socialization because",
    options: ["A) it is controlled by the government", "B) it is where the child first learns language, values and behaviour", "C) it gives formal certificates", "D) it teaches subject knowledge"],
    answer: "B",
    explanation: "Early socialization happens in the family."
  },
  {
    id: 30905, section: "Child Development & Pedagogy",
    text: "According to Piaget, a child in the pre-operational stage",
    options: ["A) uses formal logic", "B) can think abstractly about hypothetical problems", "C) understands conservation of volume", "D) finds it difficult to see a situation from another person's point of view"],
    answer: "D",
    explanation: "Egocentrism is typical of the pre-operational stage."
  },
  {
    id: 30906, section: "Child Development & Pedagogy",
    text: "Piaget believed that children learn by",
    options: ["A) being rewarded for correct answers only", "B) copying adults exactly", "C) passively receiving information from adults", "D) actively constructing knowledge through interaction with the environment"],
    answer: "D",
    explanation: "Children are active \"little scientists\" who construct knowledge."
  },
  {
    id: 30907, section: "Child Development & Pedagogy",
    text: "In Vygotsky's theory, children learn higher mental functions mainly through",
    options: ["A) working in complete isolation", "B) biological maturation alone", "C) social interaction with more knowledgeable others", "D) punishment and reward"],
    answer: "C",
    explanation: "Social interaction precedes and shapes individual thinking."
  },
  {
    id: 30908, section: "Child Development & Pedagogy",
    text: "A child gives the answer to a moral dilemma, \"Stealing is wrong because you will go to jail.\" This reasoning belongs to Kohlberg's",
    options: ["A) pre-conventional level", "B) universal ethical stage", "C) post-conventional level", "D) conventional level"],
    answer: "A",
    explanation: "Avoiding punishment is stage 1 of the pre-conventional level."
  },
  {
    id: 30909, section: "Child Development & Pedagogy",
    text: "Howard Gardner's theory suggests that teachers should",
    options: ["A) rank children on a single intelligence score", "B) teach only through reading and writing", "C) use varied activities so that children with different strengths can learn", "D) separate children by IQ"],
    answer: "C",
    explanation: "Multiple intelligences call for diverse ways of teaching and assessing."
  },
  {
    id: 30910, section: "Child Development & Pedagogy",
    text: "A teacher assumes that girls are naturally weak in mathematics. This is an example of",
    options: ["A) gender stereotyping", "B) gender equity", "C) inclusive education", "D) constructivism"],
    answer: "A",
    explanation: "It is a fixed, generalised belief about a gender."
  },
  {
    id: 30911, section: "Child Development & Pedagogy",
    text: "Which statement reflects a progressive view of education?",
    options: ["A) Examinations are the only purpose of schooling", "B) Learning should be based on children's interests, experiences and activity", "C) The teacher's word is final and should not be questioned", "D) Children should sit silently and memorise"],
    answer: "B",
    explanation: "Progressive education (Dewey) is child-centred and experience-based."
  },
  {
    id: 30912, section: "Child Development & Pedagogy",
    text: "Language and thought, according to Vygotsky,",
    options: ["A) develop only after formal schooling", "B) are identical from birth", "C) develop separately at first and later become closely linked", "D) have no connection"],
    answer: "C",
    explanation: "Around age two, thought becomes verbal and speech becomes rational."
  },
  {
    id: 30913, section: "Child Development & Pedagogy",
    text: "\"Assessment for learning\" is best characterised by",
    options: ["A) continuous feedback to learners during the teaching–learning process", "B) a final grade at the end of the year", "C) board examinations", "D) comparing students' ranks"],
    answer: "A",
    explanation: "It is formative and aims to improve learning."
  },
  {
    id: 30914, section: "Child Development & Pedagogy",
    text: "Which question will best help a teacher check whether children have understood the concept of \"living things\"?",
    options: ["A) Is a dog living? Yes or no.", "B) Is a car a living thing? It moves on its own. Give reasons for your answer.", "C) Name three living things.", "D) Write the definition of living things."],
    answer: "B",
    explanation: "A reasoning question reveals understanding and misconceptions."
  },
  {
    id: 30915, section: "Child Development & Pedagogy",
    text: "Children's errors in Class 2 should be treated as",
    options: ["A) signs of carelessness that need punishment", "B) proof of low intelligence", "C) indicators of how they are thinking, useful for planning teaching", "D) unimportant"],
    answer: "C",
    explanation: "Errors give insight into children's thinking."
  },
  {
    id: 30916, section: "Child Development & Pedagogy",
    text: "Which is a feature of an inclusive classroom?",
    options: ["A) A single method for all learners", "B) Separate seating for children with disabilities", "C) Lower expectations from disadvantaged children", "D) Varied teaching methods and materials to meet diverse needs"],
    answer: "D",
    explanation: "Inclusion responds to diversity in the regular classroom."
  },
  {
    id: 30917, section: "Child Development & Pedagogy",
    text: "A child with a hearing impairment in your class will benefit most if you",
    options: ["A) speak while writing on the board with your back to the class", "B) avoid giving the child written instructions", "C) face the class while speaking and use visual aids", "D) seat the child at the back"],
    answer: "C",
    explanation: "The child can lip-read and use visual cues."
  },
  {
    id: 30918, section: "Child Development & Pedagogy",
    text: "Under the RTE Act 2009, private unaided schools must reserve seats at the entry level for children from weaker sections and disadvantaged groups to the extent of",
    options: ["A) 25%", "B) 50%", "C) 15%", "D) 10%"],
    answer: "A",
    explanation: "Section 12(1)(c) requires 25% of entry-level seats."
  },
  {
    id: 30919, section: "Child Development & Pedagogy",
    text: "Dysgraphia is a learning disability related to",
    options: ["A) hearing", "B) writing", "C) mathematics", "D) reading"],
    answer: "B",
    explanation: "Dysgraphia affects handwriting, spelling and written expression."
  },
  {
    id: 30920, section: "Child Development & Pedagogy",
    text: "A first-generation learner in your class is struggling. The most appropriate step is to",
    options: ["A) lower your expectations", "B) tell the child to study harder without help", "C) ask the child's parents to teach at home", "D) give additional support and connect lessons with the child's experiences"],
    answer: "D",
    explanation: "First-generation learners need school-based support that values their background."
  },
  {
    id: 30921, section: "Child Development & Pedagogy",
    text: "Children learn best when",
    options: ["A) they memorise answers to questions", "B) they are given rewards for silence", "C) the teacher lectures for the whole period", "D) they are actively engaged in meaningful activities"],
    answer: "D",
    explanation: "Active engagement in meaningful tasks drives learning."
  },
  {
    id: 30922, section: "Child Development & Pedagogy",
    text: "A child solves a puzzle after many attempts and discovers a strategy. This shows the child as",
    options: ["A) a passive recipient", "B) a rote learner", "C) a weak learner", "D) a problem solver"],
    answer: "D",
    explanation: "Children try, test and discover solutions — like scientists."
  },
  {
    id: 30923, section: "Child Development & Pedagogy",
    text: "Children \"fail\" to succeed in school most often because",
    options: ["A) school practices do not match their needs, language and experiences", "B) they are naturally incapable", "C) they come from villages", "D) they do not like to play"],
    answer: "A",
    explanation: "Systemic factors such as unsuitable teaching and language barriers are major reasons."
  },
  {
    id: 30924, section: "Child Development & Pedagogy",
    text: "Which strategy promotes intrinsic motivation in children?",
    options: ["A) Offering sweets for every correct answer", "B) Comparing them with toppers", "C) Giving them choice and interesting, challenging tasks", "D) Threatening low marks"],
    answer: "C",
    explanation: "Choice, challenge and interest build intrinsic motivation."
  },
  {
    id: 30925, section: "Child Development & Pedagogy",
    text: "Alternative conceptions in children's minds are",
    options: ["A) signs of a learning disability", "B) ideas formed from everyday experience that may differ from scientific concepts", "C) ideas taught by the textbook", "D) always correct"],
    answer: "B",
    explanation: "Teachers should identify and challenge them through activities."
  },
  {
    id: 30926, section: "Child Development & Pedagogy",
    text: "The role of emotions in learning is that",
    options: ["A) children should hide all emotions in class", "B) positive emotions support learning while fear and anxiety hinder it", "C) emotions have no effect on learning", "D) fear always improves learning"],
    answer: "B",
    explanation: "A safe, warm classroom supports cognition."
  },
  {
    id: 30927, section: "Child Development & Pedagogy",
    text: "Learning is a social activity. This means that",
    options: ["A) children learn effectively through interaction with peers and adults", "B) learning happens only at home", "C) children should learn only alone", "D) only social science is a social activity"],
    answer: "A",
    explanation: "Collaboration and discussion help children construct knowledge."
  },
  {
    id: 30928, section: "Child Development & Pedagogy",
    text: "A teacher asks students to work in small groups to find out which materials stick to a magnet. The main purpose is to",
    options: ["A) prepare for a written test only", "B) keep children busy", "C) reduce the teacher's work", "D) let children learn through exploration and discussion"],
    answer: "D",
    explanation: "Group exploration supports inquiry and social learning."
  },
  {
    id: 30929, section: "Child Development & Pedagogy",
    text: "Which factor is NOT a personal factor affecting learning?",
    options: ["A) Size of the classroom", "B) Interest", "C) Health", "D) Motivation"],
    answer: "A",
    explanation: "Classroom size is an environmental factor."
  },
  {
    id: 30930, section: "Child Development & Pedagogy",
    text: "Scaffolding is most effective when",
    options: ["A) the teacher does the task for the learner", "B) support is adjusted to the learner's needs and gradually withdrawn", "C) the task is far below the learner's level", "D) help is never removed"],
    answer: "B",
    explanation: "Good scaffolding is temporary and responsive."
  },
  {
    id: 30931, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "Petrichor is",
    options: ["A) a bacterium that lives in water", "B) a type of rain cloud", "C) the smell that rises from the ground when rain falls after a dry spell", "D) a disease caused by rain"],
    answer: "C",
    explanation: "The passage names the smell of first rain \"petrichor\"."
  },
  {
    id: 30932, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "Geosmin is produced by",
    options: ["A) bacteria living in the soil", "B) human noses", "C) rocks", "D) raindrops"],
    answer: "A",
    explanation: "\"Tiny bacteria living in the soil produce a substance called geosmin.\""
  },
  {
    id: 30933, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "According to the passage, the smell reaches us because",
    options: ["A) raindrops trap air bubbles that burst and throw the substances into the air", "B) the soil becomes hot after rain", "C) plants stop releasing oils", "D) the wind blows from the sea"],
    answer: "A",
    explanation: "Bursting bubbles carry the substances into the air as a mist."
  },
  {
    id: 30934, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "\"Human beings are remarkably sensitive to geosmin\" means that humans",
    options: ["A) cannot smell it at all", "B) are allergic to it", "C) can detect even very tiny amounts of it", "D) produce it in their bodies"],
    answer: "C",
    explanation: "Our noses detect a few molecules among billions."
  },
  {
    id: 30935, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "Why, according to some researchers, did this sensitivity develop?",
    options: ["A) It helped farmers sell crops", "B) It may have helped our ancestors find water", "C) It helped people avoid rain", "D) It protected people from bacteria"],
    answer: "B",
    explanation: "Some researchers link it to finding water."
  },
  {
    id: 30936, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "The word \"woven\" in the last paragraph is closest in meaning to",
    options: ["A) written down quickly", "B) torn apart", "C) forgotten", "D) closely combined"],
    answer: "D",
    explanation: "The smell is an integral part of songs, poems and memories."
  },
  {
    id: 30937, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "For farmers, the smell of first rain signals",
    options: ["A) the time to sell land", "B) the time to sow", "C) the time to harvest", "D) the end of the monsoon"],
    answer: "B",
    explanation: "\"For farmers, it signals the time to sow.\""
  },
  {
    id: 30938, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "Which word from the passage means \"lasting only a short time\"?",
    options: ["A) dry", "B) tiny", "C) fine", "D) brief"],
    answer: "D",
    explanation: "\"A brief reminder\" — one that lasts only a short time."
  },
  {
    id: 30939, section: "English (Language I)",
    passage: "c1_eng_passage_e1",
    text: "\"Others think it is simply a happy accident.\" Here \"accident\" means",
    options: ["A) an injury", "B) a planned event", "C) something that happened by chance, not by design", "D) a road crash"],
    answer: "C",
    explanation: "\"Happy accident\" means a fortunate chance occurrence."
  },
  {
    id: 30940, section: "English (Language I)",
    passage: "c1_eng_passage_e2",
    text: "\"My grandmother's hands are maps of the years\" is an example of",
    options: ["A) alliteration", "B) metaphor", "C) onomatopoeia", "D) simile"],
    answer: "B",
    explanation: "The hands are directly compared to maps without \"like\" or \"as\"."
  },
  {
    id: 30941, section: "English (Language I)",
    passage: "c1_eng_passage_e2",
    text: "What do the lines on the grandmother's hands represent?",
    options: ["A) The experiences of her long life", "B) Her age in numbers", "C) Her skill in drawing maps", "D) Injuries from cooking"],
    answer: "A",
    explanation: "Lines of laughter and tears stand for life's experiences."
  },
  {
    id: 30942, section: "English (Language I)",
    passage: "c1_eng_passage_e2",
    text: "\"They cannot read the printed page, / But they can read my every rage\" suggests that the grandmother",
    options: ["A) cannot read books but understands the child's feelings well", "B) is always angry", "C) is a good reader of books", "D) does not care for the child"],
    answer: "A",
    explanation: "She may not be literate, but she reads emotions perfectly."
  },
  {
    id: 30943, section: "English (Language I)",
    passage: "c1_eng_passage_e2",
    text: "\"Rumpled\" means",
    options: ["A) wet", "B) creased and untidy", "C) smooth", "D) new"],
    answer: "B",
    explanation: "Rumpled sheets are wrinkled and messy."
  },
  {
    id: 30944, section: "English (Language I)",
    passage: "c1_eng_passage_e2",
    text: "The rhyme scheme of the first stanza is",
    options: ["A) aaaa", "B) abba", "C) abab", "D) aabb"],
    answer: "D",
    explanation: "years/tears, head/bed."
  },
  {
    id: 30945, section: "English (Language I)",
    passage: "c1_eng_passage_e2",
    text: "The tone of the poem is",
    options: ["A) angry and bitter", "B) humorous and mocking", "C) affectionate and tender", "D) fearful"],
    answer: "C",
    explanation: "The speaker describes the grandmother with love."
  },
  {
    id: 30946, section: "English (Language I)",
    text: "Which of the following is the best example of \"comprehensible input\" for a Class 3 learner?",
    options: ["A) A picture story with simple sentences slightly above the child's level", "B) A newspaper editorial", "C) A list of difficult words with meanings", "D) A grammar table"],
    answer: "A",
    explanation: "Input should be understandable yet a little challenging (i + 1)."
  },
  {
    id: 30947, section: "English (Language I)",
    text: "The primary purpose of reading aloud to young children is to",
    options: ["A) test their pronunciation", "B) teach spelling rules", "C) finish the lesson quickly", "D) develop interest in reading and model fluent, expressive reading"],
    answer: "D",
    explanation: "Reading aloud builds interest and models fluency."
  },
  {
    id: 30948, section: "English (Language I)",
    text: "A child writes \"I lyk to plai.\" At the early stages of writing, the teacher should",
    options: ["A) stop the child from writing until spelling improves", "B) appreciate the attempt and gradually model correct spelling", "C) mark it wrong and ask the child to rewrite it ten times", "D) ignore the child's writing"],
    answer: "B",
    explanation: "Invented spelling is part of emergent writing; encourage, then model."
  },
  {
    id: 30949, section: "English (Language I)",
    text: "Which activity develops phonological awareness in young learners?",
    options: ["A) Rhyming games and clapping syllables", "B) Writing dictation of difficult words", "C) Learning grammar rules", "D) Copying sentences"],
    answer: "A",
    explanation: "Playing with sounds builds phonological awareness."
  },
  {
    id: 30950, section: "English (Language I)",
    text: "A print-rich environment in a primary classroom means",
    options: ["A) a library kept locked", "B) printing all homework", "C) labels, charts, children's writing and books displayed in the classroom", "D) a classroom with only a blackboard"],
    answer: "C",
    explanation: "Exposure to print supports literacy."
  },
  {
    id: 30951, section: "English (Language I)",
    text: "Which statement about grammar is in line with NCF 2005?",
    options: ["A) Grammar should be taught through rules from Class 1", "B) Grammar should be learnt by memorising definitions", "C) Grammar is not necessary at all", "D) Grammar should be learnt through meaningful use of language"],
    answer: "D",
    explanation: "NCF 2005 favours functional, contextual grammar."
  },
  {
    id: 30952, section: "English (Language I)",
    text: "Listening comprehension in Class 4 can best be developed by",
    options: ["A) giving written tests", "B) telling stories and asking children to respond and predict", "C) teaching spellings", "D) asking children to copy from the board"],
    answer: "B",
    explanation: "Stories with responses and predictions develop active listening."
  },
  {
    id: 30953, section: "English (Language I)",
    text: "The bilingual method of teaching English was developed by",
    options: ["A) Stephen Krashen", "B) C. J. Dodson", "C) Noam Chomsky", "D) Michael West"],
    answer: "B",
    explanation: "C. J. Dodson proposed the bilingual method."
  },
  {
    id: 30954, section: "English (Language I)",
    text: "Which type of question best assesses higher-order comprehension?",
    options: ["A) What is the name of the main character?", "B) Where did the story take place?", "C) What would you have done if you were the main character? Why?", "D) How many characters are there?"],
    answer: "C",
    explanation: "Questions asking for opinion and reasoning test higher-order thinking."
  },
  {
    id: 30955, section: "English (Language I)",
    text: "Total Physical Response (TPR) is most suitable for",
    options: ["A) young beginners learning commands and action words", "B) teaching grammar rules", "C) teaching literature", "D) advanced students writing essays"],
    answer: "A",
    explanation: "Learners respond to commands with movement."
  },
  {
    id: 30956, section: "English (Language I)",
    text: "Which is the best indicator of reading comprehension?",
    options: ["A) The ability to copy the text", "B) The ability to read fast without understanding", "C) The ability to spell every word", "D) The ability to answer inferential questions about the text"],
    answer: "D",
    explanation: "Comprehension is about meaning, including inferences."
  },
  {
    id: 30957, section: "English (Language I)",
    text: "Children with dyslexia benefit most from",
    options: ["A) being seated at the back", "B) more pressure to read faster", "C) avoiding all reading", "D) multisensory teaching approaches"],
    answer: "D",
    explanation: "Using sight, sound and touch helps learners with dyslexia."
  },
  {
    id: 30958, section: "English (Language I)",
    text: "A teacher allows children to talk in their home language while discussing a story in English. This",
    options: ["A) slows learning of English permanently", "B) helps children understand and participate, building a bridge to English", "C) confuses children", "D) should never be allowed"],
    answer: "B",
    explanation: "Using home languages as a resource supports learning."
  },
  {
    id: 30959, section: "English (Language I)",
    text: "Portfolio assessment in language helps to",
    options: ["A) show a learner's progress over a period of time", "B) replace teaching", "C) assess only speaking", "D) rank learners in a single test"],
    answer: "A",
    explanation: "Portfolios collect work samples across time."
  },
  {
    id: 30960, section: "English (Language I)",
    text: "Which of these is an example of formative assessment in a language class?",
    options: ["A) A selection test for admission", "B) A term-end written examination", "C) Noting how children use new words during a role play and giving feedback", "D) A board examination"],
    answer: "C",
    explanation: "Ongoing observation with feedback is formative assessment."
  },
  {
    id: 30961, section: "Konkani (Language II)",
    text: "Which is the most natural way for a child to acquire a second language?",
    options: ["A) By memorising word lists", "B) By learning grammar rules first", "C) By translating every sentence", "D) Through rich exposure and meaningful use in everyday situations"],
    answer: "D",
    explanation: "Acquisition happens through meaningful exposure and interaction."
  },
  {
    id: 30962, section: "Konkani (Language II)",
    text: "The first skill to be developed while teaching a new language to young children is",
    options: ["A) listening", "B) grammar", "C) writing", "D) reading"],
    answer: "A",
    explanation: "Listening comes first in the natural order of language skills."
  },
  {
    id: 30963, section: "Konkani (Language II)",
    text: "Which activity is most suitable for developing speaking in a Language II class of Class 3?",
    options: ["A) Silent reading", "B) Writing answers to textbook questions", "C) Copying a lesson", "D) Children talking about their favourite food in pairs"],
    answer: "D",
    explanation: "Pair talk on familiar topics encourages speaking."
  },
  {
    id: 30964, section: "Konkani (Language II)",
    text: "A teacher uses a story with pictures to introduce new words in Konkani. This approach is effective because",
    options: ["A) it avoids speaking", "B) children memorise faster without context", "C) pictures and context help children infer meaning", "D) pictures replace the need for language"],
    answer: "C",
    explanation: "Context and visuals make new words comprehensible."
  },
  {
    id: 30965, section: "Konkani (Language II)",
    text: "Which statement about multilingual classrooms is correct?",
    options: ["A) Only one language should be heard in class", "B) Multilingual children are always slow learners", "C) Children's home languages can support learning of a new language", "D) Home languages should be banned in school"],
    answer: "C",
    explanation: "Multilingualism is a resource for learning."
  },
  {
    id: 30966, section: "Konkani (Language II)",
    text: "The main purpose of teaching poems in Language II at the primary level is",
    options: ["A) enjoyment of rhythm, sounds and feelings in the language", "B) memorising difficult words", "C) learning grammar rules", "D) writing summaries"],
    answer: "A",
    explanation: "Poems at this stage build love for the language."
  },
  {
    id: 30967, section: "Konkani (Language II)",
    text: "Which is a sign that a child is reading with comprehension?",
    options: ["A) The child reads silently without stopping", "B) The child can retell the story in her own words", "C) The child reads very fast", "D) The child copies the text neatly"],
    answer: "B",
    explanation: "Retelling shows understanding."
  },
  {
    id: 30968, section: "Konkani (Language II)",
    text: "A teacher asks children to describe a picture of a village market in Marathi. This task assesses",
    options: ["A) handwriting", "B) listening only", "C) spelling only", "D) oral expression and vocabulary"],
    answer: "D",
    explanation: "Picture description assesses speaking and vocabulary use."
  },
  {
    id: 30969, section: "Konkani (Language II)",
    text: "Remedial teaching should follow",
    options: ["A) the selection of toppers", "B) diagnosis of the learner's specific difficulty", "C) the completion of the syllabus", "D) the annual examination only"],
    answer: "B",
    explanation: "Remediation targets diagnosed difficulties."
  },
  {
    id: 30970, section: "Konkani (Language II)",
    text: "Which is NOT a good practice in language teaching?",
    options: ["A) Giving opportunities for reading for pleasure", "B) Using stories and songs", "C) Correcting every error immediately and harshly", "D) Encouraging children to speak freely"],
    answer: "C",
    explanation: "Harsh correction raises anxiety and discourages expression."
  },
  {
    id: 30971, section: "Konkani (Language II)",
    text: "Using newspapers, posters and signboards in the language class is an example of using",
    options: ["A) dictation", "B) authentic materials", "C) grammar drills", "D) textbooks only"],
    answer: "B",
    explanation: "Real-life texts are authentic materials."
  },
  {
    id: 30972, section: "Konkani (Language II)",
    text: "A child mixes Konkani and English words while speaking. The teacher should understand this as",
    options: ["A) a speech disorder", "B) a natural feature of multilingual speakers", "C) a sign of poor intelligence", "D) a habit that must be punished"],
    answer: "B",
    explanation: "Code-mixing is normal among multilingual learners."
  },
  {
    id: 30973, section: "Konkani (Language II)",
    text: "Which of the following helps develop writing in Language II?",
    options: ["A) Writing short notes, messages and stories for real readers", "B) Writing spellings ten times", "C) Writing answers dictated by the teacher", "D) Copying a page daily"],
    answer: "A",
    explanation: "Purposeful writing for real audiences develops writing."
  },
  {
    id: 30974, section: "Konkani (Language II)",
    text: "Learners who are anxious about speaking in a new language benefit most from",
    options: ["A) being made to speak alone in front of the school", "B) a supportive classroom where mistakes are accepted", "C) strict marks for pronunciation", "D) frequent public correction"],
    answer: "B",
    explanation: "Lowering anxiety (affective filter) helps acquisition."
  },
  {
    id: 30975, section: "Konkani (Language II)",
    text: "Assessment of reading in the primary classes should focus on",
    options: ["A) reading without errors only", "B) the speed of reading only", "C) understanding and enjoyment of what is read", "D) memorising the lesson"],
    answer: "C",
    explanation: "Comprehension and reading habit matter most."
  },
  {
    id: 30976, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "शिगमो खंयच्या रुतूंत मनयतात?",
    options: ["A) वसंत रुतूंत", "B) गिमांत", "C) शिंयाळ्यांत", "D) पावसाळ्यांत"],
    answer: "A",
    explanation: "\"शिगमो हो वसंत रुतूंतलो एक व्हडलो उत्सव.\""
  },
  {
    id: 30977, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "शिगम्याक गांवांनी कितें वाजयतात?",
    options: ["A) ढोल-ताशे", "B) गिटार", "C) घंटी", "D) पियानो"],
    answer: "A",
    explanation: "\"गांवांनी ढोल-ताशे वाजतात.\""
  },
  {
    id: 30978, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "उताऱ्या प्रमाण शिगम्याचें खाशेलपण कितें?",
    options: ["A) घोडेमोडणी आनी रोमटामेळ", "B) दिव्यांची रोशणाय", "C) होड्यांची शर्यत", "D) पतंग उडोवप"],
    answer: "A",
    explanation: "घोडेमोडणी आनी रोमटामेळ हीं शिगम्याचीं खाशेलपणां."
  },
  {
    id: 30979, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "शेतकार शिगम्यांत केन्ना वांटो घेतात?",
    options: ["A) शाळा सुरू जातकच", "B) शेतां कापून जाल्या उपरांत", "C) पेरणी पयलीं", "D) पावसाळ्यांत"],
    answer: "B",
    explanation: "शेताचें काम सोंपल्या उपरांत ते उत्सवांत वांटो घेतात."
  },
  {
    id: 30980, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "शारांतल्या मिरवणुकांनी कितें आसता?",
    options: ["A) खेळांचीं सामनीं", "B) पुस्तकांचें प्रदर्शन", "C) पुराणांतल्यो कथा दाखोवपी चित्ररथ", "D) फकत गाड्यो"],
    answer: "C",
    explanation: "मिरवणुकांनी पुराण कथा दाखोवपी चित्ररथ आसतात."
  },
  {
    id: 30981, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "\"गांवांतलो शिगमो आजूनय आपलें पोरनें रूप सांबाळून आसा.\" हाचो अर्थ कितें?",
    options: ["A) गांवांनी शिगमो मनयनात", "B) गांवांतलो शिगमो नवो जाला", "C) गांवांनी शिगमो आजूनय पारंपारीक पद्दतीन मनयतात", "D) गांवांनी शिगमो फकत शारांत मनयतात"],
    answer: "C",
    explanation: "पोरनें रूप सांबाळप म्हणल्यार परंपरा तिगोवन दवरप."
  },
  {
    id: 30982, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "उताऱ्यांतल्यान शिगम्याचो खंयचो संदेश मेळटा?",
    options: ["A) सगळ्या लोकांक एकठांय हाडपाची ताकद", "B) उत्सव फकत एका धर्माचे", "C) उत्सवांक कांयच म्हत्व ना", "D) फकत शारांतले लोक उत्सव मनयतात"],
    answer: "A",
    explanation: "सगळ्यो जाती आनी धर्माचे लोक एकठांय येतात."
  },
  {
    id: 30983, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k1",
    text: "\"उत्सव\" ह्या उतराक लागीचो अर्थ आशिल्लें उतर कोणतें?",
    options: ["A) काम", "B) परब / सण", "C) दुख्ख", "D) शेत"],
    answer: "B",
    explanation: "उत्सव म्हणल्यार सण / परब."
  },
  {
    id: 30984, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "आजो दर सकाळीं कितें करता?",
    options: ["A) शाळेंत वता", "B) बाजारांत वता", "C) माडाचेर चडटा", "D) माडांक उदक घालता"],
    answer: "D",
    explanation: "\"माडांक उदक घालता.\""
  },
  {
    id: 30985, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "आजो माडाक कितें म्हणटा?",
    options: ["A) कल्पवृक्ष", "B) साद्या झाड", "C) दुस्मान", "D) रानवट झाड"],
    answer: "A",
    explanation: "\"माड हो कल्पवृक्ष.\""
  },
  {
    id: 30986, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "माडाक \"कल्पवृक्ष\" कित्याक म्हणटात?",
    options: ["A) तो फकत गोंयांत मेळटा म्हूण", "B) तो खूब उंच आसता म्हूण", "C) ताका फुलां येतात म्हूण", "D) ताचो दरेक भाग उपेगाक पडटा म्हूण"],
    answer: "D",
    explanation: "नाल्ल, खोबरें, सुंब, झांपां — सगळें उपेगी."
  },
  {
    id: 30987, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "उताऱ्या प्रमाण झांपांचो उपेग कित्याक करतात?",
    options: ["A) दोरी करपाक", "B) घराचें छप्पर करपाक", "C) जेवणांत घालपाक", "D) पियेवपाक"],
    answer: "B",
    explanation: "\"झांपांनी घराचें छप्पर करतात.\""
  },
  {
    id: 30988, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "आजो माडाचेर चडपाक कित्याक शिकयना?",
    options: ["A) ताका वेळ ना म्हूण", "B) माडाचेर चडपाक मनाय आसा म्हूण", "C) तें धोक्याचें म्हूण", "D) माड ल्हान आसा म्हूण"],
    answer: "C",
    explanation: "\"कारण तें धोक्याचें.\""
  },
  {
    id: 30989, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "आजो कितें शिकयता?",
    options: ["A) नाल्ल कशे विकचे", "B) माडाचेर कसो चडचो", "C) दोरी कशी विणची", "D) माड कसो लावचो आनी ताची राखण कशी करची"],
    answer: "D",
    explanation: "उताऱ्याच्या निमाणें वाक्यांत हें सांगलां."
  },
  {
    id: 30990, section: "Konkani (Language II)",
    passage: "c1_kon_passage_k2",
    text: "ह्या उताऱ्याक योग्य माथाळो कोणतो?",
    options: ["A) शाळेंतलो दीस", "B) गोंयचो दर्या", "C) बाजारांतली भोंवडी", "D) आजो आनी माड"],
    answer: "D",
    explanation: "उतारो आजो आनी ताच्या माडांच्या भाटा विशीं आसा."
  },
  {
    id: 30991, section: "Mathematics",
    text: "The difference between the place value and the face value of 7 in 47,315 is",
    options: ["A) 0", "B) 6,990", "C) 6,993", "D) 7,000"],
    answer: "C",
    explanation: "Place value 7,000 − face value 7 = 6,993."
  },
  {
    id: 30992, section: "Mathematics",
    text: "Which number is 1,000 more than 9,99,500?",
    options: ["A) 10,00,500", "B) 9,99,600", "C) 10,99,500", "D) 9,90,500"],
    answer: "A",
    explanation: "9,99,500 + 1,000 = 10,00,500."
  },
  {
    id: 30993, section: "Mathematics",
    text: "A box has 24 packets and each packet has 36 biscuits. How many biscuits are there in 15 such boxes?",
    options: ["A) 864", "B) 12,960", "C) 12,690", "D) 1,296"],
    answer: "B",
    explanation: "24 × 36 = 864 per box; 864 × 15 = 12,960."
  },
  {
    id: 30994, section: "Mathematics",
    text: "Which of the following is NOT equivalent to 3/5?",
    options: ["A) 6/10", "B) 15/20", "C) 9/15", "D) 12/20"],
    answer: "B",
    explanation: "15/20 = 3/4; the others simplify to 3/5."
  },
  {
    id: 30995, section: "Mathematics",
    text: "Seema read 1/3 of a book on Monday and 1/4 on Tuesday. If the book has 120 pages, how many pages are left?",
    options: ["A) 40", "B) 70", "C) 60", "D) 50"],
    answer: "D",
    explanation: "1/3 + 1/4 = 7/12 read; 5/12 of 120 = 50 pages left."
  },
  {
    id: 30996, section: "Mathematics",
    text: "What is 25% of 360?",
    options: ["A) 90", "B) 36", "C) 72", "D) 120"],
    answer: "A",
    explanation: "25% = 1/4; 360 ÷ 4 = 90."
  },
  {
    id: 30997, section: "Mathematics",
    text: "What is the perimeter of a square whose area is 64 cm²?",
    options: ["A) 16 cm", "B) 64 cm", "C) 8 cm", "D) 32 cm"],
    answer: "D",
    explanation: "Side = √64 = 8 cm; perimeter = 4 × 8 = 32 cm."
  },
  {
    id: 30998, section: "Mathematics",
    text: "How many 250 mL glasses can be filled from a 3-litre jug?",
    options: ["A) 10", "B) 8", "C) 12", "D) 15"],
    answer: "C",
    explanation: "3 L = 3,000 mL; 3,000 ÷ 250 = 12."
  },
  {
    id: 30999, section: "Mathematics",
    text: "If 15 August of a year is a Thursday, what day is 1 September of that year?",
    options: ["A) Saturday", "B) Friday", "C) Sunday", "D) Monday"],
    answer: "C",
    explanation: "15 Aug to 1 Sept is 17 days; 17 = 2 weeks + 3 days; Thursday + 3 = Sunday."
  },
  {
    id: 31000, section: "Mathematics",
    text: "The angle between the hands of a clock at 3:00 is",
    options: ["A) 180°", "B) 45°", "C) 90°", "D) 60°"],
    answer: "C",
    explanation: "Each hour mark is 30°; 3 × 30° = 90°."
  },
  {
    id: 31001, section: "Mathematics",
    text: "A triangle has sides 5 cm, 5 cm and 7 cm. It is",
    options: ["A) isosceles", "B) equilateral", "C) scalene", "D) right-angled"],
    answer: "A",
    explanation: "Two equal sides make it isosceles."
  },
  {
    id: 31002, section: "Mathematics",
    text: "Which net CANNOT be folded into a cube?",
    options: ["A) Four squares in a row with one square above the first and one below the last", "B) Two rows of three squares, the lower row shifted two squares to the right so they share one edge", "C) Six squares in a single straight row", "D) A cross shape of six squares"],
    answer: "C",
    explanation: "Six squares in one row overlap when folded; the others are valid cube nets."
  },
  {
    id: 31003, section: "Mathematics",
    text: "Which number comes next: 3, 6, 11, 18, 27, …?",
    options: ["A) 36", "B) 38", "C) 40", "D) 39"],
    answer: "B",
    explanation: "Differences are 3, 5, 7, 9, so next difference is 11: 27 + 11 = 38."
  },
  {
    id: 31004, section: "Mathematics",
    text: "In a class of 40, 3/8 of the students are girls. How many boys are there?",
    options: ["A) 30", "B) 15", "C) 25", "D) 24"],
    answer: "C",
    explanation: "Girls = 3/8 × 40 = 15; boys = 40 − 15 = 25."
  },
  {
    id: 31005, section: "Mathematics",
    text: "A bar graph shows that 12 students like cricket, 8 like football and 5 like kabaddi. What fraction like football?",
    options: ["A) 8/25", "B) 8/12", "C) 1/3", "D) 8/20"],
    answer: "A",
    explanation: "Total = 25; football = 8/25."
  },
  {
    id: 31006, section: "Mathematics",
    text: "Which is the most appropriate first activity to introduce the concept of \"measurement of length\" in Class 2?",
    options: ["A) Measuring objects with hand spans and footsteps (non-standard units)", "B) Solving word problems on length", "C) Learning the conversion table of km, m and cm", "D) Drawing a ruler"],
    answer: "A",
    explanation: "Non-standard units build the idea of measurement and the need for standard units."
  },
  {
    id: 31007, section: "Mathematics",
    text: "A Class 1 teacher uses stories, rhymes and games with numbers. This mainly helps children to",
    options: ["A) write neatly", "B) develop number sense in an enjoyable, meaningful way", "C) memorise multiplication tables", "D) learn algebra"],
    answer: "B",
    explanation: "Playful contexts build early number sense."
  },
  {
    id: 31008, section: "Mathematics",
    text: "Which statement about the use of the abacus in Class 3 is correct?",
    options: ["A) It helps children understand place value in a concrete way", "B) It is meant only for decoration", "C) It should replace all other teaching aids", "D) It is useful only for adults"],
    answer: "A",
    explanation: "The abacus shows ones, tens, hundreds concretely."
  },
  {
    id: 31009, section: "Mathematics",
    text: "A child says \"4 × 0 = 4\". This error shows that the child",
    options: ["A) is careless and should be punished", "B) cannot count", "C) has dyslexia", "D) has a misconception about multiplication by zero"],
    answer: "D",
    explanation: "The child confuses the identity rules of addition and multiplication."
  },
  {
    id: 31010, section: "Mathematics",
    text: "The main purpose of using \"math talk\" (children explaining their solutions) is to",
    options: ["A) prepare for oral exams only", "B) develop reasoning and communication in mathematics", "C) waste time", "D) let the teacher rest"],
    answer: "B",
    explanation: "Explaining solutions builds mathematical reasoning."
  },
  {
    id: 31011, section: "Mathematics",
    text: "Which of the following is the best example of a \"rich\" mathematics task?",
    options: ["A) Using 4 fours and any operations, make all numbers from 1 to 10", "B) Find 24 × 3", "C) Write the multiplication table of 7", "D) Copy the formula for perimeter"],
    answer: "A",
    explanation: "It has many entry points and requires exploration and reasoning."
  },
  {
    id: 31012, section: "Mathematics",
    text: "Mathematics is often called a subject of \"patterns\". This means children should be helped to",
    options: ["A) solve only routine sums", "B) observe, extend and generalise patterns in numbers and shapes", "C) learn only geometry", "D) memorise definitions"],
    answer: "B",
    explanation: "Pattern work builds algebraic thinking."
  },
  {
    id: 31013, section: "Mathematics",
    text: "Which of these is a good way to assess Class 4 children's understanding of fractions?",
    options: ["A) Ask them to write fractions ten times", "B) Ask them to define a fraction", "C) Ask them to copy a fraction chart", "D) Ask them to show 3/4 using paper folding and explain"],
    answer: "D",
    explanation: "Representing and explaining shows conceptual understanding."
  },
  {
    id: 31014, section: "Mathematics",
    text: "The \"language of mathematics\" includes",
    options: ["A) only numbers", "B) handwriting", "C) symbols, terms and ways of expressing mathematical ideas precisely", "D) only English grammar"],
    answer: "C",
    explanation: "Maths has its own vocabulary and symbols that children must learn."
  },
  {
    id: 31015, section: "Mathematics",
    text: "A teacher notices that many students write 1/2 + 1/3 = 2/5. The best remedial step is",
    options: ["A) moving to decimals", "B) using fraction strips or area models to show why denominators cannot simply be added", "C) asking students to memorise \"find LCM\"", "D) giving fifty more such sums"],
    answer: "B",
    explanation: "Concrete models show the meaning of adding unlike fractions."
  },
  {
    id: 31016, section: "Mathematics",
    text: "The use of local contexts such as the fish market or bus fares in maths problems helps children to",
    options: ["A) memorise tables", "B) avoid real-life problems", "C) skip calculations", "D) relate mathematics to their daily lives"],
    answer: "D",
    explanation: "Familiar contexts make maths meaningful."
  },
  {
    id: 31017, section: "Mathematics",
    text: "In a mathematics class, children are given a problem without being taught the procedure first and are encouraged to find their own way. This is",
    options: ["A) rote learning", "B) drill method", "C) lecture method", "D) problem-solving / discovery approach"],
    answer: "D",
    explanation: "Children construct their own strategies."
  },
  {
    id: 31018, section: "Mathematics",
    text: "Which is the most suitable assessment tool to observe children's progress in mathematics over a term?",
    options: ["A) A single end-of-term test", "B) Portfolio of children's work with teacher's notes", "C) Attendance register", "D) Handwriting copy"],
    answer: "B",
    explanation: "A portfolio captures growth over time."
  },
  {
    id: 31019, section: "Mathematics",
    text: "Which approach is LEAST suitable for teaching geometry at the primary level?",
    options: ["A) Asking children to memorise definitions of shapes", "B) Using tangrams", "C) Drawing and identifying shapes in the surroundings", "D) Paper folding and cutting"],
    answer: "A",
    explanation: "Memorising definitions without experience is least effective."
  },
  {
    id: 31020, section: "Mathematics",
    text: "According to Piaget, children of Classes 1–5 mostly learn mathematics effectively through",
    options: ["A) memorisation of formulae", "B) abstract symbolic proofs", "C) lectures", "D) manipulation of concrete objects"],
    answer: "D",
    explanation: "Primary-school children are mainly in the concrete operational stage."
  },
  {
    id: 31021, section: "Environmental Studies",
    text: "Which animal sleeps for about 17 hours a day hanging upside down from tree branches?",
    options: ["A) Koala", "B) Owl", "C) Sloth", "D) Bat"],
    answer: "C",
    explanation: "The sloth spends most of the day sleeping upside down."
  },
  {
    id: 31022, section: "Environmental Studies",
    text: "Which of these animals can find its way by following a trail of smell?",
    options: ["A) Eagle", "B) Bat", "C) Owl", "D) Ant"],
    answer: "D",
    explanation: "Ants leave and follow smell trails."
  },
  {
    id: 31023, section: "Environmental Studies",
    text: "A mosquito finds people mainly by",
    options: ["A) hearing their voices", "B) the light of their phones", "C) the smell of their body and sweat", "D) seeing their clothes"],
    answer: "C",
    explanation: "Mosquitoes are attracted by body smell and warmth."
  },
  {
    id: 31024, section: "Environmental Studies",
    text: "Which bird has a long pointed beak suited for catching fish?",
    options: ["A) Parrot", "B) Woodpecker", "C) Kingfisher", "D) Sparrow"],
    answer: "C",
    explanation: "The kingfisher's long, sharp beak helps it catch fish."
  },
  {
    id: 31025, section: "Environmental Studies",
    text: "Seeds of the drumstick (moringa) tree have wing-like structures. They are dispersed by",
    options: ["A) animals", "B) water", "C) wind", "D) explosion"],
    answer: "C",
    explanation: "Winged seeds are carried by the wind."
  },
  {
    id: 31026, section: "Environmental Studies",
    text: "Which crop is grown mainly in the monsoon in Goa's khazan and low-lying fields?",
    options: ["A) Mustard", "B) Paddy (rice)", "C) Wheat", "D) Barley"],
    answer: "B",
    explanation: "Paddy is Goa's main monsoon (kharif) crop."
  },
  {
    id: 31027, section: "Environmental Studies",
    text: "Which of these foods is rich in protein?",
    options: ["A) Pulses (dal)", "B) Rice", "C) Sugar", "D) Butter"],
    answer: "A",
    explanation: "Pulses are an important source of protein."
  },
  {
    id: 31028, section: "Environmental Studies",
    text: "Which method is used to preserve fish in coastal Goa for use in the monsoon?",
    options: ["A) Boiling in milk", "B) Canning in sugar syrup", "C) Freezing in snow", "D) Sun-drying and salting"],
    answer: "D",
    explanation: "Dried, salted fish is stored for the fishing-ban months."
  },
  {
    id: 31029, section: "Environmental Studies",
    text: "Houses built on stilts are common in",
    options: ["A) snow-covered regions", "B) areas that flood often or are in thick forests", "C) deserts", "D) big cities only"],
    answer: "B",
    explanation: "Stilts keep houses above floodwater and away from animals."
  },
  {
    id: 31030, section: "Environmental Studies",
    text: "Which of the following is a traditional rainwater harvesting structure in Rajasthan?",
    options: ["A) Canal", "B) Kund", "C) Khazan", "D) Dam on the Mandovi"],
    answer: "B",
    explanation: "Kunds/tankas are covered underground tanks for rainwater in Rajasthan."
  },
  {
    id: 31031, section: "Environmental Studies",
    text: "Which disease is spread through contaminated drinking water?",
    options: ["A) Cholera", "B) Dengue", "C) Malaria", "D) Tuberculosis"],
    answer: "A",
    explanation: "Cholera spreads through contaminated water and food."
  },
  {
    id: 31032, section: "Environmental Studies",
    text: "On a map, the direction to the right of north is",
    options: ["A) east", "B) north-west", "C) south", "D) west"],
    answer: "A",
    explanation: "Facing north on a map, east is to the right."
  },
  {
    id: 31033, section: "Environmental Studies",
    text: "Which of these crafts uses clay as the main material?",
    options: ["A) Pottery", "B) Carpentry", "C) Weaving", "D) Bamboo work"],
    answer: "A",
    explanation: "Potters shape clay on a wheel and bake it."
  },
  {
    id: 31034, section: "Environmental Studies",
    text: "The process of making thread from cotton fibres is called",
    options: ["A) weaving", "B) spinning", "C) knitting", "D) ginning"],
    answer: "B",
    explanation: "Spinning twists fibres into yarn; weaving makes cloth from yarn."
  },
  {
    id: 31035, section: "Environmental Studies",
    text: "Braille is a system of reading and writing used by",
    options: ["A) people who are hearing impaired", "B) deep-sea divers", "C) people who are visually impaired", "D) pilots"],
    answer: "C",
    explanation: "Braille uses raised dots read by touch."
  },
  {
    id: 31036, section: "Environmental Studies",
    text: "The main objective of teaching EVS at the primary level is to",
    options: ["A) develop curiosity and understanding of the child's surroundings", "B) teach separate subjects of physics and history", "C) make children memorise names of rivers and capitals", "D) prepare children for board examinations"],
    answer: "A",
    explanation: "EVS helps children explore and understand their environment."
  },
  {
    id: 31037, section: "Environmental Studies",
    text: "Which approach is most appropriate for teaching EVS?",
    options: ["A) Subject-wise lecture approach", "B) Translation method", "C) Theme-based, integrated and activity-oriented approach", "D) Rote memorisation"],
    answer: "C",
    explanation: "EVS is organised around themes and taught through activities."
  },
  {
    id: 31038, section: "Environmental Studies",
    text: "A teacher asks children to interview their grandparents about how travel has changed. This activity mainly helps children to",
    options: ["A) understand change over time using real-life sources", "B) memorise dates", "C) learn the names of vehicles in English", "D) improve handwriting"],
    answer: "A",
    explanation: "Interviewing elders links past and present."
  },
  {
    id: 31039, section: "Environmental Studies",
    text: "Which of these is the best question to start a lesson on \"shelter\"?",
    options: ["A) Write the spelling of \"igloo\".", "B) Define shelter.", "C) List ten types of houses.", "D) What is your house made of, and why do you think it was built that way?"],
    answer: "D",
    explanation: "It starts from experience and invites reasoning."
  },
  {
    id: 31040, section: "Environmental Studies",
    text: "The NCERT EVS textbooks for Classes III–V are titled",
    options: ["A) Our Pasts", "B) Looking Around", "C) Rimjhim", "D) Honeysuckle"],
    answer: "B",
    explanation: "\"Looking Around\" is the NCERT EVS series."
  },
  {
    id: 31041, section: "Environmental Studies",
    text: "A teacher uses a map of the school to teach directions before showing a map of Goa. This follows the principle of",
    options: ["A) moving from far to near", "B) moving from unknown to known", "C) moving from abstract to concrete", "D) moving from near to far"],
    answer: "D",
    explanation: "Begin with the familiar surroundings, then extend."
  },
  {
    id: 31042, section: "Environmental Studies",
    text: "Which activity best sensitises children to children with special needs?",
    options: ["A) Asking children not to discuss disability", "B) Telling children to avoid such classmates", "C) Separate seating", "D) Activities like reading with eyes closed using touch, followed by discussion"],
    answer: "D",
    explanation: "Empathy-building activities develop sensitivity and inclusion."
  },
  {
    id: 31043, section: "Environmental Studies",
    text: "Children have the idea that \"the Sun moves around the Earth\". The teacher should",
    options: ["A) punish them", "B) ignore the idea", "C) ask them to memorise the correct answer", "D) use observations and models to help them build the correct concept"],
    answer: "D",
    explanation: "Alternative conceptions should be addressed through experience."
  },
  {
    id: 31044, section: "Environmental Studies",
    text: "Which of the following is the best way to assess children's understanding of \"food from plants and animals\"?",
    options: ["A) Ask them to sort pictures of food items and explain their choices", "B) Ask them to copy a chart", "C) Ask them to define food", "D) Give a true/false test only"],
    answer: "A",
    explanation: "Sorting and explaining assesses classification and reasoning."
  },
  {
    id: 31045, section: "Environmental Studies",
    text: "Excursions in EVS are important because they",
    options: ["A) are needed only for older students", "B) give first-hand experiences of the environment", "C) replace classroom teaching completely", "D) are a holiday from studies"],
    answer: "B",
    explanation: "Direct experience makes learning concrete and memorable."
  },
  {
    id: 31046, section: "Environmental Studies",
    text: "A child in Class 4 asks, \"Why do leaves fall?\" The teacher should",
    options: ["A) give a definition to memorise", "B) encourage the child to observe trees and find out, guiding the inquiry", "C) tell the child to stop asking questions", "D) say that it is not in the syllabus"],
    answer: "B",
    explanation: "Questions are opportunities for inquiry."
  },
  {
    id: 31047, section: "Environmental Studies",
    text: "Which is an example of using community resources in EVS?",
    options: ["A) Copying from a guidebook", "B) Inviting a local fisherwoman to talk about her work", "C) Watching a cartoon unrelated to the lesson", "D) Reading the textbook only"],
    answer: "B",
    explanation: "Community members are valuable resources for learning."
  },
  {
    id: 31048, section: "Environmental Studies",
    text: "Continuous and comprehensive evaluation in EVS focuses on",
    options: ["A) assessing only handwriting", "B) only an annual written exam", "C) assessing learning during activities, along with attitudes and skills", "D) comparing children's ranks"],
    answer: "C",
    explanation: "CCE is ongoing and covers scholastic and co-scholastic aspects."
  },
  {
    id: 31049, section: "Environmental Studies",
    text: "Which teaching aid will be most effective to show the life cycle of a butterfly?",
    options: ["A) A paragraph in the textbook", "B) A map", "C) A dictation", "D) Observing caterpillars on a plant over days, along with pictures"],
    answer: "D",
    explanation: "Real observation with visuals is most effective."
  },
  {
    id: 31050, section: "Environmental Studies",
    text: "EVS textbooks include issues like discrimination, water scarcity and displacement in order to",
    options: ["A) develop sensitivity and critical thinking about social issues", "B) scare children", "C) replace science", "D) make the books longer"],
    answer: "A",
    explanation: "EVS links science with social concerns."
  }
];
