// tet_gtet_p2_m1_ms_kon.js – Dr Shetye Academic Programme · ExcelBicholim
// GTET Paper II Mock 1 · Maths & Science (Konkani) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 30301–30450
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "g2_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–38.", text: "Mangroves are trees that have learnt to live where few others can: on muddy river banks that are flooded twice a day by salty tidal water. Along the Mandovi, the Zuari and the Chapora, mangrove forests form a green belt between land and sea. To survive in mud that has very little oxygen, some mangroves send up special roots that stick out of the ground like pencils. These roots take in air at low tide.\nFor a long time, mangroves were seen as useless swamps that could be cleared for fish farms or buildings. Scientists now know better. The tangled roots slow down waves and hold the soil together, protecting villages from storms and erosion. They are also nurseries for fish, crabs and prawns, which means that the catch of fishing communities depends on healthy mangroves. In addition, mangroves store large amounts of carbon in their soil, helping to reduce the effects of climate change.\nProtecting mangroves does not mean keeping people away. In several Goan villages, residents have formed groups that plant saplings, remove plastic waste and earn an income by guiding tourists through the creeks in small canoes. When people benefit from a forest, they are more likely to defend it." },
  "g2_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 39–45.", text: "They told me the hill was too steep to climb,\nThat the path was broken, I'd waste my time;\nI listened, I nodded, I tied my shoe,\nAnd climbed it slowly, the whole way through.\n\nSome stones gave way and some held fast,\nSome fears were loud but they did not last;\nAnd there on the top, with the wind in my hair,\nI found the whole valley waiting there.\n\nSo if they tell you the hill is high,\nLook at the path, then look at the sky;\nFor every summit that touches the blue\nWas once just a step that someone made true." },
  "g2_kon_passage_k1": { title: "Passage", label: "सकयलो उतारो वाचून प्रस्नांचीं जापो दियात. (Q76–83)", text: "आमच्या गांवांतलें वाचनालय पयलीं एका ल्हान कुडींत आशिल्लें. थंय फकत पन्नास पुस्तकां आशिल्लीं आनी चड करून कोणूच थंय वचनाशिल्लो. सुनिता आठवेच्या वर्गांत शिकताली. तिका वाचपाची खूब आवड आशिल्ली. तिणें आपल्या इश्टिणींक एकठांय केल्यो आनी दर आयतारा घरा-घरा वचून पोरनीं पुस्तकां एकठांय करपाक सुरवात केली.\nसुरवातीक लोक हांसताले. \"पुस्तकां वाचून पोट भरता?\" अशें कांय जाण विचारताले. पूण सुनितान हार मानली ना. स म्हयन्यांनी वाचनालयांत पांचशें परस चड पुस्तकां जालीं. पंचायतीन वाचनालयाक एक व्हडली कूड दिली.\nआतां सांजेच्या वेळार ल्हान भुरगीं आनी जाण्टेय थंय वाचपाक येतात. सुनिता म्हणटा, \"एक पुस्तक एका मनशाचें जिवीत बदलूंक शकता.\"" },
  "g2_kon_passage_k2": { title: "Passage", label: "सकयली कविता वाचून प्रस्नांचीं जापो दियात. (Q84–90)", text: "दर्या म्हजो व्हडलो इश्ट,\nलाटांनी गाता गीत;\nरेंवेर नांव बरयतां हांव,\nलाट येवन पुसता नीट.\nसांजेर सुर्याक घेवन वता,\nआपल्या पोटांत लिपोवन;\nफाल्यां सकाळीं परत दिता,\nनवो उजवाड घेवन." }
};

var questions = [
  {
    id: 30301, section: "Child Development & Pedagogy",
    text: "Educational psychology is mainly concerned with",
    options: ["A) the administration of schools", "B) the economics of education", "C) the behaviour of learners in educational situations and how they learn", "D) the history of education in India"],
    answer: "C",
    explanation: "Educational psychology studies learning, learners and teaching–learning processes."
  },
  {
    id: 30302, section: "Child Development & Pedagogy",
    text: "Which characteristic is typical of early adolescence (11–14 years)?",
    options: ["A) Rapid physical changes along with a strong need for peer acceptance", "B) Loss of interest in friends", "C) Complete dependence on parents for every decision", "D) Very slow physical growth"],
    answer: "A",
    explanation: "Puberty brings rapid growth and the peer group becomes very important."
  },
  {
    id: 30303, section: "Child Development & Pedagogy",
    text: "According to Erikson, the central task of adolescence is",
    options: ["A) developing trust in caregivers", "B) achieving integrity in old age", "C) developing a sense of identity", "D) learning to walk and talk"],
    answer: "C",
    explanation: "Identity vs role confusion is the adolescent crisis."
  },
  {
    id: 30304, section: "Child Development & Pedagogy",
    text: "A student of Class 8 can reason \"If all metals conduct electricity and copper is a metal, copper must conduct electricity\" without seeing copper. This shows the stage of",
    options: ["A) sensorimotor thought", "B) formal operational thought", "C) concrete operational thought only", "D) pre-operational thought"],
    answer: "B",
    explanation: "Hypothetical–deductive reasoning without concrete objects is formal operational."
  },
  {
    id: 30305, section: "Child Development & Pedagogy",
    text: "Two students of the same age differ in height, interests and abilities. This illustrates",
    options: ["A) cephalocaudal development", "B) individual differences", "C) maturation alone", "D) the principle of continuity"],
    answer: "B",
    explanation: "Every learner is unique — the principle of individual differences."
  },
  {
    id: 30306, section: "Child Development & Pedagogy",
    text: "Which of these is an example of emotional intelligence?",
    options: ["A) Memorising a long poem", "B) Drawing an accurate map", "C) Recognising a friend's disappointment and responding with understanding", "D) Solving a quadratic equation quickly"],
    answer: "C",
    explanation: "Empathy — understanding others' emotions — is a component of emotional intelligence."
  },
  {
    id: 30307, section: "Child Development & Pedagogy",
    text: "According to Gardner, a student who is very good at understanding her own feelings, strengths and goals is high in",
    options: ["A) naturalist intelligence", "B) intrapersonal intelligence", "C) interpersonal intelligence", "D) spatial intelligence"],
    answer: "B",
    explanation: "Intrapersonal = understanding oneself; interpersonal = understanding others."
  },
  {
    id: 30308, section: "Child Development & Pedagogy",
    text: "The mental age of a 12-year-old student is 15. His IQ is",
    options: ["A) 80", "B) 180", "C) 125", "D) 115"],
    answer: "C",
    explanation: "IQ = (15 ÷ 12) × 100 = 125."
  },
  {
    id: 30309, section: "Child Development & Pedagogy",
    text: "A student blames the teacher for his poor marks though he did not study. The defence mechanism is",
    options: ["A) projection", "B) compensation", "C) regression", "D) sublimation"],
    answer: "A",
    explanation: "Attributing one's own failure or faults to others is projection."
  },
  {
    id: 30310, section: "Child Development & Pedagogy",
    text: "Which statement about personality is correct?",
    options: ["A) It depends only on physical appearance", "B) It is shaped by both heredity and environment and is fairly consistent over time", "C) It changes completely every day", "D) It is completely fixed at birth"],
    answer: "B",
    explanation: "Personality results from heredity–environment interaction and is relatively stable."
  },
  {
    id: 30311, section: "Child Development & Pedagogy",
    text: "The laws of readiness, exercise and effect were given by",
    options: ["A) Wolfgang Köhler", "B) E. L. Thorndike", "C) Ivan Pavlov", "D) B. F. Skinner"],
    answer: "B",
    explanation: "Thorndike formulated these three primary laws of learning."
  },
  {
    id: 30312, section: "Child Development & Pedagogy",
    text: "In operant conditioning, \"shaping\" means",
    options: ["A) reinforcing successive approximations to the desired behaviour", "B) learning by sudden insight", "C) pairing a bell with food", "D) punishing every mistake"],
    answer: "A",
    explanation: "Skinner shaped behaviour by rewarding steps that move closer to the target."
  },
  {
    id: 30313, section: "Child Development & Pedagogy",
    text: "Which is an example of intrinsic motivation?",
    options: ["A) A student studies to avoid punishment", "B) A student studies to get a prize", "C) A student studies because parents promised a mobile phone", "D) A student reads about space because she finds it fascinating"],
    answer: "D",
    explanation: "Intrinsic motivation comes from interest in the activity itself."
  },
  {
    id: 30314, section: "Child Development & Pedagogy",
    text: "According to Maslow, a child who is hungry and feels unsafe at home will find it hard to concentrate on learning because",
    options: ["A) esteem needs are the most basic", "B) self-actualisation comes first", "C) learning has nothing to do with needs", "D) lower needs must be met before higher needs motivate behaviour"],
    answer: "D",
    explanation: "Physiological and safety needs come before learning and esteem needs."
  },
  {
    id: 30315, section: "Child Development & Pedagogy",
    text: "A teacher connects the new topic \"acids\" with students' experience of the sour taste of lemon and tamarind before teaching definitions. This follows",
    options: ["A) rote learning", "B) the law of exercise only", "C) Pavlov's conditioning", "D) Ausubel's idea of linking new learning to prior knowledge"],
    answer: "D",
    explanation: "Linking new ideas to existing knowledge makes learning meaningful (advance organiser)."
  },
  {
    id: 30316, section: "Child Development & Pedagogy",
    text: "Which practice best promotes critical thinking in a Class 7 class?",
    options: ["A) Asking students to compare two news reports of the same event and identify differences", "B) Dictating notes", "C) Giving only true/false questions", "D) Asking students to memorise dates"],
    answer: "A",
    explanation: "Comparing sources and evaluating evidence builds critical thinking."
  },
  {
    id: 30317, section: "Child Development & Pedagogy",
    text: "Forgetting what was learnt earlier because of something learnt later is called",
    options: ["A) positive transfer", "B) retroactive inhibition", "C) consolidation", "D) proactive inhibition"],
    answer: "B",
    explanation: "New learning interfering with old memory is retroactive inhibition."
  },
  {
    id: 30318, section: "Child Development & Pedagogy",
    text: "A student who learns best through diagrams, charts and mind-maps is a",
    options: ["A) visual learner", "B) passive learner", "C) kinaesthetic learner", "D) auditory learner"],
    answer: "A",
    explanation: "Visual learners prefer pictures and graphic organisers."
  },
  {
    id: 30319, section: "Child Development & Pedagogy",
    text: "Learning is most effective when students",
    options: ["A) passively listen to lectures all day", "B) learn only for examinations", "C) copy notes without questions", "D) actively construct meaning by exploring and discussing"],
    answer: "D",
    explanation: "Active construction of knowledge is the basis of effective learning."
  },
  {
    id: 30320, section: "Child Development & Pedagogy",
    text: "Problem solving in mathematics and science best develops when the teacher",
    options: ["A) avoids difficult problems", "B) solves every problem on the board", "C) gives real problems and lets students try different strategies", "D) gives the method first and asks for repetition"],
    answer: "C",
    explanation: "Exploring strategies on meaningful problems develops problem-solving ability."
  },
  {
    id: 30321, section: "Child Development & Pedagogy",
    text: "The \"hidden curriculum\" refers to",
    options: ["A) the curriculum of private schools", "B) values and attitudes students learn indirectly from school culture and practices", "C) the syllabus kept secret from students", "D) extra lessons after school"],
    answer: "B",
    explanation: "Lessons learnt through school routines, rules and relationships form the hidden curriculum."
  },
  {
    id: 30322, section: "Child Development & Pedagogy",
    text: "Which of the following is a basis of curriculum development?",
    options: ["A) The size of the playground", "B) The price of textbooks", "C) The number of classrooms", "D) Psychological — the nature of the learner and how learning takes place"],
    answer: "D",
    explanation: "Curriculum rests on philosophical, psychological and sociological foundations."
  },
  {
    id: 30323, section: "Child Development & Pedagogy",
    text: "A teacher marks students on how they compare with others in the class (rank order). This is",
    options: ["A) norm-referenced evaluation", "B) diagnostic evaluation", "C) criterion-referenced evaluation", "D) self-assessment"],
    answer: "A",
    explanation: "Comparing a learner with the group is norm-referenced."
  },
  {
    id: 30324, section: "Child Development & Pedagogy",
    text: "A blueprint of a test indicates",
    options: ["A) the results of the students", "B) the answers to the questions", "C) the weightage given to objectives, content areas and forms of questions", "D) the seating plan in the exam hall"],
    answer: "C",
    explanation: "A blueprint is the design (specification) of the test."
  },
  {
    id: 30325, section: "Child Development & Pedagogy",
    text: "A rubric is most useful for assessing",
    options: ["A) attendance", "B) age of students", "C) only multiple-choice questions", "D) a project or presentation against clear criteria at different levels"],
    answer: "D",
    explanation: "Rubrics describe performance levels for each criterion."
  },
  {
    id: 30326, section: "Child Development & Pedagogy",
    text: "Which is a characteristic of a good test?",
    options: ["A) Reliability — it gives consistent results", "B) It can be scored differently by different examiners", "C) It tests only memory", "D) It has only difficult questions"],
    answer: "A",
    explanation: "Reliability, validity, objectivity and usability mark a good test."
  },
  {
    id: 30327, section: "Child Development & Pedagogy",
    text: "Self-assessment by students is an example of",
    options: ["A) norm-referenced testing", "B) assessment of learning", "C) external examination", "D) assessment as learning"],
    answer: "D",
    explanation: "When learners monitor their own learning it is assessment AS learning."
  },
  {
    id: 30328, section: "Child Development & Pedagogy",
    text: "A Class 6 student uses a wheelchair. To make the school inclusive, the first step should be",
    options: ["A) seating the student outside the classroom", "B) providing ramps and accessible classrooms and toilets", "C) exempting the student from all activities", "D) shifting the student to a special school"],
    answer: "B",
    explanation: "Barrier-free access is basic to inclusion."
  },
  {
    id: 30329, section: "Child Development & Pedagogy",
    text: "A slow learner in your class needs",
    options: ["A) only written punishment", "B) to be labelled as weak in front of the class", "C) more time, simpler steps and frequent encouragement", "D) the same pace as others with no help"],
    answer: "C",
    explanation: "Slow learners benefit from paced, stepwise teaching and positive feedback."
  },
  {
    id: 30330, section: "Child Development & Pedagogy",
    text: "Children from socially disadvantaged backgrounds learn best when the teacher",
    options: ["A) relates lessons to their experiences and avoids stereotypes", "B) expects less from them", "C) corrects their home language harshly", "D) seats them separately"],
    answer: "A",
    explanation: "Valuing their experiences and holding high expectations supports them."
  },
  {
    id: 30331, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "According to the passage, mangroves are special because they",
    options: ["A) grow only in deserts", "B) grow only on mountain tops", "C) grow on muddy banks flooded by salty tidal water", "D) need no water at all"],
    answer: "C",
    explanation: "The first sentence explains where mangroves live."
  },
  {
    id: 30332, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "Why do some mangroves have roots that stick out of the ground?",
    options: ["A) To store salt", "B) To take in air because the mud has little oxygen", "C) To attract tourists", "D) To catch fish"],
    answer: "B",
    explanation: "These roots take in air at low tide since the mud is poor in oxygen."
  },
  {
    id: 30333, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "Which is NOT mentioned as a benefit of mangroves?",
    options: ["A) Providing timber for building ships", "B) Serving as nurseries for fish and crabs", "C) Storing carbon in their soil", "D) Protecting villages from storms"],
    answer: "A",
    explanation: "Timber for ships is not mentioned; the other three are."
  },
  {
    id: 30334, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The phrase \"Scientists now know better\" suggests that",
    options: ["A) scientists have stopped studying mangroves", "B) the earlier belief that mangroves are useless was wrong", "C) mangroves are useless", "D) scientists want to clear mangroves"],
    answer: "B",
    explanation: "It signals that the earlier view has been proved mistaken."
  },
  {
    id: 30335, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The word \"erosion\" in the passage means",
    options: ["A) the growth of plants", "B) the gradual wearing away of soil or land", "C) the arrival of tourists", "D) the rise of the sea level"],
    answer: "B",
    explanation: "Roots hold the soil together and prevent it from being worn away."
  },
  {
    id: 30336, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "What is the main idea of the last paragraph?",
    options: ["A) Plastic waste is good for mangroves", "B) Conservation works best when local people benefit from it", "C) People must be kept away from forests", "D) Tourists should not visit mangroves"],
    answer: "B",
    explanation: "\"When people benefit from a forest, they are more likely to defend it.\""
  },
  {
    id: 30337, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "\"Mangroves are trees that have learnt to live where few others can.\" The clause \"that have learnt to live\" is a/an",
    options: ["A) main clause", "B) adverb clause of time", "C) adjective (relative) clause", "D) noun clause"],
    answer: "C",
    explanation: "It describes the noun \"trees\", so it is an adjective/relative clause."
  },
  {
    id: 30338, section: "English (Language I)",
    passage: "g2_eng_passage_e1",
    text: "The passage is mainly",
    options: ["A) a set of instructions for planting trees", "B) a biography of a scientist", "C) informative, with a message about conservation", "D) a humorous story"],
    answer: "C",
    explanation: "It gives information about mangroves and argues for protecting them."
  },
  {
    id: 30339, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "What did people tell the speaker about the hill?",
    options: ["A) That the valley was dangerous", "B) That it was too steep and the path was broken", "C) That there was treasure on the top", "D) That it was easy to climb"],
    answer: "B",
    explanation: "The first two lines report what \"they\" said."
  },
  {
    id: 30340, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"I listened, I nodded, I tied my shoe\" shows that the speaker",
    options: ["A) was too tired to climb", "B) was angry with the advisers", "C) agreed not to climb", "D) heard the warnings calmly and still prepared to climb"],
    answer: "D",
    explanation: "The speaker accepts the advice politely but goes ahead."
  },
  {
    id: 30341, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"Some fears were loud but they did not last\" means that",
    options: ["A) the speaker heard loud noises", "B) the fears made the speaker turn back", "C) the speaker became more afraid", "D) the speaker's fears were strong at first but faded"],
    answer: "D",
    explanation: "Fears are personified as loud, but they passed away."
  },
  {
    id: 30342, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The rhyme scheme of the first stanza is",
    options: ["A) abcb", "B) abab", "C) abba", "D) aabb"],
    answer: "D",
    explanation: "climb/time, shoe/through — aabb."
  },
  {
    id: 30343, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The central message of the poem is that",
    options: ["A) one should always listen to others and give up", "B) valleys are better than hills", "C) hills are dangerous", "D) great achievements are made of small, determined steps"],
    answer: "D",
    explanation: "Every summit \"was once just a step\"."
  },
  {
    id: 30344, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "\"I found the whole valley waiting there\" suggests",
    options: ["A) a rewarding view and sense of achievement", "B) that the valley was crowded", "C) that the climb was pointless", "D) that the speaker was lost"],
    answer: "A",
    explanation: "The beautiful view rewards the effort."
  },
  {
    id: 30345, section: "English (Language I)",
    passage: "g2_eng_passage_e2",
    text: "The word \"summit\" means",
    options: ["A) a stone", "B) a valley", "C) the highest point of a hill or mountain", "D) a narrow path"],
    answer: "C",
    explanation: "Summit = top or peak."
  },
  {
    id: 30346, section: "English (Language I)",
    text: "Communicative competence, a term given by Dell Hymes, includes",
    options: ["A) only reading speed", "B) knowing how to use language appropriately in social situations", "C) only knowing grammar rules", "D) only correct spelling"],
    answer: "B",
    explanation: "It goes beyond grammar to include appropriate use in context."
  },
  {
    id: 30347, section: "English (Language I)",
    text: "In Communicative Language Teaching, the teacher mainly acts as",
    options: ["A) a facilitator who creates opportunities for meaningful interaction", "B) a translator", "C) the only speaker in the class", "D) an examiner who corrects every error immediately"],
    answer: "A",
    explanation: "CLT is learner-centred; the teacher facilitates communication."
  },
  {
    id: 30348, section: "English (Language I)",
    text: "A teacher asks Class 7 students to quickly read a text to get its general idea. The reading skill being developed is",
    options: ["A) loud reading", "B) skimming", "C) scanning", "D) intensive reading"],
    answer: "B",
    explanation: "Skimming is reading quickly for the gist."
  },
  {
    id: 30349, section: "English (Language I)",
    text: "Which activity best integrates all four language skills?",
    options: ["A) Students read silently and answer MCQs", "B) Students learn spellings by heart", "C) Students copy a paragraph from the board", "D) Students listen to a news clip, discuss it in groups, read a related article and write a short report"],
    answer: "D",
    explanation: "The task involves listening, speaking, reading and writing."
  },
  {
    id: 30350, section: "English (Language I)",
    text: "According to Chomsky, children acquire language mainly because",
    options: ["A) they are rewarded for every correct word", "B) they watch television", "C) they have an innate capacity for language (LAD)", "D) they memorise grammar rules"],
    answer: "C",
    explanation: "Chomsky proposed the innate Language Acquisition Device."
  },
  {
    id: 30351, section: "English (Language I)",
    text: "The grammar-translation method has been criticised mainly because",
    options: ["A) it uses too many activities", "B) it focuses on communication", "C) it uses the target language only", "D) it neglects listening and speaking skills"],
    answer: "D",
    explanation: "It focuses on rules and translation, not oral communication."
  },
  {
    id: 30352, section: "English (Language I)",
    text: "A teacher deliberately teaches grammar through a story in which many sentences are in the passive voice, and then helps learners notice the pattern. This is",
    options: ["A) teaching grammar in context, inductively", "B) deductive grammar teaching", "C) teaching vocabulary only", "D) drill without meaning"],
    answer: "A",
    explanation: "Grammar is noticed in a meaningful text before the rule is made explicit."
  },
  {
    id: 30353, section: "English (Language I)",
    text: "Which is the best way to improve students' writing in English?",
    options: ["A) Regular writing with feedback, revision and peer review", "B) Correcting every error in red ink without discussion", "C) Writing only for examinations", "D) Copying model essays"],
    answer: "A",
    explanation: "Process writing with feedback develops writing ability."
  },
  {
    id: 30354, section: "English (Language I)",
    text: "\"Language is best learnt through use\" supports which approach?",
    options: ["A) Memorisation of word lists", "B) Dictation only", "C) Task-based and communicative approaches", "D) Grammar-translation"],
    answer: "C",
    explanation: "Learners learn by using language to complete meaningful tasks."
  },
  {
    id: 30355, section: "English (Language I)",
    text: "A learner says, \"She don't like mangoes.\" The best teacher response is",
    options: ["A) to stop the learner immediately and scold", "B) to ask the class to laugh", "C) to ignore the error forever", "D) to note the error and later plan practice on subject–verb agreement"],
    answer: "D",
    explanation: "Errors guide later teaching; harsh correction raises the affective filter."
  },
  {
    id: 30356, section: "English (Language I)",
    text: "Which assessment best checks listening comprehension?",
    options: ["A) Students listen to an announcement and answer questions on it", "B) Students copy a poem", "C) Students write an essay", "D) Students read a passage silently"],
    answer: "A",
    explanation: "Listening tasks require learners to process spoken input."
  },
  {
    id: 30357, section: "English (Language I)",
    text: "Authentic materials for teaching English include",
    options: ["A) only the prescribed textbook", "B) newspapers, advertisements, menus and bus timetables", "C) only dictionaries", "D) only grammar workbooks"],
    answer: "B",
    explanation: "Authentic materials are real-life texts not made for teaching."
  },
  {
    id: 30358, section: "English (Language I)",
    text: "The main purpose of remedial teaching is to",
    options: ["A) help learners overcome specific identified weaknesses", "B) complete the syllabus", "C) promote learners to the next class", "D) reward the best learners"],
    answer: "A",
    explanation: "Remedial teaching follows diagnosis of particular difficulties."
  },
  {
    id: 30359, section: "English (Language I)",
    text: "Which of these best promotes vocabulary development in upper primary classes?",
    options: ["A) Wide reading and using new words in meaningful contexts", "B) Writing the meaning of each word ten times", "C) Learning dictionary entries alphabetically", "D) Avoiding new words in class"],
    answer: "A",
    explanation: "Vocabulary grows through rich reading and active use."
  },
  {
    id: 30360, section: "English (Language I)",
    text: "Peer assessment in a writing class helps students to",
    options: ["A) copy from each other", "B) avoid writing", "C) learn to evaluate writing and improve their own work", "D) compete for marks only"],
    answer: "C",
    explanation: "Reviewing peers' work builds awareness of quality criteria."
  },
  {
    id: 30361, section: "Konkani (Language II)",
    text: "At the upper primary stage, Language II (Konkani/Marathi) teaching should mainly aim at",
    options: ["A) memorising the textbook word for word", "B) developing the ability to read, understand and express ideas in the language", "C) preparing only for written examinations", "D) teaching only literature history"],
    answer: "B",
    explanation: "The focus is on functional and literary competence."
  },
  {
    id: 30362, section: "Konkani (Language II)",
    text: "Which activity best develops appreciation of poetry in Konkani or Marathi?",
    options: ["A) Asking students to memorise meanings of every word", "B) Reciting the poem with rhythm and discussing its feelings and images", "C) Copying the poem five times", "D) Translating the poem word by word into English"],
    answer: "B",
    explanation: "Recitation and discussion of feelings build appreciation."
  },
  {
    id: 30363, section: "Konkani (Language II)",
    text: "A teacher asks students to write a diary entry about a local festival in Marathi. This promotes",
    options: ["A) creative and expressive writing", "B) handwriting only", "C) listening only", "D) rote learning"],
    answer: "A",
    explanation: "Diary writing encourages personal expression."
  },
  {
    id: 30364, section: "Konkani (Language II)",
    text: "Which is the best way to teach a new prose lesson in Language II?",
    options: ["A) Asking students to memorise the lesson", "B) Reading the lesson once and dictating answers", "C) Skipping difficult words", "D) Pre-reading discussion, guided reading, then comprehension and discussion"],
    answer: "D",
    explanation: "A pre-, while- and post-reading sequence improves comprehension."
  },
  {
    id: 30365, section: "Konkani (Language II)",
    text: "A dictionary activity in which students find words and use them in sentences mainly develops",
    options: ["A) handwriting", "B) listening skills", "C) vocabulary and reference skills", "D) pronunciation only"],
    answer: "C",
    explanation: "Using a dictionary builds vocabulary and reference skills."
  },
  {
    id: 30366, section: "Konkani (Language II)",
    text: "Debate and discussion in Language II classes mainly help develop",
    options: ["A) drawing", "B) spelling", "C) memory for dates", "D) speaking and critical thinking skills"],
    answer: "D",
    explanation: "Debates require learners to express and defend ideas."
  },
  {
    id: 30367, section: "Konkani (Language II)",
    text: "Which statement about errors in second-language learning is correct?",
    options: ["A) Errors occur only in weak learners", "B) Errors show the learner's developing system and guide teaching", "C) Errors show that the learner cannot learn", "D) Errors must always be punished"],
    answer: "B",
    explanation: "Errors are a natural part of interlanguage development."
  },
  {
    id: 30368, section: "Konkani (Language II)",
    text: "To assess students' reading comprehension in Konkani, the teacher should prefer",
    options: ["A) only questions on the author's birth date", "B) questions that require understanding and inference, not just recall", "C) only questions on spelling", "D) only copying the passage"],
    answer: "B",
    explanation: "Good comprehension questions test understanding and inference."
  },
  {
    id: 30369, section: "Konkani (Language II)",
    text: "Teaching grammar through usage in Language II means",
    options: ["A) students learn rules through meaningful sentences and texts", "B) grammar is not taught at all", "C) students memorise grammar definitions first", "D) grammar is taught in English only"],
    answer: "A",
    explanation: "Functional grammar is taught through use in context."
  },
  {
    id: 30370, section: "Konkani (Language II)",
    text: "Which teaching aid is most useful for teaching a dialogue lesson?",
    options: ["A) Role play with students taking different characters", "B) A map", "C) A calculator", "D) A globe"],
    answer: "A",
    explanation: "Role play brings dialogues to life."
  },
  {
    id: 30371, section: "Konkani (Language II)",
    text: "A student pronounces Marathi words with a strong Konkani influence. The teacher should",
    options: ["A) give opportunities to listen to correct models and practise, without mocking", "B) stop the student from speaking", "C) ridicule the student before the class", "D) report the student to parents"],
    answer: "A",
    explanation: "Respectful modelling and practice improve pronunciation."
  },
  {
    id: 30372, section: "Konkani (Language II)",
    text: "Which is the best indicator of a student's progress in writing?",
    options: ["A) The number of pages written", "B) A portfolio of the student's writing over the term", "C) Neatness only", "D) One test score"],
    answer: "B",
    explanation: "A portfolio shows growth over time."
  },
  {
    id: 30373, section: "Konkani (Language II)",
    text: "Multilingual classrooms are best handled by",
    options: ["A) forcing all students to speak only one language", "B) ignoring students who speak other languages", "C) using students' languages as resources and encouraging translation and comparison", "D) separating students by language"],
    answer: "C",
    explanation: "Multilingualism is a resource (NCF 2005)."
  },
  {
    id: 30374, section: "Konkani (Language II)",
    text: "Remedial teaching in Language II for a student who cannot write conjunct letters (जोडाक्षरे) should include",
    options: ["A) giving long essays to write", "B) punishing spelling mistakes", "C) asking the student to skip such words", "D) breaking conjuncts into their parts and giving guided practice"],
    answer: "D",
    explanation: "Step-by-step guided practice addresses the specific difficulty."
  },
  {
    id: 30375, section: "Konkani (Language II)",
    text: "Language learning is most effective when",
    options: ["A) students only translate texts", "B) students use the language for real purposes such as stories, letters and conversations", "C) students only learn rules", "D) students remain silent in class"],
    answer: "B",
    explanation: "Meaningful use drives language learning."
  },
  {
    id: 30376, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "पयलीं गांवांतलें वाचनालय कशें आशिल्लें?",
    options: ["A) पंचायतींत आनी फकत पेपर आशिल्ले", "B) शाळेंत आनी सदांच भरिल्लें", "C) ल्हान कुडींत आनी थोडीं पुस्तकां आशिल्लें", "D) व्हडल्या इमारतींत आनी हजारांनी पुस्तकां आशिल्लें"],
    answer: "C",
    explanation: "पयलीं वाचनालय ल्हान कुडींत आशिल्लें आनी थंय फकत पन्नास पुस्तकां आशिल्लीं."
  },
  {
    id: 30377, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "सुनिता खंयच्या वर्गांत शिकताली?",
    options: ["A) सवेच्या", "B) धावेच्या", "C) आठवेच्या", "D) पांचवेच्या"],
    answer: "C",
    explanation: "\"सुनिता आठवेच्या वर्गांत शिकताली.\""
  },
  {
    id: 30378, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "सुनिता आनी तिच्यो इश्टिणी दर आयतारा कितें करताल्यो?",
    options: ["A) घरा-घरा वचून पोरनीं पुस्तकां एकठांय करताल्यो", "B) शाळेंत खेळटाल्यो", "C) पंचायतींत काम करताल्यो", "D) बाजारांत पुस्तकां विकताल्यो"],
    answer: "A",
    explanation: "तांणी घरा-घरा वचून पुस्तकां एकठांय करपाक सुरवात केली."
  },
  {
    id: 30379, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "\"पुस्तकां वाचून पोट भरता?\" ह्या प्रस्नांतल्यान लोकांची कसली वृत्ती दिसता?",
    options: ["A) पुस्तकां दान करपाची इत्सा", "B) वाचनाक म्हत्व दिनाशिल्ली फकाणां करपी वृत्ती", "C) वाचनाचो खूब मोग", "D) सुनितेक मदत करपाची तयारी"],
    answer: "B",
    explanation: "लोक हांसताले — तांकां वाचनाचें म्हत्व दिसनाशिल्लें."
  },
  {
    id: 30380, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "स म्हयन्यांनी वाचनालयांत किती पुस्तकां जालीं?",
    options: ["A) शंबर", "B) दोनशें", "C) पांचशें परस चड", "D) फकत पन्नास"],
    answer: "C",
    explanation: "\"स म्हयन्यांनी वाचनालयांत पांचशें परस चड पुस्तकां जालीं.\""
  },
  {
    id: 30381, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "पंचायतीन वाचनालयाक कितें दिलें?",
    options: ["A) एक व्हडली कूड", "B) एक गाडी", "C) नवीं कपाटां", "D) पयशे"],
    answer: "A",
    explanation: "\"पंचायतीन वाचनालयाक एक व्हडली कूड दिली.\""
  },
  {
    id: 30382, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "\"सुनितान हार मानली ना\" म्हणल्यार कितें?",
    options: ["A) तिणें वाचनालय बंद केलें", "B) ती लोकांचेर रागावली", "C) ती खेळांत हारली", "D) तिणें आपलो यत्न सोडलो ना"],
    answer: "D",
    explanation: "हार मानप म्हणल्यार यत्न सोडून दिवप; सुनितान तशें केलें ना."
  },
  {
    id: 30383, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k1",
    text: "उताऱ्यांतल्यान सुनितेचो खंयचो गूण स्पश्ट दिसता?",
    options: ["A) भंय", "B) गर्व", "C) आळशीपण", "D) नेट आनी जिद्द"],
    answer: "D",
    explanation: "लोक हांसले तरी तिणें काम चालूच दवरलें."
  },
  {
    id: 30384, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "कवी दर्याक कितें म्हणटा?",
    options: ["A) व्हडलो इश्ट", "B) दुस्मान", "C) राजा", "D) शिक्षक"],
    answer: "A",
    explanation: "\"दर्या म्हजो व्हडलो इश्ट\" अशी पयली वळ आसा."
  },
  {
    id: 30385, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "दर्या गीत कशें गाता?",
    options: ["A) सुकण्यांनी", "B) पावसान", "C) वाऱ्यान", "D) लाटांनी"],
    answer: "D",
    explanation: "\"लाटांनी गाता गीत.\""
  },
  {
    id: 30386, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "रेंवेर बरयिल्लें नांव कोण पुसता?",
    options: ["A) वारो", "B) सुकणें", "C) लाट", "D) पावस"],
    answer: "C",
    explanation: "\"लाट येवन पुसता नीट.\""
  },
  {
    id: 30387, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "\"सांजेर सुर्याक घेवन वता, आपल्या पोटांत लिपोवन\" ह्या वळींनी कितें वर्णन केलां?",
    options: ["A) चंद्रग्रहण", "B) पावसाळो", "C) सुर्याचो अस्त दर्यांत जाता अशें दिसप", "D) सुर्याचो उदय"],
    answer: "C",
    explanation: "सांजेर सूर्य दर्यांत बुडटा अशें दिसता — सुर्यास्ताचें वर्णन."
  },
  {
    id: 30388, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "\"सकाळ\" ह्या उतराचो विरुद्धार्थी उतर कोणतो?",
    options: ["A) दनपार", "B) राती", "C) दीस", "D) सांज"],
    answer: "D",
    explanation: "सकाळ × सांज."
  },
  {
    id: 30389, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "कवितेंत दर्या गाता, बरयल्लें पुसता आनी सूर्य परत दिता — दर्याक कशें दाखयलां?",
    options: ["A) मनशा भशेन वागपी इश्ट", "B) एक ल्हान न्हंय", "C) एक भंयकर जनावर", "D) एक निर्जीव वस्त"],
    answer: "A",
    explanation: "दर्याक मनशाचे गूण दिल्यात — तो इश्ट भशेन वागता."
  },
  {
    id: 30390, section: "Konkani (Language II)",
    passage: "g2_kon_passage_k2",
    text: "ह्या कवितेचो मुखेल भाव कसलो?",
    options: ["A) रेंवेचो कंटाळो", "B) दर्या विशीं मोग आनी अचरज", "C) दर्याची भिरांत", "D) सुर्या विशीं राग"],
    answer: "B",
    explanation: "कवी दर्याक इश्ट मानता आनी ताच्या कामांचें अचरज करता."
  },
  {
    id: 30391, section: "Mathematics",
    text: "What is the value of (−15) + 8 − (−6)?",
    options: ["A) −13", "B) −1", "C) 1", "D) −29"],
    answer: "B",
    explanation: "−15 + 8 = −7; −7 − (−6) = −7 + 6 = −1."
  },
  {
    id: 30392, section: "Mathematics",
    text: "The product of a non-zero integer and its additive inverse is always",
    options: ["A) positive", "B) one", "C) negative", "D) zero"],
    answer: "C",
    explanation: "a × (−a) = −a², which is negative for every non-zero a."
  },
  {
    id: 30393, section: "Mathematics",
    text: "What is the smallest number that is exactly divisible by 12, 15 and 20?",
    options: ["A) 120", "B) 240", "C) 60", "D) 30"],
    answer: "C",
    explanation: "LCM(12, 15, 20) = 60."
  },
  {
    id: 30394, section: "Mathematics",
    text: "The HCF of 84 and 126 is",
    options: ["A) 21", "B) 252", "C) 14", "D) 42"],
    answer: "D",
    explanation: "84 = 2² × 3 × 7, 126 = 2 × 3² × 7; HCF = 2 × 3 × 7 = 42."
  },
  {
    id: 30395, section: "Mathematics",
    text: "Which of the following is a prime number?",
    options: ["A) 91", "B) 89", "C) 93", "D) 87"],
    answer: "B",
    explanation: "91 = 7 × 13, 87 = 3 × 29, 93 = 3 × 31; 89 has no other factors."
  },
  {
    id: 30396, section: "Mathematics",
    text: "Simplify: 2 1/3 ÷ 1 3/4",
    options: ["A) 3/4", "B) 49/12", "C) 7/4", "D) 4/3"],
    answer: "D",
    explanation: "7/3 ÷ 7/4 = 7/3 × 4/7 = 4/3."
  },
  {
    id: 30397, section: "Mathematics",
    text: "If 3x − 7 = 2x + 5, then x =",
    options: ["A) 12", "B) 2", "C) −12", "D) −2"],
    answer: "A",
    explanation: "3x − 2x = 5 + 7, so x = 12."
  },
  {
    id: 30398, section: "Mathematics",
    text: "The sum of three consecutive even numbers is 78. The largest of them is",
    options: ["A) 30", "B) 28", "C) 26", "D) 24"],
    answer: "B",
    explanation: "Let them be n − 2, n, n + 2: 3n = 78, n = 26, largest = 28."
  },
  {
    id: 30399, section: "Mathematics",
    text: "Divide ₹1,800 between Meena and Joel in the ratio 4 : 5. Joel's share is",
    options: ["A) ₹800", "B) ₹1,000", "C) ₹1,125", "D) ₹900"],
    answer: "B",
    explanation: "Joel's share = 5/9 × 1,800 = ₹1,000."
  },
  {
    id: 30400, section: "Mathematics",
    text: "If 8 workers can finish a job in 15 days, how many days will 12 workers take (at the same rate)?",
    options: ["A) 9", "B) 10", "C) 22.5", "D) 12"],
    answer: "B",
    explanation: "Total work = 8 × 15 = 120 worker-days; 120 ÷ 12 = 10 days."
  },
  {
    id: 30401, section: "Mathematics",
    text: "A shirt marked ₹800 is sold at a discount of 15%. The selling price is",
    options: ["A) ₹680", "B) ₹785", "C) ₹920", "D) ₹120"],
    answer: "A",
    explanation: "Discount = 15% of 800 = ₹120; SP = 800 − 120 = ₹680."
  },
  {
    id: 30402, section: "Mathematics",
    text: "The simple interest on ₹5,000 at 8% per annum for 3 years is",
    options: ["A) ₹400", "B) ₹6,200", "C) ₹1,200", "D) ₹1,500"],
    answer: "C",
    explanation: "SI = 5,000 × 8 × 3 ÷ 100 = ₹1,200."
  },
  {
    id: 30403, section: "Mathematics",
    text: "Two angles of a triangle are 48° and 67°. The third angle is",
    options: ["A) 65°", "B) 55°", "C) 115°", "D) 75°"],
    answer: "A",
    explanation: "180° − (48° + 67°) = 65°."
  },
  {
    id: 30404, section: "Mathematics",
    text: "An angle is 30° more than its complement. The angle is",
    options: ["A) 75°", "B) 105°", "C) 60°", "D) 30°"],
    answer: "C",
    explanation: "x + (x − 30) = 90 gives 2x = 120, x = 60°."
  },
  {
    id: 30405, section: "Mathematics",
    text: "How many lines of symmetry does a regular pentagon have?",
    options: ["A) 5", "B) 1", "C) 0", "D) 10"],
    answer: "A",
    explanation: "A regular polygon with n sides has n lines of symmetry."
  },
  {
    id: 30406, section: "Mathematics",
    text: "The area of a triangle with base 14 cm and height 9 cm is",
    options: ["A) 126 cm²", "B) 63 cm²", "C) 23 cm²", "D) 46 cm²"],
    answer: "B",
    explanation: "½ × 14 × 9 = 63 cm²."
  },
  {
    id: 30407, section: "Mathematics",
    text: "The circumference of a circle of radius 7 cm is (take π = 22/7)",
    options: ["A) 88 cm", "B) 22 cm", "C) 44 cm", "D) 154 cm"],
    answer: "C",
    explanation: "2πr = 2 × 22/7 × 7 = 44 cm."
  },
  {
    id: 30408, section: "Mathematics",
    text: "A water tank is 2 m long, 1.5 m wide and 1 m deep. How many litres of water can it hold?",
    options: ["A) 30,000 litres", "B) 4.5 litres", "C) 300 litres", "D) 3,000 litres"],
    answer: "D",
    explanation: "Volume = 2 × 1.5 × 1 = 3 m³ = 3,000 litres."
  },
  {
    id: 30409, section: "Mathematics",
    text: "The median of 12, 7, 15, 9, 10, 18 is",
    options: ["A) 11.5", "B) 10", "C) 12", "D) 11"],
    answer: "D",
    explanation: "Ordered: 7, 9, 10, 12, 15, 18; median = (10 + 12) ÷ 2 = 11."
  },
  {
    id: 30410, section: "Mathematics",
    text: "The mode of 3, 5, 7, 5, 9, 5, 7, 3 is",
    options: ["A) 5", "B) 9", "C) 3", "D) 7"],
    answer: "A",
    explanation: "5 occurs three times — more than any other value."
  },
  {
    id: 30411, section: "Mathematics",
    text: "Teaching that begins with a known rule or formula and then applies it to examples follows the",
    options: ["A) inductive method", "B) heuristic method", "C) project method", "D) deductive method"],
    answer: "D",
    explanation: "Deduction moves from the general rule to particular cases."
  },
  {
    id: 30412, section: "Mathematics",
    text: "The analytic method in geometry proceeds from",
    options: ["A) the known to the unknown", "B) examples to rules", "C) rules to examples only", "D) the unknown (what is to be proved) to the known"],
    answer: "D",
    explanation: "Analysis works backwards from the conclusion to known facts; synthesis presents the known-to-unknown proof."
  },
  {
    id: 30413, section: "Mathematics",
    text: "A teacher asks students to discover the relation between the angles of a triangle by cutting and joining the corners. The approach best supports",
    options: ["A) drill only", "B) learning by doing and discovery", "C) lecture", "D) rote memorisation"],
    answer: "B",
    explanation: "Hands-on activity leads students to discover that the angles add to 180°."
  },
  {
    id: 30414, section: "Mathematics",
    text: "A student believes that 0.5 is smaller than 0.25 \"because 25 is bigger than 5\". This misconception is best addressed by",
    options: ["A) representing both numbers on a number line or with place-value grids", "B) asking the student to memorise the rule", "C) moving on to the next chapter", "D) giving more of the same exercises"],
    answer: "A",
    explanation: "Visual and concrete models correct place-value misconceptions about decimals."
  },
  {
    id: 30415, section: "Mathematics",
    text: "Which statement about mathematics is in line with NCF 2005?",
    options: ["A) Every child can learn mathematics and should enjoy it", "B) Mathematics has no link with daily life", "C) Only gifted children can learn mathematics", "D) Mathematics should be taught only through drill"],
    answer: "A",
    explanation: "NCF 2005 holds that all children can learn and enjoy mathematics."
  },
  {
    id: 30416, section: "Mathematics",
    text: "A GeoGebra activity that lets students drag the vertices of a triangle and observe the angle sum mainly helps",
    options: ["A) visualisation and generalisation", "B) reducing classroom interaction", "C) memorising formulae without understanding", "D) handwriting"],
    answer: "A",
    explanation: "Dynamic geometry lets learners test many cases and generalise."
  },
  {
    id: 30417, section: "Mathematics",
    text: "The purpose of a diagnostic test in mathematics is to",
    options: ["A) award grades for the report card", "B) identify the specific concepts in which a learner has difficulty", "C) select students for competitions", "D) rank the class"],
    answer: "B",
    explanation: "Diagnosis precedes remedial teaching."
  },
  {
    id: 30418, section: "Mathematics",
    text: "Which is a good open-ended question for Class 7?",
    options: ["A) Is 36 a square number?", "B) What is 6 × 6?", "C) Write the formula for the area of a square", "D) Find as many pairs of numbers as you can whose product is 36"],
    answer: "D",
    explanation: "It has many correct answers and invites exploration."
  },
  {
    id: 30419, section: "Mathematics",
    text: "Mathematics anxiety in students can best be reduced by",
    options: ["A) punishing wrong answers", "B) comparing students publicly", "C) creating a supportive classroom where mistakes are treated as part of learning", "D) giving surprise tests every day"],
    answer: "C",
    explanation: "A safe, encouraging environment reduces anxiety."
  },
  {
    id: 30420, section: "Mathematics",
    text: "Polya's four steps of problem solving are",
    options: ["A) read, write, calculate, submit", "B) guess, check, guess, check", "C) understand the problem, devise a plan, carry out the plan, look back", "D) memorise, recall, apply, forget"],
    answer: "C",
    explanation: "These are George Polya's steps."
  },
  {
    id: 30421, section: "Science",
    text: "When a few drops of iodine solution are added to a food sample, it turns blue-black. The food contains",
    options: ["A) vitamin C", "B) protein", "C) fat", "D) starch"],
    answer: "D",
    explanation: "Iodine gives a blue-black colour with starch."
  },
  {
    id: 30422, section: "Science",
    text: "Bleeding gums are a symptom of the deficiency of",
    options: ["A) iron", "B) vitamin C", "C) vitamin D", "D) vitamin A"],
    answer: "B",
    explanation: "Vitamin C deficiency causes scurvy, with bleeding gums."
  },
  {
    id: 30423, section: "Science",
    text: "Which method is used to separate husk from grain by letting the wind blow the lighter husk away?",
    options: ["A) Filtration", "B) Winnowing", "C) Threshing", "D) Sedimentation"],
    answer: "B",
    explanation: "Winnowing uses wind to separate lighter husk from heavier grain."
  },
  {
    id: 30424, section: "Science",
    text: "Which of these is a chemical change?",
    options: ["A) Burning of paper", "B) Tearing of paper", "C) Melting of wax", "D) Dissolving sugar in water"],
    answer: "A",
    explanation: "Burning forms new substances (ash, gases) and cannot be reversed."
  },
  {
    id: 30425, section: "Science",
    text: "Turmeric paper turns red when dipped in",
    options: ["A) soap solution", "B) vinegar", "C) distilled water", "D) lemon juice"],
    answer: "A",
    explanation: "Turmeric turns red with bases such as soap solution."
  },
  {
    id: 30426, section: "Science",
    text: "Iron articles are coated with zinc to prevent rusting. This process is called",
    options: ["A) crystallisation", "B) electroplating with chromium", "C) neutralisation", "D) galvanisation"],
    answer: "D",
    explanation: "A zinc coating on iron is galvanisation."
  },
  {
    id: 30427, section: "Science",
    text: "Which of the following is a thermosetting plastic?",
    options: ["A) Nylon", "B) Bakelite", "C) PVC", "D) Polythene"],
    answer: "B",
    explanation: "Bakelite does not soften on heating; polythene and PVC are thermoplastics."
  },
  {
    id: 30428, section: "Science",
    text: "The structure that controls all activities of a cell is the",
    options: ["A) cell wall", "B) cell membrane", "C) nucleus", "D) vacuole"],
    answer: "C",
    explanation: "The nucleus is the control centre of the cell."
  },
  {
    id: 30429, section: "Science",
    text: "Cuscuta (amarbel) obtains its food",
    options: ["A) from dead and decaying matter", "B) by photosynthesis alone", "C) as a parasite from the host plant", "D) by trapping insects"],
    answer: "C",
    explanation: "Cuscuta is a parasitic plant with no chlorophyll."
  },
  {
    id: 30430, section: "Science",
    text: "During vigorous exercise, muscle cramps occur due to the accumulation of",
    options: ["A) alcohol", "B) lactic acid", "C) glucose", "D) carbon dioxide"],
    answer: "B",
    explanation: "Anaerobic respiration in muscles produces lactic acid."
  },
  {
    id: 30431, section: "Science",
    text: "In plants, water is transported from roots to leaves through the",
    options: ["A) phloem", "B) xylem", "C) stomata", "D) root hair only"],
    answer: "B",
    explanation: "Xylem carries water and minerals upward."
  },
  {
    id: 30432, section: "Science",
    text: "Which of these reproduces by budding?",
    options: ["A) Rose", "B) Potato", "C) Fern", "D) Yeast"],
    answer: "D",
    explanation: "Yeast forms buds that separate into new cells."
  },
  {
    id: 30433, section: "Science",
    text: "The SI unit of speed is",
    options: ["A) metre per second", "B) second", "C) kilometre per hour", "D) metre"],
    answer: "A",
    explanation: "Speed = distance ÷ time; SI unit m/s."
  },
  {
    id: 30434, section: "Science",
    text: "A car covers 90 km in 1 hour 30 minutes. Its average speed is",
    options: ["A) 135 km/h", "B) 90 km/h", "C) 45 km/h", "D) 60 km/h"],
    answer: "D",
    explanation: "90 ÷ 1.5 = 60 km/h."
  },
  {
    id: 30435, section: "Science",
    text: "A fuse wire in a circuit works on the",
    options: ["A) magnetic effect of electric current", "B) chemical effect of electric current", "C) heating effect of electric current", "D) lighting effect of electric current"],
    answer: "C",
    explanation: "Excess current heats and melts the fuse wire, breaking the circuit."
  },
  {
    id: 30436, section: "Science",
    text: "The image formed by a plane mirror is",
    options: ["A) virtual, erect and laterally inverted", "B) smaller than the object", "C) real and magnified", "D) real and inverted"],
    answer: "A",
    explanation: "A plane mirror gives a virtual, erect, same-size, laterally inverted image."
  },
  {
    id: 30437, section: "Science",
    text: "Sound travels fastest in",
    options: ["A) gases", "B) vacuum", "C) solids", "D) liquids"],
    answer: "C",
    explanation: "Particles are closest in solids, so sound travels fastest there."
  },
  {
    id: 30438, section: "Science",
    text: "The sea breeze blows during the day from sea to land because",
    options: ["A) air over the sea is warmer", "B) land heats up faster than water and warm air over land rises", "C) the Moon pulls the air", "D) water heats up faster than land"],
    answer: "B",
    explanation: "Air over the warmer land rises; cooler air from the sea moves in."
  },
  {
    id: 30439, section: "Science",
    text: "Which of these is an exhaustible natural resource?",
    options: ["A) Sunlight", "B) Wind", "C) Air", "D) Coal"],
    answer: "D",
    explanation: "Coal is a fossil fuel that will run out."
  },
  {
    id: 30440, section: "Science",
    text: "Which part of a flame is the hottest?",
    options: ["A) The innermost dark zone", "B) All parts are equally hot", "C) The outermost (non-luminous) zone", "D) The middle luminous zone"],
    answer: "C",
    explanation: "Complete combustion occurs in the outer, non-luminous zone."
  },
  {
    id: 30441, section: "Science",
    text: "\"Science is a process as well as a body of knowledge.\" This means science teaching should",
    options: ["A) avoid practical work", "B) develop skills of observation, experimentation and inquiry along with concepts", "C) focus only on memorising facts", "D) teach only definitions"],
    answer: "B",
    explanation: "Process skills are as important as content."
  },
  {
    id: 30442, section: "Science",
    text: "A teacher asks students what will happen to a burning candle covered with a glass jar before doing the activity. This step mainly develops the skill of",
    options: ["A) predicting / hypothesising", "B) copying", "C) recording only", "D) memorising"],
    answer: "A",
    explanation: "Asking for a prediction before an experiment builds hypothesising."
  },
  {
    id: 30443, section: "Science",
    text: "The heuristic method of teaching science places the student in the position of",
    options: ["A) a passive listener", "B) an examiner", "C) a copyist", "D) a discoverer"],
    answer: "D",
    explanation: "Armstrong's heuristic method makes the learner a discoverer."
  },
  {
    id: 30444, section: "Science",
    text: "The demonstration method is especially useful when",
    options: ["A) the experiment uses costly or dangerous apparatus", "B) no apparatus is needed", "C) every student has a full set of apparatus", "D) students are working on individual projects"],
    answer: "A",
    explanation: "The teacher demonstrates while students observe and discuss."
  },
  {
    id: 30445, section: "Science",
    text: "A student believes that plants get their food from the soil. As a science teacher, the best response is to",
    options: ["A) tell the student the answer is wrong and move on", "B) ask the student to memorise the definition of photosynthesis", "C) plan activities that create cognitive conflict and show the role of leaves in photosynthesis", "D) ignore the belief"],
    answer: "C",
    explanation: "Alternative conceptions change when learners face evidence that challenges them."
  },
  {
    id: 30446, section: "Science",
    text: "Which of the following assesses the psychomotor domain in science?",
    options: ["A) Setting up apparatus and drawing a labelled diagram", "B) Recalling a definition", "C) Showing interest in nature", "D) Explaining a law in words"],
    answer: "A",
    explanation: "Handling apparatus and drawing are psychomotor skills."
  },
  {
    id: 30447, section: "Science",
    text: "A science club in a school mainly helps to",
    options: ["A) punish students", "B) promote scientific attitude and interest beyond the textbook", "C) give extra homework", "D) conduct examinations"],
    answer: "B",
    explanation: "Science clubs encourage projects, exhibitions and curiosity."
  },
  {
    id: 30448, section: "Science",
    text: "Using locally available, low-cost materials to make apparatus is called",
    options: ["A) evaluation", "B) demonstration", "C) recapitulation", "D) improvisation"],
    answer: "D",
    explanation: "Improvised apparatus makes experiments possible with simple materials."
  },
  {
    id: 30449, section: "Science",
    text: "According to NCF 2005, a good science curriculum should be valid on cognitive, content, process, historical, environmental and",
    options: ["A) ethical grounds", "B) religious grounds", "C) economic grounds", "D) political grounds"],
    answer: "A",
    explanation: "NCF 2005 lists cognitive, content, process, historical, environmental and ethical validity."
  },
  {
    id: 30450, section: "Science",
    text: "The 5E model of science teaching is based on",
    options: ["A) behaviourism", "B) rote learning", "C) constructivism", "D) the lecture method"],
    answer: "C",
    explanation: "Engage–Explore–Explain–Elaborate–Evaluate is a constructivist model."
  }
];
