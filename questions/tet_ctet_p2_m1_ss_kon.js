// tet_ctet_p2_m1_ss_kon.js – Dr Shetye Academic Programme · ExcelBicholim
// CTET Paper II Mock 1 · Social Studies (Konkani) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 31501–31650
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "c2_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–39.", text: "In 1954, a young doctor arrived in a remote village with a single bag of medicines and a borrowed bicycle. There was no hospital for forty kilometres, and most families treated illness with whatever remedies their grandparents had used. The doctor did not begin by giving lectures. Instead, he spent the first months listening — to mothers who had lost children to fever, to farmers who could not afford to stop working, and to the village healer who knew every plant on the hillside.\nSlowly he earned their trust. He learnt from the healer which herbs were useful and explained, in turn, why boiling water could prevent the diseases that came every monsoon. He trained a group of young women to recognise early signs of danger in newborn babies. Within a decade, the number of infant deaths in the village had fallen sharply.\nYears later, when he was asked about his success, the doctor said that he had brought very little medicine. \"What I brought,\" he said, \"was the willingness to listen. The village already had most of the answers. It needed someone to join the pieces together.\"" },
  "c2_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 40–45.", text: "The city wakes before the sun,\nIts engines grumble, one by one;\nThe milkman's bell, the hawker's cry,\nThe crows that argue in the sky.\n\nBut in my window, on the sill,\nA tiny plant stands green and still;\nIt does not race, it does not roar,\nIt simply grows a little more." },
  "c2_kon_passage_k1": { title: "Passage", label: "सकयलो उतारो वाचून प्रस्नांचीं जापो दियात. (Q76–83) (Q76–83)", text: "गोंयांत काजू हें एक म्हत्वाचें पीक. सोळाव्या शेंकड्यांत पुर्तुगेजांनी काजवाचीं झाडां ब्राझीलांतल्यान गोंयांत हाडलीं अशें मानतात. सुरवातीक हीं झाडां दोंगराचेर मातयेची धूप आडावपाक लायलीं. उपरांत काजवाच्या बियांक आनी बोंडांक व्हडलें म्हत्व आयलें.\nमार्च-एप्रील म्हयन्यांनी काजवाचो हंगाम आसता. बोंडां पिकल्या उपरांत तांचो रोस काडटात आनी तातूंतल्यान उराक आनी फेणी तयार करतात. बियो भाजून काजू गर काडटात, जो देशांत आनी परदेशांत विकतात. हजारांनी कुटुंबांचें जिवीत ह्या पिकाचेर आदारून आसा." },
  "c2_kon_passage_k2": { title: "Passage", label: "सकयलो उतारो वाचून प्रस्नांचीं जापो दियात. (Q84–90) (Q84–90)", text: "आमची आजी दर सांजेर जाळीं विणटा. आमचो बापूय नुस्तेकार. दर्यार वचून आयल्या उपरांत जाळीं खूबदां फाटटात. आजी तीं जाळीं सुदारता. एक दीस हांवें आजयेक विचारलें, \"आजी, तुका कंटाळो येना?\" आजी हांसली आनी म्हणलें, \"हें जाळें आमच्या घराक जेवण दिता. ताची सेवा करप म्हणल्यार आमच्या घराची सेवा करप.\" त्या दिसा सावन हांवूय आजयेकडल्यान जाळीं सुदारपाक शिकतां." }
};

var questions = [
  {
    id: 31501, section: "Child Development & Pedagogy",
    text: "Which statement about adolescence is correct?",
    options: ["A) It is a period of rapid physical, emotional and social change", "B) Peer influence is minimal during adolescence", "C) Abstract thinking declines in adolescence", "D) It is a period of slow and steady growth"],
    answer: "A",
    explanation: "Puberty brings rapid changes; peers become important and abstract thinking develops."
  },
  {
    id: 31502, section: "Child Development & Pedagogy",
    text: "A teacher of Class 8 notices that her students often question rules and want reasons. According to Piaget, this is because they",
    options: ["A) are in the sensorimotor stage", "B) are developing formal operational thinking", "C) lack conservation", "D) are egocentric like pre-schoolers"],
    answer: "B",
    explanation: "Formal operational thinkers reason abstractly and question."
  },
  {
    id: 31503, section: "Child Development & Pedagogy",
    text: "The concept of \"zone of proximal development\" implies that the teacher should",
    options: ["A) avoid helping learners", "B) set tasks slightly above the learner's current level and provide support", "C) set tasks far beyond the learner's ability", "D) set tasks the learner can already do easily"],
    answer: "B",
    explanation: "Learning is best within the ZPD with scaffolding."
  },
  {
    id: 31504, section: "Child Development & Pedagogy",
    text: "Kohlberg's theory of moral development is based on",
    options: ["A) religious knowledge", "B) the reasoning behind moral decisions", "C) the number of good deeds", "D) the punishment given by parents"],
    answer: "B",
    explanation: "Kohlberg analysed the reasons people give in moral dilemmas."
  },
  {
    id: 31505, section: "Child Development & Pedagogy",
    text: "Carol Gilligan criticised Kohlberg's theory mainly for",
    options: ["A) being biased towards a male perspective and ignoring the ethics of care", "B) being too focused on children", "C) being based on animal studies", "D) ignoring cognitive development"],
    answer: "A",
    explanation: "Gilligan proposed an ethics of care."
  },
  {
    id: 31506, section: "Child Development & Pedagogy",
    text: "Which is an example of crystallised intelligence?",
    options: ["A) Memorising a random number", "B) Vocabulary and general knowledge acquired over years", "C) Solving a completely new puzzle", "D) Reaction speed"],
    answer: "B",
    explanation: "Crystallised intelligence is accumulated knowledge (Cattell)."
  },
  {
    id: 31507, section: "Child Development & Pedagogy",
    text: "Sternberg's triarchic theory includes",
    options: ["A) fluid and crystallised intelligence", "B) verbal, numerical and spatial intelligence", "C) analytical, creative and practical intelligence", "D) general and specific factors"],
    answer: "C",
    explanation: "Sternberg's three components are analytical, creative and practical."
  },
  {
    id: 31508, section: "Child Development & Pedagogy",
    text: "The construct of intelligence is criticised today because",
    options: ["A) intelligence is identical in all people", "B) a single IQ score cannot capture the many abilities of a person and can be culturally biased", "C) IQ tests are too easy", "D) intelligence does not exist"],
    answer: "B",
    explanation: "Multiple and contextual views challenge a single-score notion."
  },
  {
    id: 31509, section: "Child Development & Pedagogy",
    text: "Gender roles are",
    options: ["A) fixed by biology", "B) unaffected by schools", "C) the same in every culture", "D) learnt through socialization and can change"],
    answer: "D",
    explanation: "Gender is a social construct."
  },
  {
    id: 31510, section: "Child Development & Pedagogy",
    text: "Which classroom practice challenges gender stereotypes?",
    options: ["A) Assigning leadership roles and lab tasks equally to girls and boys", "B) Asking girls to clean the class and boys to move furniture", "C) Asking only boys to answer science questions", "D) Making separate rules for girls and boys"],
    answer: "A",
    explanation: "Equal roles counter stereotypes."
  },
  {
    id: 31511, section: "Child Development & Pedagogy",
    text: "Individual differences among learners arise from",
    options: ["A) schooling alone", "B) heredity alone", "C) age alone", "D) both heredity and environment, including language, culture and socio-economic background"],
    answer: "D",
    explanation: "Many factors combine to create differences."
  },
  {
    id: 31512, section: "Child Development & Pedagogy",
    text: "School-based assessment is beneficial because",
    options: ["A) it removes the need for teaching", "B) it is a one-time test", "C) the teacher who knows the learner assesses continuously in real contexts", "D) it is done only by outside examiners"],
    answer: "C",
    explanation: "It is integrated with teaching and done by the teacher."
  },
  {
    id: 31513, section: "Child Development & Pedagogy",
    text: "Which question promotes critical thinking in Class 7?",
    options: ["A) Do you think the decision of the king in the story was fair? Why?", "B) Who was the king in the story?", "C) How many sons did the king have?", "D) Where did the king live?"],
    answer: "A",
    explanation: "Evaluative \"why\" questions build critical thinking."
  },
  {
    id: 31514, section: "Child Development & Pedagogy",
    text: "The main aim of continuous and comprehensive evaluation is to",
    options: ["A) give ranks", "B) assess all aspects of a learner's development throughout the year", "C) reduce teachers' workload", "D) conduct more examinations"],
    answer: "B",
    explanation: "CCE is regular and covers scholastic and co-scholastic areas."
  },
  {
    id: 31515, section: "Child Development & Pedagogy",
    text: "Which of the following is the best example of assessment of learning?",
    options: ["A) Giving oral feedback during a lesson", "B) Observing students during group work", "C) Self-assessment checklists while learning", "D) A summative test at the end of a unit"],
    answer: "D",
    explanation: "Assessment OF learning certifies achievement at the end."
  },
  {
    id: 31516, section: "Child Development & Pedagogy",
    text: "Inclusive education primarily emphasises",
    options: ["A) uniform teaching for all", "B) admitting only children without disabilities", "C) separate schools for different abilities", "D) adapting the school system to meet the needs of all learners"],
    answer: "D",
    explanation: "The system adjusts to learners."
  },
  {
    id: 31517, section: "Child Development & Pedagogy",
    text: "A student with ADHD in your class will benefit most from",
    options: ["A) short tasks, clear routines and frequent breaks", "B) being made to sit at the back", "C) being punished for restlessness", "D) long lectures without movement"],
    answer: "A",
    explanation: "Structured routines and short tasks support attention."
  },
  {
    id: 31518, section: "Child Development & Pedagogy",
    text: "The Rights of Persons with Disabilities Act 2016 provides for",
    options: ["A) separate education only in special schools", "B) no reservation in higher education", "C) education only up to Class 5", "D) free education for children with benchmark disabilities and inclusive education"],
    answer: "D",
    explanation: "It mandates inclusive education and free education (6–18 years) for children with benchmark disabilities."
  },
  {
    id: 31519, section: "Child Development & Pedagogy",
    text: "Talented and creative learners need",
    options: ["A) strict silence in class", "B) to be kept away from projects", "C) open-ended challenges and opportunities to pursue their interests", "D) the same drill as everyone else"],
    answer: "C",
    explanation: "Enrichment and challenge nurture talent."
  },
  {
    id: 31520, section: "Child Development & Pedagogy",
    text: "For children from disadvantaged backgrounds, the teacher should",
    options: ["A) build on their experiences, give extra support and hold high expectations", "B) teach them a reduced curriculum", "C) seat them separately", "D) assume that they cannot learn"],
    answer: "A",
    explanation: "High expectations with support help disadvantaged learners."
  },
  {
    id: 31521, section: "Child Development & Pedagogy",
    text: "Learners construct knowledge best when",
    options: ["A) they listen silently", "B) they copy notes", "C) they connect new ideas with previous experiences and discuss them", "D) they learn only from textbooks"],
    answer: "C",
    explanation: "Constructivism stresses prior knowledge and social interaction."
  },
  {
    id: 31522, section: "Child Development & Pedagogy",
    text: "Which strategy helps learners who \"fail\" in school?",
    options: ["A) Identifying their specific difficulties and changing teaching approaches", "B) Making them repeat the year", "C) Ignoring them", "D) Labelling them as slow"],
    answer: "A",
    explanation: "Diagnosis and adapted teaching address failure."
  },
  {
    id: 31523, section: "Child Development & Pedagogy",
    text: "Cognition and emotion are related in such a way that",
    options: ["A) emotions influence attention, memory and motivation for learning", "B) cognition stops when emotions are present", "C) only negative emotions help learning", "D) emotions have no role in learning"],
    answer: "A",
    explanation: "Emotions and thinking are closely linked."
  },
  {
    id: 31524, section: "Child Development & Pedagogy",
    text: "Motivation that comes from a desire to master a task for its own sake is called",
    options: ["A) negative reinforcement", "B) intrinsic motivation", "C) punishment", "D) extrinsic motivation"],
    answer: "B",
    explanation: "It comes from within the learner."
  },
  {
    id: 31525, section: "Child Development & Pedagogy",
    text: "A student who does well because of encouragement and high expectations from the teacher illustrates the",
    options: ["A) placebo effect", "B) Pygmalion effect", "C) halo effect", "D) Hawthorne effect only"],
    answer: "B",
    explanation: "Teacher expectations can raise student performance."
  },
  {
    id: 31526, section: "Child Development & Pedagogy",
    text: "Children's \"alternative conceptions\" in science should be",
    options: ["A) accepted as correct", "B) punished", "C) identified and addressed through activities that challenge them", "D) ignored as they disappear on their own"],
    answer: "C",
    explanation: "Conceptual change requires deliberate teaching."
  },
  {
    id: 31527, section: "Child Development & Pedagogy",
    text: "Which is an environmental factor that affects learning?",
    options: ["A) Health of the learner", "B) Interest of the learner", "C) Noise and poor lighting in the classroom", "D) Aptitude"],
    answer: "C",
    explanation: "Physical surroundings are environmental factors."
  },
  {
    id: 31528, section: "Child Development & Pedagogy",
    text: "A teacher asks students to explain how they solved a problem and what they would do differently. This promotes",
    options: ["A) rote learning", "B) forgetting", "C) metacognition", "D) conditioning"],
    answer: "C",
    explanation: "Thinking about one's own thinking is metacognition."
  },
  {
    id: 31529, section: "Child Development & Pedagogy",
    text: "Learning in a social context means that",
    options: ["A) learning happens only in social science", "B) only teachers can teach", "C) learners must study alone", "D) knowledge is built through interaction with others and the community"],
    answer: "D",
    explanation: "Social interaction shapes learning."
  },
  {
    id: 31530, section: "Child Development & Pedagogy",
    text: "Which is the best example of a child acting as a \"scientific investigator\"?",
    options: ["A) A child memorises a list of transparent materials", "B) A child copies the definition of transparency", "C) A child listens to the teacher's explanation only", "D) A child tests which materials let light pass by trying them with a torch"],
    answer: "D",
    explanation: "Testing ideas through investigation is scientific inquiry."
  },
  {
    id: 31531, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "What did the doctor do during his first months in the village?",
    options: ["A) He sold medicines", "B) He gave lectures on modern medicine", "C) He listened to the villagers and the local healer", "D) He built a large hospital"],
    answer: "C",
    explanation: "\"He spent the first months listening.\""
  },
  {
    id: 31532, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "Why did families in the village use old remedies?",
    options: ["A) There was no hospital nearby", "B) The healer forced them", "C) They disliked doctors", "D) Medicines were free"],
    answer: "A",
    explanation: "The nearest hospital was forty kilometres away."
  },
  {
    id: 31533, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "What did the doctor explain to the villagers?",
    options: ["A) They should leave the village", "B) Boiling water could prevent monsoon diseases", "C) Fever cannot be treated", "D) Herbs were useless"],
    answer: "B",
    explanation: "He explained why boiling water could prevent diseases."
  },
  {
    id: 31534, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "The young women were trained to",
    options: ["A) recognise early signs of danger in newborn babies", "B) teach in the village school", "C) ride bicycles", "D) grow herbs for sale"],
    answer: "A",
    explanation: "They learnt to spot danger signs in newborns."
  },
  {
    id: 31535, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "The word \"remote\" in the first sentence means",
    options: ["A) well-known", "B) far away from towns and facilities", "C) modern", "D) very crowded"],
    answer: "B",
    explanation: "A remote village is isolated and far from facilities."
  },
  {
    id: 31536, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "\"The village already had most of the answers\" suggests that",
    options: ["A) modern medicine is useless", "B) the villagers did not need any help", "C) the doctor was not qualified", "D) local knowledge, when combined with new ideas, can solve problems"],
    answer: "D",
    explanation: "The doctor \"joined the pieces\" of existing knowledge."
  },
  {
    id: 31537, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "Which quality of the doctor is most highlighted?",
    options: ["A) Impatience", "B) Strictness", "C) Humility and willingness to listen", "D) Wealth"],
    answer: "C",
    explanation: "He credits listening rather than his medicines."
  },
  {
    id: 31538, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "\"He earned their trust.\" The word \"earned\" here means",
    options: ["A) stole", "B) bought with money", "C) demanded", "D) gained through effort and behaviour"],
    answer: "D",
    explanation: "Trust was gained over time by his actions."
  },
  {
    id: 31539, section: "English (Language I)",
    passage: "c2_eng_passage_e1",
    text: "\"Within a decade, the number of infant deaths in the village had fallen sharply.\" The verb form \"had fallen\" is in the",
    options: ["A) simple past tense", "B) present perfect tense", "C) future perfect tense", "D) past perfect tense"],
    answer: "D",
    explanation: "had + past participle = past perfect."
  },
  {
    id: 31540, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "\"Its engines grumble\" is an example of",
    options: ["A) personification", "B) oxymoron", "C) hyperbole", "D) simile"],
    answer: "A",
    explanation: "Engines are given the human action of grumbling."
  },
  {
    id: 31541, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "Which sounds of the city are mentioned in the first stanza?",
    options: ["A) Rain and thunder", "B) Children singing", "C) Engines, the milkman's bell, the hawker's cry and crows", "D) Temple bells and music"],
    answer: "C",
    explanation: "All four are mentioned in the first stanza."
  },
  {
    id: 31542, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "The plant on the window sill is contrasted with",
    options: ["A) the milkman", "B) the sun", "C) the noisy, hurried city", "D) the crows"],
    answer: "C",
    explanation: "Its stillness contrasts with the city's rush and noise."
  },
  {
    id: 31543, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "\"It does not race, it does not roar\" — the repetition of \"it does not\" is used for",
    options: ["A) rhyme only", "B) confusion", "C) humour", "D) emphasis"],
    answer: "D",
    explanation: "Repetition emphasises the plant's calmness."
  },
  {
    id: 31544, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "The message of the poem is that",
    options: ["A) plants should be kept indoors", "B) cities are better than villages", "C) noise is good for growth", "D) quiet, steady growth matters even in a busy world"],
    answer: "D",
    explanation: "The plant \"simply grows a little more\" amid the rush."
  },
  {
    id: 31545, section: "English (Language I)",
    passage: "c2_eng_passage_e2",
    text: "The word \"sill\" refers to",
    options: ["A) a street", "B) the flat ledge at the bottom of a window", "C) a type of plant", "D) a bell"],
    answer: "B",
    explanation: "A window sill is the ledge at its base."
  },
  {
    id: 31546, section: "English (Language I)",
    text: "Which approach is based on the belief that language is a set of habits formed through repetition and reinforcement?",
    options: ["A) Audio-lingual method", "B) Whole language approach", "C) Communicative approach", "D) Task-based learning"],
    answer: "A",
    explanation: "The audio-lingual method is rooted in behaviourism."
  },
  {
    id: 31547, section: "English (Language I)",
    text: "The main objective of teaching English at the upper primary stage is to",
    options: ["A) help learners use English for communication and learning across subjects", "B) teach only literature", "C) prepare learners only for exams", "D) make learners memorise grammar rules"],
    answer: "A",
    explanation: "Communicative and academic use of English is the aim."
  },
  {
    id: 31548, section: "English (Language I)",
    text: "Which of these activities best develops writing skills in Class 8?",
    options: ["A) Learning letter formats by heart", "B) Copying a model letter", "C) Filling blanks in sentences", "D) Drafting, peer-reviewing and revising a letter to the editor"],
    answer: "D",
    explanation: "Process writing for a real audience builds skill."
  },
  {
    id: 31549, section: "English (Language I)",
    text: "Which is an example of a \"pre-reading\" activity?",
    options: ["A) Doing a grammar exercise on the text", "B) Writing a summary", "C) Discussing the title and pictures to predict what the story is about", "D) Answering comprehension questions"],
    answer: "C",
    explanation: "Prediction from title and pictures activates prior knowledge."
  },
  {
    id: 31550, section: "English (Language I)",
    text: "When students read a newspaper to find the score of a match, they are",
    options: ["A) reading aloud", "B) reading intensively", "C) scanning", "D) skimming"],
    answer: "C",
    explanation: "Looking for specific information is scanning."
  },
  {
    id: 31551, section: "English (Language I)",
    text: "A teacher teaches the rule of reported speech first and then gives examples. This is",
    options: ["A) the inductive method", "B) the deductive method", "C) the natural method", "D) the direct method"],
    answer: "B",
    explanation: "Rule first, then examples = deductive."
  },
  {
    id: 31552, section: "English (Language I)",
    text: "The best way to develop a love for reading in learners is to",
    options: ["A) test them on every book they read", "B) punish learners who do not read", "C) provide a variety of interesting books and time for free reading", "D) give only textbook lessons"],
    answer: "C",
    explanation: "Choice and free reading foster the reading habit."
  },
  {
    id: 31553, section: "English (Language I)",
    text: "According to the NCF 2005 position on English, English should be taught",
    options: ["A) along with other Indian languages, as part of multilingual education", "B) replacing all other languages", "C) only through grammar", "D) only from Class 6"],
    answer: "A",
    explanation: "NCF 2005 places English within a multilingual framework."
  },
  {
    id: 31554, section: "English (Language I)",
    text: "A learner says, \"Yesterday I go to the market.\" This is an example of",
    options: ["A) a slip of the tongue that the learner can always correct", "B) an error that shows a gap in learning the past tense", "C) a spelling mistake", "D) a dialect form that is always correct"],
    answer: "B",
    explanation: "Systematic tense errors show developing knowledge."
  },
  {
    id: 31555, section: "English (Language I)",
    text: "Which is the most appropriate tool to assess speaking skills?",
    options: ["A) A spelling test", "B) A rubric with criteria such as fluency, pronunciation and vocabulary", "C) A dictation test", "D) A multiple-choice test"],
    answer: "B",
    explanation: "Rubrics make oral assessment clear and fair."
  },
  {
    id: 31556, section: "English (Language I)",
    text: "Which teaching aid is most effective for teaching stress and intonation?",
    options: ["A) Audio recordings of native or fluent speakers", "B) A grammar book", "C) A dictionary without pronunciation", "D) A chart of verbs"],
    answer: "A",
    explanation: "Listening to models helps learners notice stress and intonation."
  },
  {
    id: 31557, section: "English (Language I)",
    text: "A teacher integrates a science text about plants into the English class. This reflects",
    options: ["A) rote learning", "B) language across the curriculum", "C) the audio-lingual method", "D) grammar-translation"],
    answer: "B",
    explanation: "Language is learnt through content from other subjects."
  },
  {
    id: 31558, section: "English (Language I)",
    text: "A remedial programme for learners who cannot read fluently in Class 6 should begin with",
    options: ["A) asking them to memorise the textbook", "B) excluding them from reading activities", "C) giving them difficult texts", "D) identifying their current reading level and specific difficulties"],
    answer: "D",
    explanation: "Diagnosis comes first."
  },
  {
    id: 31559, section: "English (Language I)",
    text: "Group work in a language class mainly helps learners to",
    options: ["A) practise language in interaction and learn from peers", "B) copy answers", "C) avoid speaking", "D) keep the class silent"],
    answer: "A",
    explanation: "Collaborative tasks increase language use."
  },
  {
    id: 31560, section: "English (Language I)",
    text: "The use of mother tongue in the English classroom should be",
    options: ["A) used only for scolding", "B) judicious, to clarify meaning and support learning", "C) the main language of instruction always", "D) completely banned"],
    answer: "B",
    explanation: "Careful use of the mother tongue supports comprehension."
  },
  {
    id: 31561, section: "Konkani (Language II)",
    text: "The main aim of teaching Language II at the upper primary level is",
    options: ["A) to memorise the grammar book", "B) to translate texts into English", "C) to develop the ability to understand, enjoy and use the language in varied contexts", "D) to prepare only for examinations"],
    answer: "C",
    explanation: "Communicative and literary competence is the aim."
  },
  {
    id: 31562, section: "Konkani (Language II)",
    text: "Which is the most suitable activity to develop creative writing in Language II?",
    options: ["A) Writing dictation", "B) Writing a story from a picture or a given beginning", "C) Copying a paragraph", "D) Filling in blanks with grammar words"],
    answer: "B",
    explanation: "Picture or prompt-based story writing encourages creativity."
  },
  {
    id: 31563, section: "Konkani (Language II)",
    text: "To teach a poem in Konkani or Marathi effectively, the teacher should first",
    options: ["A) ask students to memorise it", "B) recite it with proper rhythm and feeling", "C) explain every word's grammar", "D) give a test on it"],
    answer: "B",
    explanation: "Model recitation helps learners feel the poem."
  },
  {
    id: 31564, section: "Konkani (Language II)",
    text: "Which is the best way to teach new vocabulary in Class 7?",
    options: ["A) By giving lists of words to memorise", "B) By asking students to copy dictionary meanings", "C) By translating each word into English", "D) Through context in reading passages and by using the words in sentences"],
    answer: "D",
    explanation: "Contextual learning makes vocabulary stick."
  },
  {
    id: 31565, section: "Konkani (Language II)",
    text: "A student writes many spelling errors in Marathi. The teacher should",
    options: ["A) give zero marks", "B) identify patterns in the errors and give focused practice", "C) ask the student to write each word fifty times", "D) stop the student from writing"],
    answer: "B",
    explanation: "Analysing error patterns guides remedial teaching."
  },
  {
    id: 31566, section: "Konkani (Language II)",
    text: "Debate on a social issue in Language II mainly develops",
    options: ["A) speaking, listening and reasoning skills", "B) memorisation", "C) handwriting", "D) spelling"],
    answer: "A",
    explanation: "Debates combine oral skills with reasoning."
  },
  {
    id: 31567, section: "Konkani (Language II)",
    text: "Which of the following is NOT an aim of language assessment?",
    options: ["A) Planning further teaching", "B) Giving feedback for improvement", "C) Finding learners' strengths and weaknesses", "D) Labelling learners as failures"],
    answer: "D",
    explanation: "Assessment should support learning, not label."
  },
  {
    id: 31568, section: "Konkani (Language II)",
    text: "The use of language games in the classroom helps to",
    options: ["A) only entertain", "B) make learning enjoyable and provide meaningful practice", "C) replace all teaching", "D) waste time"],
    answer: "B",
    explanation: "Games give motivating practice."
  },
  {
    id: 31569, section: "Konkani (Language II)",
    text: "A teacher uses a Konkani folk tale to teach a lesson. This helps learners to",
    options: ["A) forget their culture", "B) connect with their culture and enjoy the language", "C) avoid reading", "D) learn only English"],
    answer: "B",
    explanation: "Folk literature links language and culture."
  },
  {
    id: 31570, section: "Konkani (Language II)",
    text: "Which is an example of integrated skill teaching?",
    options: ["A) Students only read silently", "B) Students only write spellings", "C) Students copy notes", "D) Students listen to a radio talk, discuss it and write a summary"],
    answer: "D",
    explanation: "The task uses several skills together."
  },
  {
    id: 31571, section: "Konkani (Language II)",
    text: "Learners who are shy to speak in class should be",
    options: ["A) ignored", "B) forced to speak before the whole school", "C) given lower marks", "D) given opportunities in small groups and pairs first"],
    answer: "D",
    explanation: "Small groups reduce anxiety."
  },
  {
    id: 31572, section: "Konkani (Language II)",
    text: "The main function of grammar in language teaching is to",
    options: ["A) replace reading and writing", "B) test learners", "C) make learners memorise rules", "D) help learners express ideas accurately and clearly"],
    answer: "D",
    explanation: "Grammar supports accurate communication."
  },
  {
    id: 31573, section: "Konkani (Language II)",
    text: "Using children's literature in Language II classes mainly develops",
    options: ["A) handwriting", "B) speed writing", "C) reading habit and imagination", "D) grammar drills"],
    answer: "C",
    explanation: "Literature nurtures imagination and love of reading."
  },
  {
    id: 31574, section: "Konkani (Language II)",
    text: "Self-assessment in language learning helps learners to",
    options: ["A) compete with others", "B) avoid tests", "C) copy from others", "D) reflect on their progress and set goals"],
    answer: "D",
    explanation: "Reflection builds learner autonomy."
  },
  {
    id: 31575, section: "Konkani (Language II)",
    text: "Which practice reflects respect for linguistic diversity in a Goan classroom?",
    options: ["A) Avoiding any discussion of languages", "B) Punishing students who speak their home language", "C) Allowing students to share words and proverbs from Konkani, Marathi, Hindi and other home languages", "D) Using only one language for all communication"],
    answer: "C",
    explanation: "Valuing all home languages is respectful and helps learning."
  },
  {
    id: 31576, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "काजवाचीं झाडां गोंयांत कोणें हाडलीं अशें मानतात?",
    options: ["A) पुर्तुगेजांनी", "B) डचांनी", "C) ब्रिटिशांनी", "D) मुगलांनी"],
    answer: "A",
    explanation: "उताऱ्या प्रमाण पुर्तुगेजांनी तीं ब्राझीलांतल्यान हाडलीं."
  },
  {
    id: 31577, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "काजवाचीं झाडां खंयच्या देशांतल्यान हाडलीं?",
    options: ["A) श्रीलंका", "B) आफ्रिका", "C) ब्राझील", "D) पुर्तुगाल"],
    answer: "C",
    explanation: "\"ब्राझीलांतल्यान गोंयांत हाडलीं.\""
  },
  {
    id: 31578, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "सुरवातीक काजवाचीं झाडां कित्याक लायलीं?",
    options: ["A) दोंगराचेर मातयेची धूप आडावपाक", "B) फेणी करपाक", "C) लाकूड विकपाक", "D) घरां बांदपाक"],
    answer: "A",
    explanation: "सुरवातीचो हेत मातयेची धूप आडावप हो आशिल्लो."
  },
  {
    id: 31579, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "काजवाचो हंगाम केन्ना आसता?",
    options: ["A) मार्च-एप्रील", "B) जून-जुलय", "C) डिसेंबर-जानेवारी", "D) ऑक्टोबर-नोव्हेंबर"],
    answer: "A",
    explanation: "\"मार्च-एप्रील म्हयन्यांनी काजवाचो हंगाम आसता.\""
  },
  {
    id: 31580, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "बोंडांच्या रोसांतल्यान कितें तयार करतात?",
    options: ["A) दूद आनी दही", "B) उराक आनी फेणी", "C) तेल आनी तूप", "D) गूळ आनी साखर"],
    answer: "B",
    explanation: "\"तातूंतल्यान उराक आनी फेणी तयार करतात.\""
  },
  {
    id: 31581, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "काजू गर कशे काडटात?",
    options: ["A) पानां वाटून", "B) झाडां कापून", "C) बियो भाजून", "D) बोंडां उकडून"],
    answer: "C",
    explanation: "\"बियो भाजून काजू गर काडटात.\""
  },
  {
    id: 31582, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "\"हजारांनी कुटुंबांचें जिवीत ह्या पिकाचेर आदारून आसा.\" हाचो अर्थ कितें?",
    options: ["A) कुटुंबां काजू विकत घेनात", "B) काजू खावन लोक दुयेंत पडटात", "C) खूब कुटुंबां काजवाच्या पिकाचेर पोट भरतात", "D) काजवाचें पीक उणें जालां"],
    answer: "C",
    explanation: "आदारून आसप म्हणल्यार निर्भर आसप."
  },
  {
    id: 31583, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k1",
    text: "ह्या उताऱ्याक योग्य माथाळो कोणतो?",
    options: ["A) गोंयचें काजू", "B) पावसाळ्यांतलें शेत", "C) ब्राझीलाची भोंवडी", "D) गोंयचे दर्यादेग"],
    answer: "A",
    explanation: "उतारो काजवाचो इतिहास आनी उपेग सांगता."
  },
  {
    id: 31584, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "आजी दर सांजेर कितें करता?",
    options: ["A) जाळीं विणटा आनी सुदारता", "B) जेवण रांदता", "C) न्हिदता", "D) बाजारांत वता"],
    answer: "A",
    explanation: "\"आमची आजी दर सांजेर जाळीं विणटा.\""
  },
  {
    id: 31585, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "बापूय कसलो वेवसाय करता?",
    options: ["A) दुकानदार", "B) शिक्षक", "C) नुस्तेकार (मासळी धरपी)", "D) शेतकार"],
    answer: "C",
    explanation: "\"आमचो बापूय नुस्तेकार.\""
  },
  {
    id: 31586, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "जाळीं खूबदां कित्याक फाटटात?",
    options: ["A) दर्यार मासळी धरतना वापरल्यान", "B) उंदीर खातात म्हूण", "C) पावसान भिजतात म्हूण", "D) भुरगीं खेळटात म्हूण"],
    answer: "A",
    explanation: "दर्यार वचून आयल्या उपरांत जाळीं फाटटात."
  },
  {
    id: 31587, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "आजयेच्या मतान जाळ्याची सेवा करप म्हणल्यार कितें?",
    options: ["A) बापायक त्रास दिवप", "B) घराची सेवा करप", "C) वेळ वाया घालप", "D) फकत एक खेळ"],
    answer: "B",
    explanation: "जाळें घराक जेवण दिता, म्हूण ताची सेवा घराची सेवा."
  },
  {
    id: 31588, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "\"कंटाळो येना?\" ह्या प्रस्नाचो अर्थ कितें?",
    options: ["A) तुका भूक लागना?", "B) तुका हें काम करून ताप / वैताग येना?", "C) तुका खोस जाता?", "D) तुका न्हीद येना?"],
    answer: "B",
    explanation: "कंटाळो म्हणल्यार एकूच काम करून येवपी वैताग."
  },
  {
    id: 31589, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "कथा सांगपी भुरगें आतां कितें शिकता?",
    options: ["A) जाळीं सुदारपाक", "B) होडी चलोवपाक", "C) पोंवपाक", "D) मासळी विकपाक"],
    answer: "A",
    explanation: "\"हांवूय आजयेकडल्यान जाळीं सुदारपाक शिकतां.\""
  },
  {
    id: 31590, section: "Konkani (Language II)",
    passage: "c2_kon_passage_k2",
    text: "उताऱ्यांतल्यान खंयचें मोल स्पश्ट दिसता?",
    options: ["A) स्पर्धा", "B) आळशीपण", "C) पयशांचो लोभ", "D) श्रमाचो मान आनी कुटुंबा विशीं जापसालदारकी"],
    answer: "D",
    explanation: "आजी आपलें काम मानान आनी जापसालदारकेन करता."
  },
  {
    id: 31591, section: "Social Studies",
    text: "The earliest evidence of farming and herding in the Indian subcontinent comes from",
    options: ["A) Lothal", "B) Mohenjodaro", "C) Kalibangan", "D) Mehrgarh"],
    answer: "D",
    explanation: "Mehrgarh (in present-day Pakistan) shows early farming and animal domestication."
  },
  {
    id: 31592, section: "Social Studies",
    text: "Burzahom in Kashmir is known for",
    options: ["A) a dockyard", "B) the Great Bath", "C) pit houses of the Neolithic period", "D) rock-cut temples"],
    answer: "C",
    explanation: "People at Burzahom lived in pit houses."
  },
  {
    id: 31593, section: "Social Studies",
    text: "Which Harappan site is known for its water reservoirs and a large signboard?",
    options: ["A) Dholavira", "B) Mohenjodaro", "C) Harappa", "D) Lothal"],
    answer: "A",
    explanation: "Dholavira had a remarkable water-management system and a signboard."
  },
  {
    id: 31594, section: "Social Studies",
    text: "The Vajji was an example of",
    options: ["A) a temple town", "B) a Mughal province", "C) an empire ruled by one king", "D) a gana or sangha (republic) ruled by many"],
    answer: "D",
    explanation: "Vajji had a form of government in which power was shared by many."
  },
  {
    id: 31595, section: "Social Studies",
    text: "Mahavira preached in",
    options: ["A) Persian", "B) Prakrit", "C) Tamil", "D) Sanskrit"],
    answer: "B",
    explanation: "Mahavira taught in Prakrit so that ordinary people could understand."
  },
  {
    id: 31596, section: "Social Studies",
    text: "Ashoka's dhamma included",
    options: ["A) animal sacrifice", "B) conquest of other kingdoms", "C) worship of a single god", "D) respect for elders, kindness to animals and tolerance of other religions"],
    answer: "D",
    explanation: "Ashoka's dhamma emphasised ethical conduct, not a new religion."
  },
  {
    id: 31597, section: "Social Studies",
    text: "The concept of zero and the idea that the Earth rotates on its axis are associated with",
    options: ["A) Aryabhata", "B) Kalidasa", "C) Charaka", "D) Banabhatta"],
    answer: "A",
    explanation: "Aryabhata worked during the Gupta period."
  },
  {
    id: 31598, section: "Social Studies",
    text: "The tripartite struggle was fought for control over",
    options: ["A) Kanauj", "B) Delhi", "C) Thanjavur", "D) Pataliputra"],
    answer: "A",
    explanation: "Gurjara-Pratiharas, Rashtrakutas and Palas fought for Kanauj."
  },
  {
    id: 31599, section: "Social Studies",
    text: "Alauddin Khalji is known for",
    options: ["A) token currency", "B) market control and a large standing army", "C) shifting the capital to Daulatabad", "D) building the Qutb Minar"],
    answer: "B",
    explanation: "He controlled prices and maintained a standing army."
  },
  {
    id: 31600, section: "Social Studies",
    text: "Who was the author of Ain-i-Akbari?",
    options: ["A) Ibn Battuta", "B) Abul Fazl", "C) Babur", "D) Badauni"],
    answer: "B",
    explanation: "Abul Fazl wrote the Akbarnama and Ain-i-Akbari."
  },
  {
    id: 31601, section: "Social Studies",
    text: "Shivaji's council of eight ministers was called",
    options: ["A) Diwan-i-Am", "B) Navaratna", "C) Panchayat", "D) Ashtapradhan"],
    answer: "D",
    explanation: "Shivaji's administration had the Ashtapradhan."
  },
  {
    id: 31602, section: "Social Studies",
    text: "The Bhakti saint Tukaram composed his abhangs in",
    options: ["A) Kannada", "B) Hindi", "C) Marathi", "D) Tamil"],
    answer: "C",
    explanation: "Tukaram was a Marathi Bhakti poet of the Warkari tradition."
  },
  {
    id: 31603, section: "Social Studies",
    text: "The Battle of Plassey (1757) was fought between the English East India Company and",
    options: ["A) Tipu Sultan", "B) Haidar Ali", "C) Siraj-ud-Daulah", "D) Mir Qasim"],
    answer: "C",
    explanation: "Robert Clive defeated Siraj-ud-Daulah at Plassey."
  },
  {
    id: 31604, section: "Social Studies",
    text: "The Ryotwari settlement was introduced in the Madras Presidency by",
    options: ["A) Thomas Munro", "B) Lord Dalhousie", "C) Holt Mackenzie", "D) Lord Cornwallis"],
    answer: "A",
    explanation: "Under Ryotwari, revenue was settled directly with the cultivator (ryot)."
  },
  {
    id: 31605, section: "Social Studies",
    text: "The Revolt of 1857 in Jhansi was led by",
    options: ["A) Rani Lakshmibai", "B) Begum Hazrat Mahal", "C) Nana Saheb", "D) Kunwar Singh"],
    answer: "A",
    explanation: "Rani Lakshmibai led the revolt in Jhansi."
  },
  {
    id: 31606, section: "Social Studies",
    text: "Gulamgiri (Slavery), a book against caste injustice, was written by",
    options: ["A) Jyotirao Phule", "B) Raja Rammohun Roy", "C) Periyar", "D) B. R. Ambedkar"],
    answer: "A",
    explanation: "Jyotirao Phule wrote Gulamgiri in 1873."
  },
  {
    id: 31607, section: "Social Studies",
    text: "The Jallianwala Bagh massacre took place in",
    options: ["A) 1905", "B) 1942", "C) 1930", "D) 1919"],
    answer: "D",
    explanation: "It occurred on 13 April 1919 in Amritsar."
  },
  {
    id: 31608, section: "Social Studies",
    text: "The Dandi March of 1930 was undertaken to break the",
    options: ["A) Rowlatt Act", "B) press law", "C) forest law", "D) salt law"],
    answer: "D",
    explanation: "Gandhiji marched to Dandi to make salt and defy the salt tax."
  },
  {
    id: 31609, section: "Social Studies",
    text: "The Constitution of India came into force on",
    options: ["A) 15 August 1947", "B) 30 January 1948", "C) 26 January 1950", "D) 26 November 1949"],
    answer: "C",
    explanation: "It was adopted on 26 November 1949 and came into force on 26 January 1950."
  },
  {
    id: 31610, section: "Social Studies",
    text: "Goa attained statehood on",
    options: ["A) 16 January 1967", "B) 1 November 1956", "C) 30 May 1987", "D) 19 December 1961"],
    answer: "C",
    explanation: "Goa became the 25th state of India on 30 May 1987."
  },
  {
    id: 31611, section: "Social Studies",
    text: "Places on the same longitude have",
    options: ["A) the same day length all year", "B) the same climate", "C) the same local time", "D) the same latitude"],
    answer: "C",
    explanation: "Local time depends on longitude."
  },
  {
    id: 31612, section: "Social Studies",
    text: "The Earth's axis is tilted, and it revolves around the Sun. This causes",
    options: ["A) tides", "B) changes in seasons", "C) day and night", "D) earthquakes"],
    answer: "B",
    explanation: "Revolution with an inclined axis causes seasons."
  },
  {
    id: 31613, section: "Social Studies",
    text: "The summer solstice in the Northern Hemisphere falls on",
    options: ["A) 21 March", "B) 21 June", "C) 22 December", "D) 23 September"],
    answer: "B",
    explanation: "On 21 June the Sun is overhead at the Tropic of Cancer."
  },
  {
    id: 31614, section: "Social Studies",
    text: "The innermost layer of the Earth is the",
    options: ["A) crust", "B) mantle", "C) core", "D) lithosphere"],
    answer: "C",
    explanation: "The Earth has crust, mantle and core."
  },
  {
    id: 31615, section: "Social Studies",
    text: "Weathering differs from erosion because weathering",
    options: ["A) happens only in deserts", "B) breaks down rocks in place, while erosion carries material away", "C) carries soil away by rivers", "D) builds mountains"],
    answer: "B",
    explanation: "Erosion involves removal and transport."
  },
  {
    id: 31616, section: "Social Studies",
    text: "The approximate percentage of nitrogen in the air is",
    options: ["A) 78%", "B) 0.04%", "C) 21%", "D) 50%"],
    answer: "A",
    explanation: "Air is about 78% nitrogen and 21% oxygen."
  },
  {
    id: 31617, section: "Social Studies",
    text: "Tropical evergreen forests are found in regions with",
    options: ["A) snowfall", "B) heavy rainfall throughout the year", "C) very little rainfall", "D) dry summers and cold winters"],
    answer: "B",
    explanation: "Evergreen forests need high rainfall and warmth."
  },
  {
    id: 31618, section: "Social Studies",
    text: "Jute is known as the",
    options: ["A) black gold", "B) silver fibre", "C) white gold", "D) golden fibre"],
    answer: "D",
    explanation: "Jute is called the golden fibre."
  },
  {
    id: 31619, section: "Social Studies",
    text: "The Western Ghats in Goa are locally known as the",
    options: ["A) Aravalli", "B) Satpura", "C) Sahyadri", "D) Vindhya"],
    answer: "C",
    explanation: "The Western Ghats are called the Sahyadri."
  },
  {
    id: 31620, section: "Social Studies",
    text: "Which of these is a renewable resource?",
    options: ["A) Petroleum", "B) Coal", "C) Solar energy", "D) Natural gas"],
    answer: "C",
    explanation: "Solar energy is inexhaustible and renewable."
  },
  {
    id: 31621, section: "Social Studies",
    text: "Which body is responsible for land records at the village level in Goa?",
    options: ["A) Collector", "B) Talathi", "C) Police Patil", "D) Sarpanch"],
    answer: "B",
    explanation: "The Talathi maintains land records; the Mamlatdar heads the taluka."
  },
  {
    id: 31622, section: "Social Studies",
    text: "The Governor of a state is appointed by",
    options: ["A) the Legislative Assembly", "B) the Chief Minister", "C) the President of India", "D) the people directly"],
    answer: "C",
    explanation: "Governors are appointed by the President."
  },
  {
    id: 31623, section: "Social Studies",
    text: "The highest court of appeal in India is the",
    options: ["A) Lok Adalat", "B) District Court", "C) High Court", "D) Supreme Court"],
    answer: "D",
    explanation: "The Supreme Court is the apex court."
  },
  {
    id: 31624, section: "Social Studies",
    text: "Public Interest Litigation allows",
    options: ["A) only lawyers to file cases", "B) only the government to file cases", "C) cases only about property", "D) any person or group to approach the court on behalf of those whose rights are violated"],
    answer: "D",
    explanation: "PIL widened access to justice."
  },
  {
    id: 31625, section: "Social Studies",
    text: "The Right to Education became a fundamental right through the",
    options: ["A) 73rd Amendment (1992)", "B) 61st Amendment (1988)", "C) 42nd Amendment (1976)", "D) 86th Amendment (2002)"],
    answer: "D",
    explanation: "Article 21A was inserted by the 86th Amendment."
  },
  {
    id: 31626, section: "Social Studies",
    text: "The Preamble declares India to be a",
    options: ["A) sovereign, socialist, secular, democratic republic", "B) theocratic state", "C) monarchy", "D) military state"],
    answer: "A",
    explanation: "These words appear in the Preamble."
  },
  {
    id: 31627, section: "Social Studies",
    text: "Which is an example of the market chain for a vegetable?",
    options: ["A) Retailer → farmer → consumer", "B) Consumer → farmer → wholesaler", "C) Farmer → wholesaler → retailer → consumer", "D) Wholesaler → consumer → farmer"],
    answer: "C",
    explanation: "Goods move from producer through traders to consumers."
  },
  {
    id: 31628, section: "Social Studies",
    text: "The Forest Rights Act (2006) recognises the rights of",
    options: ["A) forest-dwelling communities over land and forest resources", "B) mining companies", "C) timber merchants only", "D) tourists"],
    answer: "A",
    explanation: "It recognises rights of Adivasis and traditional forest dwellers."
  },
  {
    id: 31629, section: "Social Studies",
    text: "The Bhopal gas tragedy (1984) highlighted the need for",
    options: ["A) more factories", "B) less compensation", "C) stronger safety and environmental laws", "D) weaker regulations"],
    answer: "C",
    explanation: "It exposed weak safety enforcement."
  },
  {
    id: 31630, section: "Social Studies",
    text: "Advertisements often try to influence people by",
    options: ["A) explaining the cost of production", "B) appealing to emotions and building a brand image", "C) giving only scientific facts", "D) discouraging purchases"],
    answer: "B",
    explanation: "Ads shape desires and associations."
  },
  {
    id: 31631, section: "Social Studies",
    text: "The primary purpose of teaching social science is to",
    options: ["A) prepare learners only for competitive exams", "B) help learners understand society and become informed, critical and responsible citizens", "C) make learners memorise facts", "D) teach only the history of rulers"],
    answer: "B",
    explanation: "Social science aims at critical, democratic citizenship."
  },
  {
    id: 31632, section: "Social Studies",
    text: "Which of the following is a primary source for studying the Mughal period?",
    options: ["A) A historical novel written in 2010", "B) Akbarnama", "C) A television serial", "D) A modern textbook"],
    answer: "B",
    explanation: "The Akbarnama was written during Akbar's reign."
  },
  {
    id: 31633, section: "Social Studies",
    text: "A teacher asks students to compare two different historical accounts of the same battle. This develops",
    options: ["A) the ability to evaluate sources and detect bias", "B) map skills only", "C) rote memorisation", "D) spelling"],
    answer: "A",
    explanation: "Comparing sources is a key historical skill."
  },
  {
    id: 31634, section: "Social Studies",
    text: "Which method is most suitable for teaching \"local government\" in Class 6?",
    options: ["A) Reading the chapter aloud", "B) Visiting the village panchayat office and interviewing members", "C) Memorising the definitions", "D) Copying a chart"],
    answer: "B",
    explanation: "First-hand experience makes the concept real."
  },
  {
    id: 31635, section: "Social Studies",
    text: "The use of maps and globes in teaching geography mainly helps students to",
    options: ["A) develop spatial understanding", "B) learn grammar", "C) improve handwriting", "D) memorise dates"],
    answer: "A",
    explanation: "Maps develop spatial thinking."
  },
  {
    id: 31636, section: "Social Studies",
    text: "A social science teacher should handle questions on sensitive topics such as caste and religion by",
    options: ["A) creating a respectful space for discussion based on constitutional values and evidence", "B) allowing hateful comments", "C) imposing personal opinions", "D) avoiding the topics entirely"],
    answer: "A",
    explanation: "Discussion guided by constitutional values builds understanding."
  },
  {
    id: 31637, section: "Social Studies",
    text: "\"Infusion of local history\" means",
    options: ["A) avoiding national history", "B) telling local myths as facts", "C) connecting national history topics with local events, people and places", "D) teaching only local history"],
    answer: "C",
    explanation: "Local examples make history meaningful."
  },
  {
    id: 31638, section: "Social Studies",
    text: "Which of these is an example of a field trip suitable for geography?",
    options: ["A) Watching a cartoon in class", "B) Visiting a river estuary to observe mangroves and tidal changes", "C) Reading a novel", "D) Copying a map"],
    answer: "B",
    explanation: "Field observation brings geography to life."
  },
  {
    id: 31639, section: "Social Studies",
    text: "Which assessment best measures students' understanding of democracy?",
    options: ["A) Asking them to list Articles of the Constitution", "B) Asking them to analyse a case of a local election and explain the role of citizens", "C) Asking them to write the date of the first general election", "D) Asking them to draw the national flag"],
    answer: "B",
    explanation: "Analysis of a real situation reflects understanding."
  },
  {
    id: 31640, section: "Social Studies",
    text: "Project work in social science helps students to",
    options: ["A) avoid group work", "B) memorise the textbook", "C) investigate, collect information and present findings", "D) copy from guides"],
    answer: "C",
    explanation: "Projects develop inquiry and presentation skills."
  },
  {
    id: 31641, section: "Social Studies",
    text: "Dramatisation in history teaching is effective because it",
    options: ["A) is only for entertainment", "B) replaces all evidence", "C) avoids discussion", "D) helps students understand the feelings and situations of people in the past"],
    answer: "D",
    explanation: "Role play builds historical empathy."
  },
  {
    id: 31642, section: "Social Studies",
    text: "Which of the following is an open-ended question in social science?",
    options: ["A) How would life in your village change if the river dried up?", "B) Name the longest river of Goa.", "C) Who is the Chief Minister of Goa?", "D) In which year did Goa become a state?"],
    answer: "A",
    explanation: "It invites many reasoned answers."
  },
  {
    id: 31643, section: "Social Studies",
    text: "One of the major problems in teaching social science is",
    options: ["A) treating it as a subject of memorising facts", "B) too many activities", "C) too many field visits", "D) too much student participation"],
    answer: "A",
    explanation: "Rote treatment makes it dull and meaningless."
  },
  {
    id: 31644, section: "Social Studies",
    text: "Which strategy promotes the discussion method in a social science class?",
    options: ["A) Students copy answers from the board", "B) Students remain silent", "C) The teacher speaks throughout the period", "D) The teacher asks open questions and lets students share and respond to different views"],
    answer: "D",
    explanation: "Discussion requires open questions and student participation."
  },
  {
    id: 31645, section: "Social Studies",
    text: "A teacher uses newspaper reports on floods to discuss disaster management. This links social science with",
    options: ["A) grammar", "B) ancient history only", "C) arithmetic", "D) current events and students' lives"],
    answer: "D",
    explanation: "Current events make learning relevant."
  },
  {
    id: 31646, section: "Social Studies",
    text: "Correlation of history with literature can be done by",
    options: ["A) memorising dates", "B) reading poems or stories written during the period being studied", "C) avoiding literature in history classes", "D) teaching grammar in history class"],
    answer: "B",
    explanation: "Literature of a period gives insight into its society."
  },
  {
    id: 31647, section: "Social Studies",
    text: "The source method in teaching history means",
    options: ["A) memorising the textbook", "B) learning only from the teacher's notes", "C) using primary and secondary sources to construct an understanding of the past", "D) copying from guidebooks"],
    answer: "C",
    explanation: "Learners work with evidence like historians."
  },
  {
    id: 31648, section: "Social Studies",
    text: "Which statement about evaluation in social science is correct?",
    options: ["A) It should be done only once a year", "B) It should test only dates and names", "C) It should avoid projects", "D) It should assess understanding, skills and values, not only recall"],
    answer: "D",
    explanation: "Comprehensive evaluation covers knowledge, skills and attitudes."
  },
  {
    id: 31649, section: "Social Studies",
    text: "For a student who confuses the sequence of historical events, the most helpful remedial aid is",
    options: ["A) a spelling test", "B) a multiplication chart", "C) a dictionary", "D) a timeline activity"],
    answer: "D",
    explanation: "Timelines clarify chronological order."
  },
  {
    id: 31650, section: "Social Studies",
    text: "Excursions in social science should be followed by",
    options: ["A) discussion, reflection and a report or presentation", "B) a holiday", "C) nothing, as the trip is enough", "D) punishment for those who did not attend"],
    answer: "A",
    explanation: "Follow-up consolidates learning from the trip."
  }
];
