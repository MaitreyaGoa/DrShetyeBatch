// tet_ctet_p2_m1_ms_mar.js – Dr Shetye Academic Programme · ExcelBicholim
// CTET Paper II Mock 1 · Maths & Science (Marathi) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 31351–31500
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "c2_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–39.", text: "In 1954, a young doctor arrived in a remote village with a single bag of medicines and a borrowed bicycle. There was no hospital for forty kilometres, and most families treated illness with whatever remedies their grandparents had used. The doctor did not begin by giving lectures. Instead, he spent the first months listening — to mothers who had lost children to fever, to farmers who could not afford to stop working, and to the village healer who knew every plant on the hillside.\nSlowly he earned their trust. He learnt from the healer which herbs were useful and explained, in turn, why boiling water could prevent the diseases that came every monsoon. He trained a group of young women to recognise early signs of danger in newborn babies. Within a decade, the number of infant deaths in the village had fallen sharply.\nYears later, when he was asked about his success, the doctor said that he had brought very little medicine. \"What I brought,\" he said, \"was the willingness to listen. The village already had most of the answers. It needed someone to join the pieces together.\"" },
  "c2_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 40–45.", text: "The city wakes before the sun,\nIts engines grumble, one by one;\nThe milkman's bell, the hawker's cry,\nThe crows that argue in the sky.\n\nBut in my window, on the sill,\nA tiny plant stands green and still;\nIt does not race, it does not roar,\nIt simply grows a little more." },
  "c2_mar_passage_m1": { title: "Passage", label: "खालील उतारा वाचा आणि प्रश्नांची उत्तरे द्या. (Q76–83)", text: "भारत १९४७ साली स्वतंत्र झाला, पण गोवा मात्र पुढील चौदा वर्षे पोर्तुगीजांच्या ताब्यात राहिला. गोव्यातील अनेक स्वातंत्र्यसैनिकांनी या काळात लढा दिला. काहींना तुरुंगवास भोगावा लागला, तर काहींना पोर्तुगालमधील तुरुंगात पाठवण्यात आले.\nअखेरीस भारत सरकारने \"ऑपरेशन विजय\" ही लष्करी मोहीम हाती घेतली. भूदल, नौदल आणि हवाई दल यांच्या संयुक्त कारवाईनंतर १९ डिसेंबर १९६१ रोजी गोवा मुक्त झाला. म्हणूनच हा दिवस \"गोवा मुक्तिदिन\" म्हणून साजरा केला जातो. या लढ्यातील हुतात्म्यांचे स्मरण करणे हे प्रत्येक गोमंतकीयाचे कर्तव्य आहे." },
  "c2_mar_passage_m2": { title: "Passage", label: "खालील उतारा वाचा आणि प्रश्नांची उत्तरे द्या. (Q84–90)", text: "आठवीत शिकणाऱ्या रोहनच्या शाळेत दररोज खूप कचरा जमा होत असे. त्यातील बराचसा कचरा म्हणजे भाज्यांची साले आणि झाडांची पाने होती. रोहनने विज्ञानाच्या शिक्षकांच्या मदतीने शाळेच्या मागे एक कंपोस्ट खड्डा तयार केला. दोन महिन्यांनी त्या खड्ड्यात उत्तम खत तयार झाले. हे खत शाळेच्या बागेत वापरले गेले आणि बागेत टोमॅटो, मिरच्या भरपूर आल्या. मुख्याध्यापकांनी रोहनचे कौतुक केले आणि इतर शाळांनाही हा उपक्रम सुचवला." }
};

var questions = [
  {
    id: 31351, section: "Child Development & Pedagogy",
    text: "Which statement about adolescence is correct?",
    options: ["A) Abstract thinking declines in adolescence", "B) It is a period of rapid physical, emotional and social change", "C) Peer influence is minimal during adolescence", "D) It is a period of slow and steady growth"],
    answer: "B",
    explanation: "Puberty brings rapid changes; peers become important and abstract thinking develops."
  },
  {
    id: 31352, section: "Child Development & Pedagogy",
    text: "A teacher of Class 8 notices that her students often question rules and want reasons. According to Piaget, this is because they",
    options: ["A) are in the sensorimotor stage", "B) lack conservation", "C) are egocentric like pre-schoolers", "D) are developing formal operational thinking"],
    answer: "D",
    explanation: "Formal operational thinkers reason abstractly and question."
  },
  {
    id: 31353, section: "Child Development & Pedagogy",
    text: "The concept of \"zone of proximal development\" implies that the teacher should",
    options: ["A) set tasks the learner can already do easily", "B) set tasks slightly above the learner's current level and provide support", "C) avoid helping learners", "D) set tasks far beyond the learner's ability"],
    answer: "B",
    explanation: "Learning is best within the ZPD with scaffolding."
  },
  {
    id: 31354, section: "Child Development & Pedagogy",
    text: "Kohlberg's theory of moral development is based on",
    options: ["A) the punishment given by parents", "B) the reasoning behind moral decisions", "C) the number of good deeds", "D) religious knowledge"],
    answer: "B",
    explanation: "Kohlberg analysed the reasons people give in moral dilemmas."
  },
  {
    id: 31355, section: "Child Development & Pedagogy",
    text: "Carol Gilligan criticised Kohlberg's theory mainly for",
    options: ["A) being too focused on children", "B) being biased towards a male perspective and ignoring the ethics of care", "C) being based on animal studies", "D) ignoring cognitive development"],
    answer: "B",
    explanation: "Gilligan proposed an ethics of care."
  },
  {
    id: 31356, section: "Child Development & Pedagogy",
    text: "Which is an example of crystallised intelligence?",
    options: ["A) Solving a completely new puzzle", "B) Memorising a random number", "C) Reaction speed", "D) Vocabulary and general knowledge acquired over years"],
    answer: "D",
    explanation: "Crystallised intelligence is accumulated knowledge (Cattell)."
  },
  {
    id: 31357, section: "Child Development & Pedagogy",
    text: "Sternberg's triarchic theory includes",
    options: ["A) fluid and crystallised intelligence", "B) general and specific factors", "C) analytical, creative and practical intelligence", "D) verbal, numerical and spatial intelligence"],
    answer: "C",
    explanation: "Sternberg's three components are analytical, creative and practical."
  },
  {
    id: 31358, section: "Child Development & Pedagogy",
    text: "The construct of intelligence is criticised today because",
    options: ["A) a single IQ score cannot capture the many abilities of a person and can be culturally biased", "B) intelligence is identical in all people", "C) IQ tests are too easy", "D) intelligence does not exist"],
    answer: "A",
    explanation: "Multiple and contextual views challenge a single-score notion."
  },
  {
    id: 31359, section: "Child Development & Pedagogy",
    text: "Gender roles are",
    options: ["A) unaffected by schools", "B) fixed by biology", "C) learnt through socialization and can change", "D) the same in every culture"],
    answer: "C",
    explanation: "Gender is a social construct."
  },
  {
    id: 31360, section: "Child Development & Pedagogy",
    text: "Which classroom practice challenges gender stereotypes?",
    options: ["A) Asking girls to clean the class and boys to move furniture", "B) Making separate rules for girls and boys", "C) Assigning leadership roles and lab tasks equally to girls and boys", "D) Asking only boys to answer science questions"],
    answer: "C",
    explanation: "Equal roles counter stereotypes."
  },
  {
    id: 31361, section: "Child Development & Pedagogy",
    text: "Individual differences among learners arise from",
    options: ["A) both heredity and environment, including language, culture and socio-economic background", "B) age alone", "C) heredity alone", "D) schooling alone"],
    answer: "A",
    explanation: "Many factors combine to create differences."
  },
  {
    id: 31362, section: "Child Development & Pedagogy",
    text: "School-based assessment is beneficial because",
    options: ["A) the teacher who knows the learner assesses continuously in real contexts", "B) it is a one-time test", "C) it is done only by outside examiners", "D) it removes the need for teaching"],
    answer: "A",
    explanation: "It is integrated with teaching and done by the teacher."
  },
  {
    id: 31363, section: "Child Development & Pedagogy",
    text: "Which question promotes critical thinking in Class 7?",
    options: ["A) Who was the king in the story?", "B) How many sons did the king have?", "C) Where did the king live?", "D) Do you think the decision of the king in the story was fair? Why?"],
    answer: "D",
    explanation: "Evaluative \"why\" questions build critical thinking."
  },
  {
    id: 31364, section: "Child Development & Pedagogy",
    text: "The main aim of continuous and comprehensive evaluation is to",
    options: ["A) reduce teachers' workload", "B) assess all aspects of a learner's development throughout the year", "C) conduct more examinations", "D) give ranks"],
    answer: "B",
    explanation: "CCE is regular and covers scholastic and co-scholastic areas."
  },
  {
    id: 31365, section: "Child Development & Pedagogy",
    text: "Which of the following is the best example of assessment of learning?",
    options: ["A) A summative test at the end of a unit", "B) Giving oral feedback during a lesson", "C) Self-assessment checklists while learning", "D) Observing students during group work"],
    answer: "A",
    explanation: "Assessment OF learning certifies achievement at the end."
  },
  {
    id: 31366, section: "Child Development & Pedagogy",
    text: "Inclusive education primarily emphasises",
    options: ["A) admitting only children without disabilities", "B) uniform teaching for all", "C) separate schools for different abilities", "D) adapting the school system to meet the needs of all learners"],
    answer: "D",
    explanation: "The system adjusts to learners."
  },
  {
    id: 31367, section: "Child Development & Pedagogy",
    text: "A student with ADHD in your class will benefit most from",
    options: ["A) being punished for restlessness", "B) short tasks, clear routines and frequent breaks", "C) being made to sit at the back", "D) long lectures without movement"],
    answer: "B",
    explanation: "Structured routines and short tasks support attention."
  },
  {
    id: 31368, section: "Child Development & Pedagogy",
    text: "The Rights of Persons with Disabilities Act 2016 provides for",
    options: ["A) free education for children with benchmark disabilities and inclusive education", "B) no reservation in higher education", "C) education only up to Class 5", "D) separate education only in special schools"],
    answer: "A",
    explanation: "It mandates inclusive education and free education (6–18 years) for children with benchmark disabilities."
  },
  {
    id: 31369, section: "Child Development & Pedagogy",
    text: "Talented and creative learners need",
    options: ["A) the same drill as everyone else", "B) to be kept away from projects", "C) open-ended challenges and opportunities to pursue their interests", "D) strict silence in class"],
    answer: "C",
    explanation: "Enrichment and challenge nurture talent."
  },
  {
    id: 31370, section: "Child Development & Pedagogy",
    text: "For children from disadvantaged backgrounds, the teacher should",
    options: ["A) teach them a reduced curriculum", "B) seat them separately", "C) build on their experiences, give extra support and hold high expectations", "D) assume that they cannot learn"],
    answer: "C",
    explanation: "High expectations with support help disadvantaged learners."
  },
  {
    id: 31371, section: "Child Development & Pedagogy",
    text: "Learners construct knowledge best when",
    options: ["A) they listen silently", "B) they learn only from textbooks", "C) they copy notes", "D) they connect new ideas with previous experiences and discuss them"],
    answer: "D",
    explanation: "Constructivism stresses prior knowledge and social interaction."
  },
  {
    id: 31372, section: "Child Development & Pedagogy",
    text: "Which strategy helps learners who \"fail\" in school?",
    options: ["A) Identifying their specific difficulties and changing teaching approaches", "B) Labelling them as slow", "C) Making them repeat the year", "D) Ignoring them"],
    answer: "A",
    explanation: "Diagnosis and adapted teaching address failure."
  },
  {
    id: 31373, section: "Child Development & Pedagogy",
    text: "Cognition and emotion are related in such a way that",
    options: ["A) cognition stops when emotions are present", "B) emotions influence attention, memory and motivation for learning", "C) only negative emotions help learning", "D) emotions have no role in learning"],
    answer: "B",
    explanation: "Emotions and thinking are closely linked."
  },
  {
    id: 31374, section: "Child Development & Pedagogy",
    text: "Motivation that comes from a desire to master a task for its own sake is called",
    options: ["A) extrinsic motivation", "B) punishment", "C) negative reinforcement", "D) intrinsic motivation"],
    answer: "D",
    explanation: "It comes from within the learner."
  },
  {
    id: 31375, section: "Child Development & Pedagogy",
    text: "A student who does well because of encouragement and high expectations from the teacher illustrates the",
    options: ["A) placebo effect", "B) halo effect", "C) Pygmalion effect", "D) Hawthorne effect only"],
    answer: "C",
    explanation: "Teacher expectations can raise student performance."
  },
  {
    id: 31376, section: "Child Development & Pedagogy",
    text: "Children's \"alternative conceptions\" in science should be",
    options: ["A) ignored as they disappear on their own", "B) identified and addressed through activities that challenge them", "C) punished", "D) accepted as correct"],
    answer: "B",
    explanation: "Conceptual change requires deliberate teaching."
  },
  {
    id: 31377, section: "Child Development & Pedagogy",
    text: "Which is an environmental factor that affects learning?",
    options: ["A) Aptitude", "B) Health of the learner", "C) Noise and poor lighting in the classroom", "D) Interest of the learner"],
    answer: "C",
    explanation: "Physical surroundings are environmental factors."
  },
  {
    id: 31378, section: "Child Development & Pedagogy",
    text: "A teacher asks students to explain how they solved a problem and what they would do differently. This promotes",
    options: ["A) metacognition", "B) rote learning", "C) forgetting", "D) conditioning"],
    answer: "A",
    explanation: "Thinking about one's own thinking is metacognition."
  },
  {
    id: 31379, section: "Child Development & Pedagogy",
    text: "Learning in a social context means that",
    options: ["A) only teachers can teach", "B) learning happens only in social science", "C) learners must study alone", "D) knowledge is built through interaction with others and the community"],
    answer: "D",
    explanation: "Social interaction shapes learning."
  },
  {
    id: 31380, section: "Child Development & Pedagogy",
    text: "Which is the best example of a child acting as a \"scientific investigator\"?",
    options: ["A) A child tests which materials let light pass by trying them with a torch", "B) A child listens to the teacher's explanation only", "C) A child copies the definition of transparency", "D) A child memorises a list of transparent materials"],
    answer: "A",
    explanation: "Testing ideas through investigation is scientific inquiry."
  },
  {
    id: 31381, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "What did the doctor do during his first months in the village?",
    options: ["A) He gave lectures on modern medicine", "B) He listened to the villagers and the local healer", "C) He built a large hospital", "D) He sold medicines"],
    answer: "B",
    explanation: "\"He spent the first months listening.\""
  },
  {
    id: 31382, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "Why did families in the village use old remedies?",
    options: ["A) The healer forced them", "B) Medicines were free", "C) There was no hospital nearby", "D) They disliked doctors"],
    answer: "C",
    explanation: "The nearest hospital was forty kilometres away."
  },
  {
    id: 31383, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "What did the doctor explain to the villagers?",
    options: ["A) Boiling water could prevent monsoon diseases", "B) They should leave the village", "C) Fever cannot be treated", "D) Herbs were useless"],
    answer: "A",
    explanation: "He explained why boiling water could prevent diseases."
  },
  {
    id: 31384, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "The young women were trained to",
    options: ["A) grow herbs for sale", "B) recognise early signs of danger in newborn babies", "C) ride bicycles", "D) teach in the village school"],
    answer: "B",
    explanation: "They learnt to spot danger signs in newborns."
  },
  {
    id: 31385, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "The word \"remote\" in the first sentence means",
    options: ["A) modern", "B) far away from towns and facilities", "C) well-known", "D) very crowded"],
    answer: "B",
    explanation: "A remote village is isolated and far from facilities."
  },
  {
    id: 31386, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "\"The village already had most of the answers\" suggests that",
    options: ["A) the villagers did not need any help", "B) local knowledge, when combined with new ideas, can solve problems", "C) modern medicine is useless", "D) the doctor was not qualified"],
    answer: "B",
    explanation: "The doctor \"joined the pieces\" of existing knowledge."
  },
  {
    id: 31387, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "Which quality of the doctor is most highlighted?",
    options: ["A) Wealth", "B) Impatience", "C) Humility and willingness to listen", "D) Strictness"],
    answer: "C",
    explanation: "He credits listening rather than his medicines."
  },
  {
    id: 31388, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "\"He earned their trust.\" The word \"earned\" here means",
    options: ["A) bought with money", "B) stole", "C) gained through effort and behaviour", "D) demanded"],
    answer: "C",
    explanation: "Trust was gained over time by his actions."
  },
  {
    id: 31389, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "\"Within a decade, the number of infant deaths in the village had fallen sharply.\" The verb form \"had fallen\" is in the",
    options: ["A) future perfect tense", "B) present perfect tense", "C) simple past tense", "D) past perfect tense"],
    answer: "D",
    explanation: "had + past participle = past perfect."
  },
  {
    id: 31390, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "\"Its engines grumble\" is an example of",
    options: ["A) hyperbole", "B) personification", "C) simile", "D) oxymoron"],
    answer: "B",
    explanation: "Engines are given the human action of grumbling."
  },
  {
    id: 31391, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "Which sounds of the city are mentioned in the first stanza?",
    options: ["A) Engines, the milkman's bell, the hawker's cry and crows", "B) Children singing", "C) Temple bells and music", "D) Rain and thunder"],
    answer: "A",
    explanation: "All four are mentioned in the first stanza."
  },
  {
    id: 31392, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "The plant on the window sill is contrasted with",
    options: ["A) the milkman", "B) the crows", "C) the noisy, hurried city", "D) the sun"],
    answer: "C",
    explanation: "Its stillness contrasts with the city's rush and noise."
  },
  {
    id: 31393, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "\"It does not race, it does not roar\" — the repetition of \"it does not\" is used for",
    options: ["A) humour", "B) emphasis", "C) rhyme only", "D) confusion"],
    answer: "B",
    explanation: "Repetition emphasises the plant's calmness."
  },
  {
    id: 31394, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "The message of the poem is that",
    options: ["A) cities are better than villages", "B) noise is good for growth", "C) plants should be kept indoors", "D) quiet, steady growth matters even in a busy world"],
    answer: "D",
    explanation: "The plant \"simply grows a little more\" amid the rush."
  },
  {
    id: 31395, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "The word \"sill\" refers to",
    options: ["A) a type of plant", "B) a bell", "C) a street", "D) the flat ledge at the bottom of a window"],
    answer: "D",
    explanation: "A window sill is the ledge at its base."
  },
  {
    id: 31396, section: "English (Language I)",
    text: "Which approach is based on the belief that language is a set of habits formed through repetition and reinforcement?",
    options: ["A) Task-based learning", "B) Communicative approach", "C) Whole language approach", "D) Audio-lingual method"],
    answer: "D",
    explanation: "The audio-lingual method is rooted in behaviourism."
  },
  {
    id: 31397, section: "English (Language I)",
    text: "The main objective of teaching English at the upper primary stage is to",
    options: ["A) teach only literature", "B) help learners use English for communication and learning across subjects", "C) prepare learners only for exams", "D) make learners memorise grammar rules"],
    answer: "B",
    explanation: "Communicative and academic use of English is the aim."
  },
  {
    id: 31398, section: "English (Language I)",
    text: "Which of these activities best develops writing skills in Class 8?",
    options: ["A) Drafting, peer-reviewing and revising a letter to the editor", "B) Learning letter formats by heart", "C) Filling blanks in sentences", "D) Copying a model letter"],
    answer: "A",
    explanation: "Process writing for a real audience builds skill."
  },
  {
    id: 31399, section: "English (Language I)",
    text: "Which is an example of a \"pre-reading\" activity?",
    options: ["A) Answering comprehension questions", "B) Writing a summary", "C) Discussing the title and pictures to predict what the story is about", "D) Doing a grammar exercise on the text"],
    answer: "C",
    explanation: "Prediction from title and pictures activates prior knowledge."
  },
  {
    id: 31400, section: "English (Language I)",
    text: "When students read a newspaper to find the score of a match, they are",
    options: ["A) scanning", "B) reading aloud", "C) reading intensively", "D) skimming"],
    answer: "A",
    explanation: "Looking for specific information is scanning."
  },
  {
    id: 31401, section: "English (Language I)",
    text: "A teacher teaches the rule of reported speech first and then gives examples. This is",
    options: ["A) the deductive method", "B) the natural method", "C) the direct method", "D) the inductive method"],
    answer: "A",
    explanation: "Rule first, then examples = deductive."
  },
  {
    id: 31402, section: "English (Language I)",
    text: "The best way to develop a love for reading in learners is to",
    options: ["A) give only textbook lessons", "B) test them on every book they read", "C) provide a variety of interesting books and time for free reading", "D) punish learners who do not read"],
    answer: "C",
    explanation: "Choice and free reading foster the reading habit."
  },
  {
    id: 31403, section: "English (Language I)",
    text: "According to the NCF 2005 position on English, English should be taught",
    options: ["A) replacing all other languages", "B) only through grammar", "C) only from Class 6", "D) along with other Indian languages, as part of multilingual education"],
    answer: "D",
    explanation: "NCF 2005 places English within a multilingual framework."
  },
  {
    id: 31404, section: "English (Language I)",
    text: "A learner says, \"Yesterday I go to the market.\" This is an example of",
    options: ["A) a slip of the tongue that the learner can always correct", "B) an error that shows a gap in learning the past tense", "C) a dialect form that is always correct", "D) a spelling mistake"],
    answer: "B",
    explanation: "Systematic tense errors show developing knowledge."
  },
  {
    id: 31405, section: "English (Language I)",
    text: "Which is the most appropriate tool to assess speaking skills?",
    options: ["A) A rubric with criteria such as fluency, pronunciation and vocabulary", "B) A dictation test", "C) A multiple-choice test", "D) A spelling test"],
    answer: "A",
    explanation: "Rubrics make oral assessment clear and fair."
  },
  {
    id: 31406, section: "English (Language I)",
    text: "Which teaching aid is most effective for teaching stress and intonation?",
    options: ["A) A grammar book", "B) A dictionary without pronunciation", "C) A chart of verbs", "D) Audio recordings of native or fluent speakers"],
    answer: "D",
    explanation: "Listening to models helps learners notice stress and intonation."
  },
  {
    id: 31407, section: "English (Language I)",
    text: "A teacher integrates a science text about plants into the English class. This reflects",
    options: ["A) rote learning", "B) the audio-lingual method", "C) language across the curriculum", "D) grammar-translation"],
    answer: "C",
    explanation: "Language is learnt through content from other subjects."
  },
  {
    id: 31408, section: "English (Language I)",
    text: "A remedial programme for learners who cannot read fluently in Class 6 should begin with",
    options: ["A) excluding them from reading activities", "B) asking them to memorise the textbook", "C) giving them difficult texts", "D) identifying their current reading level and specific difficulties"],
    answer: "D",
    explanation: "Diagnosis comes first."
  },
  {
    id: 31409, section: "English (Language I)",
    text: "Group work in a language class mainly helps learners to",
    options: ["A) practise language in interaction and learn from peers", "B) copy answers", "C) keep the class silent", "D) avoid speaking"],
    answer: "A",
    explanation: "Collaborative tasks increase language use."
  },
  {
    id: 31410, section: "English (Language I)",
    text: "The use of mother tongue in the English classroom should be",
    options: ["A) judicious, to clarify meaning and support learning", "B) completely banned", "C) the main language of instruction always", "D) used only for scolding"],
    answer: "A",
    explanation: "Careful use of the mother tongue supports comprehension."
  },
  {
    id: 31411, section: "Marathi (Language II)",
    text: "The main aim of teaching Language II at the upper primary level is",
    options: ["A) to develop the ability to understand, enjoy and use the language in varied contexts", "B) to prepare only for examinations", "C) to translate texts into English", "D) to memorise the grammar book"],
    answer: "A",
    explanation: "Communicative and literary competence is the aim."
  },
  {
    id: 31412, section: "Marathi (Language II)",
    text: "Which is the most suitable activity to develop creative writing in Language II?",
    options: ["A) Writing dictation", "B) Writing a story from a picture or a given beginning", "C) Copying a paragraph", "D) Filling in blanks with grammar words"],
    answer: "B",
    explanation: "Picture or prompt-based story writing encourages creativity."
  },
  {
    id: 31413, section: "Marathi (Language II)",
    text: "To teach a poem in Konkani or Marathi effectively, the teacher should first",
    options: ["A) give a test on it", "B) recite it with proper rhythm and feeling", "C) explain every word's grammar", "D) ask students to memorise it"],
    answer: "B",
    explanation: "Model recitation helps learners feel the poem."
  },
  {
    id: 31414, section: "Marathi (Language II)",
    text: "Which is the best way to teach new vocabulary in Class 7?",
    options: ["A) Through context in reading passages and by using the words in sentences", "B) By giving lists of words to memorise", "C) By translating each word into English", "D) By asking students to copy dictionary meanings"],
    answer: "A",
    explanation: "Contextual learning makes vocabulary stick."
  },
  {
    id: 31415, section: "Marathi (Language II)",
    text: "A student writes many spelling errors in Marathi. The teacher should",
    options: ["A) stop the student from writing", "B) identify patterns in the errors and give focused practice", "C) ask the student to write each word fifty times", "D) give zero marks"],
    answer: "B",
    explanation: "Analysing error patterns guides remedial teaching."
  },
  {
    id: 31416, section: "Marathi (Language II)",
    text: "Debate on a social issue in Language II mainly develops",
    options: ["A) speaking, listening and reasoning skills", "B) spelling", "C) memorisation", "D) handwriting"],
    answer: "A",
    explanation: "Debates combine oral skills with reasoning."
  },
  {
    id: 31417, section: "Marathi (Language II)",
    text: "Which of the following is NOT an aim of language assessment?",
    options: ["A) Labelling learners as failures", "B) Planning further teaching", "C) Giving feedback for improvement", "D) Finding learners' strengths and weaknesses"],
    answer: "A",
    explanation: "Assessment should support learning, not label."
  },
  {
    id: 31418, section: "Marathi (Language II)",
    text: "The use of language games in the classroom helps to",
    options: ["A) only entertain", "B) waste time", "C) replace all teaching", "D) make learning enjoyable and provide meaningful practice"],
    answer: "D",
    explanation: "Games give motivating practice."
  },
  {
    id: 31419, section: "Marathi (Language II)",
    text: "A teacher uses a Konkani folk tale to teach a lesson. This helps learners to",
    options: ["A) connect with their culture and enjoy the language", "B) avoid reading", "C) forget their culture", "D) learn only English"],
    answer: "A",
    explanation: "Folk literature links language and culture."
  },
  {
    id: 31420, section: "Marathi (Language II)",
    text: "Which is an example of integrated skill teaching?",
    options: ["A) Students only write spellings", "B) Students copy notes", "C) Students only read silently", "D) Students listen to a radio talk, discuss it and write a summary"],
    answer: "D",
    explanation: "The task uses several skills together."
  },
  {
    id: 31421, section: "Marathi (Language II)",
    text: "Learners who are shy to speak in class should be",
    options: ["A) given lower marks", "B) forced to speak before the whole school", "C) given opportunities in small groups and pairs first", "D) ignored"],
    answer: "C",
    explanation: "Small groups reduce anxiety."
  },
  {
    id: 31422, section: "Marathi (Language II)",
    text: "The main function of grammar in language teaching is to",
    options: ["A) help learners express ideas accurately and clearly", "B) make learners memorise rules", "C) test learners", "D) replace reading and writing"],
    answer: "A",
    explanation: "Grammar supports accurate communication."
  },
  {
    id: 31423, section: "Marathi (Language II)",
    text: "Using children's literature in Language II classes mainly develops",
    options: ["A) speed writing", "B) grammar drills", "C) handwriting", "D) reading habit and imagination"],
    answer: "D",
    explanation: "Literature nurtures imagination and love of reading."
  },
  {
    id: 31424, section: "Marathi (Language II)",
    text: "Self-assessment in language learning helps learners to",
    options: ["A) avoid tests", "B) compete with others", "C) copy from others", "D) reflect on their progress and set goals"],
    answer: "D",
    explanation: "Reflection builds learner autonomy."
  },
  {
    id: 31425, section: "Marathi (Language II)",
    text: "Which practice reflects respect for linguistic diversity in a Goan classroom?",
    options: ["A) Avoiding any discussion of languages", "B) Allowing students to share words and proverbs from Konkani, Marathi, Hindi and other home languages", "C) Punishing students who speak their home language", "D) Using only one language for all communication"],
    answer: "B",
    explanation: "Valuing all home languages is respectful and helps learning."
  },
  {
    id: 31426, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "भारत स्वतंत्र झाल्यानंतर गोवा किती वर्षे पोर्तुगीजांच्या ताब्यात राहिला?",
    options: ["A) चौदा वर्षे", "B) वीस वर्षे", "C) दहा वर्षे", "D) पाच वर्षे"],
    answer: "A",
    explanation: "\"गोवा मात्र पुढील चौदा वर्षे पोर्तुगीजांच्या ताब्यात राहिला.\""
  },
  {
    id: 31427, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "गोवा मुक्तीसाठी भारत सरकारने कोणती मोहीम हाती घेतली?",
    options: ["A) ऑपरेशन ब्लू स्टार", "B) ऑपरेशन विजय", "C) ऑपरेशन मेघदूत", "D) ऑपरेशन पोलो"],
    answer: "B",
    explanation: "उताऱ्यात \"ऑपरेशन विजय\" असे नाव आहे."
  },
  {
    id: 31428, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "गोवा कोणत्या दिवशी मुक्त झाला?",
    options: ["A) ३० मे १९८७", "B) २६ जानेवारी १९५०", "C) १९ डिसेंबर १९६१", "D) १५ ऑगस्ट १९४७"],
    answer: "C",
    explanation: "\"१९ डिसेंबर १९६१ रोजी गोवा मुक्त झाला.\""
  },
  {
    id: 31429, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "या मोहिमेत कोणी भाग घेतला?",
    options: ["A) भूदल, नौदल आणि हवाई दल", "B) फक्त स्वयंसेवक", "C) फक्त नौदल", "D) फक्त पोलीस"],
    answer: "A",
    explanation: "तिन्ही दलांची संयुक्त कारवाई झाली."
  },
  {
    id: 31430, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "\"हुतात्मा\" या शब्दाचा अर्थ कोणता?",
    options: ["A) प्रवासी", "B) व्यापारी", "C) देशासाठी प्राण अर्पण करणारा", "D) राजा"],
    answer: "C",
    explanation: "हुतात्मा म्हणजे ध्येयासाठी बलिदान देणारा."
  },
  {
    id: 31431, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "\"स्वतंत्र\" या शब्दाचा विरुद्धार्थी शब्द कोणता?",
    options: ["A) स्वदेशी", "B) सुतंत्र", "C) परतंत्र", "D) स्वाभिमानी"],
    answer: "C",
    explanation: "स्वतंत्र × परतंत्र."
  },
  {
    id: 31432, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "उताऱ्यानुसार प्रत्येक गोमंतकीयाचे कर्तव्य काय आहे?",
    options: ["A) पोर्तुगालला भेट देणे", "B) सुट्टी घेणे", "C) सैन्यात भरती होणे", "D) लढ्यातील हुतात्म्यांचे स्मरण करणे"],
    answer: "D",
    explanation: "शेवटच्या वाक्यात हे सांगितले आहे."
  },
  {
    id: 31433, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m1",
    text: "\"गोमंतकीय\" म्हणजे कोण?",
    options: ["A) सैनिक", "B) गोव्याचे रहिवासी", "C) पोर्तुगीज नागरिक", "D) महाराष्ट्राचे रहिवासी"],
    answer: "B",
    explanation: "गोमंतक हे गोव्याचे प्राचीन नाव; गोमंतकीय म्हणजे गोव्याचे लोक."
  },
  {
    id: 31434, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "रोहनच्या शाळेतील बराचसा कचरा कोणता होता?",
    options: ["A) प्लास्टिक पिशव्या", "B) भाज्यांची साले आणि झाडांची पाने", "C) काच आणि धातू", "D) कागद आणि पुठ्ठा"],
    answer: "B",
    explanation: "उताऱ्यात हे स्पष्टपणे सांगितले आहे."
  },
  {
    id: 31435, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "रोहनने कोणाच्या मदतीने कंपोस्ट खड्डा तयार केला?",
    options: ["A) मुख्याध्यापकांच्या", "B) मित्रांच्या", "C) विज्ञानाच्या शिक्षकांच्या", "D) पालकांच्या"],
    answer: "C",
    explanation: "\"विज्ञानाच्या शिक्षकांच्या मदतीने.\""
  },
  {
    id: 31436, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "कंपोस्ट खड्ड्यात खत तयार होण्यास किती काळ लागला?",
    options: ["A) एक वर्ष", "B) दोन आठवडे", "C) दोन महिने", "D) सहा महिने"],
    answer: "C",
    explanation: "\"दोन महिन्यांनी त्या खड्ड्यात उत्तम खत तयार झाले.\""
  },
  {
    id: 31437, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "तयार झालेल्या खताचा उपयोग कोठे केला?",
    options: ["A) नदीत टाकण्यासाठी", "B) शाळेच्या बागेत", "C) शेजारच्या शेतात", "D) बाजारात विकण्यासाठी"],
    answer: "B",
    explanation: "खत शाळेच्या बागेत वापरले गेले."
  },
  {
    id: 31438, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "\"कौतुक करणे\" म्हणजे काय?",
    options: ["A) राग व्यक्त करणे", "B) शिक्षा करणे", "C) दुर्लक्ष करणे", "D) प्रशंसा करणे"],
    answer: "D",
    explanation: "कौतुक म्हणजे प्रशंसा."
  },
  {
    id: 31439, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "\"उत्तम\" या शब्दाचा समानार्थी शब्द कोणता?",
    options: ["A) कनिष्ठ", "B) साधारण", "C) श्रेष्ठ", "D) वाईट"],
    answer: "C",
    explanation: "उत्तम = श्रेष्ठ, चांगले."
  },
  {
    id: 31440, section: "Marathi (Language II)",
    passage: "c2_mar_passage_m2",
    text: "या उताऱ्यातून कोणता संदेश मिळतो?",
    options: ["A) कचरा जाळावा", "B) विज्ञान फक्त पुस्तकात असते", "C) बाग लावू नये", "D) कचऱ्याचे योग्य व्यवस्थापन करून त्याचा उपयोग करता येतो"],
    answer: "D",
    explanation: "ओल्या कचऱ्यापासून खत तयार करून उपयोग करता येतो."
  },
  {
    id: 31441, section: "Mathematics",
    text: "What is the value of (−3)³?",
    options: ["A) −9", "B) 27", "C) −27", "D) 9"],
    answer: "C",
    explanation: "(−3) × (−3) × (−3) = −27."
  },
  {
    id: 31442, section: "Mathematics",
    text: "Which of the following is the additive inverse of −5/8?",
    options: ["A) 8/5", "B) 5/8", "C) −5/8", "D) −8/5"],
    answer: "B",
    explanation: "−5/8 + 5/8 = 0."
  },
  {
    id: 31443, section: "Mathematics",
    text: "The value of 2⁵ × 2³ ÷ 2⁶ is",
    options: ["A) 4", "B) 8", "C) 2", "D) 16"],
    answer: "A",
    explanation: "2^(5 + 3 − 6) = 2² = 4."
  },
  {
    id: 31444, section: "Mathematics",
    text: "The number of prime numbers between 50 and 70 is",
    options: ["A) 3", "B) 6", "C) 4", "D) 5"],
    answer: "C",
    explanation: "53, 59, 61, 67."
  },
  {
    id: 31445, section: "Mathematics",
    text: "How many factors does 48 have?",
    options: ["A) 9", "B) 10", "C) 12", "D) 8"],
    answer: "B",
    explanation: "48 = 2⁴ × 3; factors = (4 + 1)(1 + 1) = 10."
  },
  {
    id: 31446, section: "Mathematics",
    text: "Simplify: 3a + 5b − 2a + 4b − a",
    options: ["A) 9b + a", "B) 9b", "C) 9b − 2a", "D) 6a + 9b"],
    answer: "B",
    explanation: "(3a − 2a − a) + (5b + 4b) = 0 + 9b."
  },
  {
    id: 31447, section: "Mathematics",
    text: "If 5(x − 2) = 3x + 6, then x =",
    options: ["A) 2", "B) −8", "C) 8", "D) 4"],
    answer: "C",
    explanation: "5x − 10 = 3x + 6 → 2x = 16 → x = 8."
  },
  {
    id: 31448, section: "Mathematics",
    text: "The present ages of a father and son are in the ratio 7 : 2. After 10 years the ratio will be 9 : 4. The son's present age is",
    options: ["A) 14 years", "B) 20 years", "C) 10 years", "D) 8 years"],
    answer: "C",
    explanation: "(7k + 10)/(2k + 10) = 9/4 → 28k + 40 = 18k + 90 → k = 5; son = 10 years."
  },
  {
    id: 31449, section: "Mathematics",
    text: "A car uses 6 litres of petrol to travel 84 km. How much petrol is needed to travel 210 km?",
    options: ["A) 15 litres", "B) 12 litres", "C) 14 litres", "D) 18 litres"],
    answer: "A",
    explanation: "84 ÷ 6 = 14 km per litre; 210 ÷ 14 = 15 litres."
  },
  {
    id: 31450, section: "Mathematics",
    text: "A shopkeeper buys an article for ₹640 and sells it for ₹720. His profit percentage is",
    options: ["A) 10%", "B) 11.1%", "C) 80%", "D) 12.5%"],
    answer: "D",
    explanation: "Profit = 80; 80/640 × 100 = 12.5%."
  },
  {
    id: 31451, section: "Mathematics",
    text: "The price of an item increases from ₹250 to ₹300. The percentage increase is",
    options: ["A) 50%", "B) 16.67%", "C) 25%", "D) 20%"],
    answer: "D",
    explanation: "Increase 50; 50/250 × 100 = 20%."
  },
  {
    id: 31452, section: "Mathematics",
    text: "Two supplementary angles are in the ratio 2 : 7. The smaller angle is",
    options: ["A) 40°", "B) 70°", "C) 140°", "D) 20°"],
    answer: "A",
    explanation: "2x + 7x = 180 → x = 20; smaller = 40°."
  },
  {
    id: 31453, section: "Mathematics",
    text: "In a triangle ABC, the exterior angle at C is 125° and ∠A = 60°. Then ∠B =",
    options: ["A) 60°", "B) 125°", "C) 65°", "D) 55°"],
    answer: "C",
    explanation: "Exterior angle = sum of interior opposite angles: 125 = 60 + ∠B, so ∠B = 65°."
  },
  {
    id: 31454, section: "Mathematics",
    text: "The number of diagonals of a hexagon is",
    options: ["A) 6", "B) 15", "C) 12", "D) 9"],
    answer: "D",
    explanation: "n(n − 3)/2 = 6 × 3/2 = 9."
  },
  {
    id: 31455, section: "Mathematics",
    text: "The area of a parallelogram with base 12 cm and corresponding height 7.5 cm is",
    options: ["A) 39 cm²", "B) 90 cm²", "C) 45 cm²", "D) 180 cm²"],
    answer: "B",
    explanation: "Area = base × height = 12 × 7.5 = 90 cm²."
  },
  {
    id: 31456, section: "Mathematics",
    text: "The area of a circle is 154 cm². Its radius is (π = 22/7)",
    options: ["A) 49 cm", "B) 7 cm", "C) 3.5 cm", "D) 14 cm"],
    answer: "B",
    explanation: "πr² = 154 → r² = 49 → r = 7 cm."
  },
  {
    id: 31457, section: "Mathematics",
    text: "The total surface area of a cube of edge 5 cm is",
    options: ["A) 150 cm²", "B) 100 cm²", "C) 25 cm²", "D) 125 cm²"],
    answer: "A",
    explanation: "6 × 5² = 150 cm²."
  },
  {
    id: 31458, section: "Mathematics",
    text: "A cuboid has volume 360 cm³, length 10 cm and breadth 6 cm. Its height is",
    options: ["A) 4 cm", "B) 8 cm", "C) 36 cm", "D) 6 cm"],
    answer: "D",
    explanation: "Height = 360 ÷ (10 × 6) = 6 cm."
  },
  {
    id: 31459, section: "Mathematics",
    text: "The mean of five numbers is 18. If one number is removed, the mean becomes 16. The number removed is",
    options: ["A) 18", "B) 34", "C) 26", "D) 16"],
    answer: "C",
    explanation: "Total = 90; remaining total = 64; removed = 26."
  },
  {
    id: 31460, section: "Mathematics",
    text: "A die is rolled once. The probability of getting a number greater than 4 is",
    options: ["A) 1/2", "B) 1/3", "C) 1/6", "D) 2/3"],
    answer: "B",
    explanation: "Outcomes 5 and 6: 2/6 = 1/3."
  },
  {
    id: 31461, section: "Mathematics",
    text: "A teacher introduces algebra by asking students to describe the pattern in matchstick shapes (3, 5, 7, … sticks) using a rule. This helps students to",
    options: ["A) practise only arithmetic", "B) avoid using letters", "C) memorise algebraic identities", "D) move from patterns to generalisation using variables"],
    answer: "D",
    explanation: "Patterns provide a meaningful entry into algebra."
  },
  {
    id: 31462, section: "Mathematics",
    text: "Which of the following best describes the nature of mathematics?",
    options: ["A) It is a collection of unrelated rules", "B) It has no connection with daily life", "C) It is only about calculations", "D) It deals with abstract ideas, patterns and logical reasoning"],
    answer: "D",
    explanation: "Maths is abstract and logical, built on patterns and relationships."
  },
  {
    id: 31463, section: "Mathematics",
    text: "A student says the area of a rectangle doubles when both length and breadth are doubled. The teacher should",
    options: ["A) tell the student the correct answer immediately", "B) ask the student to test the claim with grid paper to discover that it becomes four times", "C) ignore the error", "D) give a lower grade"],
    answer: "B",
    explanation: "Investigation corrects the misconception by experience."
  },
  {
    id: 31464, section: "Mathematics",
    text: "Which question type best assesses conceptual understanding in mathematics?",
    options: ["A) Round 0.25 to one decimal place", "B) Write 0.3 as a fraction", "C) Find 0.3 + 0.25", "D) Explain why 0.3 is greater than 0.25 using a diagram"],
    answer: "D",
    explanation: "Explaining with a representation reveals understanding."
  },
  {
    id: 31465, section: "Mathematics",
    text: "Mathematics laboratory activities in upper primary classes mainly help students to",
    options: ["A) explore and verify concepts through hands-on work", "B) finish homework", "C) avoid textbook work", "D) memorise theorems"],
    answer: "A",
    explanation: "Lab work supports learning by doing."
  },
  {
    id: 31466, section: "Mathematics",
    text: "The main reason for teaching mathematics through real-life problems is to",
    options: ["A) show its relevance and develop application skills", "B) avoid abstraction completely", "C) make problems longer", "D) increase the number of formulas"],
    answer: "A",
    explanation: "Real contexts give meaning and develop application."
  },
  {
    id: 31467, section: "Mathematics",
    text: "A teacher finds that students can solve equations but cannot form equations from word problems. The teacher should focus on",
    options: ["A) translating situations into mathematical language step by step", "B) giving more equations to solve", "C) skipping word problems", "D) teaching new formulas"],
    answer: "A",
    explanation: "The difficulty lies in mathematisation of the situation."
  },
  {
    id: 31468, section: "Mathematics",
    text: "Which assessment practice is most suitable in a constructivist maths classroom?",
    options: ["A) Only timed tests of speed", "B) Only true/false items", "C) Observing reasoning, asking students to explain and using open-ended tasks", "D) Only copying from the board"],
    answer: "C",
    explanation: "Assessment should capture thinking processes."
  },
  {
    id: 31469, section: "Mathematics",
    text: "Peer learning in mathematics helps because",
    options: ["A) students explain ideas to each other in their own language", "B) it allows copying", "C) it avoids discussion", "D) it reduces the need for teachers"],
    answer: "A",
    explanation: "Explaining to peers deepens understanding for both."
  },
  {
    id: 31470, section: "Mathematics",
    text: "The synthetic method in geometry proceeds from",
    options: ["A) the unknown to the known", "B) the known to the unknown", "C) the conclusion to the hypothesis", "D) examples to rules"],
    answer: "B",
    explanation: "Synthesis builds the proof from known facts to the result."
  },
  {
    id: 31471, section: "Science",
    text: "Which of the following gives a violet colour in the test with copper sulphate and caustic soda solutions?",
    options: ["A) Glucose", "B) Fat", "C) Starch", "D) Protein"],
    answer: "D",
    explanation: "The biuret-type test gives a violet colour with proteins."
  },
  {
    id: 31472, section: "Science",
    text: "Rickets in children is caused by the deficiency of",
    options: ["A) vitamin C", "B) vitamin A", "C) vitamin D", "D) vitamin B1"],
    answer: "C",
    explanation: "Vitamin D deficiency leads to soft, weak bones (rickets)."
  },
  {
    id: 31473, section: "Science",
    text: "Which microorganism is used to convert milk into curd?",
    options: ["A) Rhizobium", "B) Lactobacillus", "C) Yeast", "D) Plasmodium"],
    answer: "B",
    explanation: "Lactobacillus bacteria ferment milk into curd."
  },
  {
    id: 31474, section: "Science",
    text: "Which gas is released when baking soda reacts with lemon juice?",
    options: ["A) Nitrogen", "B) Carbon dioxide", "C) Hydrogen", "D) Oxygen"],
    answer: "B",
    explanation: "An acid reacting with sodium hydrogencarbonate releases CO₂."
  },
  {
    id: 31475, section: "Science",
    text: "Which of these is a natural indicator?",
    options: ["A) China rose petals", "B) Universal indicator paper", "C) Methyl orange", "D) Phenolphthalein"],
    answer: "A",
    explanation: "China rose (hibiscus) extract is a natural indicator."
  },
  {
    id: 31476, section: "Science",
    text: "Which metal is liquid at room temperature?",
    options: ["A) Mercury", "B) Sodium", "C) Aluminium", "D) Iron"],
    answer: "A",
    explanation: "Mercury is the only common metal that is liquid at room temperature."
  },
  {
    id: 31477, section: "Science",
    text: "Which fibre is obtained from the cocoon of the silkworm?",
    options: ["A) Wool", "B) Jute", "C) Silk", "D) Cotton"],
    answer: "C",
    explanation: "Silk is a protein fibre spun by silkworms."
  },
  {
    id: 31478, section: "Science",
    text: "Root nodules of leguminous plants contain bacteria that",
    options: ["A) produce oxygen", "B) fix atmospheric nitrogen", "C) cause disease", "D) absorb water"],
    answer: "B",
    explanation: "Rhizobium in root nodules fixes nitrogen."
  },
  {
    id: 31479, section: "Science",
    text: "Which part of the human digestive system absorbs most of the digested food?",
    options: ["A) Stomach", "B) Small intestine", "C) Oesophagus", "D) Large intestine"],
    answer: "B",
    explanation: "Villi of the small intestine absorb digested food."
  },
  {
    id: 31480, section: "Science",
    text: "Which blood cells help in clotting?",
    options: ["A) Red blood cells", "B) White blood cells", "C) Platelets", "D) Plasma cells"],
    answer: "C",
    explanation: "Platelets help form blood clots."
  },
  {
    id: 31481, section: "Science",
    text: "Which of these animals breathes through spiracles?",
    options: ["A) Cockroach", "B) Frog", "C) Earthworm", "D) Fish"],
    answer: "A",
    explanation: "Insects breathe through spiracles connected to tracheae."
  },
  {
    id: 31482, section: "Science",
    text: "Bryophyllum reproduces vegetatively through",
    options: ["A) buds on the margins of its leaves", "B) seeds only", "C) spores", "D) roots only"],
    answer: "A",
    explanation: "Leaf buds of Bryophyllum grow into new plants."
  },
  {
    id: 31483, section: "Science",
    text: "A body is moving with uniform speed in a circle. Its motion is",
    options: ["A) in a straight line with constant velocity", "B) rectilinear", "C) circular and its direction keeps changing", "D) not a motion"],
    answer: "C",
    explanation: "Circular motion involves continuous change of direction."
  },
  {
    id: 31484, section: "Science",
    text: "Why are the tyres of vehicles provided with treads?",
    options: ["A) To increase friction and grip on the road", "B) To reduce friction", "C) To increase speed only", "D) To make tyres lighter"],
    answer: "A",
    explanation: "Treads improve grip by increasing friction."
  },
  {
    id: 31485, section: "Science",
    text: "When a current flows through a wire wound around an iron nail, the nail",
    options: ["A) gives light", "B) melts", "C) becomes a permanent magnet", "D) becomes a temporary magnet"],
    answer: "D",
    explanation: "This is an electromagnet."
  },
  {
    id: 31486, section: "Science",
    text: "The frequency of a sound determines its",
    options: ["A) speed", "B) loudness", "C) pitch", "D) quality only"],
    answer: "C",
    explanation: "Higher frequency means higher pitch."
  },
  {
    id: 31487, section: "Science",
    text: "The splitting of white light into seven colours is called",
    options: ["A) refraction only at a mirror", "B) reflection", "C) scattering", "D) dispersion"],
    answer: "D",
    explanation: "A prism disperses white light into VIBGYOR."
  },
  {
    id: 31488, section: "Science",
    text: "Normal human body temperature is about",
    options: ["A) 32 °C", "B) 37 °C", "C) 98 °C", "D) 42 °C"],
    answer: "B",
    explanation: "37 °C (98.6 °F)."
  },
  {
    id: 31489, section: "Science",
    text: "Ozone in the upper atmosphere is important because it",
    options: ["A) causes global warming", "B) produces rain", "C) absorbs harmful ultraviolet rays of the Sun", "D) gives oxygen for breathing"],
    answer: "C",
    explanation: "The ozone layer filters UV radiation."
  },
  {
    id: 31490, section: "Science",
    text: "Which is the best way to prevent soil erosion on hill slopes?",
    options: ["A) Cutting forests", "B) Overgrazing", "C) Removing grass cover", "D) Planting trees and terrace farming"],
    answer: "D",
    explanation: "Vegetation and terraces hold the soil."
  },
  {
    id: 31491, section: "Science",
    text: "The main aim of teaching science at the upper primary stage according to NCF 2005 is to",
    options: ["A) prepare learners for engineering exams", "B) make learners memorise definitions and laws", "C) help learners engage with science through activities and connect it with daily life", "D) teach only the history of science"],
    answer: "C",
    explanation: "Learning science through exploration and connection with life is emphasised."
  },
  {
    id: 31492, section: "Science",
    text: "Which is the correct order of steps in the scientific method?",
    options: ["A) Experiment → conclusion → observation → hypothesis", "B) Observation → hypothesis → experiment → conclusion", "C) Conclusion → experiment → hypothesis → observation", "D) Hypothesis → conclusion → observation → experiment"],
    answer: "B",
    explanation: "Scientific inquiry begins with observation and moves to testing and conclusion."
  },
  {
    id: 31493, section: "Science",
    text: "Which of the following represents the affective domain in science learning?",
    options: ["A) Developing curiosity and respect for evidence", "B) Recalling a definition", "C) Handling a microscope", "D) Drawing a labelled diagram"],
    answer: "A",
    explanation: "Attitudes and values belong to the affective domain."
  },
  {
    id: 31494, section: "Science",
    text: "A teacher asks students to design an experiment to find whether light is needed for photosynthesis. This approach is",
    options: ["A) drill", "B) inquiry-based learning", "C) rote learning", "D) lecture method"],
    answer: "B",
    explanation: "Students frame and test questions themselves."
  },
  {
    id: 31495, section: "Science",
    text: "A science exhibition in school mainly provides opportunities for",
    options: ["A) creativity, application of concepts and communication", "B) copying projects from the internet", "C) memorising textbook answers", "D) competition only"],
    answer: "A",
    explanation: "Exhibitions show application and creativity."
  },
  {
    id: 31496, section: "Science",
    text: "Concept maps in science teaching help learners to",
    options: ["A) memorise isolated facts", "B) practise handwriting", "C) avoid reading", "D) see relationships among concepts"],
    answer: "D",
    explanation: "Concept maps show links between ideas."
  },
  {
    id: 31497, section: "Science",
    text: "Which is an example of a science misconception commonly held by students?",
    options: ["A) Plants make food in the presence of sunlight", "B) Heavier objects fall faster than lighter ones in the absence of air resistance", "C) The Earth revolves around the Sun", "D) Sound needs a medium to travel"],
    answer: "B",
    explanation: "In a vacuum, all objects fall at the same rate."
  },
  {
    id: 31498, section: "Science",
    text: "A teacher uses a plastic bottle, a balloon and a straw to show how lungs work. This is an example of",
    options: ["A) a textbook diagram", "B) a lecture", "C) an expensive laboratory apparatus", "D) an improvised low-cost model"],
    answer: "D",
    explanation: "Improvised models make abstract ideas concrete at little cost."
  },
  {
    id: 31499, section: "Science",
    text: "The evaluation of practical skills in science should include",
    options: ["A) observation of how students handle materials, record data and draw conclusions", "B) only a written test on definitions", "C) only the final answer", "D) only checking the neatness of records"],
    answer: "A",
    explanation: "Practical skills are assessed while students perform tasks."
  },
  {
    id: 31500, section: "Science",
    text: "Remedial teaching in science for students who confuse \"mass\" and \"weight\" should involve",
    options: ["A) repeating definitions many times", "B) ignoring the confusion", "C) giving a lower grade", "D) activities with a spring balance and discussion of gravity's role"],
    answer: "D",
    explanation: "Hands-on activities clarify the difference."
  }
];
