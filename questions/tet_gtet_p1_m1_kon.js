// tet_gtet_p1_m1_kon.js – Dr Shetye Academic Programme · ExcelBicholim
// GTET Paper I Mock 1 (Konkani) · 150 Questions · 150 Marks · 150 Minutes · No negative marking · IDs 30001–30150
// Pattern as per the official information bulletin (GBSHSE GTET Jan 2027 / CBSE CTET 2026).

var RC_PASSAGES = {
  "g1_eng_passage_e1": { title: "Passage", label: "Read the passage and answer Questions 31–38.", text: "Every monsoon, the village of Maina in north Goa watches the river swell until it touches the steps of the old temple. For most people the rising water is a sign that the paddy fields will be green again. For Sushila, who has run the small ferry for twenty years, it means longer days and heavier loads.\nSushila learnt to handle the boat from her father, who refused to believe that a girl could manage the current. She proved him wrong by quietly taking the boat across one morning while he was asleep. When he woke and saw her returning with three passengers and a basket of fish, he said nothing, but the next day he handed her the oars.\nToday a concrete bridge is being built a little upstream. Many villagers ask Sushila what she will do when it opens. She smiles and says that rivers have taught her one thing: water always finds a new path, and so will she. Until then, she rows, she listens to the stories of her passengers, and she keeps the oars as her father kept them — clean, dry and ready before sunrise." },
  "g1_eng_passage_e2": { title: "Passage", label: "Read the poem and answer Questions 39–45.", text: "The banyan by our schoolyard wall\nHas seen a hundred summers fall;\nIt spreads its arms to shade the ground\nWhere children's laughter whirls around.\n\nIt does not hurry, does not shout,\nIt lets its roots go wandering out,\nAnd every bird that needs a bed\nFinds shelter in its leafy head.\n\nSo when the lessons seem too long,\nI sit beneath it, hum a song,\nAnd learn from it what books can't say:\nGrow slow, grow kind, grow every day." },
  "g1_kon_passage_k1": { title: "Passage", label: "सकयलो उतारो वाचून प्रस्नांचीं जापो दियात. (Q76–83)", text: "गोंयच्या एका ल्हान गांवांत सविता नांवाची एक शिक्षिका रावता. ती दर दिसा सकाळीं सात वरांचेर शाळेंत पावता. शाळेच्या फाटल्यान एक व्हडलें शेत आसा. पावसाळ्यांत सविता भुरग्यांक शेतांत व्हरता आनी तांकां भाताचीं रोंपां दाखयता. भुरगीं चिखलांत खेळटात, पूण तांकां शेतकाराचे कश्टय कळटात.\nएक दीस रमेश नांवाच्या भुरग्यान विचारलें, \"बाय, आमी पुस्तकांत भात कसो पिकता तें वाचतात, मागीर शेतांत कित्याक वचपाचें?\" सविता हांसली आनी म्हणलें, \"पुस्तक तुका वाट दाखयता, पूण वाटेर चलपाक तुका स्वता वचपाक जाय.\"\nत्या दिसा उपरांत रमेश दर आयतारा आपल्या आजयाकडेन शेतांत वता. आतां तो आपल्या वर्गांतल्या भुरग्यांक भाताच्यो वेगवेगळ्यो जाती सांगता." },
  "g1_kon_passage_k2": { title: "Passage", label: "सकयली कविता वाचून प्रस्नांचीं जापो दियात. (Q84–90)", text: "पावस आयलो रिमझिम रिमझिम,\nशेत जालें पाचवें गार;\nन्हंयेक आयलें उदक भरून,\nझरे व्हांवतात दोंगरा पार.\nभुरगीं धांवतात चिखलांत,\nकागदाचीं होड्यो सोडून;\nआवय सांगता घरांतल्यान,\n\"उदकांत पडूं नाकात हां!\" म्हणून." }
};

var questions = [
  {
    id: 30001, section: "Child Development & Pedagogy",
    text: "Which of the following best describes \"development\"?",
    options: ["A) Change that is caused only by heredity", "B) Progressive qualitative and quantitative change that continues throughout life", "C) Change that can be measured exactly with a scale", "D) Increase in height and weight that stops at puberty"],
    answer: "B",
    explanation: "Development is broader than growth: it includes qualitative change and is life-long."
  },
  {
    id: 30002, section: "Child Development & Pedagogy",
    text: "A Class 1 teacher notices that children can run and jump well but still find it hard to hold a pencil firmly. Which principle explains this?",
    options: ["A) Development depends only on training", "B) Development is not continuous", "C) Cephalocaudal — control develops from feet to head", "D) Proximodistal — control develops from the centre of the body outwards"],
    answer: "D",
    explanation: "Large muscles near the trunk come under control before the fine muscles of the fingers (proximodistal sequence)."
  },
  {
    id: 30003, section: "Child Development & Pedagogy",
    text: "Heredity is best described as the",
    options: ["A) transmission of traits from parents to offspring through genes", "B) influence of peers on behaviour", "C) total effect of the school and home on a child", "D) process of learning through imitation"],
    answer: "A",
    explanation: "Heredity works through genes carried on chromosomes."
  },
  {
    id: 30004, section: "Child Development & Pedagogy",
    text: "Which statement on heredity and environment is most accurate?",
    options: ["A) Both act separately and never interact", "B) Heredity can be changed by good teaching", "C) Environment has no role once a child is born", "D) Heredity sets the potential and environment decides how much of it is realised"],
    answer: "D",
    explanation: "Development is a product of the interaction between nature and nurture."
  },
  {
    id: 30005, section: "Child Development & Pedagogy",
    text: "A six-year-old insists that a tall, thin glass has \"more juice\" than a short, wide glass, though she saw the same juice being poured. According to Piaget she lacks",
    options: ["A) animism", "B) symbolic thought", "C) conservation", "D) object permanence"],
    answer: "C",
    explanation: "Conservation (quantity stays the same despite a change in shape) appears in the concrete operational stage, around 7 years."
  },
  {
    id: 30006, section: "Child Development & Pedagogy",
    text: "According to Piaget, children in the concrete operational stage (about 7–11 years) learn best when",
    options: ["A) the teacher only lectures", "B) they work entirely alone without material", "C) they are given abstract definitions to memorise", "D) they work with real objects and concrete examples"],
    answer: "D",
    explanation: "Concrete operational thinkers reason logically about concrete, tangible things."
  },
  {
    id: 30007, section: "Child Development & Pedagogy",
    text: "In Vygotsky's theory, the Zone of Proximal Development is the",
    options: ["A) difference between what a child can do alone and what she can do with guidance", "B) age at which language begins", "C) level at which a child does everything independently", "D) range of tasks a child can never learn"],
    answer: "A",
    explanation: "ZPD lies between the actual (independent) level and the potential (assisted) level."
  },
  {
    id: 30008, section: "Child Development & Pedagogy",
    text: "Which of these is a feature of children at the primary stage (6–11 years)?",
    options: ["A) They learn only when given rewards", "B) They learn best by sitting silently", "C) They cannot learn from one another", "D) They are curious and learn actively through play and exploration"],
    answer: "D",
    explanation: "Children are natural explorers; activity and play are central to learning at this age."
  },
  {
    id: 30009, section: "Child Development & Pedagogy",
    text: "Rahul (8 years) returns a lost wallet \"because a good boy is liked by everyone\". According to Kohlberg he is at the stage of",
    options: ["A) universal ethical principles", "B) good boy–good girl orientation (conventional level)", "C) obedience and punishment orientation", "D) social contract orientation"],
    answer: "B",
    explanation: "Seeking approval of others is stage 3, the first stage of the conventional level."
  },
  {
    id: 30010, section: "Child Development & Pedagogy",
    text: "A child's self-concept in school is strongly shaped by",
    options: ["A) the number of textbooks", "B) the size of the classroom", "C) only the child's heredity", "D) the expectations and feedback of teachers and peers"],
    answer: "D",
    explanation: "Teacher expectations and feedback influence self-concept (Pygmalion effect)."
  },
  {
    id: 30011, section: "Child Development & Pedagogy",
    text: "Which is an example of learning rather than maturation?",
    options: ["A) Teething", "B) Riding a bicycle after practice", "C) Change of voice at puberty", "D) A baby beginning to sit up"],
    answer: "B",
    explanation: "Learning results from experience and practice; the others unfold through biological maturation."
  },
  {
    id: 30012, section: "Child Development & Pedagogy",
    text: "In Pavlov's experiment, the bell before conditioning was a",
    options: ["A) conditioned response", "B) unconditioned response", "C) neutral stimulus", "D) unconditioned stimulus"],
    answer: "C",
    explanation: "Before pairing with food, the bell produced no salivation — it was neutral; after conditioning it became the conditioned stimulus."
  },
  {
    id: 30013, section: "Child Development & Pedagogy",
    text: "Thorndike's \"law of effect\" states that",
    options: ["A) responses followed by satisfaction are strengthened", "B) punishment is the best teacher", "C) learning occurs only through insight", "D) repetition alone guarantees learning"],
    answer: "A",
    explanation: "Satisfying consequences strengthen the stimulus–response bond; annoying ones weaken it."
  },
  {
    id: 30014, section: "Child Development & Pedagogy",
    text: "A teacher praises a shy child every time she answers in class, and her participation increases. This is",
    options: ["A) extinction", "B) punishment", "C) positive reinforcement", "D) negative reinforcement"],
    answer: "C",
    explanation: "Adding a pleasant consequence (praise) to increase a behaviour is positive reinforcement."
  },
  {
    id: 30015, section: "Child Development & Pedagogy",
    text: "Children copy the way their teacher greets visitors politely. This is best explained by",
    options: ["A) Bandura's observational learning", "B) Thorndike's law of exercise", "C) Köhler's insight learning", "D) Pavlov's classical conditioning"],
    answer: "A",
    explanation: "Learning by watching a model is observational (social) learning."
  },
  {
    id: 30016, section: "Child Development & Pedagogy",
    text: "Which factor is most likely to increase students' attention in class?",
    options: ["A) Threatening children with punishment", "B) Repeating the same worksheet daily", "C) Variety and novelty in activities linked to their interests", "D) Long lectures without breaks"],
    answer: "C",
    explanation: "Novelty, interest and change of activity hold attention, especially in young children."
  },
  {
    id: 30017, section: "Child Development & Pedagogy",
    text: "Learning to ride a bicycle helps a child learn to ride a motorbike later. This is",
    options: ["A) forgetting", "B) positive transfer of learning", "C) zero transfer", "D) negative transfer of learning"],
    answer: "B",
    explanation: "Earlier learning that helps new learning is positive transfer."
  },
  {
    id: 30018, section: "Child Development & Pedagogy",
    text: "Which task most encourages divergent thinking?",
    options: ["A) Find the capital of Karnataka", "B) Copy the poem neatly", "C) Write as many endings as you can for the story", "D) Add 345 and 278"],
    answer: "C",
    explanation: "Divergent thinking produces many possible answers — the basis of creativity."
  },
  {
    id: 30019, section: "Child Development & Pedagogy",
    text: "According to constructivism, the teacher's main role is to",
    options: ["A) facilitate learners in building their own understanding", "B) keep the class silent", "C) transmit information for students to memorise", "D) complete the syllabus quickly"],
    answer: "A",
    explanation: "In constructivist classrooms the teacher is a facilitator, not a transmitter."
  },
  {
    id: 30020, section: "Child Development & Pedagogy",
    text: "Short-term memory can usually hold about",
    options: ["A) fifty items", "B) seven (plus or minus two) items", "C) an unlimited number of items", "D) two items"],
    answer: "B",
    explanation: "George Miller described the capacity of short-term memory as 7 ± 2 items."
  },
  {
    id: 30021, section: "Child Development & Pedagogy",
    text: "Which is the most suitable way to assess Class 3 children's understanding of \"plants around us\"?",
    options: ["A) Ask them to observe plants near the school, draw and describe them", "B) Ask them to copy notes from the board", "C) An oral test on spellings only", "D) A written test on definitions"],
    answer: "A",
    explanation: "Observation, drawing and oral description assess understanding in a child-friendly, activity-based way."
  },
  {
    id: 30022, section: "Child Development & Pedagogy",
    text: "Formative assessment is mainly used to",
    options: ["A) compare schools", "B) declare pass or fail at the end of the year", "C) provide feedback to improve learning during teaching", "D) rank students for admission"],
    answer: "C",
    explanation: "Formative assessment is assessment FOR learning."
  },
  {
    id: 30023, section: "Child Development & Pedagogy",
    text: "A test is said to be \"valid\" when it",
    options: ["A) is easy to score", "B) gives the same score every time", "C) has many questions", "D) measures what it is intended to measure"],
    answer: "D",
    explanation: "Validity = measuring the intended objective; consistency is reliability."
  },
  {
    id: 30024, section: "Child Development & Pedagogy",
    text: "The \"co-scholastic\" area in CCE includes",
    options: ["A) life skills, attitudes, values, sports and arts", "B) attendance only", "C) mathematics and science marks", "D) only unit-test scores"],
    answer: "A",
    explanation: "Co-scholastic areas cover personal and social qualities outside subject learning."
  },
  {
    id: 30025, section: "Child Development & Pedagogy",
    text: "Item analysis of a test is done to find",
    options: ["A) the cost of printing", "B) the average age of students", "C) the difficulty level and discriminating power of each question", "D) the handwriting of students"],
    answer: "C",
    explanation: "Item analysis gives the difficulty index and discrimination index of each item."
  },
  {
    id: 30026, section: "Child Development & Pedagogy",
    text: "Which is NOT a principle of curriculum construction?",
    options: ["A) Child-centredness", "B) Linking learning to life", "C) Flexibility", "D) Rigid and uniform content for every child everywhere"],
    answer: "D",
    explanation: "A good curriculum is flexible; rigidity contradicts curriculum principles."
  },
  {
    id: 30027, section: "Child Development & Pedagogy",
    text: "Bloom's taxonomy classifies educational objectives into",
    options: ["A) reading, writing and arithmetic", "B) cognitive, affective and psychomotor domains", "C) formative, summative and diagnostic", "D) primary, middle and secondary"],
    answer: "B",
    explanation: "Bloom's three domains are cognitive, affective and psychomotor."
  },
  {
    id: 30028, section: "Child Development & Pedagogy",
    text: "A child in Class 4 has average intelligence but repeatedly reverses letters while reading and reads very slowly. The teacher should first",
    options: ["A) seat the child at the back", "B) identify the specific difficulty and use multisensory methods", "C) tell the parents the child is lazy", "D) make the child repeat the class"],
    answer: "B",
    explanation: "These are signs of dyslexia; early identification and multisensory teaching help."
  },
  {
    id: 30029, section: "Child Development & Pedagogy",
    text: "Which practice reflects inclusive education?",
    options: ["A) Adapting teaching methods so a child with low vision learns with classmates", "B) Grouping children only by ability for the whole year", "C) Sending all children with disabilities to special schools", "D) Excusing a child with a disability from all activities"],
    answer: "A",
    explanation: "Inclusion means the school adapts to the child within the regular classroom."
  },
  {
    id: 30030, section: "Child Development & Pedagogy",
    text: "A gifted child finishes work quickly and gets bored. The best strategy is",
    options: ["A) giving more of the same exercises", "B) giving enrichment tasks that are challenging and open-ended", "C) asking the child to sit quietly", "D) sending the child out to play"],
    answer: "B",
    explanation: "Enrichment provides depth and challenge instead of repetitive work."
  },
  {
    id: 30031, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "For most people in Maina, the rising river in the monsoon is a sign of",
    options: ["A) a good paddy crop", "B) the end of the ferry service", "C) danger to the temple", "D) a holiday from work"],
    answer: "A",
    explanation: "The passage says the rising water means the paddy fields will be green again."
  },
  {
    id: 30032, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "Why did Sushila's father hand her the oars?",
    options: ["A) She had shown that she could handle the boat on her own", "B) He was too old to row", "C) The villagers forced him to do so", "D) She had found a new route across the river"],
    answer: "A",
    explanation: "After seeing her return safely with passengers, he silently accepted her ability."
  },
  {
    id: 30033, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "The word \"swell\" in the first line means",
    options: ["A) dry up", "B) change colour", "C) rise and increase in size", "D) become calm"],
    answer: "C",
    explanation: "The river \"swells\" — its water rises."
  },
  {
    id: 30034, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "What does Sushila mean by \"water always finds a new path, and so will she\"?",
    options: ["A) She will move to another river", "B) She will become an engineer", "C) She will stop the bridge from being built", "D) She will adapt and find new work when the bridge opens"],
    answer: "D",
    explanation: "It is a comparison: like water, she will find another way to live."
  },
  {
    id: 30035, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "Which quality of Sushila is shown by the way she first crossed the river?",
    options: ["A) Carelessness", "B) Greed for money", "C) Fear of her father", "D) Quiet determination"],
    answer: "D",
    explanation: "She proved herself \"quietly\", without arguing — showing determination."
  },
  {
    id: 30036, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "\"He said nothing, but the next day he handed her the oars.\" The underlying idea is that",
    options: ["A) actions sometimes express acceptance better than words", "B) the father did not notice her", "C) the father was angry with her", "D) the father wanted to sell the boat"],
    answer: "A",
    explanation: "His action of handing over the oars shows silent acceptance."
  },
  {
    id: 30037, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "Identify the part of speech of \"quietly\" in \"She proved him wrong by quietly taking the boat across\".",
    options: ["A) Adjective", "B) Adverb", "C) Noun", "D) Preposition"],
    answer: "B",
    explanation: "\"Quietly\" tells how she took the boat — it modifies a verb, so it is an adverb."
  },
  {
    id: 30038, section: "English (Language I)",
    passage: "g1_eng_passage_e1",
    text: "Choose the most suitable title for the passage.",
    options: ["A) A Temple by the River", "B) The New Bridge of Goa", "C) The Ferrywoman of Maina", "D) Paddy Farming in the Monsoon"],
    answer: "C",
    explanation: "The passage centres on Sushila and her ferry; the other titles cover only small details."
  },
  {
    id: 30039, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "\"It spreads its arms to shade the ground\" — the figure of speech used is",
    options: ["A) personification", "B) simile", "C) hyperbole", "D) alliteration"],
    answer: "A",
    explanation: "The tree is given human \"arms\" — a human quality given to a non-human thing."
  },
  {
    id: 30040, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "The rhyme scheme of each stanza is",
    options: ["A) abcd", "B) abba", "C) abab", "D) aabb"],
    answer: "D",
    explanation: "wall/fall, ground/around — the lines rhyme in pairs: aabb."
  },
  {
    id: 30041, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "\"Has seen a hundred summers fall\" suggests that the tree is",
    options: ["A) newly planted", "B) dying", "C) very old", "D) very tall"],
    answer: "C",
    explanation: "Having seen a hundred summers means it has lived for many years."
  },
  {
    id: 30042, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "Which lesson does the speaker learn from the tree?",
    options: ["A) To grow steadily and kindly, little by little", "B) To avoid going to school", "C) To finish lessons quickly", "D) To become famous"],
    answer: "A",
    explanation: "The last line: \"Grow slow, grow kind, grow every day.\""
  },
  {
    id: 30043, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "The word \"shelter\" in the second stanza means",
    options: ["A) noise", "B) protection or a safe place", "C) food", "D) a nest made of mud"],
    answer: "B",
    explanation: "Birds find a safe place (shelter) in the tree."
  },
  {
    id: 30044, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "The tone of the poem is",
    options: ["A) mocking", "B) angry", "C) calm and appreciative", "D) fearful"],
    answer: "C",
    explanation: "The speaker admires the tree's patience and kindness in a calm, gentle tone."
  },
  {
    id: 30045, section: "English (Language I)",
    passage: "g1_eng_passage_e2",
    text: "\"It does not hurry, does not shout\" — this line contrasts the tree with",
    options: ["A) the roots of the tree", "B) the summer season", "C) the birds in its branches", "D) the busy and noisy world around it"],
    answer: "D",
    explanation: "By saying what the tree does not do, the poet contrasts its calm with hurry and noise."
  },
  {
    id: 30046, section: "English (Language I)",
    text: "According to Krashen, language acquisition happens best when learners",
    options: ["A) are corrected for every error", "B) receive comprehensible input in a low-anxiety environment", "C) memorise grammar rules first", "D) are tested daily"],
    answer: "B",
    explanation: "Comprehensible input (i + 1) and a low affective filter support acquisition."
  },
  {
    id: 30047, section: "English (Language I)",
    text: "The natural order in which children develop language skills is",
    options: ["A) listening, speaking, reading, writing", "B) speaking, listening, writing, reading", "C) writing, reading, speaking, listening", "D) reading, writing, listening, speaking"],
    answer: "A",
    explanation: "LSRW is the natural sequence."
  },
  {
    id: 30048, section: "English (Language I)",
    text: "A teacher uses only English in class, avoids translation and links words directly to objects and actions. The method is",
    options: ["A) grammar-translation method", "B) the direct method", "C) bilingual method", "D) lecture method"],
    answer: "B",
    explanation: "The direct method uses only the target language and direct association."
  },
  {
    id: 30049, section: "English (Language I)",
    text: "Which activity best develops speaking skills in a Class 4 English class?",
    options: ["A) Writing spellings ten times", "B) Pairs describing a picture to each other", "C) Copying sentences from the textbook", "D) Silent reading of a lesson"],
    answer: "B",
    explanation: "Pair talk gives every child a chance to speak in a meaningful context."
  },
  {
    id: 30050, section: "English (Language I)",
    text: "The main aim of teaching grammar at the primary level should be to",
    options: ["A) prepare them only for examinations", "B) help children use language correctly in context", "C) make children memorise definitions of parts of speech", "D) replace reading activities"],
    answer: "B",
    explanation: "Grammar should support communication and be taught functionally, in context."
  },
  {
    id: 30051, section: "English (Language I)",
    text: "Reading a storybook for pleasure is an example of",
    options: ["A) intensive reading", "B) extensive reading", "C) loud reading for pronunciation", "D) scanning"],
    answer: "B",
    explanation: "Extensive reading is reading large amounts for enjoyment and general understanding."
  },
  {
    id: 30052, section: "English (Language I)",
    text: "Children in a Goan classroom speak Konkani, Marathi, Hindi and Kannada at home. The teacher should",
    options: ["A) teach only those who speak English at home", "B) forbid any language other than English in school", "C) punish children who mix languages", "D) treat their home languages as a resource and build on them"],
    answer: "D",
    explanation: "NCF 2005 views multilingualism as a resource for learning."
  },
  {
    id: 30053, section: "English (Language I)",
    text: "A child says \"I goed to the market.\" This shows that the child",
    options: ["A) has a hearing problem", "B) is applying a rule of the past tense, which is a natural step in learning", "C) is not intelligent", "D) has not been taught any grammar"],
    answer: "B",
    explanation: "Over-generalising \"-ed\" shows active rule-formation, a normal developmental error."
  },
  {
    id: 30054, section: "English (Language I)",
    text: "The best way to correct the child's error \"I goed to the market\" is to",
    options: ["A) give a low grade", "B) ask the class to laugh at the error", "C) model the correct form naturally — \"Oh, you went to the market?\"", "D) stop the child and make him repeat the rule"],
    answer: "C",
    explanation: "Indirect correction by modelling keeps the child confident and talking."
  },
  {
    id: 30055, section: "English (Language I)",
    text: "A teacher wants to find out which specific sounds a child confuses while reading. She should use a",
    options: ["A) placement test", "B) achievement test of the whole term", "C) diagnostic test", "D) summative test"],
    answer: "C",
    explanation: "Diagnostic tests pin-point specific difficulties so that remedial teaching can follow."
  },
  {
    id: 30056, section: "English (Language I)",
    text: "The \"process approach\" to writing emphasises",
    options: ["A) copying model essays", "B) only the final neat copy", "C) planning, drafting, revising and editing", "D) dictation"],
    answer: "C",
    explanation: "Writing is treated as a process with several stages."
  },
  {
    id: 30057, section: "English (Language I)",
    text: "\"Phonics\" helps children mainly in",
    options: ["A) understanding the theme of a poem", "B) learning grammar rules", "C) improving handwriting", "D) linking letters with the sounds they represent"],
    answer: "D",
    explanation: "Phonics teaches sound–letter correspondence for decoding words."
  },
  {
    id: 30058, section: "English (Language I)",
    text: "Which is the most suitable teaching aid for teaching the names of fruits in Class 1?",
    options: ["A) Real fruits or realistic models", "B) A long reading passage", "C) A grammar book", "D) A dictionary"],
    answer: "A",
    explanation: "Real objects (realia) make meaning concrete for young learners."
  },
  {
    id: 30059, section: "English (Language I)",
    text: "Assessment of speaking skills should mainly focus on",
    options: ["A) handwriting", "B) spelling", "C) the number of new words memorised", "D) fluency, clarity and appropriateness of language"],
    answer: "D",
    explanation: "Speaking is assessed on fluency, pronunciation, vocabulary use and appropriateness."
  },
  {
    id: 30060, section: "English (Language I)",
    text: "Remedial teaching in language is meant for",
    options: ["A) helping learners overcome specific difficulties identified earlier", "B) teaching new chapters quickly", "C) punishing weak learners", "D) the best students only"],
    answer: "A",
    explanation: "Remedial teaching follows diagnosis and addresses particular learning gaps."
  },
  {
    id: 30061, section: "Konkani (Language II)",
    text: "The main purpose of teaching a second language (Konkani/Marathi) at the primary stage is to",
    options: ["A) prepare children only for written tests", "B) make children memorise grammar tables", "C) enable children to communicate and understand the language in real situations", "D) replace the mother tongue completely"],
    answer: "C",
    explanation: "Communicative ability in the second language is the primary aim."
  },
  {
    id: 30062, section: "Konkani (Language II)",
    text: "Which method is most suitable for teaching vocabulary in a second-language class of Class 2?",
    options: ["A) Using a dictionary only", "B) Explaining word origins", "C) Giving lists of words with meanings to copy", "D) Showing pictures, objects and actions along with the word"],
    answer: "D",
    explanation: "Young learners link words to meaning best through concrete objects, pictures and actions."
  },
  {
    id: 30063, section: "Konkani (Language II)",
    text: "A teacher reads a story aloud in Marathi with expression and asks children to retell it in their own words. This mainly develops",
    options: ["A) writing skills only", "B) listening and speaking skills", "C) spelling", "D) handwriting"],
    answer: "B",
    explanation: "Listening to a story and retelling it builds listening and speaking."
  },
  {
    id: 30064, section: "Konkani (Language II)",
    text: "When a child uses a Konkani word while answering in a Marathi class, the teacher should",
    options: ["A) ask the child to stay silent", "B) scold the child for mixing languages", "C) accept it and help the child find the Marathi word", "D) ignore the child's answer"],
    answer: "C",
    explanation: "Code-mixing is natural in multilingual learners; the home language is a bridge."
  },
  {
    id: 30065, section: "Konkani (Language II)",
    text: "The best way to develop reading fluency in a second language is",
    options: ["A) reading only the textbook once a year", "B) copying passages", "C) memorising answers", "D) regular reading of simple, interesting texts suited to the child's level"],
    answer: "D",
    explanation: "Frequent reading of level-appropriate texts builds fluency."
  },
  {
    id: 30066, section: "Konkani (Language II)",
    text: "\"Language across the curriculum\" means that",
    options: ["A) every subject teacher helps develop language skills", "B) language is taught only in the language period", "C) only the language teacher is responsible for language", "D) all subjects are taught in English"],
    answer: "A",
    explanation: "Language is the medium of learning in all subjects."
  },
  {
    id: 30067, section: "Konkani (Language II)",
    text: "A teacher asks learners to fill in missing words in a Konkani paragraph. This is a",
    options: ["A) cloze exercise to check comprehension and vocabulary", "B) dictation test", "C) handwriting test", "D) speaking test"],
    answer: "A",
    explanation: "Gap-filling in connected text is a cloze exercise."
  },
  {
    id: 30068, section: "Konkani (Language II)",
    text: "Which is a good speaking activity for a Language II class?",
    options: ["A) Role play of buying vegetables at the market", "B) Underlining nouns", "C) Silent reading", "D) Copying a lesson from the board"],
    answer: "A",
    explanation: "Role play creates a real-life context for speaking."
  },
  {
    id: 30069, section: "Konkani (Language II)",
    text: "Which teaching–learning material best supports early reading in Konkani or Marathi?",
    options: ["A) Only an English dictionary", "B) A print-rich classroom with labels, charts and picture books in the language", "C) Only the blackboard", "D) A bare classroom without displays"],
    answer: "B",
    explanation: "A print-rich environment exposes children to written language naturally."
  },
  {
    id: 30070, section: "Konkani (Language II)",
    text: "Continuous assessment in language mainly helps the teacher to",
    options: ["A) avoid feedback", "B) reduce teaching time", "C) track each child's progress and give timely support", "D) rank children at the end of the year"],
    answer: "C",
    explanation: "Ongoing assessment gives feedback and guides teaching."
  },
  {
    id: 30071, section: "Konkani (Language II)",
    text: "Pronunciation in a second language improves best through",
    options: ["A) reading silently", "B) listening to good models and practising orally", "C) writing essays", "D) learning spelling rules only"],
    answer: "B",
    explanation: "Pronunciation develops through listening and oral practice."
  },
  {
    id: 30072, section: "Konkani (Language II)",
    text: "The inductive method of teaching grammar means",
    options: ["A) memorising definitions", "B) stating the rule first and then giving examples", "C) translating sentences into the mother tongue", "D) giving examples first and helping learners discover the rule"],
    answer: "D",
    explanation: "Inductive teaching moves from examples to the rule."
  },
  {
    id: 30073, section: "Konkani (Language II)",
    text: "A child reads the word \"बाग\" as \"गाब\". This error suggests that the child",
    options: ["A) needs support in visual sequencing of letters, possibly a reading difficulty", "B) is not interested in the language", "C) knows grammar well", "D) has a hearing problem"],
    answer: "A",
    explanation: "Reversing letter order is a reading difficulty that needs diagnosis and remedial support."
  },
  {
    id: 30074, section: "Konkani (Language II)",
    text: "Writing a short letter to a friend in Marathi/Konkani mainly assesses",
    options: ["A) reading speed", "B) functional writing skills", "C) pronunciation", "D) listening skills"],
    answer: "B",
    explanation: "A letter checks the ability to write for a real purpose (functional writing)."
  },
  {
    id: 30075, section: "Konkani (Language II)",
    text: "Which statement about the mother tongue is in line with NEP 2020?",
    options: ["A) The mother tongue should be avoided in school", "B) The mother tongue is useful only for adults", "C) Wherever possible, the home language/mother tongue should be the medium of instruction at least till Class 5", "D) Only English should be used from Class 1"],
    answer: "C",
    explanation: "NEP 2020 recommends home language/mother tongue as medium at least till Grade 5, preferably till Grade 8."
  },
  {
    id: 30076, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "सविता कोण?",
    options: ["A) विद्यार्थीण", "B) शिक्षिका", "C) दोतोर", "D) शेतकार"],
    answer: "B",
    explanation: "उताऱ्याच्या पयल्याच वाक्यांत सविता शिक्षिका अशें सांगलां."
  },
  {
    id: 30077, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "पावसाळ्यांत सविता भुरग्यांक खंय व्हरता?",
    options: ["A) देवळांत", "B) शेतांत", "C) बाजारांत", "D) दर्यादेगेर"],
    answer: "B",
    explanation: "ती भुरग्यांक शेतांत व्हरून भाताचीं रोंपां दाखयता."
  },
  {
    id: 30078, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "शेतांत गेल्यार भुरग्यांक कितें कळटा?",
    options: ["A) मासळी कशी धरतात", "B) शेतकाराचे कश्ट", "C) घर कशें बांदतात", "D) सिनेमा कसो करतात"],
    answer: "B",
    explanation: "\"तांकां शेतकाराचे कश्टय कळटात\" अशें उताऱ्यांत आसा."
  },
  {
    id: 30079, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "\"पुस्तक तुका वाट दाखयता, पूण वाटेर चलपाक तुका स्वता वचपाक जाय.\" ह्या वाक्याचो अर्थ कितें?",
    options: ["A) फकत शिक्षकाकच सगळें कळटा", "B) वाटेर चलप धोक्याचें", "C) पुस्तकां वाचपाची गरज ना", "D) पुस्तकी गिन्यानाबरोबर प्रत्यक्ष अणभव गरजेचो"],
    answer: "D",
    explanation: "पुस्तक दिका दाखयता, पूण शिकप पुराय जावपाक स्वता अणभव घेवपाक जाय."
  },
  {
    id: 30080, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "रमेश दर आयतारा कोणाकडेन शेतांत वता?",
    options: ["A) इश्टाकडेन", "B) सवितेकडेन", "C) बापायकडेन", "D) आजयाकडेन"],
    answer: "D",
    explanation: "\"रमेश दर आयतारा आपल्या आजयाकडेन शेतांत वता.\""
  },
  {
    id: 30081, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "\"व्हडलें\" ह्या उतराचो विरुद्धार्थी उतर कोणतें?",
    options: ["A) नवें", "B) बरें", "C) ल्हान", "D) उंच"],
    answer: "C",
    explanation: "व्हड – ल्हान (big – small)."
  },
  {
    id: 30082, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "\"भुरगीं\" हें उतर कितें दाखयता?",
    options: ["A) एकवचन", "B) स्त्रीलिंग एकवचन", "C) अनेकवचन", "D) क्रियापद"],
    answer: "C",
    explanation: "भुरगें (एकवचन) → भुरगीं (अनेकवचन)."
  },
  {
    id: 30083, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k1",
    text: "ह्या उताऱ्याक सगळ्यांत योग्य माथाळो कोणतो?",
    options: ["A) रमेशाचें घर", "B) बाजारांतलो भात", "C) गोंयचो पावस", "D) शेतांतली शाळा"],
    answer: "D",
    explanation: "उतारो शेतांत जाल्ल्या शिकपा विशीं आसा."
  },
  {
    id: 30084, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "कवितेंत खंयच्या रुतूचें वर्णन आसा?",
    options: ["A) पावसाळो", "B) वसंत", "C) शीं (हिंवाळो)", "D) गिमांचो रुतू"],
    answer: "A",
    explanation: "पावस, भरिल्ली न्हंय आनी झरे — पावसाळ्याचें वर्णन."
  },
  {
    id: 30085, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "\"रिमझिम रिमझिम\" ह्या उतरांनी कितें दाखयलां?",
    options: ["A) पावसाचो आवाज", "B) भुरग्यांचें हांसप", "C) वाऱ्याचो जोर", "D) न्हंयेची खोलाय"],
    answer: "A",
    explanation: "हीं उतरां पावसाच्या आवाजाची नक्कल करतात."
  },
  {
    id: 30086, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "भुरगीं उदकांत कितें सोडटात?",
    options: ["A) कागदाचीं होड्यो", "B) फुलां", "C) पानां", "D) फातर"],
    answer: "A",
    explanation: "\"कागदाचीं होड्यो सोडून\" अशें कवितेंत आसा."
  },
  {
    id: 30087, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "आवय घरांतल्यान कितें सांगता?",
    options: ["A) न्हिदात", "B) उदकांत पडूं नाकात", "C) शाळेंत वचात", "D) जेवूंक येयात"],
    answer: "B",
    explanation: "\"उदकांत पडूं नाकात हां!\" अशें आवय सांगता."
  },
  {
    id: 30088, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "\"न्हंय\" ह्या उतराचें लिंग कितें?",
    options: ["A) लिंग ना", "B) पुल्लिंग", "C) स्त्रीलिंग", "D) नपुंसकलिंग"],
    answer: "C",
    explanation: "कोंकणींत न्हंय हें स्त्रीलिंगी नांव."
  },
  {
    id: 30089, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "\"शेत जालें पाचवें गार\" ह्या वळीचो अर्थ कितें?",
    options: ["A) शेतांत उजो लागलो", "B) शेत विकलें", "C) शेत सुकून गेलें", "D) पावसान शेतांत पीक वाडलें आनी शेत पाचवें दिसता"],
    answer: "D",
    explanation: "पावसा उपरांत शेत पाचवें आनी थंड दिसता."
  },
  {
    id: 30090, section: "Konkani (Language II)",
    passage: "g1_kon_passage_k2",
    text: "ह्या कवितेचो मुखेल भाव कसलो?",
    options: ["A) आनंद आनी उमेद", "B) राग", "C) भंय", "D) दुख्ख"],
    answer: "A",
    explanation: "पावसांत खेळपी भुरग्यांचो आनंद कवितेंत आसा."
  },
  {
    id: 30091, section: "Mathematics",
    text: "The place value of 8 in 5,38,416 is",
    options: ["A) 800", "B) 80,000", "C) 8", "D) 8,000"],
    answer: "D",
    explanation: "5,38,416 → the 8 is in the thousands place: 8 × 1,000 = 8,000."
  },
  {
    id: 30092, section: "Mathematics",
    text: "Which is the smallest 5-digit number formed using the digits 4, 0, 7, 2, 9 once each?",
    options: ["A) 20,479", "B) 40,279", "C) 02,479", "D) 24,079"],
    answer: "A",
    explanation: "A number cannot begin with 0, so put the smallest non-zero digit (2) first, then 0, 4, 7, 9."
  },
  {
    id: 30093, section: "Mathematics",
    text: "A shopkeeper had 1,250 mangoes. He sold 487 on Monday and 368 on Tuesday. How many are left?",
    options: ["A) 405", "B) 855", "C) 495", "D) 395"],
    answer: "D",
    explanation: "487 + 368 = 855 sold; 1,250 − 855 = 395."
  },
  {
    id: 30094, section: "Mathematics",
    text: "A school bus seats 48 children. How many buses are needed for 410 children?",
    options: ["A) 8", "B) 10", "C) 7", "D) 9"],
    answer: "D",
    explanation: "410 ÷ 48 = 8 remainder 26; the remaining 26 children need one more bus, so 9."
  },
  {
    id: 30095, section: "Mathematics",
    text: "Which fraction is the greatest?",
    options: ["A) 3/4", "B) 5/6", "C) 2/3", "D) 7/12"],
    answer: "B",
    explanation: "With denominator 12: 10/12, 9/12, 8/12, 7/12 — so 5/6 is greatest."
  },
  {
    id: 30096, section: "Mathematics",
    text: "Asha spent 2/5 of her pocket money on books and 1/4 on snacks. What fraction is left?",
    options: ["A) 3/20", "B) 13/20", "C) 7/20", "D) 3/9"],
    answer: "C",
    explanation: "2/5 + 1/4 = 8/20 + 5/20 = 13/20 spent; 1 − 13/20 = 7/20 left."
  },
  {
    id: 30097, section: "Mathematics",
    text: "What is the value of 4.5 + 0.75 + 12?",
    options: ["A) 5.37", "B) 17.25", "C) 16.25", "D) 12.120"],
    answer: "B",
    explanation: "4.50 + 0.75 = 5.25; 5.25 + 12 = 17.25."
  },
  {
    id: 30098, section: "Mathematics",
    text: "How many lines of symmetry does the letter H have?",
    options: ["A) 4", "B) 2", "C) 0", "D) 1"],
    answer: "B",
    explanation: "H has a vertical and a horizontal line of symmetry."
  },
  {
    id: 30099, section: "Mathematics",
    text: "A rectangular garden is 15 m long and 8 m wide. What length of fencing is needed to go round it once?",
    options: ["A) 46 m", "B) 23 m", "C) 92 m", "D) 120 m"],
    answer: "A",
    explanation: "Perimeter = 2 × (15 + 8) = 46 m."
  },
  {
    id: 30100, section: "Mathematics",
    text: "A train leaves Madgaon at 10:45 am and reaches Thivim at 12:20 pm. How long is the journey?",
    options: ["A) 1 hour 45 minutes", "B) 2 hours 25 minutes", "C) 1 hour 25 minutes", "D) 1 hour 35 minutes"],
    answer: "D",
    explanation: "10:45 → 12:00 is 1 h 15 min; 12:00 → 12:20 is 20 min; total 1 h 35 min."
  },
  {
    id: 30101, section: "Mathematics",
    text: "How many grams are there in 3 kg 75 g?",
    options: ["A) 375 g", "B) 30,075 g", "C) 3,750 g", "D) 3,075 g"],
    answer: "D",
    explanation: "3 kg = 3,000 g; 3,000 + 75 = 3,075 g."
  },
  {
    id: 30102, section: "Mathematics",
    text: "Ravi bought 3 pens at ₹12.50 each and paid with a ₹50 note. How much change did he get?",
    options: ["A) ₹37.50", "B) ₹15.00", "C) ₹12.50", "D) ₹13.50"],
    answer: "C",
    explanation: "3 × 12.50 = ₹37.50; 50 − 37.50 = ₹12.50."
  },
  {
    id: 30103, section: "Mathematics",
    text: "Find the next number in the pattern 2, 5, 11, 23, 47, …",
    options: ["A) 95", "B) 71", "C) 93", "D) 94"],
    answer: "A",
    explanation: "Each term is double the previous plus 1: 47 × 2 + 1 = 95."
  },
  {
    id: 30104, section: "Mathematics",
    text: "A pictograph shows 1 symbol = 5 students. If \"Football\" has 7 symbols, how many students chose football?",
    options: ["A) 12", "B) 7", "C) 35", "D) 30"],
    answer: "C",
    explanation: "7 × 5 = 35 students."
  },
  {
    id: 30105, section: "Mathematics",
    text: "How many faces does a cuboid have?",
    options: ["A) 6", "B) 12", "C) 4", "D) 8"],
    answer: "A",
    explanation: "A cuboid has 6 faces, 12 edges and 8 vertices."
  },
  {
    id: 30106, section: "Mathematics",
    text: "According to NCF 2005, the main goal of mathematics education in schools is",
    options: ["A) speed in calculation only", "B) the mathematisation of the child's thinking", "C) completing the textbook exercises", "D) memorising tables and formulae"],
    answer: "B",
    explanation: "NCF 2005 stresses developing the child's ability to think mathematically."
  },
  {
    id: 30107, section: "Mathematics",
    text: "A teacher shows several cut-outs of squares and rectangles, asks children to measure their sides and then helps them arrive at a rule for perimeter. This is the",
    options: ["A) lecture method", "B) synthetic method", "C) inductive method", "D) deductive method"],
    answer: "C",
    explanation: "Moving from specific examples to a general rule is induction."
  },
  {
    id: 30108, section: "Mathematics",
    text: "The heuristic method of teaching mathematics was advocated by",
    options: ["A) H. E. Armstrong", "B) Friedrich Froebel", "C) W. H. Kilpatrick", "D) Maria Montessori"],
    answer: "A",
    explanation: "Armstrong advocated the heuristic (discovery) method, in which the learner is a discoverer."
  },
  {
    id: 30109, section: "Mathematics",
    text: "A Class 3 child writes 43 − 18 = 35. The most likely misconception is that the child",
    options: ["A) does not know the numbers", "B) cannot add", "C) subtracts the smaller digit from the larger digit in each place", "D) copied the wrong question"],
    answer: "C",
    explanation: "8 − 3 = 5 and 4 − 1 = 3 — the child ignored regrouping (borrowing)."
  },
  {
    id: 30110, section: "Mathematics",
    text: "Which sequence is most appropriate for teaching a new mathematical concept to young children?",
    options: ["A) Pictorial → abstract → concrete", "B) Abstract only", "C) Concrete → pictorial → abstract", "D) Abstract → pictorial → concrete"],
    answer: "C",
    explanation: "Bruner's enactive–iconic–symbolic idea: begin with real objects, then pictures, then symbols."
  },
  {
    id: 30111, section: "Mathematics",
    text: "The most suitable material to teach place value in Class 2 is",
    options: ["A) a geoboard", "B) a protractor", "C) a thermometer", "D) bundles of sticks or base-10 blocks"],
    answer: "D",
    explanation: "Bundling sticks in tens or base-10 blocks shows tens and ones concretely."
  },
  {
    id: 30112, section: "Mathematics",
    text: "According to van Hiele, a child who says \"This is a rectangle because it looks like a door\" is at the",
    options: ["A) visualisation level", "B) rigour level", "C) analysis level", "D) informal deduction level"],
    answer: "A",
    explanation: "At the visualisation level, shapes are recognised by overall appearance."
  },
  {
    id: 30113, section: "Mathematics",
    text: "Many children find word problems difficult mainly because",
    options: ["A) word problems have no numbers", "B) of difficulty in understanding the language of the problem", "C) word problems are always wrong", "D) they cannot hold a pencil"],
    answer: "B",
    explanation: "The language of mathematics often blocks children before the calculation itself."
  },
  {
    id: 30114, section: "Mathematics",
    text: "\"Community mathematics\" refers to",
    options: ["A) mathematics used informally in everyday life, such as in markets and crafts", "B) solving problems only in groups", "C) mathematics taught by community leaders", "D) mathematics books in the library"],
    answer: "A",
    explanation: "Children bring informal maths from their community — shopping, measuring, patterns."
  },
  {
    id: 30115, section: "Mathematics",
    text: "Error analysis in mathematics helps the teacher to",
    options: ["A) understand the child's thinking and plan remedial teaching", "B) punish children who make mistakes", "C) give marks quickly", "D) avoid teaching difficult topics"],
    answer: "A",
    explanation: "Errors reveal misconceptions that can be corrected."
  },
  {
    id: 30116, section: "Mathematics",
    text: "A good mathematics question for Class 4 should",
    options: ["A) be copied directly from the textbook", "B) have only one way of solving", "C) allow children to think, reason and use different strategies", "D) test only memory of formulae"],
    answer: "C",
    explanation: "Open questions encourage reasoning and multiple strategies."
  },
  {
    id: 30117, section: "Mathematics",
    text: "Which of these is an example of informal assessment in mathematics?",
    options: ["A) A standardised test", "B) Observing children while they play a number game", "C) A term-end written examination", "D) A board examination"],
    answer: "B",
    explanation: "Observation during activities is informal assessment."
  },
  {
    id: 30118, section: "Mathematics",
    text: "In the Concept Attainment Model, the teacher",
    options: ["A) tells a story without questions", "B) gives the definition and asks learners to memorise it", "C) uses only drill and practice", "D) presents examples and non-examples so learners find the attributes of a concept"],
    answer: "D",
    explanation: "Learners compare \"yes\" and \"no\" examples to form and test the concept."
  },
  {
    id: 30119, section: "Mathematics",
    text: "Competency-based teaching in mathematics focuses on",
    options: ["A) finishing the syllabus quickly", "B) specific learning outcomes that each child should achieve", "C) using only the lecture method", "D) comparing children with one another"],
    answer: "B",
    explanation: "Instruction and assessment are linked to clearly defined competencies."
  },
  {
    id: 30120, section: "Mathematics",
    text: "A child with average intelligence has persistent difficulty in understanding numbers and simple calculation. This may be a sign of",
    options: ["A) dyslexia", "B) dyscalculia", "C) dysgraphia", "D) aphasia"],
    answer: "B",
    explanation: "Dyscalculia is a specific learning disability related to mathematics."
  },
  {
    id: 30121, section: "Environmental Studies",
    text: "Which of these animals is known for its very sharp eyesight, which helps it spot prey from great heights?",
    options: ["A) Earthworm", "B) Bat", "C) Eagle", "D) Owl in daylight"],
    answer: "C",
    explanation: "Eagles and kites can see small animals on the ground from high in the sky."
  },
  {
    id: 30122, section: "Environmental Studies",
    text: "Which group contains only herbivores?",
    options: ["A) Frog, lizard, goat", "B) Crow, tiger, deer", "C) Cow, deer, rabbit", "D) Lion, cow, goat"],
    answer: "C",
    explanation: "Cow, deer and rabbit eat only plants."
  },
  {
    id: 30123, section: "Environmental Studies",
    text: "The seeds of which plant are dispersed mainly by wind?",
    options: ["A) Balsam", "B) Cotton", "C) Mango", "D) Coconut"],
    answer: "B",
    explanation: "Cotton seeds are light and fluffy and float in the wind; coconut travels by water and balsam pods burst."
  },
  {
    id: 30124, section: "Environmental Studies",
    text: "The state animal of Goa is the",
    options: ["A) Elephant", "B) Gaur", "C) Tiger", "D) Black panther"],
    answer: "B",
    explanation: "The Gaur (Indian bison) is Goa's state animal."
  },
  {
    id: 30125, section: "Environmental Studies",
    text: "Which nutrient mainly gives us energy?",
    options: ["A) Carbohydrates", "B) Minerals", "C) Proteins", "D) Vitamins"],
    answer: "A",
    explanation: "Rice, wheat and other carbohydrate foods are the main energy givers."
  },
  {
    id: 30126, section: "Environmental Studies",
    text: "Goitre is caused by the deficiency of",
    options: ["A) iron", "B) iodine", "C) vitamin C", "D) calcium"],
    answer: "B",
    explanation: "Lack of iodine leads to swelling of the thyroid (goitre)."
  },
  {
    id: 30127, section: "Environmental Studies",
    text: "Goan sanna and idli become soft and spongy because of",
    options: ["A) deep frying", "B) adding sugar", "C) freezing", "D) fermentation by yeast/microbes"],
    answer: "D",
    explanation: "Fermentation produces gas that makes the batter rise."
  },
  {
    id: 30128, section: "Environmental Studies",
    text: "Houses in Goa have sloping roofs mainly because",
    options: ["A) the region receives heavy rainfall", "B) there are frequent earthquakes", "C) sloping roofs are cheaper everywhere", "D) it snows in winter"],
    answer: "A",
    explanation: "Sloping roofs let rainwater run off quickly."
  },
  {
    id: 30129, section: "Environmental Studies",
    text: "Which of these is a traditional system of water management in Goa's coastal fields?",
    options: ["A) Kund", "B) Johad", "C) Baoli", "D) Khazan"],
    answer: "D",
    explanation: "Khazans use bunds and sluice gates to manage tidal water."
  },
  {
    id: 30130, section: "Environmental Studies",
    text: "Which disease spreads through the bite of a mosquito that breeds in clean stagnant water?",
    options: ["A) Dengue", "B) Typhoid", "C) Cholera", "D) Jaundice"],
    answer: "A",
    explanation: "Aedes mosquitoes, which breed in clean stagnant water, spread dengue."
  },
  {
    id: 30131, section: "Environmental Studies",
    text: "Which of these materials will dissolve in water?",
    options: ["A) Chalk powder", "B) Sawdust", "C) Salt", "D) Sand"],
    answer: "C",
    explanation: "Salt dissolves; the others settle or float."
  },
  {
    id: 30132, section: "Environmental Studies",
    text: "A map shows a symbol of a cross on top of a building. It most likely stands for a",
    options: ["A) school", "B) hospital", "C) church", "D) post office"],
    answer: "C",
    explanation: "On maps, a church is usually shown by a cross symbol."
  },
  {
    id: 30133, section: "Environmental Studies",
    text: "Which is the main source of all water on Earth's land surface?",
    options: ["A) Tanks", "B) Taps", "C) Rain", "D) Wells"],
    answer: "C",
    explanation: "Rainwater fills rivers, lakes, wells and groundwater."
  },
  {
    id: 30134, section: "Environmental Studies",
    text: "The weaver bird is known for",
    options: ["A) building hanging nests woven from grass", "B) laying eggs in other birds' nests", "C) not building nests at all", "D) living in burrows"],
    answer: "A",
    explanation: "The weaver bird weaves an elaborate hanging nest."
  },
  {
    id: 30135, section: "Environmental Studies",
    text: "Which of the following is a protected area in Goa?",
    options: ["A) Gir National Park", "B) Kaziranga National Park", "C) Cotigao Wildlife Sanctuary", "D) Corbett National Park"],
    answer: "C",
    explanation: "Cotigao WLS is in Canacona taluka; the others are in other states."
  },
  {
    id: 30136, section: "Environmental Studies",
    text: "According to NCF 2005, EVS at the primary stage should mainly help children",
    options: ["A) learn science and history as separate subjects", "B) connect their learning to their natural, social and cultural environment", "C) memorise facts about distant places", "D) prepare for competitive exams"],
    answer: "B",
    explanation: "EVS links classroom learning with the child's surroundings."
  },
  {
    id: 30137, section: "Environmental Studies",
    text: "In Classes I and II, EVS concerns are",
    options: ["A) taught from a separate EVS textbook", "B) not addressed at all", "C) taught only through tests", "D) integrated with language and mathematics"],
    answer: "D",
    explanation: "There is no separate EVS book in Classes I–II; themes are woven into language and maths."
  },
  {
    id: 30138, section: "Environmental Studies",
    text: "A teacher asks children to note the shape of the Moon every night for a month and draw it. The main skill being developed is",
    options: ["A) memorisation", "B) copying", "C) handwriting", "D) observation and recording"],
    answer: "D",
    explanation: "Systematic observation and recording are key EVS process skills."
  },
  {
    id: 30139, section: "Environmental Studies",
    text: "Which is the best way to teach the theme \"water\" in Class 4?",
    options: ["A) A survey of how water is collected, used and wasted at home, followed by discussion", "B) Copying a chart from the textbook", "C) Reading the lesson aloud twice", "D) Writing definitions of water sources"],
    answer: "A",
    explanation: "A survey links the theme to children's own lives and develops many skills."
  },
  {
    id: 30140, section: "Environmental Studies",
    text: "Why is EVS taught as an integrated subject at the primary level?",
    options: ["A) Children see the world as a whole, not divided into subjects", "B) Science and social science are not important", "C) It is easier to set question papers", "D) It reduces the number of teachers needed"],
    answer: "A",
    explanation: "Integration matches how young children experience the world."
  },
  {
    id: 30141, section: "Environmental Studies",
    text: "A teacher organises a role play in which children act as a shopkeeper and customers. This helps most in understanding",
    options: ["A) the water cycle", "B) how people buy and sell and use money", "C) the parts of a plant", "D) the solar system"],
    answer: "B",
    explanation: "Role play brings real-life social situations into the classroom."
  },
  {
    id: 30142, section: "Environmental Studies",
    text: "Which question is open-ended?",
    options: ["A) Name two sources of water.", "B) How would your life change if there were no electricity for a week?", "C) How many legs does a spider have?", "D) What is the capital of Goa?"],
    answer: "B",
    explanation: "Open-ended questions have many possible answers and promote thinking."
  },
  {
    id: 30143, section: "Environmental Studies",
    text: "For assessing EVS, which of the following is NOT one of the suggested indicators?",
    options: ["A) Observation and recording", "B) Speed of copying notes", "C) Discussion and expression", "D) Concern for justice and equality"],
    answer: "B",
    explanation: "Copying speed is not an EVS learning indicator."
  },
  {
    id: 30144, section: "Environmental Studies",
    text: "A child from a fishing family says fish are caught at night with lights. The teacher should",
    options: ["A) correct the child because the book does not say so", "B) welcome the knowledge and use it in the lesson", "C) tell the child to stick to the textbook", "D) ignore the remark"],
    answer: "B",
    explanation: "Children's experiences are valuable learning resources in EVS."
  },
  {
    id: 30145, section: "Environmental Studies",
    text: "A visit to a nearby khazan field to see how farmers manage water is an example of",
    options: ["A) field trip / excursion", "B) dictation", "C) lecture method", "D) drill method"],
    answer: "A",
    explanation: "Learning by visiting the actual place is a field trip."
  },
  {
    id: 30146, section: "Environmental Studies",
    text: "Which material best helps Class 3 children understand the parts of a plant?",
    options: ["A) A video of space", "B) A paragraph in the textbook", "C) A map of India", "D) A real plant uprooted carefully with its roots"],
    answer: "D",
    explanation: "A real specimen is the most concrete material."
  },
  {
    id: 30147, section: "Environmental Studies",
    text: "Portfolios in EVS assessment contain",
    options: ["A) teacher's lesson plans", "B) only attendance records", "C) a collection of a child's work over time, such as drawings, projects and notes", "D) only marks of term tests"],
    answer: "C",
    explanation: "A portfolio shows a child's progress over time."
  },
  {
    id: 30148, section: "Environmental Studies",
    text: "Gender stereotypes in EVS lessons can be reduced by",
    options: ["A) showing both boys and girls doing all kinds of work and play", "B) showing only women cooking", "C) avoiding pictures of people", "D) showing only men as doctors"],
    answer: "A",
    explanation: "Balanced representation challenges stereotypes."
  },
  {
    id: 30149, section: "Environmental Studies",
    text: "A teacher sets up an experiment to see which objects float and sink and asks children to predict first. This develops",
    options: ["A) only reading skills", "B) handwriting", "C) rote learning", "D) the skill of predicting and testing ideas"],
    answer: "D",
    explanation: "Predicting and then testing is the basis of scientific enquiry."
  },
  {
    id: 30150, section: "Environmental Studies",
    text: "\"From known to unknown\" in teaching EVS means",
    options: ["A) teaching only known facts", "B) avoiding new topics", "C) starting with difficult ideas", "D) starting with the child's surroundings and moving to unfamiliar places and ideas"],
    answer: "D",
    explanation: "Begin with the familiar, then extend to the unfamiliar."
  }
];
