// tet_gtet_p2_m1_ss_mar.js – Dr Shetye Academic Programme · ExcelBicholim
// GTET Paper II Mock 1 · Social Studies (Marathi) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 30751–30900
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "g2_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–38.", text: "Mangroves are trees that have learnt to live where few others can: on muddy river banks that are flooded twice a day by salty tidal water. Along the Mandovi, the Zuari and the Chapora, mangrove forests form a green belt between land and sea. To survive in mud that has very little oxygen, some mangroves send up special roots that stick out of the ground like pencils. These roots take in air at low tide.\nFor a long time, mangroves were seen as useless swamps that could be cleared for fish farms or buildings. Scientists now know better. The tangled roots slow down waves and hold the soil together, protecting villages from storms and erosion. They are also nurseries for fish, crabs and prawns, which means that the catch of fishing communities depends on healthy mangroves. In addition, mangroves store large amounts of carbon in their soil, helping to reduce the effects of climate change.\nProtecting mangroves does not mean keeping people away. In several Goan villages, residents have formed groups that plant saplings, remove plastic waste and earn an income by guiding tourists through the creeks in small canoes. When people benefit from a forest, they are more likely to defend it." },
  "g2_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 39–45.", text: "They told me the hill was too steep to climb,\nThat the path was broken, I'd waste my time;\nI listened, I nodded, I tied my shoe,\nAnd climbed it slowly, the whole way through.\n\nSome stones gave way and some held fast,\nSome fears were loud but they did not last;\nAnd there on the top, with the wind in my hair,\nI found the whole valley waiting there.\n\nSo if they tell you the hill is high,\nLook at the path, then look at the sky;\nFor every summit that touches the blue\nWas once just a step that someone made true." },
  "g2_mar_passage_m1": { title: "Passage", label: "खालील उतारा वाचा आणि प्रश्नांची उत्तरे द्या. (Q76–83) (Q76–83)", text: "गोव्याच्या सत्तरी तालुक्यातील एका गावात दरवर्षी उन्हाळ्यात पाण्याची टंचाई जाणवत असे. विहिरी कोरड्या पडत आणि महिलांना दूरवरून पाणी आणावे लागे. गावातील शिक्षक श्री. गावस यांनी विद्यार्थ्यांसोबत एक सर्वेक्षण केले. त्यांना आढळले की पावसाळ्यात पडणारे बहुतेक पाणी डोंगरउतारावरून वाहून नदीत जाते.\nविद्यार्थ्यांनी ग्रामसभेत आपला अहवाल मांडला. गावकऱ्यांनी श्रमदान करून डोंगरउतारावर छोटे बंधारे बांधले आणि जुनी तळी गाळमुक्त केली. पुढच्या उन्हाळ्यात विहिरींना पाणी टिकून राहिले.\nया अनुभवातून मुलांना समजले की शिक्षण केवळ पुस्तकापुरते मर्यादित नसते; ते समाजाच्या प्रश्नांची उत्तरे शोधण्यासाठीही असते." },
  "g2_mar_passage_m2": { title: "Passage", label: "खालील कविता वाचा आणि प्रश्नांची उत्तरे द्या. (Q84–90) (Q84–90)", text: "आभाळ भरले मेघांनी,\nवारा सुटला गार गार;\nनाचू लागले मोर रानी,\nथेंब पडले टपोर फार.\nशेतकरी हसला मनात,\nआता रुजेल शेतात बीज;\nधरती नेसे हिरवा शालू,\nजणू नवरी सजली आज." }
};

var questions = [
  {
    id: 30751, section: "Child Development & Pedagogy",
    text: "Educational psychology is mainly concerned with",
    options: ["A) the administration of schools", "B) the behaviour of learners in educational situations and how they learn", "C) the economics of education", "D) the history of education in India"],
    answer: "B",
    explanation: "Educational psychology studies learning, learners and teaching–learning processes."
  },
  {
    id: 30752, section: "Child Development & Pedagogy",
    text: "Which characteristic is typical of early adolescence (11–14 years)?",
    options: ["A) Loss of interest in friends", "B) Very slow physical growth", "C) Rapid physical changes along with a strong need for peer acceptance", "D) Complete dependence on parents for every decision"],
    answer: "C",
    explanation: "Puberty brings rapid growth and the peer group becomes very important."
  },
  {
    id: 30753, section: "Child Development & Pedagogy",
    text: "According to Erikson, the central task of adolescence is",
    options: ["A) developing a sense of identity", "B) developing trust in caregivers", "C) achieving integrity in old age", "D) learning to walk and talk"],
    answer: "A",
    explanation: "Identity vs role confusion is the adolescent crisis."
  },
  {
    id: 30754, section: "Child Development & Pedagogy",
    text: "A student of Class 8 can reason \"If all metals conduct electricity and copper is a metal, copper must conduct electricity\" without seeing copper. This shows the stage of",
    options: ["A) formal operational thought", "B) sensorimotor thought", "C) concrete operational thought only", "D) pre-operational thought"],
    answer: "A",
    explanation: "Hypothetical–deductive reasoning without concrete objects is formal operational."
  },
  {
    id: 30755, section: "Child Development & Pedagogy",
    text: "Two students of the same age differ in height, interests and abilities. This illustrates",
    options: ["A) cephalocaudal development", "B) the principle of continuity", "C) maturation alone", "D) individual differences"],
    answer: "D",
    explanation: "Every learner is unique — the principle of individual differences."
  },
  {
    id: 30756, section: "Child Development & Pedagogy",
    text: "Which of these is an example of emotional intelligence?",
    options: ["A) Recognising a friend's disappointment and responding with understanding", "B) Drawing an accurate map", "C) Solving a quadratic equation quickly", "D) Memorising a long poem"],
    answer: "A",
    explanation: "Empathy — understanding others' emotions — is a component of emotional intelligence."
  },
  {
    id: 30757, section: "Child Development & Pedagogy",
    text: "According to Gardner, a student who is very good at understanding her own feelings, strengths and goals is high in",
    options: ["A) naturalist intelligence", "B) spatial intelligence", "C) interpersonal intelligence", "D) intrapersonal intelligence"],
    answer: "D",
    explanation: "Intrapersonal = understanding oneself; interpersonal = understanding others."
  },
  {
    id: 30758, section: "Child Development & Pedagogy",
    text: "The mental age of a 12-year-old student is 15. His IQ is",
    options: ["A) 180", "B) 115", "C) 80", "D) 125"],
    answer: "D",
    explanation: "IQ = (15 ÷ 12) × 100 = 125."
  },
  {
    id: 30759, section: "Child Development & Pedagogy",
    text: "A student blames the teacher for his poor marks though he did not study. The defence mechanism is",
    options: ["A) compensation", "B) regression", "C) sublimation", "D) projection"],
    answer: "D",
    explanation: "Attributing one's own failure or faults to others is projection."
  },
  {
    id: 30760, section: "Child Development & Pedagogy",
    text: "Which statement about personality is correct?",
    options: ["A) It is completely fixed at birth", "B) It is shaped by both heredity and environment and is fairly consistent over time", "C) It changes completely every day", "D) It depends only on physical appearance"],
    answer: "B",
    explanation: "Personality results from heredity–environment interaction and is relatively stable."
  },
  {
    id: 30761, section: "Child Development & Pedagogy",
    text: "The laws of readiness, exercise and effect were given by",
    options: ["A) E. L. Thorndike", "B) Ivan Pavlov", "C) B. F. Skinner", "D) Wolfgang Köhler"],
    answer: "A",
    explanation: "Thorndike formulated these three primary laws of learning."
  },
  {
    id: 30762, section: "Child Development & Pedagogy",
    text: "In operant conditioning, \"shaping\" means",
    options: ["A) pairing a bell with food", "B) reinforcing successive approximations to the desired behaviour", "C) learning by sudden insight", "D) punishing every mistake"],
    answer: "B",
    explanation: "Skinner shaped behaviour by rewarding steps that move closer to the target."
  },
  {
    id: 30763, section: "Child Development & Pedagogy",
    text: "Which is an example of intrinsic motivation?",
    options: ["A) A student studies to get a prize", "B) A student reads about space because she finds it fascinating", "C) A student studies because parents promised a mobile phone", "D) A student studies to avoid punishment"],
    answer: "B",
    explanation: "Intrinsic motivation comes from interest in the activity itself."
  },
  {
    id: 30764, section: "Child Development & Pedagogy",
    text: "According to Maslow, a child who is hungry and feels unsafe at home will find it hard to concentrate on learning because",
    options: ["A) esteem needs are the most basic", "B) lower needs must be met before higher needs motivate behaviour", "C) learning has nothing to do with needs", "D) self-actualisation comes first"],
    answer: "B",
    explanation: "Physiological and safety needs come before learning and esteem needs."
  },
  {
    id: 30765, section: "Child Development & Pedagogy",
    text: "A teacher connects the new topic \"acids\" with students' experience of the sour taste of lemon and tamarind before teaching definitions. This follows",
    options: ["A) the law of exercise only", "B) Pavlov's conditioning", "C) Ausubel's idea of linking new learning to prior knowledge", "D) rote learning"],
    answer: "C",
    explanation: "Linking new ideas to existing knowledge makes learning meaningful (advance organiser)."
  },
  {
    id: 30766, section: "Child Development & Pedagogy",
    text: "Which practice best promotes critical thinking in a Class 7 class?",
    options: ["A) Dictating notes", "B) Asking students to memorise dates", "C) Asking students to compare two news reports of the same event and identify differences", "D) Giving only true/false questions"],
    answer: "C",
    explanation: "Comparing sources and evaluating evidence builds critical thinking."
  },
  {
    id: 30767, section: "Child Development & Pedagogy",
    text: "Forgetting what was learnt earlier because of something learnt later is called",
    options: ["A) positive transfer", "B) retroactive inhibition", "C) consolidation", "D) proactive inhibition"],
    answer: "B",
    explanation: "New learning interfering with old memory is retroactive inhibition."
  },
  {
    id: 30768, section: "Child Development & Pedagogy",
    text: "A student who learns best through diagrams, charts and mind-maps is a",
    options: ["A) kinaesthetic learner", "B) auditory learner", "C) visual learner", "D) passive learner"],
    answer: "C",
    explanation: "Visual learners prefer pictures and graphic organisers."
  },
  {
    id: 30769, section: "Child Development & Pedagogy",
    text: "Learning is most effective when students",
    options: ["A) copy notes without questions", "B) passively listen to lectures all day", "C) actively construct meaning by exploring and discussing", "D) learn only for examinations"],
    answer: "C",
    explanation: "Active construction of knowledge is the basis of effective learning."
  },
  {
    id: 30770, section: "Child Development & Pedagogy",
    text: "Problem solving in mathematics and science best develops when the teacher",
    options: ["A) gives real problems and lets students try different strategies", "B) avoids difficult problems", "C) gives the method first and asks for repetition", "D) solves every problem on the board"],
    answer: "A",
    explanation: "Exploring strategies on meaningful problems develops problem-solving ability."
  },
  {
    id: 30771, section: "Child Development & Pedagogy",
    text: "The \"hidden curriculum\" refers to",
    options: ["A) the syllabus kept secret from students", "B) values and attitudes students learn indirectly from school culture and practices", "C) extra lessons after school", "D) the curriculum of private schools"],
    answer: "B",
    explanation: "Lessons learnt through school routines, rules and relationships form the hidden curriculum."
  },
  {
    id: 30772, section: "Child Development & Pedagogy",
    text: "Which of the following is a basis of curriculum development?",
    options: ["A) Psychological — the nature of the learner and how learning takes place", "B) The number of classrooms", "C) The price of textbooks", "D) The size of the playground"],
    answer: "A",
    explanation: "Curriculum rests on philosophical, psychological and sociological foundations."
  },
  {
    id: 30773, section: "Child Development & Pedagogy",
    text: "A teacher marks students on how they compare with others in the class (rank order). This is",
    options: ["A) self-assessment", "B) criterion-referenced evaluation", "C) norm-referenced evaluation", "D) diagnostic evaluation"],
    answer: "C",
    explanation: "Comparing a learner with the group is norm-referenced."
  },
  {
    id: 30774, section: "Child Development & Pedagogy",
    text: "A blueprint of a test indicates",
    options: ["A) the seating plan in the exam hall", "B) the answers to the questions", "C) the weightage given to objectives, content areas and forms of questions", "D) the results of the students"],
    answer: "C",
    explanation: "A blueprint is the design (specification) of the test."
  },
  {
    id: 30775, section: "Child Development & Pedagogy",
    text: "A rubric is most useful for assessing",
    options: ["A) a project or presentation against clear criteria at different levels", "B) only multiple-choice questions", "C) attendance", "D) age of students"],
    answer: "A",
    explanation: "Rubrics describe performance levels for each criterion."
  },
  {
    id: 30776, section: "Child Development & Pedagogy",
    text: "Which is a characteristic of a good test?",
    options: ["A) Reliability — it gives consistent results", "B) It has only difficult questions", "C) It tests only memory", "D) It can be scored differently by different examiners"],
    answer: "A",
    explanation: "Reliability, validity, objectivity and usability mark a good test."
  },
  {
    id: 30777, section: "Child Development & Pedagogy",
    text: "Self-assessment by students is an example of",
    options: ["A) external examination", "B) assessment of learning", "C) norm-referenced testing", "D) assessment as learning"],
    answer: "D",
    explanation: "When learners monitor their own learning it is assessment AS learning."
  },
  {
    id: 30778, section: "Child Development & Pedagogy",
    text: "A Class 6 student uses a wheelchair. To make the school inclusive, the first step should be",
    options: ["A) seating the student outside the classroom", "B) exempting the student from all activities", "C) shifting the student to a special school", "D) providing ramps and accessible classrooms and toilets"],
    answer: "D",
    explanation: "Barrier-free access is basic to inclusion."
  },
  {
    id: 30779, section: "Child Development & Pedagogy",
    text: "A slow learner in your class needs",
    options: ["A) only written punishment", "B) more time, simpler steps and frequent encouragement", "C) the same pace as others with no help", "D) to be labelled as weak in front of the class"],
    answer: "B",
    explanation: "Slow learners benefit from paced, stepwise teaching and positive feedback."
  },
  {
    id: 30780, section: "Child Development & Pedagogy",
    text: "Children from socially disadvantaged backgrounds learn best when the teacher",
    options: ["A) seats them separately", "B) corrects their home language harshly", "C) expects less from them", "D) relates lessons to their experiences and avoids stereotypes"],
    answer: "D",
    explanation: "Valuing their experiences and holding high expectations supports them."
  },
  {
    id: 30781, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "According to the passage, mangroves are special because they",
    options: ["A) grow on muddy banks flooded by salty tidal water", "B) grow only in deserts", "C) need no water at all", "D) grow only on mountain tops"],
    answer: "A",
    explanation: "The first sentence explains where mangroves live."
  },
  {
    id: 30782, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "Why do some mangroves have roots that stick out of the ground?",
    options: ["A) To store salt", "B) To attract tourists", "C) To catch fish", "D) To take in air because the mud has little oxygen"],
    answer: "D",
    explanation: "These roots take in air at low tide since the mud is poor in oxygen."
  },
  {
    id: 30783, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "Which is NOT mentioned as a benefit of mangroves?",
    options: ["A) Providing timber for building ships", "B) Serving as nurseries for fish and crabs", "C) Storing carbon in their soil", "D) Protecting villages from storms"],
    answer: "A",
    explanation: "Timber for ships is not mentioned; the other three are."
  },
  {
    id: 30784, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The phrase \"Scientists now know better\" suggests that",
    options: ["A) the earlier belief that mangroves are useless was wrong", "B) mangroves are useless", "C) scientists have stopped studying mangroves", "D) scientists want to clear mangroves"],
    answer: "A",
    explanation: "It signals that the earlier view has been proved mistaken."
  },
  {
    id: 30785, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The word \"erosion\" in the passage means",
    options: ["A) the rise of the sea level", "B) the growth of plants", "C) the arrival of tourists", "D) the gradual wearing away of soil or land"],
    answer: "D",
    explanation: "Roots hold the soil together and prevent it from being worn away."
  },
  {
    id: 30786, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "What is the main idea of the last paragraph?",
    options: ["A) Plastic waste is good for mangroves", "B) Conservation works best when local people benefit from it", "C) People must be kept away from forests", "D) Tourists should not visit mangroves"],
    answer: "B",
    explanation: "\"When people benefit from a forest, they are more likely to defend it.\""
  },
  {
    id: 30787, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "\"Mangroves are trees that have learnt to live where few others can.\" The clause \"that have learnt to live\" is a/an",
    options: ["A) main clause", "B) noun clause", "C) adjective (relative) clause", "D) adverb clause of time"],
    answer: "C",
    explanation: "It describes the noun \"trees\", so it is an adjective/relative clause."
  },
  {
    id: 30788, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The passage is mainly",
    options: ["A) a biography of a scientist", "B) informative, with a message about conservation", "C) a set of instructions for planting trees", "D) a humorous story"],
    answer: "B",
    explanation: "It gives information about mangroves and argues for protecting them."
  },
  {
    id: 30789, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "What did people tell the speaker about the hill?",
    options: ["A) That the valley was dangerous", "B) That it was easy to climb", "C) That there was treasure on the top", "D) That it was too steep and the path was broken"],
    answer: "D",
    explanation: "The first two lines report what \"they\" said."
  },
  {
    id: 30790, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"I listened, I nodded, I tied my shoe\" shows that the speaker",
    options: ["A) was angry with the advisers", "B) heard the warnings calmly and still prepared to climb", "C) agreed not to climb", "D) was too tired to climb"],
    answer: "B",
    explanation: "The speaker accepts the advice politely but goes ahead."
  },
  {
    id: 30791, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"Some fears were loud but they did not last\" means that",
    options: ["A) the speaker became more afraid", "B) the speaker's fears were strong at first but faded", "C) the speaker heard loud noises", "D) the fears made the speaker turn back"],
    answer: "B",
    explanation: "Fears are personified as loud, but they passed away."
  },
  {
    id: 30792, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The rhyme scheme of the first stanza is",
    options: ["A) abcb", "B) abba", "C) abab", "D) aabb"],
    answer: "D",
    explanation: "climb/time, shoe/through — aabb."
  },
  {
    id: 30793, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The central message of the poem is that",
    options: ["A) great achievements are made of small, determined steps", "B) one should always listen to others and give up", "C) hills are dangerous", "D) valleys are better than hills"],
    answer: "A",
    explanation: "Every summit \"was once just a step\"."
  },
  {
    id: 30794, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"I found the whole valley waiting there\" suggests",
    options: ["A) that the valley was crowded", "B) that the climb was pointless", "C) a rewarding view and sense of achievement", "D) that the speaker was lost"],
    answer: "C",
    explanation: "The beautiful view rewards the effort."
  },
  {
    id: 30795, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The word \"summit\" means",
    options: ["A) a stone", "B) a valley", "C) the highest point of a hill or mountain", "D) a narrow path"],
    answer: "C",
    explanation: "Summit = top or peak."
  },
  {
    id: 30796, section: "English (Language I)",
    text: "Communicative competence, a term given by Dell Hymes, includes",
    options: ["A) only knowing grammar rules", "B) only reading speed", "C) only correct spelling", "D) knowing how to use language appropriately in social situations"],
    answer: "D",
    explanation: "It goes beyond grammar to include appropriate use in context."
  },
  {
    id: 30797, section: "English (Language I)",
    text: "In Communicative Language Teaching, the teacher mainly acts as",
    options: ["A) a facilitator who creates opportunities for meaningful interaction", "B) a translator", "C) the only speaker in the class", "D) an examiner who corrects every error immediately"],
    answer: "A",
    explanation: "CLT is learner-centred; the teacher facilitates communication."
  },
  {
    id: 30798, section: "English (Language I)",
    text: "A teacher asks Class 7 students to quickly read a text to get its general idea. The reading skill being developed is",
    options: ["A) loud reading", "B) skimming", "C) scanning", "D) intensive reading"],
    answer: "B",
    explanation: "Skimming is reading quickly for the gist."
  },
  {
    id: 30799, section: "English (Language I)",
    text: "Which activity best integrates all four language skills?",
    options: ["A) Students learn spellings by heart", "B) Students read silently and answer MCQs", "C) Students listen to a news clip, discuss it in groups, read a related article and write a short report", "D) Students copy a paragraph from the board"],
    answer: "C",
    explanation: "The task involves listening, speaking, reading and writing."
  },
  {
    id: 30800, section: "English (Language I)",
    text: "According to Chomsky, children acquire language mainly because",
    options: ["A) they are rewarded for every correct word", "B) they have an innate capacity for language (LAD)", "C) they memorise grammar rules", "D) they watch television"],
    answer: "B",
    explanation: "Chomsky proposed the innate Language Acquisition Device."
  },
  {
    id: 30801, section: "English (Language I)",
    text: "The grammar-translation method has been criticised mainly because",
    options: ["A) it focuses on communication", "B) it uses too many activities", "C) it uses the target language only", "D) it neglects listening and speaking skills"],
    answer: "D",
    explanation: "It focuses on rules and translation, not oral communication."
  },
  {
    id: 30802, section: "English (Language I)",
    text: "A teacher deliberately teaches grammar through a story in which many sentences are in the passive voice, and then helps learners notice the pattern. This is",
    options: ["A) teaching grammar in context, inductively", "B) drill without meaning", "C) deductive grammar teaching", "D) teaching vocabulary only"],
    answer: "A",
    explanation: "Grammar is noticed in a meaningful text before the rule is made explicit."
  },
  {
    id: 30803, section: "English (Language I)",
    text: "Which is the best way to improve students' writing in English?",
    options: ["A) Writing only for examinations", "B) Regular writing with feedback, revision and peer review", "C) Correcting every error in red ink without discussion", "D) Copying model essays"],
    answer: "B",
    explanation: "Process writing with feedback develops writing ability."
  },
  {
    id: 30804, section: "English (Language I)",
    text: "\"Language is best learnt through use\" supports which approach?",
    options: ["A) Memorisation of word lists", "B) Grammar-translation", "C) Dictation only", "D) Task-based and communicative approaches"],
    answer: "D",
    explanation: "Learners learn by using language to complete meaningful tasks."
  },
  {
    id: 30805, section: "English (Language I)",
    text: "A learner says, \"She don't like mangoes.\" The best teacher response is",
    options: ["A) to ask the class to laugh", "B) to stop the learner immediately and scold", "C) to note the error and later plan practice on subject–verb agreement", "D) to ignore the error forever"],
    answer: "C",
    explanation: "Errors guide later teaching; harsh correction raises the affective filter."
  },
  {
    id: 30806, section: "English (Language I)",
    text: "Which assessment best checks listening comprehension?",
    options: ["A) Students copy a poem", "B) Students listen to an announcement and answer questions on it", "C) Students read a passage silently", "D) Students write an essay"],
    answer: "B",
    explanation: "Listening tasks require learners to process spoken input."
  },
  {
    id: 30807, section: "English (Language I)",
    text: "Authentic materials for teaching English include",
    options: ["A) only grammar workbooks", "B) only the prescribed textbook", "C) newspapers, advertisements, menus and bus timetables", "D) only dictionaries"],
    answer: "C",
    explanation: "Authentic materials are real-life texts not made for teaching."
  },
  {
    id: 30808, section: "English (Language I)",
    text: "The main purpose of remedial teaching is to",
    options: ["A) help learners overcome specific identified weaknesses", "B) promote learners to the next class", "C) complete the syllabus", "D) reward the best learners"],
    answer: "A",
    explanation: "Remedial teaching follows diagnosis of particular difficulties."
  },
  {
    id: 30809, section: "English (Language I)",
    text: "Which of these best promotes vocabulary development in upper primary classes?",
    options: ["A) Wide reading and using new words in meaningful contexts", "B) Learning dictionary entries alphabetically", "C) Writing the meaning of each word ten times", "D) Avoiding new words in class"],
    answer: "A",
    explanation: "Vocabulary grows through rich reading and active use."
  },
  {
    id: 30810, section: "English (Language I)",
    text: "Peer assessment in a writing class helps students to",
    options: ["A) avoid writing", "B) copy from each other", "C) learn to evaluate writing and improve their own work", "D) compete for marks only"],
    answer: "C",
    explanation: "Reviewing peers' work builds awareness of quality criteria."
  },
  {
    id: 30811, section: "Marathi (Language II)",
    text: "At the upper primary stage, Language II (Konkani/Marathi) teaching should mainly aim at",
    options: ["A) preparing only for written examinations", "B) memorising the textbook word for word", "C) teaching only literature history", "D) developing the ability to read, understand and express ideas in the language"],
    answer: "D",
    explanation: "The focus is on functional and literary competence."
  },
  {
    id: 30812, section: "Marathi (Language II)",
    text: "Which activity best develops appreciation of poetry in Konkani or Marathi?",
    options: ["A) Copying the poem five times", "B) Translating the poem word by word into English", "C) Asking students to memorise meanings of every word", "D) Reciting the poem with rhythm and discussing its feelings and images"],
    answer: "D",
    explanation: "Recitation and discussion of feelings build appreciation."
  },
  {
    id: 30813, section: "Marathi (Language II)",
    text: "A teacher asks students to write a diary entry about a local festival in Marathi. This promotes",
    options: ["A) creative and expressive writing", "B) rote learning", "C) handwriting only", "D) listening only"],
    answer: "A",
    explanation: "Diary writing encourages personal expression."
  },
  {
    id: 30814, section: "Marathi (Language II)",
    text: "Which is the best way to teach a new prose lesson in Language II?",
    options: ["A) Skipping difficult words", "B) Reading the lesson once and dictating answers", "C) Pre-reading discussion, guided reading, then comprehension and discussion", "D) Asking students to memorise the lesson"],
    answer: "C",
    explanation: "A pre-, while- and post-reading sequence improves comprehension."
  },
  {
    id: 30815, section: "Marathi (Language II)",
    text: "A dictionary activity in which students find words and use them in sentences mainly develops",
    options: ["A) pronunciation only", "B) vocabulary and reference skills", "C) listening skills", "D) handwriting"],
    answer: "B",
    explanation: "Using a dictionary builds vocabulary and reference skills."
  },
  {
    id: 30816, section: "Marathi (Language II)",
    text: "Debate and discussion in Language II classes mainly help develop",
    options: ["A) speaking and critical thinking skills", "B) drawing", "C) spelling", "D) memory for dates"],
    answer: "A",
    explanation: "Debates require learners to express and defend ideas."
  },
  {
    id: 30817, section: "Marathi (Language II)",
    text: "Which statement about errors in second-language learning is correct?",
    options: ["A) Errors must always be punished", "B) Errors show that the learner cannot learn", "C) Errors occur only in weak learners", "D) Errors show the learner's developing system and guide teaching"],
    answer: "D",
    explanation: "Errors are a natural part of interlanguage development."
  },
  {
    id: 30818, section: "Marathi (Language II)",
    text: "To assess students' reading comprehension in Konkani, the teacher should prefer",
    options: ["A) only questions on the author's birth date", "B) only copying the passage", "C) questions that require understanding and inference, not just recall", "D) only questions on spelling"],
    answer: "C",
    explanation: "Good comprehension questions test understanding and inference."
  },
  {
    id: 30819, section: "Marathi (Language II)",
    text: "Teaching grammar through usage in Language II means",
    options: ["A) students learn rules through meaningful sentences and texts", "B) grammar is taught in English only", "C) students memorise grammar definitions first", "D) grammar is not taught at all"],
    answer: "A",
    explanation: "Functional grammar is taught through use in context."
  },
  {
    id: 30820, section: "Marathi (Language II)",
    text: "Which teaching aid is most useful for teaching a dialogue lesson?",
    options: ["A) Role play with students taking different characters", "B) A globe", "C) A map", "D) A calculator"],
    answer: "A",
    explanation: "Role play brings dialogues to life."
  },
  {
    id: 30821, section: "Marathi (Language II)",
    text: "A student pronounces Marathi words with a strong Konkani influence. The teacher should",
    options: ["A) ridicule the student before the class", "B) report the student to parents", "C) stop the student from speaking", "D) give opportunities to listen to correct models and practise, without mocking"],
    answer: "D",
    explanation: "Respectful modelling and practice improve pronunciation."
  },
  {
    id: 30822, section: "Marathi (Language II)",
    text: "Which is the best indicator of a student's progress in writing?",
    options: ["A) Neatness only", "B) A portfolio of the student's writing over the term", "C) One test score", "D) The number of pages written"],
    answer: "B",
    explanation: "A portfolio shows growth over time."
  },
  {
    id: 30823, section: "Marathi (Language II)",
    text: "Multilingual classrooms are best handled by",
    options: ["A) forcing all students to speak only one language", "B) ignoring students who speak other languages", "C) using students' languages as resources and encouraging translation and comparison", "D) separating students by language"],
    answer: "C",
    explanation: "Multilingualism is a resource (NCF 2005)."
  },
  {
    id: 30824, section: "Marathi (Language II)",
    text: "Remedial teaching in Language II for a student who cannot write conjunct letters (जोडाक्षरे) should include",
    options: ["A) giving long essays to write", "B) punishing spelling mistakes", "C) asking the student to skip such words", "D) breaking conjuncts into their parts and giving guided practice"],
    answer: "D",
    explanation: "Step-by-step guided practice addresses the specific difficulty."
  },
  {
    id: 30825, section: "Marathi (Language II)",
    text: "Language learning is most effective when",
    options: ["A) students only translate texts", "B) students remain silent in class", "C) students only learn rules", "D) students use the language for real purposes such as stories, letters and conversations"],
    answer: "D",
    explanation: "Meaningful use drives language learning."
  },
  {
    id: 30826, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "गावात कोणती समस्या होती?",
    options: ["A) शाळेत शिक्षकांची कमतरता", "B) पावसाळ्यात पूर", "C) उन्हाळ्यात पाण्याची टंचाई", "D) रस्त्यांची दुरवस्था"],
    answer: "C",
    explanation: "\"दरवर्षी उन्हाळ्यात पाण्याची टंचाई जाणवत असे.\""
  },
  {
    id: 30827, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "सर्वेक्षणातून काय आढळले?",
    options: ["A) पावसाचे बहुतेक पाणी डोंगरउतारावरून वाहून नदीत जाते", "B) विहिरी खूप खोल आहेत", "C) नदी कोरडी पडली आहे", "D) गावात पाऊसच पडत नाही"],
    answer: "A",
    explanation: "पावसाचे पाणी साठत नव्हते, ते वाहून जात होते."
  },
  {
    id: 30828, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "विद्यार्थ्यांनी आपला अहवाल कोठे मांडला?",
    options: ["A) वर्तमानपत्रात", "B) ग्रामसभेत", "C) विधानसभेत", "D) शाळेच्या वार्षिक सभेत"],
    answer: "B",
    explanation: "\"विद्यार्थ्यांनी ग्रामसभेत आपला अहवाल मांडला.\""
  },
  {
    id: 30829, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "\"श्रमदान\" म्हणजे काय?",
    options: ["A) दान केलेले धान्य", "B) स्वेच्छेने, मोबदला न घेता केलेले श्रम", "C) पैसे देऊन करून घेतलेले काम", "D) सरकारी नोकरी"],
    answer: "B",
    explanation: "समाजासाठी विनामोबदला केलेले काम म्हणजे श्रमदान."
  },
  {
    id: 30830, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "गावकऱ्यांनी कोणते उपाय केले?",
    options: ["A) टँकरने पाणी आणले", "B) विहिरी बुजवल्या", "C) छोटे बंधारे बांधले आणि जुनी तळी गाळमुक्त केली", "D) नवीन नदी खणली"],
    answer: "C",
    explanation: "डोंगरउतारावर बंधारे आणि तळ्यांतील गाळ काढणे हे उपाय केले."
  },
  {
    id: 30831, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "\"टंचाई\" या शब्दाचा अर्थ कोणता?",
    options: ["A) कमतरता", "B) भरपूर", "C) उष्णता", "D) स्वच्छता"],
    answer: "A",
    explanation: "टंचाई म्हणजे एखाद्या वस्तूची कमतरता."
  },
  {
    id: 30832, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "\"विहिरी कोरड्या पडत\" — या वाक्यातील \"कोरड्या\" या शब्दाची जात कोणती?",
    options: ["A) विशेषण", "B) सर्वनाम", "C) नाम", "D) क्रियापद"],
    answer: "A",
    explanation: "\"कोरड्या\" हा शब्द विहिरींचे वर्णन करतो, म्हणून तो विशेषण आहे."
  },
  {
    id: 30833, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "उताऱ्याचा मुख्य संदेश कोणता?",
    options: ["A) उन्हाळ्यात गाव सोडून जावे", "B) फक्त शिक्षकांनीच काम करावे", "C) शिक्षणाचा उपयोग समाजाचे प्रश्न सोडवण्यासाठीही व्हावा", "D) पाणी विकत घ्यावे"],
    answer: "C",
    explanation: "शेवटच्या परिच्छेदात हा संदेश स्पष्टपणे सांगितला आहे."
  },
  {
    id: 30834, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "कवितेत कोणत्या ऋतूचे वर्णन आहे?",
    options: ["A) उन्हाळा", "B) पावसाळा", "C) वसंत ऋतू", "D) हिवाळा"],
    answer: "B",
    explanation: "मेघ, गार वारा, टपोर थेंब — पावसाळ्याचे वर्णन."
  },
  {
    id: 30835, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "मोर कोठे नाचू लागले?",
    options: ["A) अंगणात", "B) रानात", "C) शेतात", "D) नदीकाठी"],
    answer: "B",
    explanation: "\"नाचू लागले मोर रानी\" — रानी म्हणजे रानात."
  },
  {
    id: 30836, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "शेतकरी मनात का हसला?",
    options: ["A) पाऊस थांबला म्हणून", "B) मोर नाचले म्हणून", "C) त्याला बक्षीस मिळाले म्हणून", "D) आता शेतात बीज रुजेल म्हणून"],
    answer: "D",
    explanation: "पावसामुळे बीज रुजेल याचा त्याला आनंद झाला."
  },
  {
    id: 30837, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"धरती नेसे हिरवा शालू\" या ओळीत धरतीला माणसासारखे दाखवले आहे. हा कोणता अलंकार आहे?",
    options: ["A) अतिशयोक्ती", "B) चेतनगुणोक्ती", "C) अनुप्रास", "D) यमक"],
    answer: "B",
    explanation: "निर्जीव वस्तूला सजीवांचे गुण दिल्यास चेतनगुणोक्ती अलंकार होतो."
  },
  {
    id: 30838, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"जणू नवरी सजली आज\" या ओळीतील अलंकार कोणता?",
    options: ["A) उत्प्रेक्षा", "B) श्लेष", "C) उपमा", "D) रूपक"],
    answer: "A",
    explanation: "\"जणू\" या शब्दामुळे उत्प्रेक्षा अलंकार होतो."
  },
  {
    id: 30839, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"वारा सुटला गार गार\" यावरून काय कळते?",
    options: ["A) वारा गरम आहे", "B) वारा थंड आहे", "C) वारा कोरडा आहे", "D) वारा थांबला आहे"],
    answer: "B",
    explanation: "\"गार\" म्हणजे थंड."
  },
  {
    id: 30840, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"मेघ\" या शब्दाचा समानार्थी शब्द कोणता?",
    options: ["A) आकाश", "B) पाऊस", "C) ढग", "D) वारा"],
    answer: "C",
    explanation: "मेघ = ढग, जलद."
  },
  {
    id: 30841, section: "Social Studies",
    text: "Which of these is a source of history written on stone or metal?",
    options: ["A) Folk song", "B) Inscription", "C) Travel account", "D) Manuscript"],
    answer: "B",
    explanation: "Inscriptions are engraved on hard surfaces such as stone or metal."
  },
  {
    id: 30842, section: "Social Studies",
    text: "The rock shelters of Bhimbetka are famous for",
    options: ["A) Mughal miniatures", "B) Harappan seals", "C) Mauryan pillars", "D) prehistoric paintings"],
    answer: "D",
    explanation: "Bhimbetka (Madhya Pradesh) has rock paintings made by early humans."
  },
  {
    id: 30843, section: "Social Studies",
    text: "Prehistoric rock engravings in Goa are found at",
    options: ["A) Bambolim", "B) Old Goa", "C) Chandor", "D) Usgalimal"],
    answer: "D",
    explanation: "Usgalimal on the Kushavati river in Sanguem has prehistoric rock art."
  },
  {
    id: 30844, section: "Social Studies",
    text: "The Great Bath was found at",
    options: ["A) Dholavira", "B) Lothal", "C) Mohenjodaro", "D) Kalibangan"],
    answer: "C",
    explanation: "The Great Bath is one of the best-known structures of Mohenjodaro."
  },
  {
    id: 30845, section: "Social Studies",
    text: "Gautama Buddha delivered his first sermon at",
    options: ["A) Lumbini", "B) Sarnath", "C) Bodh Gaya", "D) Kushinagar"],
    answer: "B",
    explanation: "He attained enlightenment at Bodh Gaya and gave his first sermon at Sarnath."
  },
  {
    id: 30846, section: "Social Studies",
    text: "Which Mahajanapada became the most powerful in the 6th–4th centuries BCE?",
    options: ["A) Avanti", "B) Magadha", "C) Vajji", "D) Kosala"],
    answer: "B",
    explanation: "Magadha, under rulers like Bimbisara and Ajatashatru, became the most powerful."
  },
  {
    id: 30847, section: "Social Studies",
    text: "Megasthenes, who wrote Indica, was the ambassador at the court of",
    options: ["A) Ashoka", "B) Harshavardhana", "C) Samudragupta", "D) Chandragupta Maurya"],
    answer: "D",
    explanation: "Megasthenes was sent by Seleucus to Chandragupta Maurya's court."
  },
  {
    id: 30848, section: "Social Studies",
    text: "The Prayaga prashasti praising Samudragupta was composed by",
    options: ["A) Kalidasa", "B) Banabhatta", "C) Kautilya", "D) Harishena"],
    answer: "D",
    explanation: "Harishena, a court poet, composed this inscription."
  },
  {
    id: 30849, section: "Social Studies",
    text: "The Brihadeshwara temple at Thanjavur was built by",
    options: ["A) Krishnadeva Raya", "B) Pulakeshin II", "C) Rajaraja Chola I", "D) Mahendravarman"],
    answer: "C",
    explanation: "Rajaraja I built the great temple around 1010 CE."
  },
  {
    id: 30850, section: "Social Studies",
    text: "Who among the following introduced token currency in the Delhi Sultanate?",
    options: ["A) Balban", "B) Muhammad bin Tughlaq", "C) Alauddin Khalji", "D) Iltutmish"],
    answer: "B",
    explanation: "Muhammad bin Tughlaq issued token coins of copper/brass."
  },
  {
    id: 30851, section: "Social Studies",
    text: "The First Battle of Panipat (1526) was fought between",
    options: ["A) Babur and Ibrahim Lodi", "B) Akbar and Hemu", "C) Ahmad Shah Abdali and the Marathas", "D) Humayun and Sher Shah"],
    answer: "A",
    explanation: "Babur defeated Ibrahim Lodi and founded Mughal rule."
  },
  {
    id: 30852, section: "Social Studies",
    text: "Before the Portuguese captured Goa in 1510, it was ruled by",
    options: ["A) the Marathas", "B) the Adil Shah of Bijapur", "C) the Mughals", "D) the Cholas"],
    answer: "B",
    explanation: "Albuquerque took Goa from the Adil Shahi kingdom of Bijapur."
  },
  {
    id: 30853, section: "Social Studies",
    text: "The Permanent Settlement of 1793 was introduced by",
    options: ["A) Lord Cornwallis", "B) Warren Hastings", "C) Lord Dalhousie", "D) Lord Wellesley"],
    answer: "A",
    explanation: "Cornwallis introduced the Permanent Settlement in Bengal."
  },
  {
    id: 30854, section: "Social Studies",
    text: "The Doctrine of Lapse is associated with",
    options: ["A) Lord Cornwallis", "B) Lord Wellesley", "C) Lord Dalhousie", "D) Lord Curzon"],
    answer: "C",
    explanation: "Under this policy Dalhousie annexed Satara, Jhansi and Nagpur."
  },
  {
    id: 30855, section: "Social Studies",
    text: "Birsa Munda led a movement of",
    options: ["A) indigo planters in Bengal", "B) textile mill workers in Bombay", "C) the Munda tribal people against outsiders and colonial exploitation", "D) peasants of Kheda"],
    answer: "C",
    explanation: "Birsa Munda led the Munda Ulgulan in the 1890s."
  },
  {
    id: 30856, section: "Social Studies",
    text: "Who started the first school for girls in Pune in 1848?",
    options: ["A) Ishwarchandra Vidyasagar", "B) Pandita Ramabai", "C) Raja Rammohun Roy", "D) Jyotirao and Savitribai Phule"],
    answer: "D",
    explanation: "The Phules started a girls' school in Pune in 1848."
  },
  {
    id: 30857, section: "Social Studies",
    text: "The Non-Cooperation Movement was withdrawn by Gandhiji after the incident at",
    options: ["A) Chauri Chaura", "B) Jallianwala Bagh", "C) Champaran", "D) Dandi"],
    answer: "A",
    explanation: "The violence at Chauri Chaura (1922) led Gandhiji to call off the movement."
  },
  {
    id: 30858, section: "Social Studies",
    text: "The Quit India Movement was launched in",
    options: ["A) August 1947", "B) August 1942", "C) April 1919", "D) March 1930"],
    answer: "B",
    explanation: "It was launched on 8 August 1942."
  },
  {
    id: 30859, section: "Social Studies",
    text: "The Opinion Poll, which decided that Goa would not merge with Maharashtra, was held on",
    options: ["A) 30 May 1987", "B) 16 January 1967", "C) 19 December 1961", "D) 26 January 1950"],
    answer: "B",
    explanation: "The Opinion Poll was held on 16 January 1967."
  },
  {
    id: 30860, section: "Social Studies",
    text: "Indian states were reorganised on a linguistic basis in",
    options: ["A) 1947", "B) 1956", "C) 1961", "D) 1950"],
    answer: "B",
    explanation: "The States Reorganisation Act was passed in 1956."
  },
  {
    id: 30861, section: "Social Studies",
    text: "The Tropic of Cancer is located at",
    options: ["A) 0°", "B) 66½° N", "C) 23½° S", "D) 23½° N"],
    answer: "D",
    explanation: "The Tropic of Cancer lies at 23½° north of the Equator."
  },
  {
    id: 30862, section: "Social Studies",
    text: "Day and night are caused by",
    options: ["A) the rotation of the Earth on its axis", "B) the tilt of the Moon", "C) the movement of the Sun around the Earth", "D) the revolution of the Earth around the Sun"],
    answer: "A",
    explanation: "One rotation every 24 hours brings day and night."
  },
  {
    id: 30863, section: "Social Studies",
    text: "If it is 12 noon at Greenwich (0°), the local time at a place 45° E will be",
    options: ["A) 3:00 pm", "B) 9:00 am", "C) 12:45 pm", "D) 4:30 pm"],
    answer: "A",
    explanation: "45° × 4 minutes = 180 minutes = 3 hours ahead."
  },
  {
    id: 30864, section: "Social Studies",
    text: "Which layer of the atmosphere contains most of the weather phenomena?",
    options: ["A) Thermosphere", "B) Stratosphere", "C) Troposphere", "D) Mesosphere"],
    answer: "C",
    explanation: "Clouds, rain and storms occur in the troposphere."
  },
  {
    id: 30865, section: "Social Studies",
    text: "Rocks formed by the cooling of molten magma are",
    options: ["A) metamorphic rocks", "B) fossil rocks", "C) sedimentary rocks", "D) igneous rocks"],
    answer: "D",
    explanation: "Igneous rocks form from cooled magma or lava."
  },
  {
    id: 30866, section: "Social Studies",
    text: "Tides are caused mainly by",
    options: ["A) earthquakes", "B) the rotation of the Sun", "C) strong winds", "D) the gravitational pull of the Moon"],
    answer: "D",
    explanation: "The Moon's (and to a lesser extent the Sun's) gravity causes tides."
  },
  {
    id: 30867, section: "Social Studies",
    text: "Mangrove forests are found mainly",
    options: ["A) on high mountains", "B) in the polar regions", "C) in deserts", "D) along coastal areas influenced by tides"],
    answer: "D",
    explanation: "Mangroves grow in saline coastal and estuarine areas, such as Goa's river mouths."
  },
  {
    id: 30868, section: "Social Studies",
    text: "Rice grows best in areas with",
    options: ["A) high temperature, high humidity and heavy rainfall", "B) low temperature and little rainfall", "C) dry, sandy deserts", "D) snowfall"],
    answer: "A",
    explanation: "Rice needs warmth, humidity and plenty of water."
  },
  {
    id: 30869, section: "Social Studies",
    text: "Which of the following is a human-made resource?",
    options: ["A) Water", "B) Soil", "C) Coal", "D) A bridge"],
    answer: "D",
    explanation: "Bridges are made by people using natural resources."
  },
  {
    id: 30870, section: "Social Studies",
    text: "Shifting cultivation in north-east India is known as",
    options: ["A) ladang", "B) roca", "C) jhum", "D) milpa"],
    answer: "C",
    explanation: "Jhum is the local name for slash-and-burn agriculture in the north-east."
  },
  {
    id: 30871, section: "Social Studies",
    text: "The Gram Sabha is made up of",
    options: ["A) only the elected panchs", "B) government officials of the district", "C) all adults registered as voters in the panchayat area", "D) the MLA and MP of the area"],
    answer: "C",
    explanation: "Every adult voter of the area is a member of the Gram Sabha."
  },
  {
    id: 30872, section: "Social Studies",
    text: "The 73rd Constitutional Amendment (1992) relates to",
    options: ["A) the right to education", "B) lowering the voting age", "C) urban local bodies", "D) Panchayati Raj institutions"],
    answer: "D",
    explanation: "The 73rd Amendment gave constitutional status to panchayats; the 74th to urban bodies."
  },
  {
    id: 30873, section: "Social Studies",
    text: "The voting age in India was lowered from 21 to 18 years by the",
    options: ["A) 61st Amendment", "B) 73rd Amendment", "C) 42nd Amendment", "D) 86th Amendment"],
    answer: "A",
    explanation: "The 61st Amendment (1988) lowered the voting age."
  },
  {
    id: 30874, section: "Social Studies",
    text: "Which article of the Constitution abolishes untouchability?",
    options: ["A) Article 14", "B) Article 21A", "C) Article 17", "D) Article 32"],
    answer: "C",
    explanation: "Article 17 abolishes untouchability and forbids its practice."
  },
  {
    id: 30875, section: "Social Studies",
    text: "Dr. B. R. Ambedkar called which right the \"heart and soul\" of the Constitution?",
    options: ["A) Right to Freedom of Religion", "B) Right to Freedom", "C) Right to Equality", "D) Right to Constitutional Remedies"],
    answer: "D",
    explanation: "Article 32 lets citizens approach the Supreme Court to enforce their rights."
  },
  {
    id: 30876, section: "Social Studies",
    text: "The number of seats in the Goa Legislative Assembly is",
    options: ["A) 40", "B) 25", "C) 60", "D) 30"],
    answer: "A",
    explanation: "Goa has a 40-member Legislative Assembly."
  },
  {
    id: 30877, section: "Social Studies",
    text: "A law passed by Parliament comes into force after",
    options: ["A) it is passed by both Houses and receives the President's assent", "B) the Supreme Court approves it", "C) it is passed by the Lok Sabha alone", "D) the Prime Minister signs it"],
    answer: "A",
    explanation: "A bill needs both Houses and the President's assent."
  },
  {
    id: 30878, section: "Social Studies",
    text: "The Right to Information Act was passed in",
    options: ["A) 1993", "B) 2009", "C) 2005", "D) 2016"],
    answer: "C",
    explanation: "The RTI Act came into force in 2005."
  },
  {
    id: 30879, section: "Social Studies",
    text: "\"Unpacking gender\" in the Class VII textbook mainly discusses",
    options: ["A) how housework done by women is often not valued as work", "B) women in the army only", "C) biological differences only", "D) the history of the women's cricket team"],
    answer: "A",
    explanation: "It shows that unpaid household work is often invisible and undervalued."
  },
  {
    id: 30880, section: "Social Studies",
    text: "The media is said to \"set the agenda\" when it",
    options: ["A) prints only advertisements", "B) decides which issues get public attention", "C) avoids reporting news", "D) is owned by the government"],
    answer: "B",
    explanation: "By focusing on some issues, the media shapes what people think about."
  },
  {
    id: 30881, section: "Social Studies",
    text: "According to NCF 2005, social science teaching should",
    options: ["A) encourage critical thinking and include the perspectives of marginalised groups", "B) focus only on dates and names", "C) avoid discussing contemporary issues", "D) be based on a single textbook only"],
    answer: "A",
    explanation: "NCF 2005 calls for critical, inclusive social science."
  },
  {
    id: 30882, section: "Social Studies",
    text: "A teacher begins a lesson on the freedom movement by asking students to talk to elders about Goa's liberation. This uses",
    options: ["A) local history and oral sources as a starting point", "B) a map exercise only", "C) the lecture method only", "D) rote memorisation"],
    answer: "A",
    explanation: "Infusing local history links students' surroundings with national history."
  },
  {
    id: 30883, section: "Social Studies",
    text: "Which of the following is a primary source for the Revolt of 1857?",
    options: ["A) An encyclopedia article", "B) A textbook chapter written in 2020", "C) A letter written by a rebel leader in 1857", "D) A documentary on the revolt"],
    answer: "C",
    explanation: "Primary sources come from the period being studied."
  },
  {
    id: 30884, section: "Social Studies",
    text: "The best method to teach map reading in Class 6 is",
    options: ["A) asking students to copy maps from the book", "B) practical work with maps, symbols, scale and directions", "C) showing a film once", "D) dictating definitions of latitude and longitude"],
    answer: "B",
    explanation: "Map skills develop through hands-on practice."
  },
  {
    id: 30885, section: "Social Studies",
    text: "A mock parliament in class mainly helps students to",
    options: ["A) understand how laws are debated and passed", "B) prepare for a quiz", "C) learn map work", "D) memorise the names of ministers"],
    answer: "A",
    explanation: "Role play makes the parliamentary process concrete."
  },
  {
    id: 30886, section: "Social Studies",
    text: "Brainstorming as a teaching technique is used to",
    options: ["A) end a discussion", "B) generate many ideas quickly without judging them", "C) give the teacher's opinion", "D) test memory of facts"],
    answer: "B",
    explanation: "Brainstorming encourages free flow of ideas."
  },
  {
    id: 30887, section: "Social Studies",
    text: "The regional method in teaching geography means",
    options: ["A) teaching only the region where the school is located", "B) studying a region as a whole, including physical and human features", "C) dividing the class into regions", "D) teaching only maps of regions"],
    answer: "B",
    explanation: "A region's relief, climate, resources and people are studied together."
  },
  {
    id: 30888, section: "Social Studies",
    text: "When a controversial issue comes up in class, the social science teacher should",
    options: ["A) present multiple viewpoints and help students reason with evidence", "B) give only his or her personal opinion", "C) stop the discussion immediately", "D) ask students not to think about it"],
    answer: "A",
    explanation: "Balanced discussion builds critical thinking and respect for others."
  },
  {
    id: 30889, section: "Social Studies",
    text: "Which is the best way to assess learning in a project on \"Occupations in my village\"?",
    options: ["A) Count the number of pages", "B) Check only the neatness of the file", "C) Assess the process and product using a rubric: data collection, analysis, presentation", "D) Give a test on definitions"],
    answer: "C",
    explanation: "Rubric-based assessment covers skills shown during and after the project."
  },
  {
    id: 30890, section: "Social Studies",
    text: "A history room / historical lab in a school is useful for",
    options: ["A) teaching mathematics", "B) displaying models, replicas, timelines and sources for hands-on learning", "C) storing old furniture", "D) holding examinations"],
    answer: "B",
    explanation: "It gives learners concrete experiences of historical evidence."
  },
  {
    id: 30891, section: "Social Studies",
    text: "Using a timeline in history teaching mainly helps students to",
    options: ["A) solve sums", "B) learn spellings", "C) understand chronology and sequence of events", "D) memorise maps"],
    answer: "C",
    explanation: "Timelines make the order and gaps between events visible."
  },
  {
    id: 30892, section: "Social Studies",
    text: "Students find social science boring mainly when",
    options: ["A) it is linked to their lives", "B) it is taught as a collection of facts to memorise", "C) field trips are organised", "D) discussions are encouraged"],
    answer: "B",
    explanation: "Rote teaching of facts makes the subject dull."
  },
  {
    id: 30893, section: "Social Studies",
    text: "The correlation of social science with other subjects means",
    options: ["A) avoiding other subjects", "B) using only one textbook", "C) linking topics with language, science, mathematics and arts where relevant", "D) teaching all subjects in one period"],
    answer: "C",
    explanation: "Correlation connects related ideas across subjects."
  },
  {
    id: 30894, section: "Social Studies",
    text: "A newspaper used in a social science class is an example of",
    options: ["A) a map", "B) a primary source of ancient history", "C) a textbook", "D) a current and community-based learning resource"],
    answer: "D",
    explanation: "Newspapers connect lessons with current events."
  },
  {
    id: 30895, section: "Social Studies",
    text: "An excursion to the Archaeological Museum at Old Goa mainly helps students to",
    options: ["A) finish the syllabus quickly", "B) prepare for a sports event", "C) avoid classroom learning", "D) learn from real objects and visual evidence of the past"],
    answer: "D",
    explanation: "Museums provide first-hand experience of historical material."
  },
  {
    id: 30896, section: "Social Studies",
    text: "Diagnostic testing in social science may reveal that many students confuse latitudes and longitudes. The teacher should then",
    options: ["A) repeat the same lecture", "B) skip the topic", "C) give a lower grade", "D) plan remedial teaching with a globe and hands-on activities"],
    answer: "D",
    explanation: "Remedial teaching uses concrete aids to correct the confusion."
  },
  {
    id: 30897, section: "Social Studies",
    text: "Which type of question best assesses higher-order thinking in social science?",
    options: ["A) Why do you think the Delhi Sultans built forts and walls around their capital? Give two reasons.", "B) Who was the first woman ruler of Delhi?", "C) In which year was the Qutb Minar completed?", "D) Name the founder of the Slave dynasty."],
    answer: "A",
    explanation: "Questions asking for reasons and analysis assess higher-order thinking."
  },
  {
    id: 30898, section: "Social Studies",
    text: "The project method was propounded by",
    options: ["A) Maria Montessori", "B) John Dewey alone", "C) W. H. Kilpatrick", "D) H. E. Armstrong"],
    answer: "C",
    explanation: "Kilpatrick developed the project method based on Dewey's ideas."
  },
  {
    id: 30899, section: "Social Studies",
    text: "Storytelling is especially effective in teaching history at the middle stage because it",
    options: ["A) is the only method allowed", "B) arouses interest and helps students imagine the past", "C) avoids the use of sources", "D) reduces the need for questions"],
    answer: "B",
    explanation: "Stories make the past vivid and memorable."
  },
  {
    id: 30900, section: "Social Studies",
    text: "Practical geography includes activities such as",
    options: ["A) memorising capitals", "B) reciting poems", "C) using a rain gauge, thermometer and wind vane and reading maps", "D) copying notes"],
    answer: "C",
    explanation: "Practical geography develops observation and measurement skills."
  }
];
