// tet_gtet_p2_m1_ms_mar.js – Dr Shetye Academic Programme · ExcelBicholim
// GTET Paper II Mock 1 · Maths & Science (Marathi) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 30451–30600
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "g2_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–38.", text: "Mangroves are trees that have learnt to live where few others can: on muddy river banks that are flooded twice a day by salty tidal water. Along the Mandovi, the Zuari and the Chapora, mangrove forests form a green belt between land and sea. To survive in mud that has very little oxygen, some mangroves send up special roots that stick out of the ground like pencils. These roots take in air at low tide.\nFor a long time, mangroves were seen as useless swamps that could be cleared for fish farms or buildings. Scientists now know better. The tangled roots slow down waves and hold the soil together, protecting villages from storms and erosion. They are also nurseries for fish, crabs and prawns, which means that the catch of fishing communities depends on healthy mangroves. In addition, mangroves store large amounts of carbon in their soil, helping to reduce the effects of climate change.\nProtecting mangroves does not mean keeping people away. In several Goan villages, residents have formed groups that plant saplings, remove plastic waste and earn an income by guiding tourists through the creeks in small canoes. When people benefit from a forest, they are more likely to defend it." },
  "g2_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 39–45.", text: "They told me the hill was too steep to climb,\nThat the path was broken, I'd waste my time;\nI listened, I nodded, I tied my shoe,\nAnd climbed it slowly, the whole way through.\n\nSome stones gave way and some held fast,\nSome fears were loud but they did not last;\nAnd there on the top, with the wind in my hair,\nI found the whole valley waiting there.\n\nSo if they tell you the hill is high,\nLook at the path, then look at the sky;\nFor every summit that touches the blue\nWas once just a step that someone made true." },
  "g2_mar_passage_m1": { title: "Passage", label: "खालील उतारा वाचा आणि प्रश्नांची उत्तरे द्या. (Q76–83)", text: "गोव्याच्या सत्तरी तालुक्यातील एका गावात दरवर्षी उन्हाळ्यात पाण्याची टंचाई जाणवत असे. विहिरी कोरड्या पडत आणि महिलांना दूरवरून पाणी आणावे लागे. गावातील शिक्षक श्री. गावस यांनी विद्यार्थ्यांसोबत एक सर्वेक्षण केले. त्यांना आढळले की पावसाळ्यात पडणारे बहुतेक पाणी डोंगरउतारावरून वाहून नदीत जाते.\nविद्यार्थ्यांनी ग्रामसभेत आपला अहवाल मांडला. गावकऱ्यांनी श्रमदान करून डोंगरउतारावर छोटे बंधारे बांधले आणि जुनी तळी गाळमुक्त केली. पुढच्या उन्हाळ्यात विहिरींना पाणी टिकून राहिले.\nया अनुभवातून मुलांना समजले की शिक्षण केवळ पुस्तकापुरते मर्यादित नसते; ते समाजाच्या प्रश्नांची उत्तरे शोधण्यासाठीही असते." },
  "g2_mar_passage_m2": { title: "Passage", label: "खालील कविता वाचा आणि प्रश्नांची उत्तरे द्या. (Q84–90)", text: "आभाळ भरले मेघांनी,\nवारा सुटला गार गार;\nनाचू लागले मोर रानी,\nथेंब पडले टपोर फार.\nशेतकरी हसला मनात,\nआता रुजेल शेतात बीज;\nधरती नेसे हिरवा शालू,\nजणू नवरी सजली आज." }
};

var questions = [
  {
    id: 30451, section: "Child Development & Pedagogy",
    text: "Educational psychology is mainly concerned with",
    options: ["A) the administration of schools", "B) the economics of education", "C) the behaviour of learners in educational situations and how they learn", "D) the history of education in India"],
    answer: "C",
    explanation: "Educational psychology studies learning, learners and teaching–learning processes."
  },
  {
    id: 30452, section: "Child Development & Pedagogy",
    text: "Which characteristic is typical of early adolescence (11–14 years)?",
    options: ["A) Rapid physical changes along with a strong need for peer acceptance", "B) Loss of interest in friends", "C) Complete dependence on parents for every decision", "D) Very slow physical growth"],
    answer: "A",
    explanation: "Puberty brings rapid growth and the peer group becomes very important."
  },
  {
    id: 30453, section: "Child Development & Pedagogy",
    text: "According to Erikson, the central task of adolescence is",
    options: ["A) developing trust in caregivers", "B) achieving integrity in old age", "C) developing a sense of identity", "D) learning to walk and talk"],
    answer: "C",
    explanation: "Identity vs role confusion is the adolescent crisis."
  },
  {
    id: 30454, section: "Child Development & Pedagogy",
    text: "A student of Class 8 can reason \"If all metals conduct electricity and copper is a metal, copper must conduct electricity\" without seeing copper. This shows the stage of",
    options: ["A) sensorimotor thought", "B) formal operational thought", "C) concrete operational thought only", "D) pre-operational thought"],
    answer: "B",
    explanation: "Hypothetical–deductive reasoning without concrete objects is formal operational."
  },
  {
    id: 30455, section: "Child Development & Pedagogy",
    text: "Two students of the same age differ in height, interests and abilities. This illustrates",
    options: ["A) cephalocaudal development", "B) individual differences", "C) maturation alone", "D) the principle of continuity"],
    answer: "B",
    explanation: "Every learner is unique — the principle of individual differences."
  },
  {
    id: 30456, section: "Child Development & Pedagogy",
    text: "Which of these is an example of emotional intelligence?",
    options: ["A) Memorising a long poem", "B) Drawing an accurate map", "C) Recognising a friend's disappointment and responding with understanding", "D) Solving a quadratic equation quickly"],
    answer: "C",
    explanation: "Empathy — understanding others' emotions — is a component of emotional intelligence."
  },
  {
    id: 30457, section: "Child Development & Pedagogy",
    text: "According to Gardner, a student who is very good at understanding her own feelings, strengths and goals is high in",
    options: ["A) naturalist intelligence", "B) intrapersonal intelligence", "C) interpersonal intelligence", "D) spatial intelligence"],
    answer: "B",
    explanation: "Intrapersonal = understanding oneself; interpersonal = understanding others."
  },
  {
    id: 30458, section: "Child Development & Pedagogy",
    text: "The mental age of a 12-year-old student is 15. His IQ is",
    options: ["A) 80", "B) 180", "C) 125", "D) 115"],
    answer: "C",
    explanation: "IQ = (15 ÷ 12) × 100 = 125."
  },
  {
    id: 30459, section: "Child Development & Pedagogy",
    text: "A student blames the teacher for his poor marks though he did not study. The defence mechanism is",
    options: ["A) projection", "B) compensation", "C) regression", "D) sublimation"],
    answer: "A",
    explanation: "Attributing one's own failure or faults to others is projection."
  },
  {
    id: 30460, section: "Child Development & Pedagogy",
    text: "Which statement about personality is correct?",
    options: ["A) It depends only on physical appearance", "B) It is shaped by both heredity and environment and is fairly consistent over time", "C) It changes completely every day", "D) It is completely fixed at birth"],
    answer: "B",
    explanation: "Personality results from heredity–environment interaction and is relatively stable."
  },
  {
    id: 30461, section: "Child Development & Pedagogy",
    text: "The laws of readiness, exercise and effect were given by",
    options: ["A) Wolfgang Köhler", "B) E. L. Thorndike", "C) Ivan Pavlov", "D) B. F. Skinner"],
    answer: "B",
    explanation: "Thorndike formulated these three primary laws of learning."
  },
  {
    id: 30462, section: "Child Development & Pedagogy",
    text: "In operant conditioning, \"shaping\" means",
    options: ["A) reinforcing successive approximations to the desired behaviour", "B) learning by sudden insight", "C) pairing a bell with food", "D) punishing every mistake"],
    answer: "A",
    explanation: "Skinner shaped behaviour by rewarding steps that move closer to the target."
  },
  {
    id: 30463, section: "Child Development & Pedagogy",
    text: "Which is an example of intrinsic motivation?",
    options: ["A) A student studies to avoid punishment", "B) A student studies to get a prize", "C) A student studies because parents promised a mobile phone", "D) A student reads about space because she finds it fascinating"],
    answer: "D",
    explanation: "Intrinsic motivation comes from interest in the activity itself."
  },
  {
    id: 30464, section: "Child Development & Pedagogy",
    text: "According to Maslow, a child who is hungry and feels unsafe at home will find it hard to concentrate on learning because",
    options: ["A) esteem needs are the most basic", "B) self-actualisation comes first", "C) learning has nothing to do with needs", "D) lower needs must be met before higher needs motivate behaviour"],
    answer: "D",
    explanation: "Physiological and safety needs come before learning and esteem needs."
  },
  {
    id: 30465, section: "Child Development & Pedagogy",
    text: "A teacher connects the new topic \"acids\" with students' experience of the sour taste of lemon and tamarind before teaching definitions. This follows",
    options: ["A) rote learning", "B) the law of exercise only", "C) Pavlov's conditioning", "D) Ausubel's idea of linking new learning to prior knowledge"],
    answer: "D",
    explanation: "Linking new ideas to existing knowledge makes learning meaningful (advance organiser)."
  },
  {
    id: 30466, section: "Child Development & Pedagogy",
    text: "Which practice best promotes critical thinking in a Class 7 class?",
    options: ["A) Asking students to compare two news reports of the same event and identify differences", "B) Dictating notes", "C) Giving only true/false questions", "D) Asking students to memorise dates"],
    answer: "A",
    explanation: "Comparing sources and evaluating evidence builds critical thinking."
  },
  {
    id: 30467, section: "Child Development & Pedagogy",
    text: "Forgetting what was learnt earlier because of something learnt later is called",
    options: ["A) positive transfer", "B) retroactive inhibition", "C) consolidation", "D) proactive inhibition"],
    answer: "B",
    explanation: "New learning interfering with old memory is retroactive inhibition."
  },
  {
    id: 30468, section: "Child Development & Pedagogy",
    text: "A student who learns best through diagrams, charts and mind-maps is a",
    options: ["A) visual learner", "B) passive learner", "C) kinaesthetic learner", "D) auditory learner"],
    answer: "A",
    explanation: "Visual learners prefer pictures and graphic organisers."
  },
  {
    id: 30469, section: "Child Development & Pedagogy",
    text: "Learning is most effective when students",
    options: ["A) passively listen to lectures all day", "B) learn only for examinations", "C) copy notes without questions", "D) actively construct meaning by exploring and discussing"],
    answer: "D",
    explanation: "Active construction of knowledge is the basis of effective learning."
  },
  {
    id: 30470, section: "Child Development & Pedagogy",
    text: "Problem solving in mathematics and science best develops when the teacher",
    options: ["A) avoids difficult problems", "B) solves every problem on the board", "C) gives real problems and lets students try different strategies", "D) gives the method first and asks for repetition"],
    answer: "C",
    explanation: "Exploring strategies on meaningful problems develops problem-solving ability."
  },
  {
    id: 30471, section: "Child Development & Pedagogy",
    text: "The \"hidden curriculum\" refers to",
    options: ["A) the curriculum of private schools", "B) values and attitudes students learn indirectly from school culture and practices", "C) the syllabus kept secret from students", "D) extra lessons after school"],
    answer: "B",
    explanation: "Lessons learnt through school routines, rules and relationships form the hidden curriculum."
  },
  {
    id: 30472, section: "Child Development & Pedagogy",
    text: "Which of the following is a basis of curriculum development?",
    options: ["A) The size of the playground", "B) The price of textbooks", "C) The number of classrooms", "D) Psychological — the nature of the learner and how learning takes place"],
    answer: "D",
    explanation: "Curriculum rests on philosophical, psychological and sociological foundations."
  },
  {
    id: 30473, section: "Child Development & Pedagogy",
    text: "A teacher marks students on how they compare with others in the class (rank order). This is",
    options: ["A) norm-referenced evaluation", "B) diagnostic evaluation", "C) criterion-referenced evaluation", "D) self-assessment"],
    answer: "A",
    explanation: "Comparing a learner with the group is norm-referenced."
  },
  {
    id: 30474, section: "Child Development & Pedagogy",
    text: "A blueprint of a test indicates",
    options: ["A) the results of the students", "B) the answers to the questions", "C) the weightage given to objectives, content areas and forms of questions", "D) the seating plan in the exam hall"],
    answer: "C",
    explanation: "A blueprint is the design (specification) of the test."
  },
  {
    id: 30475, section: "Child Development & Pedagogy",
    text: "A rubric is most useful for assessing",
    options: ["A) attendance", "B) age of students", "C) only multiple-choice questions", "D) a project or presentation against clear criteria at different levels"],
    answer: "D",
    explanation: "Rubrics describe performance levels for each criterion."
  },
  {
    id: 30476, section: "Child Development & Pedagogy",
    text: "Which is a characteristic of a good test?",
    options: ["A) Reliability — it gives consistent results", "B) It can be scored differently by different examiners", "C) It tests only memory", "D) It has only difficult questions"],
    answer: "A",
    explanation: "Reliability, validity, objectivity and usability mark a good test."
  },
  {
    id: 30477, section: "Child Development & Pedagogy",
    text: "Self-assessment by students is an example of",
    options: ["A) norm-referenced testing", "B) assessment of learning", "C) external examination", "D) assessment as learning"],
    answer: "D",
    explanation: "When learners monitor their own learning it is assessment AS learning."
  },
  {
    id: 30478, section: "Child Development & Pedagogy",
    text: "A Class 6 student uses a wheelchair. To make the school inclusive, the first step should be",
    options: ["A) seating the student outside the classroom", "B) providing ramps and accessible classrooms and toilets", "C) exempting the student from all activities", "D) shifting the student to a special school"],
    answer: "B",
    explanation: "Barrier-free access is basic to inclusion."
  },
  {
    id: 30479, section: "Child Development & Pedagogy",
    text: "A slow learner in your class needs",
    options: ["A) only written punishment", "B) to be labelled as weak in front of the class", "C) more time, simpler steps and frequent encouragement", "D) the same pace as others with no help"],
    answer: "C",
    explanation: "Slow learners benefit from paced, stepwise teaching and positive feedback."
  },
  {
    id: 30480, section: "Child Development & Pedagogy",
    text: "Children from socially disadvantaged backgrounds learn best when the teacher",
    options: ["A) relates lessons to their experiences and avoids stereotypes", "B) expects less from them", "C) corrects their home language harshly", "D) seats them separately"],
    answer: "A",
    explanation: "Valuing their experiences and holding high expectations supports them."
  },
  {
    id: 30481, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "According to the passage, mangroves are special because they",
    options: ["A) grow only in deserts", "B) grow only on mountain tops", "C) grow on muddy banks flooded by salty tidal water", "D) need no water at all"],
    answer: "C",
    explanation: "The first sentence explains where mangroves live."
  },
  {
    id: 30482, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "Why do some mangroves have roots that stick out of the ground?",
    options: ["A) To store salt", "B) To take in air because the mud has little oxygen", "C) To attract tourists", "D) To catch fish"],
    answer: "B",
    explanation: "These roots take in air at low tide since the mud is poor in oxygen."
  },
  {
    id: 30483, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "Which is NOT mentioned as a benefit of mangroves?",
    options: ["A) Providing timber for building ships", "B) Serving as nurseries for fish and crabs", "C) Storing carbon in their soil", "D) Protecting villages from storms"],
    answer: "A",
    explanation: "Timber for ships is not mentioned; the other three are."
  },
  {
    id: 30484, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The phrase \"Scientists now know better\" suggests that",
    options: ["A) scientists have stopped studying mangroves", "B) the earlier belief that mangroves are useless was wrong", "C) mangroves are useless", "D) scientists want to clear mangroves"],
    answer: "B",
    explanation: "It signals that the earlier view has been proved mistaken."
  },
  {
    id: 30485, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The word \"erosion\" in the passage means",
    options: ["A) the growth of plants", "B) the gradual wearing away of soil or land", "C) the arrival of tourists", "D) the rise of the sea level"],
    answer: "B",
    explanation: "Roots hold the soil together and prevent it from being worn away."
  },
  {
    id: 30486, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "What is the main idea of the last paragraph?",
    options: ["A) Plastic waste is good for mangroves", "B) Conservation works best when local people benefit from it", "C) People must be kept away from forests", "D) Tourists should not visit mangroves"],
    answer: "B",
    explanation: "\"When people benefit from a forest, they are more likely to defend it.\""
  },
  {
    id: 30487, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "\"Mangroves are trees that have learnt to live where few others can.\" The clause \"that have learnt to live\" is a/an",
    options: ["A) main clause", "B) adverb clause of time", "C) adjective (relative) clause", "D) noun clause"],
    answer: "C",
    explanation: "It describes the noun \"trees\", so it is an adjective/relative clause."
  },
  {
    id: 30488, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The passage is mainly",
    options: ["A) a set of instructions for planting trees", "B) a biography of a scientist", "C) informative, with a message about conservation", "D) a humorous story"],
    answer: "C",
    explanation: "It gives information about mangroves and argues for protecting them."
  },
  {
    id: 30489, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "What did people tell the speaker about the hill?",
    options: ["A) That the valley was dangerous", "B) That it was too steep and the path was broken", "C) That there was treasure on the top", "D) That it was easy to climb"],
    answer: "B",
    explanation: "The first two lines report what \"they\" said."
  },
  {
    id: 30490, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"I listened, I nodded, I tied my shoe\" shows that the speaker",
    options: ["A) was too tired to climb", "B) was angry with the advisers", "C) agreed not to climb", "D) heard the warnings calmly and still prepared to climb"],
    answer: "D",
    explanation: "The speaker accepts the advice politely but goes ahead."
  },
  {
    id: 30491, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"Some fears were loud but they did not last\" means that",
    options: ["A) the speaker heard loud noises", "B) the fears made the speaker turn back", "C) the speaker became more afraid", "D) the speaker's fears were strong at first but faded"],
    answer: "D",
    explanation: "Fears are personified as loud, but they passed away."
  },
  {
    id: 30492, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The rhyme scheme of the first stanza is",
    options: ["A) abcb", "B) abab", "C) abba", "D) aabb"],
    answer: "D",
    explanation: "climb/time, shoe/through — aabb."
  },
  {
    id: 30493, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The central message of the poem is that",
    options: ["A) one should always listen to others and give up", "B) valleys are better than hills", "C) hills are dangerous", "D) great achievements are made of small, determined steps"],
    answer: "D",
    explanation: "Every summit \"was once just a step\"."
  },
  {
    id: 30494, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"I found the whole valley waiting there\" suggests",
    options: ["A) a rewarding view and sense of achievement", "B) that the valley was crowded", "C) that the climb was pointless", "D) that the speaker was lost"],
    answer: "A",
    explanation: "The beautiful view rewards the effort."
  },
  {
    id: 30495, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The word \"summit\" means",
    options: ["A) a stone", "B) a valley", "C) the highest point of a hill or mountain", "D) a narrow path"],
    answer: "C",
    explanation: "Summit = top or peak."
  },
  {
    id: 30496, section: "English (Language I)",
    text: "Communicative competence, a term given by Dell Hymes, includes",
    options: ["A) only reading speed", "B) knowing how to use language appropriately in social situations", "C) only knowing grammar rules", "D) only correct spelling"],
    answer: "B",
    explanation: "It goes beyond grammar to include appropriate use in context."
  },
  {
    id: 30497, section: "English (Language I)",
    text: "In Communicative Language Teaching, the teacher mainly acts as",
    options: ["A) a facilitator who creates opportunities for meaningful interaction", "B) a translator", "C) the only speaker in the class", "D) an examiner who corrects every error immediately"],
    answer: "A",
    explanation: "CLT is learner-centred; the teacher facilitates communication."
  },
  {
    id: 30498, section: "English (Language I)",
    text: "A teacher asks Class 7 students to quickly read a text to get its general idea. The reading skill being developed is",
    options: ["A) loud reading", "B) skimming", "C) scanning", "D) intensive reading"],
    answer: "B",
    explanation: "Skimming is reading quickly for the gist."
  },
  {
    id: 30499, section: "English (Language I)",
    text: "Which activity best integrates all four language skills?",
    options: ["A) Students read silently and answer MCQs", "B) Students learn spellings by heart", "C) Students copy a paragraph from the board", "D) Students listen to a news clip, discuss it in groups, read a related article and write a short report"],
    answer: "D",
    explanation: "The task involves listening, speaking, reading and writing."
  },
  {
    id: 30500, section: "English (Language I)",
    text: "According to Chomsky, children acquire language mainly because",
    options: ["A) they are rewarded for every correct word", "B) they watch television", "C) they have an innate capacity for language (LAD)", "D) they memorise grammar rules"],
    answer: "C",
    explanation: "Chomsky proposed the innate Language Acquisition Device."
  },
  {
    id: 30501, section: "English (Language I)",
    text: "The grammar-translation method has been criticised mainly because",
    options: ["A) it uses too many activities", "B) it focuses on communication", "C) it uses the target language only", "D) it neglects listening and speaking skills"],
    answer: "D",
    explanation: "It focuses on rules and translation, not oral communication."
  },
  {
    id: 30502, section: "English (Language I)",
    text: "A teacher deliberately teaches grammar through a story in which many sentences are in the passive voice, and then helps learners notice the pattern. This is",
    options: ["A) teaching grammar in context, inductively", "B) deductive grammar teaching", "C) teaching vocabulary only", "D) drill without meaning"],
    answer: "A",
    explanation: "Grammar is noticed in a meaningful text before the rule is made explicit."
  },
  {
    id: 30503, section: "English (Language I)",
    text: "Which is the best way to improve students' writing in English?",
    options: ["A) Regular writing with feedback, revision and peer review", "B) Correcting every error in red ink without discussion", "C) Writing only for examinations", "D) Copying model essays"],
    answer: "A",
    explanation: "Process writing with feedback develops writing ability."
  },
  {
    id: 30504, section: "English (Language I)",
    text: "\"Language is best learnt through use\" supports which approach?",
    options: ["A) Memorisation of word lists", "B) Dictation only", "C) Task-based and communicative approaches", "D) Grammar-translation"],
    answer: "C",
    explanation: "Learners learn by using language to complete meaningful tasks."
  },
  {
    id: 30505, section: "English (Language I)",
    text: "A learner says, \"She don't like mangoes.\" The best teacher response is",
    options: ["A) to stop the learner immediately and scold", "B) to ask the class to laugh", "C) to ignore the error forever", "D) to note the error and later plan practice on subject–verb agreement"],
    answer: "D",
    explanation: "Errors guide later teaching; harsh correction raises the affective filter."
  },
  {
    id: 30506, section: "English (Language I)",
    text: "Which assessment best checks listening comprehension?",
    options: ["A) Students listen to an announcement and answer questions on it", "B) Students copy a poem", "C) Students write an essay", "D) Students read a passage silently"],
    answer: "A",
    explanation: "Listening tasks require learners to process spoken input."
  },
  {
    id: 30507, section: "English (Language I)",
    text: "Authentic materials for teaching English include",
    options: ["A) only the prescribed textbook", "B) newspapers, advertisements, menus and bus timetables", "C) only dictionaries", "D) only grammar workbooks"],
    answer: "B",
    explanation: "Authentic materials are real-life texts not made for teaching."
  },
  {
    id: 30508, section: "English (Language I)",
    text: "The main purpose of remedial teaching is to",
    options: ["A) help learners overcome specific identified weaknesses", "B) complete the syllabus", "C) promote learners to the next class", "D) reward the best learners"],
    answer: "A",
    explanation: "Remedial teaching follows diagnosis of particular difficulties."
  },
  {
    id: 30509, section: "English (Language I)",
    text: "Which of these best promotes vocabulary development in upper primary classes?",
    options: ["A) Wide reading and using new words in meaningful contexts", "B) Writing the meaning of each word ten times", "C) Learning dictionary entries alphabetically", "D) Avoiding new words in class"],
    answer: "A",
    explanation: "Vocabulary grows through rich reading and active use."
  },
  {
    id: 30510, section: "English (Language I)",
    text: "Peer assessment in a writing class helps students to",
    options: ["A) copy from each other", "B) avoid writing", "C) learn to evaluate writing and improve their own work", "D) compete for marks only"],
    answer: "C",
    explanation: "Reviewing peers' work builds awareness of quality criteria."
  },
  {
    id: 30511, section: "Marathi (Language II)",
    text: "At the upper primary stage, Language II (Konkani/Marathi) teaching should mainly aim at",
    options: ["A) memorising the textbook word for word", "B) teaching only literature history", "C) developing the ability to read, understand and express ideas in the language", "D) preparing only for written examinations"],
    answer: "C",
    explanation: "The focus is on functional and literary competence."
  },
  {
    id: 30512, section: "Marathi (Language II)",
    text: "Which activity best develops appreciation of poetry in Konkani or Marathi?",
    options: ["A) Copying the poem five times", "B) Asking students to memorise meanings of every word", "C) Translating the poem word by word into English", "D) Reciting the poem with rhythm and discussing its feelings and images"],
    answer: "D",
    explanation: "Recitation and discussion of feelings build appreciation."
  },
  {
    id: 30513, section: "Marathi (Language II)",
    text: "A teacher asks students to write a diary entry about a local festival in Marathi. This promotes",
    options: ["A) rote learning", "B) handwriting only", "C) listening only", "D) creative and expressive writing"],
    answer: "D",
    explanation: "Diary writing encourages personal expression."
  },
  {
    id: 30514, section: "Marathi (Language II)",
    text: "Which is the best way to teach a new prose lesson in Language II?",
    options: ["A) Pre-reading discussion, guided reading, then comprehension and discussion", "B) Reading the lesson once and dictating answers", "C) Skipping difficult words", "D) Asking students to memorise the lesson"],
    answer: "A",
    explanation: "A pre-, while- and post-reading sequence improves comprehension."
  },
  {
    id: 30515, section: "Marathi (Language II)",
    text: "A dictionary activity in which students find words and use them in sentences mainly develops",
    options: ["A) pronunciation only", "B) vocabulary and reference skills", "C) handwriting", "D) listening skills"],
    answer: "B",
    explanation: "Using a dictionary builds vocabulary and reference skills."
  },
  {
    id: 30516, section: "Marathi (Language II)",
    text: "Debate and discussion in Language II classes mainly help develop",
    options: ["A) spelling", "B) memory for dates", "C) drawing", "D) speaking and critical thinking skills"],
    answer: "D",
    explanation: "Debates require learners to express and defend ideas."
  },
  {
    id: 30517, section: "Marathi (Language II)",
    text: "Which statement about errors in second-language learning is correct?",
    options: ["A) Errors occur only in weak learners", "B) Errors show the learner's developing system and guide teaching", "C) Errors must always be punished", "D) Errors show that the learner cannot learn"],
    answer: "B",
    explanation: "Errors are a natural part of interlanguage development."
  },
  {
    id: 30518, section: "Marathi (Language II)",
    text: "To assess students' reading comprehension in Konkani, the teacher should prefer",
    options: ["A) questions that require understanding and inference, not just recall", "B) only questions on the author's birth date", "C) only copying the passage", "D) only questions on spelling"],
    answer: "A",
    explanation: "Good comprehension questions test understanding and inference."
  },
  {
    id: 30519, section: "Marathi (Language II)",
    text: "Teaching grammar through usage in Language II means",
    options: ["A) students learn rules through meaningful sentences and texts", "B) grammar is not taught at all", "C) students memorise grammar definitions first", "D) grammar is taught in English only"],
    answer: "A",
    explanation: "Functional grammar is taught through use in context."
  },
  {
    id: 30520, section: "Marathi (Language II)",
    text: "Which teaching aid is most useful for teaching a dialogue lesson?",
    options: ["A) A globe", "B) Role play with students taking different characters", "C) A calculator", "D) A map"],
    answer: "B",
    explanation: "Role play brings dialogues to life."
  },
  {
    id: 30521, section: "Marathi (Language II)",
    text: "A student pronounces Marathi words with a strong Konkani influence. The teacher should",
    options: ["A) ridicule the student before the class", "B) stop the student from speaking", "C) give opportunities to listen to correct models and practise, without mocking", "D) report the student to parents"],
    answer: "C",
    explanation: "Respectful modelling and practice improve pronunciation."
  },
  {
    id: 30522, section: "Marathi (Language II)",
    text: "Which is the best indicator of a student's progress in writing?",
    options: ["A) One test score", "B) Neatness only", "C) The number of pages written", "D) A portfolio of the student's writing over the term"],
    answer: "D",
    explanation: "A portfolio shows growth over time."
  },
  {
    id: 30523, section: "Marathi (Language II)",
    text: "Multilingual classrooms are best handled by",
    options: ["A) using students' languages as resources and encouraging translation and comparison", "B) separating students by language", "C) ignoring students who speak other languages", "D) forcing all students to speak only one language"],
    answer: "A",
    explanation: "Multilingualism is a resource (NCF 2005)."
  },
  {
    id: 30524, section: "Marathi (Language II)",
    text: "Remedial teaching in Language II for a student who cannot write conjunct letters (जोडाक्षरे) should include",
    options: ["A) punishing spelling mistakes", "B) giving long essays to write", "C) breaking conjuncts into their parts and giving guided practice", "D) asking the student to skip such words"],
    answer: "C",
    explanation: "Step-by-step guided practice addresses the specific difficulty."
  },
  {
    id: 30525, section: "Marathi (Language II)",
    text: "Language learning is most effective when",
    options: ["A) students only learn rules", "B) students remain silent in class", "C) students use the language for real purposes such as stories, letters and conversations", "D) students only translate texts"],
    answer: "C",
    explanation: "Meaningful use drives language learning."
  },
  {
    id: 30526, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "गावात कोणती समस्या होती?",
    options: ["A) उन्हाळ्यात पाण्याची टंचाई", "B) रस्त्यांची दुरवस्था", "C) शाळेत शिक्षकांची कमतरता", "D) पावसाळ्यात पूर"],
    answer: "A",
    explanation: "\"दरवर्षी उन्हाळ्यात पाण्याची टंचाई जाणवत असे.\""
  },
  {
    id: 30527, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "सर्वेक्षणातून काय आढळले?",
    options: ["A) पावसाचे बहुतेक पाणी डोंगरउतारावरून वाहून नदीत जाते", "B) नदी कोरडी पडली आहे", "C) गावात पाऊसच पडत नाही", "D) विहिरी खूप खोल आहेत"],
    answer: "A",
    explanation: "पावसाचे पाणी साठत नव्हते, ते वाहून जात होते."
  },
  {
    id: 30528, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "विद्यार्थ्यांनी आपला अहवाल कोठे मांडला?",
    options: ["A) शाळेच्या वार्षिक सभेत", "B) विधानसभेत", "C) वर्तमानपत्रात", "D) ग्रामसभेत"],
    answer: "D",
    explanation: "\"विद्यार्थ्यांनी ग्रामसभेत आपला अहवाल मांडला.\""
  },
  {
    id: 30529, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "\"श्रमदान\" म्हणजे काय?",
    options: ["A) स्वेच्छेने, मोबदला न घेता केलेले श्रम", "B) सरकारी नोकरी", "C) दान केलेले धान्य", "D) पैसे देऊन करून घेतलेले काम"],
    answer: "A",
    explanation: "समाजासाठी विनामोबदला केलेले काम म्हणजे श्रमदान."
  },
  {
    id: 30530, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "गावकऱ्यांनी कोणते उपाय केले?",
    options: ["A) नवीन नदी खणली", "B) टँकरने पाणी आणले", "C) विहिरी बुजवल्या", "D) छोटे बंधारे बांधले आणि जुनी तळी गाळमुक्त केली"],
    answer: "D",
    explanation: "डोंगरउतारावर बंधारे आणि तळ्यांतील गाळ काढणे हे उपाय केले."
  },
  {
    id: 30531, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "\"टंचाई\" या शब्दाचा अर्थ कोणता?",
    options: ["A) स्वच्छता", "B) उष्णता", "C) भरपूर", "D) कमतरता"],
    answer: "D",
    explanation: "टंचाई म्हणजे एखाद्या वस्तूची कमतरता."
  },
  {
    id: 30532, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "\"विहिरी कोरड्या पडत\" — या वाक्यातील \"कोरड्या\" या शब्दाची जात कोणती?",
    options: ["A) नाम", "B) क्रियापद", "C) विशेषण", "D) सर्वनाम"],
    answer: "C",
    explanation: "\"कोरड्या\" हा शब्द विहिरींचे वर्णन करतो, म्हणून तो विशेषण आहे."
  },
  {
    id: 30533, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m1",
    text: "उताऱ्याचा मुख्य संदेश कोणता?",
    options: ["A) शिक्षणाचा उपयोग समाजाचे प्रश्न सोडवण्यासाठीही व्हावा", "B) फक्त शिक्षकांनीच काम करावे", "C) उन्हाळ्यात गाव सोडून जावे", "D) पाणी विकत घ्यावे"],
    answer: "A",
    explanation: "शेवटच्या परिच्छेदात हा संदेश स्पष्टपणे सांगितला आहे."
  },
  {
    id: 30534, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "कवितेत कोणत्या ऋतूचे वर्णन आहे?",
    options: ["A) हिवाळा", "B) पावसाळा", "C) वसंत ऋतू", "D) उन्हाळा"],
    answer: "B",
    explanation: "मेघ, गार वारा, टपोर थेंब — पावसाळ्याचे वर्णन."
  },
  {
    id: 30535, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "मोर कोठे नाचू लागले?",
    options: ["A) अंगणात", "B) रानात", "C) शेतात", "D) नदीकाठी"],
    answer: "B",
    explanation: "\"नाचू लागले मोर रानी\" — रानी म्हणजे रानात."
  },
  {
    id: 30536, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "शेतकरी मनात का हसला?",
    options: ["A) त्याला बक्षीस मिळाले म्हणून", "B) आता शेतात बीज रुजेल म्हणून", "C) पाऊस थांबला म्हणून", "D) मोर नाचले म्हणून"],
    answer: "B",
    explanation: "पावसामुळे बीज रुजेल याचा त्याला आनंद झाला."
  },
  {
    id: 30537, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"धरती नेसे हिरवा शालू\" या ओळीत धरतीला माणसासारखे दाखवले आहे. हा कोणता अलंकार आहे?",
    options: ["A) अनुप्रास", "B) अतिशयोक्ती", "C) चेतनगुणोक्ती", "D) यमक"],
    answer: "C",
    explanation: "निर्जीव वस्तूला सजीवांचे गुण दिल्यास चेतनगुणोक्ती अलंकार होतो."
  },
  {
    id: 30538, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"जणू नवरी सजली आज\" या ओळीतील अलंकार कोणता?",
    options: ["A) श्लेष", "B) उपमा", "C) उत्प्रेक्षा", "D) रूपक"],
    answer: "C",
    explanation: "\"जणू\" या शब्दामुळे उत्प्रेक्षा अलंकार होतो."
  },
  {
    id: 30539, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"वारा सुटला गार गार\" यावरून काय कळते?",
    options: ["A) वारा थांबला आहे", "B) वारा थंड आहे", "C) वारा गरम आहे", "D) वारा कोरडा आहे"],
    answer: "B",
    explanation: "\"गार\" म्हणजे थंड."
  },
  {
    id: 30540, section: "Marathi (Language II)",
    passage: "g2_mar_passage_m2",
    text: "\"मेघ\" या शब्दाचा समानार्थी शब्द कोणता?",
    options: ["A) वारा", "B) ढग", "C) पाऊस", "D) आकाश"],
    answer: "B",
    explanation: "मेघ = ढग, जलद."
  },
  {
    id: 30541, section: "Mathematics",
    text: "What is the value of (−15) + 8 − (−6)?",
    options: ["A) −13", "B) −1", "C) 1", "D) −29"],
    answer: "B",
    explanation: "−15 + 8 = −7; −7 − (−6) = −7 + 6 = −1."
  },
  {
    id: 30542, section: "Mathematics",
    text: "The product of a non-zero integer and its additive inverse is always",
    options: ["A) positive", "B) one", "C) negative", "D) zero"],
    answer: "C",
    explanation: "a × (−a) = −a², which is negative for every non-zero a."
  },
  {
    id: 30543, section: "Mathematics",
    text: "What is the smallest number that is exactly divisible by 12, 15 and 20?",
    options: ["A) 120", "B) 240", "C) 60", "D) 30"],
    answer: "C",
    explanation: "LCM(12, 15, 20) = 60."
  },
  {
    id: 30544, section: "Mathematics",
    text: "The HCF of 84 and 126 is",
    options: ["A) 21", "B) 252", "C) 14", "D) 42"],
    answer: "D",
    explanation: "84 = 2² × 3 × 7, 126 = 2 × 3² × 7; HCF = 2 × 3 × 7 = 42."
  },
  {
    id: 30545, section: "Mathematics",
    text: "Which of the following is a prime number?",
    options: ["A) 91", "B) 89", "C) 93", "D) 87"],
    answer: "B",
    explanation: "91 = 7 × 13, 87 = 3 × 29, 93 = 3 × 31; 89 has no other factors."
  },
  {
    id: 30546, section: "Mathematics",
    text: "Simplify: 2 1/3 ÷ 1 3/4",
    options: ["A) 3/4", "B) 49/12", "C) 7/4", "D) 4/3"],
    answer: "D",
    explanation: "7/3 ÷ 7/4 = 7/3 × 4/7 = 4/3."
  },
  {
    id: 30547, section: "Mathematics",
    text: "If 3x − 7 = 2x + 5, then x =",
    options: ["A) 12", "B) 2", "C) −12", "D) −2"],
    answer: "A",
    explanation: "3x − 2x = 5 + 7, so x = 12."
  },
  {
    id: 30548, section: "Mathematics",
    text: "The sum of three consecutive even numbers is 78. The largest of them is",
    options: ["A) 30", "B) 28", "C) 26", "D) 24"],
    answer: "B",
    explanation: "Let them be n − 2, n, n + 2: 3n = 78, n = 26, largest = 28."
  },
  {
    id: 30549, section: "Mathematics",
    text: "Divide ₹1,800 between Meena and Joel in the ratio 4 : 5. Joel's share is",
    options: ["A) ₹800", "B) ₹1,000", "C) ₹1,125", "D) ₹900"],
    answer: "B",
    explanation: "Joel's share = 5/9 × 1,800 = ₹1,000."
  },
  {
    id: 30550, section: "Mathematics",
    text: "If 8 workers can finish a job in 15 days, how many days will 12 workers take (at the same rate)?",
    options: ["A) 9", "B) 10", "C) 22.5", "D) 12"],
    answer: "B",
    explanation: "Total work = 8 × 15 = 120 worker-days; 120 ÷ 12 = 10 days."
  },
  {
    id: 30551, section: "Mathematics",
    text: "A shirt marked ₹800 is sold at a discount of 15%. The selling price is",
    options: ["A) ₹680", "B) ₹785", "C) ₹920", "D) ₹120"],
    answer: "A",
    explanation: "Discount = 15% of 800 = ₹120; SP = 800 − 120 = ₹680."
  },
  {
    id: 30552, section: "Mathematics",
    text: "The simple interest on ₹5,000 at 8% per annum for 3 years is",
    options: ["A) ₹400", "B) ₹6,200", "C) ₹1,200", "D) ₹1,500"],
    answer: "C",
    explanation: "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200."
  },
  {
    id: 30553, section: "Mathematics",
    text: "Two angles of a triangle are 48° and 67°. The third angle is",
    options: ["A) 65°", "B) 55°", "C) 115°", "D) 75°"],
    answer: "A",
    explanation: "180° − (48° + 67°) = 65°."
  },
  {
    id: 30554, section: "Mathematics",
    text: "An angle is 30° more than its complement. The angle is",
    options: ["A) 75°", "B) 105°", "C) 60°", "D) 30°"],
    answer: "C",
    explanation: "x + (x − 30) = 90 gives 2x = 120, x = 60°."
  },
  {
    id: 30555, section: "Mathematics",
    text: "How many lines of symmetry does a regular pentagon have?",
    options: ["A) 5", "B) 1", "C) 0", "D) 10"],
    answer: "A",
    explanation: "A regular polygon with n sides has n lines of symmetry."
  },
  {
    id: 30556, section: "Mathematics",
    text: "The area of a triangle with base 14 cm and height 9 cm is",
    options: ["A) 126 cm²", "B) 63 cm²", "C) 23 cm²", "D) 46 cm²"],
    answer: "B",
    explanation: "½ × 14 × 9 = 63 cm²."
  },
  {
    id: 30557, section: "Mathematics",
    text: "The circumference of a circle of radius 7 cm is (take π = 22/7)",
    options: ["A) 88 cm", "B) 22 cm", "C) 44 cm", "D) 154 cm"],
    answer: "C",
    explanation: "2πr = 2 × 22/7 × 7 = 44 cm."
  },
  {
    id: 30558, section: "Mathematics",
    text: "A water tank is 2 m long, 1.5 m wide and 1 m deep. How many litres of water can it hold?",
    options: ["A) 30,000 litres", "B) 4.5 litres", "C) 300 litres", "D) 3,000 litres"],
    answer: "D",
    explanation: "Volume = 2 × 1.5 × 1 = 3 m³ = 3,000 litres."
  },
  {
    id: 30559, section: "Mathematics",
    text: "The median of 12, 7, 15, 9, 10, 18 is",
    options: ["A) 11.5", "B) 10", "C) 12", "D) 11"],
    answer: "D",
    explanation: "Ordered: 7, 9, 10, 12, 15, 18; median = (10 + 12) ÷ 2 = 11."
  },
  {
    id: 30560, section: "Mathematics",
    text: "The mode of 3, 5, 7, 5, 9, 5, 7, 3 is",
    options: ["A) 5", "B) 9", "C) 3", "D) 7"],
    answer: "A",
    explanation: "5 occurs three times — more than any other value."
  },
  {
    id: 30561, section: "Mathematics",
    text: "Teaching that begins with a known rule or formula and then applies it to examples follows the",
    options: ["A) inductive method", "B) heuristic method", "C) project method", "D) deductive method"],
    answer: "D",
    explanation: "Deduction moves from the general rule to particular cases."
  },
  {
    id: 30562, section: "Mathematics",
    text: "The analytic method in geometry proceeds from",
    options: ["A) the known to the unknown", "B) examples to rules", "C) rules to examples only", "D) the unknown (what is to be proved) to the known"],
    answer: "D",
    explanation: "Analysis works backwards from the conclusion to known facts; synthesis presents the known-to-unknown proof."
  },
  {
    id: 30563, section: "Mathematics",
    text: "A teacher asks students to discover the relation between the angles of a triangle by cutting and joining the corners. The approach best supports",
    options: ["A) drill only", "B) learning by doing and discovery", "C) lecture", "D) rote memorisation"],
    answer: "B",
    explanation: "Hands-on activity leads students to discover that the angles add to 180°."
  },
  {
    id: 30564, section: "Mathematics",
    text: "A student believes that 0.5 is smaller than 0.25 \"because 25 is bigger than 5\". This misconception is best addressed by",
    options: ["A) representing both numbers on a number line or with place-value grids", "B) asking the student to memorise the rule", "C) moving on to the next chapter", "D) giving more of the same exercises"],
    answer: "A",
    explanation: "Visual and concrete models correct place-value misconceptions about decimals."
  },
  {
    id: 30565, section: "Mathematics",
    text: "Which statement about mathematics is in line with NCF 2005?",
    options: ["A) Every child can learn mathematics and should enjoy it", "B) Mathematics has no link with daily life", "C) Only gifted children can learn mathematics", "D) Mathematics should be taught only through drill"],
    answer: "A",
    explanation: "NCF 2005 holds that all children can learn and enjoy mathematics."
  },
  {
    id: 30566, section: "Mathematics",
    text: "A GeoGebra activity that lets students drag the vertices of a triangle and observe the angle sum mainly helps",
    options: ["A) visualisation and generalisation", "B) reducing classroom interaction", "C) memorising formulae without understanding", "D) handwriting"],
    answer: "A",
    explanation: "Dynamic geometry lets learners test many cases and generalise."
  },
  {
    id: 30567, section: "Mathematics",
    text: "The purpose of a diagnostic test in mathematics is to",
    options: ["A) award grades for the report card", "B) identify the specific concepts in which a learner has difficulty", "C) select students for competitions", "D) rank the class"],
    answer: "B",
    explanation: "Diagnosis precedes remedial teaching."
  },
  {
    id: 30568, section: "Mathematics",
    text: "Which is a good open-ended question for Class 7?",
    options: ["A) Is 36 a square number?", "B) What is 6 × 6?", "C) Write the formula for the area of a square", "D) Find as many pairs of numbers as you can whose product is 36"],
    answer: "D",
    explanation: "It has many correct answers and invites exploration."
  },
  {
    id: 30569, section: "Mathematics",
    text: "Mathematics anxiety in students can best be reduced by",
    options: ["A) punishing wrong answers", "B) comparing students publicly", "C) creating a supportive classroom where mistakes are treated as part of learning", "D) giving surprise tests every day"],
    answer: "C",
    explanation: "A safe, encouraging environment reduces anxiety."
  },
  {
    id: 30570, section: "Mathematics",
    text: "Polya's four steps of problem solving are",
    options: ["A) read, write, calculate, submit", "B) guess, check, guess, check", "C) understand the problem, devise a plan, carry out the plan, look back", "D) memorise, recall, apply, forget"],
    answer: "C",
    explanation: "These are George Polya's steps."
  },
  {
    id: 30571, section: "Science",
    text: "When a few drops of iodine solution are added to a food sample, it turns blue-black. The food contains",
    options: ["A) vitamin C", "B) protein", "C) fat", "D) starch"],
    answer: "D",
    explanation: "Iodine gives a blue-black colour with starch."
  },
  {
    id: 30572, section: "Science",
    text: "Bleeding gums are a symptom of the deficiency of",
    options: ["A) iron", "B) vitamin C", "C) vitamin D", "D) vitamin A"],
    answer: "B",
    explanation: "Vitamin C deficiency causes scurvy, with bleeding gums."
  },
  {
    id: 30573, section: "Science",
    text: "Which method is used to separate husk from grain by letting the wind blow the lighter husk away?",
    options: ["A) Filtration", "B) Winnowing", "C) Threshing", "D) Sedimentation"],
    answer: "B",
    explanation: "Winnowing uses wind to separate lighter husk from heavier grain."
  },
  {
    id: 30574, section: "Science",
    text: "Which of these is a chemical change?",
    options: ["A) Burning of paper", "B) Tearing of paper", "C) Melting of wax", "D) Dissolving sugar in water"],
    answer: "A",
    explanation: "Burning forms new substances (ash, gases) and cannot be reversed."
  },
  {
    id: 30575, section: "Science",
    text: "Turmeric paper turns red when dipped in",
    options: ["A) soap solution", "B) vinegar", "C) distilled water", "D) lemon juice"],
    answer: "A",
    explanation: "Turmeric turns red with bases such as soap solution."
  },
  {
    id: 30576, section: "Science",
    text: "Iron articles are coated with zinc to prevent rusting. This process is called",
    options: ["A) crystallisation", "B) electroplating with chromium", "C) neutralisation", "D) galvanisation"],
    answer: "D",
    explanation: "A zinc coating on iron is galvanisation."
  },
  {
    id: 30577, section: "Science",
    text: "Which of the following is a thermosetting plastic?",
    options: ["A) Nylon", "B) Bakelite", "C) PVC", "D) Polythene"],
    answer: "B",
    explanation: "Bakelite does not soften on heating; polythene and PVC are thermoplastics."
  },
  {
    id: 30578, section: "Science",
    text: "The structure that controls all activities of a cell is the",
    options: ["A) cell wall", "B) cell membrane", "C) nucleus", "D) vacuole"],
    answer: "C",
    explanation: "The nucleus is the control centre of the cell."
  },
  {
    id: 30579, section: "Science",
    text: "Cuscuta (amarbel) obtains its food",
    options: ["A) from dead and decaying matter", "B) by photosynthesis alone", "C) as a parasite from the host plant", "D) by trapping insects"],
    answer: "C",
    explanation: "Cuscuta is a parasitic plant with no chlorophyll."
  },
  {
    id: 30580, section: "Science",
    text: "During vigorous exercise, muscle cramps occur due to the accumulation of",
    options: ["A) alcohol", "B) lactic acid", "C) glucose", "D) carbon dioxide"],
    answer: "B",
    explanation: "Anaerobic respiration in muscles produces lactic acid."
  },
  {
    id: 30581, section: "Science",
    text: "In plants, water is transported from roots to leaves through the",
    options: ["A) phloem", "B) xylem", "C) stomata", "D) root hair only"],
    answer: "B",
    explanation: "Xylem carries water and minerals upward."
  },
  {
    id: 30582, section: "Science",
    text: "Which of these reproduces by budding?",
    options: ["A) Rose", "B) Potato", "C) Fern", "D) Yeast"],
    answer: "D",
    explanation: "Yeast forms buds that separate into new cells."
  },
  {
    id: 30583, section: "Science",
    text: "The SI unit of speed is",
    options: ["A) metre per second", "B) second", "C) kilometre per hour", "D) metre"],
    answer: "A",
    explanation: "Speed = distance ÷ time; SI unit m/s."
  },
  {
    id: 30584, section: "Science",
    text: "A car covers 90 km in 1 hour 30 minutes. Its average speed is",
    options: ["A) 135 km/h", "B) 90 km/h", "C) 45 km/h", "D) 60 km/h"],
    answer: "D",
    explanation: "90 ÷ 1.5 = 60 km/h."
  },
  {
    id: 30585, section: "Science",
    text: "A fuse wire in a circuit works on the",
    options: ["A) magnetic effect of electric current", "B) chemical effect of electric current", "C) heating effect of electric current", "D) lighting effect of electric current"],
    answer: "C",
    explanation: "Excess current heats and melts the fuse wire, breaking the circuit."
  },
  {
    id: 30586, section: "Science",
    text: "The image formed by a plane mirror is",
    options: ["A) virtual, erect and laterally inverted", "B) smaller than the object", "C) real and magnified", "D) real and inverted"],
    answer: "A",
    explanation: "A plane mirror gives a virtual, erect, same-size, laterally inverted image."
  },
  {
    id: 30587, section: "Science",
    text: "Sound travels fastest in",
    options: ["A) gases", "B) vacuum", "C) solids", "D) liquids"],
    answer: "C",
    explanation: "Particles are closest in solids, so sound travels fastest there."
  },
  {
    id: 30588, section: "Science",
    text: "The sea breeze blows during the day from sea to land because",
    options: ["A) air over the sea is warmer", "B) land heats up faster than water and warm air over land rises", "C) the Moon pulls the air", "D) water heats up faster than land"],
    answer: "B",
    explanation: "Air over the warmer land rises; cooler air from the sea moves in."
  },
  {
    id: 30589, section: "Science",
    text: "Which of these is an exhaustible natural resource?",
    options: ["A) Sunlight", "B) Wind", "C) Air", "D) Coal"],
    answer: "D",
    explanation: "Coal is a fossil fuel that will run out."
  },
  {
    id: 30590, section: "Science",
    text: "Which part of a flame is the hottest?",
    options: ["A) The innermost dark zone", "B) All parts are equally hot", "C) The outermost (non-luminous) zone", "D) The middle luminous zone"],
    answer: "C",
    explanation: "Complete combustion occurs in the outer, non-luminous zone."
  },
  {
    id: 30591, section: "Science",
    text: "\"Science is a process as well as a body of knowledge.\" This means science teaching should",
    options: ["A) avoid practical work", "B) develop skills of observation, experimentation and inquiry along with concepts", "C) focus only on memorising facts", "D) teach only definitions"],
    answer: "B",
    explanation: "Process skills are as important as content."
  },
  {
    id: 30592, section: "Science",
    text: "A teacher asks students what will happen to a burning candle covered with a glass jar before doing the activity. This step mainly develops the skill of",
    options: ["A) predicting / hypothesising", "B) copying", "C) recording only", "D) memorising"],
    answer: "A",
    explanation: "Asking for a prediction before an experiment builds hypothesising."
  },
  {
    id: 30593, section: "Science",
    text: "The heuristic method of teaching science places the student in the position of",
    options: ["A) a passive listener", "B) an examiner", "C) a copyist", "D) a discoverer"],
    answer: "D",
    explanation: "Armstrong's heuristic method makes the learner a discoverer."
  },
  {
    id: 30594, section: "Science",
    text: "The demonstration method is especially useful when",
    options: ["A) the experiment uses costly or dangerous apparatus", "B) no apparatus is needed", "C) every student has a full set of apparatus", "D) students are working on individual projects"],
    answer: "A",
    explanation: "The teacher demonstrates while students observe and discuss."
  },
  {
    id: 30595, section: "Science",
    text: "A student believes that plants get their food from the soil. As a science teacher, the best response is to",
    options: ["A) tell the student the answer is wrong and move on", "B) ask the student to memorise the definition of photosynthesis", "C) plan activities that create cognitive conflict and show the role of leaves in photosynthesis", "D) ignore the belief"],
    answer: "C",
    explanation: "Alternative conceptions change when learners face evidence that challenges them."
  },
  {
    id: 30596, section: "Science",
    text: "Which of the following assesses the psychomotor domain in science?",
    options: ["A) Setting up apparatus and drawing a labelled diagram", "B) Recalling a definition", "C) Showing interest in nature", "D) Explaining a law in words"],
    answer: "A",
    explanation: "Handling apparatus and drawing are psychomotor skills."
  },
  {
    id: 30597, section: "Science",
    text: "A science club in a school mainly helps to",
    options: ["A) punish students", "B) promote scientific attitude and interest beyond the textbook", "C) give extra homework", "D) conduct examinations"],
    answer: "B",
    explanation: "Science clubs encourage projects, exhibitions and curiosity."
  },
  {
    id: 30598, section: "Science",
    text: "Using locally available, low-cost materials to make apparatus is called",
    options: ["A) evaluation", "B) demonstration", "C) recapitulation", "D) improvisation"],
    answer: "D",
    explanation: "Improvised apparatus makes experiments possible with simple materials."
  },
  {
    id: 30599, section: "Science",
    text: "According to NCF 2005, a good science curriculum should be valid on cognitive, content, process, historical, environmental and",
    options: ["A) ethical grounds", "B) religious grounds", "C) economic grounds", "D) political grounds"],
    answer: "A",
    explanation: "NCF 2005 lists cognitive, content, process, historical, environmental and ethical validity."
  },
  {
    id: 30600, section: "Science",
    text: "The 5E model of science teaching is based on",
    options: ["A) behaviourism", "B) rote learning", "C) constructivism", "D) the lecture method"],
    answer: "C",
    explanation: "Engage–Explore–Explain–Elaborate–Evaluate is a constructivist model."
  }
];
