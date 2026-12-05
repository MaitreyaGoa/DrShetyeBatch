/* english-cbt2-data.js — "English in 10 Days" for GSSC CBT-II (Test of English Language & Comprehension, 20 marks).
   Original material written for ExcelBicholim.
   Question format: { q: "question", o: ["CORRECT", "wrong", "wrong", "wrong"], e: "explanation", p: "passageId" (optional) }
   The first option is always the correct one — options are shuffled when shown. */
var ENG10 = window.ENG10 = {
  exam: "GSSC CBT-II · Test of English Language & Comprehension · 20 marks (part of a 60-mark, 75-minute paper)",
  plan: "Study 2–3 hours a day: 1 hour notes → 45 min practice → 20 min timed test → 15 min revising mistakes. Days 7–8 link to Word Power lessons for extra vocabulary.",
  days: []
};

/* ───────────────────────────── DAY 1 ───────────────────────────── */
ENG10.days.push({
  id: 1, title: "Parts of Speech, Nouns, Articles & Determiners", tag: "Grammar foundation",
  goal: "Know what job each word does in a sentence, use a / an / the correctly, and choose between few, a few, little, a little, each, every and other determiners.",
  notes: [
    { h: "1. The eight parts of speech", html:
`<p>Every word in a sentence does a job. The same word can do different jobs in different sentences — so always ask <b>"what is this word doing here?"</b></p>
<table class="nt"><tr><th>Part of speech</th><th>Job</th><th>Examples</th></tr>
<tr><td>Noun</td><td>names a person, place, thing, idea</td><td>Ravi, Panaji, ferry, honesty</td></tr>
<tr><td>Pronoun</td><td>replaces a noun</td><td>he, they, it, who, myself</td></tr>
<tr><td>Verb</td><td>shows action or state</td><td>run, is, seem, has written</td></tr>
<tr><td>Adjective</td><td>describes a noun</td><td>tall, honest, three, Goan</td></tr>
<tr><td>Adverb</td><td>describes a verb, adjective or another adverb</td><td>quickly, very, never, here</td></tr>
<tr><td>Preposition</td><td>shows relation (place, time, direction)</td><td>in, on, at, under, since</td></tr>
<tr><td>Conjunction</td><td>joins words or clauses</td><td>and, but, because, although</td></tr>
<tr><td>Interjection</td><td>expresses sudden feeling</td><td>Oh! Alas! Hurray!</td></tr></table>
<p class="tip">💡 Same word, different jobs: <i>The <b>light</b> is on</i> (noun) · <i>Please <b>light</b> the lamp</i> (verb) · <i>This bag is <b>light</b></i> (adjective).</p>` },
    { h: "2. Nouns — the rules exams test", html:
`<ul>
<li><b>Uncountable nouns</b> have no plural and take a singular verb: <i>information, advice, furniture, luggage, baggage, equipment, machinery, scenery, poetry, news, mischief, jewellery, stationery</i>.<br/>✗ <i>He gave me many advices.</i> ✓ <i>He gave me a lot of advice / many pieces of advice.</i></li>
<li><b>Nouns that look singular but are always plural:</b> <i>people, police, cattle, poultry, clergy</i> → <i>The police <b>are</b> investigating.</i></li>
<li><b>Nouns always plural in form:</b> <i>scissors, trousers, spectacles, binoculars, pliers</i> → <i>My scissors <b>are</b> blunt</i> / <i>This pair of scissors <b>is</b> blunt.</i></li>
<li><b>Plural in form, singular in meaning:</b> <i>news, mathematics, physics, economics, politics</i> (as a subject) → <i>Mathematics <b>is</b> my favourite subject.</i></li>
<li><b>Collective nouns</b> (team, committee, jury, family, audience): singular verb when acting as one unit; plural when members act separately. <i>The committee <b>has</b> chosen a chairman. The committee <b>are</b> divided in their opinions.</i></li>
<li><b>Number + noun as an adjective stays singular:</b> <i>a five-<b>rupee</b> coin, a ten-<b>year</b>-old boy, a two-<b>day</b> holiday</i> (not rupees / years / days).</li>
</ul>` },
    { h: "3. Articles: a, an, the", html:
`<p><b>A / an</b> depends on the <b>sound</b>, not the letter.</p>
<table class="nt"><tr><th>an (vowel sound)</th><th>a (consonant sound)</th></tr>
<tr><td>an hour, an honest man, an heir</td><td>a horse, a hotel</td></tr>
<tr><td>an MLA, an SP, an FIR, an X-ray</td><td>a university, a European, a uniform</td></tr>
<tr><td>an umbrella, an orange</td><td>a one-way road, a one-rupee coin</td></tr></table>
<p><b>Use THE before:</b></p>
<ul><li>something already mentioned or known to both: <i>I bought a pen. <b>The</b> pen is blue.</i></li>
<li>unique things: <i>the sun, the earth, the sky, the Constitution</i></li>
<li>superlatives and ordinals: <i>the best, the tallest, the first, the last</i></li>
<li>rivers, seas, oceans, mountain ranges, groups of islands: <i>the Mandovi, the Arabian Sea, the Himalayas, the Andamans</i></li>
<li>newspapers, holy and famous books: <i>the Navhind Times, the Ramayana</i></li>
<li>musical instruments (when playing): <i>she plays <b>the</b> violin</i></li>
<li>adjective used as a group of people: <i>the rich, the poor, the blind</i></li>
<li>names of countries with "states / kingdom / republic": <i>the USA, the UK</i></li></ul>
<p><b>NO article before:</b></p>
<ul><li>names of people, cities, single mountains, lakes: <i>Mount Everest, Carambolim Lake</i></li>
<li>languages and subjects: <i>She speaks Konkani. He studies history.</i></li>
<li>meals and games: <i>We had lunch. They play football.</i></li>
<li>school, church, hospital, bed, prison <b>when used for their main purpose</b>: <i>He goes to school</i> (as a student) vs <i>His father went to <b>the</b> school</i> (to meet the teacher).</li>
<li>abstract and uncountable nouns used generally: <i>Honesty is the best policy.</i></li></ul>` },
    { h: "4. Determiners: few / a few / the few, little / a little / the little, and others", html:
`<table class="nt"><tr><th>Word</th><th>Used with</th><th>Meaning</th><th>Example</th></tr>
<tr><td>few</td><td>countable</td><td>almost none (negative)</td><td><i>Few students passed</i> — it was a bad result.</td></tr>
<tr><td>a few</td><td>countable</td><td>some (positive)</td><td><i>A few students passed</i> — at least some did.</td></tr>
<tr><td>the few</td><td>countable</td><td>all of the small number</td><td><i>The few books I had were stolen.</i></td></tr>
<tr><td>little / a little / the little</td><td>uncountable</td><td>same pattern for amount</td><td><i>There is little hope</i> / <i>a little milk</i> / <i>the little money I had</i></td></tr></table>
<ul><li><b>many</b> + countable (many books) · <b>much</b> + uncountable (much water)</li>
<li><b>each</b> = individually, for two or more; <b>every</b> = all, for three or more. Both take a singular verb: <i>Every student <b>has</b> a locker.</i></li>
<li><b>either / neither</b> = one of two; singular verb: <i>Neither of the answers <b>is</b> correct.</i></li>
<li><b>some</b> in positive sentences and polite offers; <b>any</b> in negatives and questions: <i>I don't have any money. Would you like some tea?</i></li>
<li><b>less</b> + uncountable (less sugar) · <b>fewer</b> + countable (fewer mistakes).</li></ul>` }
  ],
  practice: [
    { q: "Choose the correct article: He is ___ honest officer.", o: ["an", "a", "the", "no article"], e: "'Honest' begins with a vowel SOUND (the h is silent), so 'an'." },
    { q: "Choose the correct article: She studies at ___ university in Pune.", o: ["a", "an", "the", "no article"], e: "'University' begins with a 'yoo' (consonant) sound, so 'a'." },
    { q: "Choose the correct article: He was elected ___ MLA from Bicholim.", o: ["an", "a", "the", "no article"], e: "MLA is read 'em-el-ay' — it begins with a vowel sound, so 'an'." },
    { q: "Choose the correct article: ___ Mandovi flows past Panaji.", o: ["The", "A", "An", "no article"], e: "Names of rivers take 'the'." },
    { q: "Choose the correct option: Mount Everest is ___ highest peak in the world.", o: ["the", "a", "an", "no article"], e: "Superlatives (highest) take 'the'. Note: no article before 'Mount Everest' itself." },
    { q: "Find the correct sentence.", o: ["He gave me some useful advice.", "He gave me some useful advices.", "He gave me an useful advice.", "He gave me a useful advices."], e: "'Advice' is uncountable — no plural, no 'a/an'." },
    { q: "Choose the correct verb: The police ___ searching for the thief.", o: ["are", "is", "was", "has been"], e: "'Police' is always plural." },
    { q: "Choose the correct verb: Mathematics ___ my favourite subject.", o: ["is", "are", "were", "have been"], e: "Subjects like mathematics, physics, economics are singular in meaning." },
    { q: "Choose the correct option: She bought a ___ note.", o: ["five-hundred-rupee", "five-hundred-rupees", "five hundreds rupee", "five-hundreds-rupees"], e: "A number + noun used as an adjective stays singular: a five-hundred-rupee note." },
    { q: "Fill in: There is ___ milk left; buy some more.", o: ["little", "few", "a few", "many"], e: "Milk is uncountable, and 'buy more' shows almost none is left → 'little'." },
    { q: "Fill in: I have ___ friends in Margao, so I won't feel lonely there.", o: ["a few", "few", "little", "a little"], e: "Positive meaning (I won't feel lonely) with a countable noun → 'a few'." },
    { q: "Fill in: ___ of the two roads leads to the fort.", o: ["Either", "Every", "All", "Many"], e: "'Either' is used for one of TWO." },
    { q: "Choose the correct sentence.", o: ["Every student has submitted the form.", "Every students have submitted the form.", "Every student have submitted the form.", "Every students has submitted the form."], e: "'Every' takes a singular noun and a singular verb." },
    { q: "In 'Please light the lamp', the word 'light' is a —", o: ["verb", "noun", "adjective", "adverb"], e: "It shows an action (to light), so it is a verb here." },
    { q: "Choose the correct option: There were ___ mistakes in her second test.", o: ["fewer", "less", "little", "much"], e: "'Mistakes' is countable → 'fewer'. 'Less' is for uncountable nouns." }
  ],
  test: [
    { q: "Choose the correct article: It took ___ hour to reach Mapusa.", o: ["an", "a", "the", "no article"], e: "'Hour' has a silent h → vowel sound → 'an'." },
    { q: "Choose the correct article: She plays ___ guitar beautifully.", o: ["the", "a", "an", "no article"], e: "Musical instruments take 'the' when we talk about playing them." },
    { q: "Choose the correct sentence.", o: ["The furniture in this room is new.", "The furnitures in this room are new.", "The furniture in this room are new.", "A furniture in this room is new."], e: "'Furniture' is uncountable: no plural, singular verb." },
    { q: "Fill in: ___ rich should help the poor.", o: ["The", "A", "An", "no article"], e: "'The + adjective' refers to a whole group of people: the rich, the poor." },
    { q: "Choose the correct verb: The cattle ___ grazing in the field.", o: ["are", "is", "was", "has"], e: "'Cattle' is always plural." },
    { q: "Fill in: He has ___ patience; he gets angry quickly.", o: ["little", "a little", "few", "a few"], e: "Negative meaning + uncountable noun → 'little'." },
    { q: "Choose the correct sentence.", o: ["My spectacles are broken.", "My spectacles is broken.", "My spectacle are broken.", "My spectacle is broken."], e: "'Spectacles' (glasses) is always plural in form and takes a plural verb." },
    { q: "Choose the correct article: My father went to ___ hospital to visit a sick friend.", o: ["the", "a", "an", "no article"], e: "He went as a visitor, not as a patient, so we use 'the'." },
    { q: "Fill in: ___ of the answers is correct; both are wrong.", o: ["Neither", "Either", "Both", "All"], e: "'Both are wrong' → not one nor the other → 'Neither'." },
    { q: "In 'She runs very fast', the word 'very' is —", o: ["an adverb", "an adjective", "a preposition", "a conjunction"], e: "'Very' modifies another adverb (fast), so it is an adverb." }
  ]
});

/* ───────────────────────────── DAY 2 ───────────────────────────── */
ENG10.days.push({
  id: 2, title: "Tenses & Subject–Verb Agreement", tag: "Grammar core",
  goal: "Use all 12 tenses correctly, spot the classic tense errors, and make the verb agree with its subject every time.",
  notes: [
    { h: "1. The 12 tenses at a glance", html:
`<table class="nt"><tr><th>Tense</th><th>Structure</th><th>Example</th><th>Signal words</th></tr>
<tr><td>Simple present</td><td>V1 / V1+s</td><td>She <b>teaches</b> English.</td><td>always, daily, every day</td></tr>
<tr><td>Present continuous</td><td>is/am/are + V-ing</td><td>She <b>is teaching</b> now.</td><td>now, at present, look!</td></tr>
<tr><td>Present perfect</td><td>has/have + V3</td><td>She <b>has taught</b> for years.</td><td>just, already, yet, ever, since, for</td></tr>
<tr><td>Present perfect continuous</td><td>has/have been + V-ing</td><td>She <b>has been teaching</b> since 2019.</td><td>since, for (continuing)</td></tr>
<tr><td>Simple past</td><td>V2</td><td>She <b>taught</b> yesterday.</td><td>yesterday, ago, last year, in 2020</td></tr>
<tr><td>Past continuous</td><td>was/were + V-ing</td><td>She <b>was teaching</b> when I came.</td><td>when, while</td></tr>
<tr><td>Past perfect</td><td>had + V3</td><td>The bus <b>had left</b> before I arrived.</td><td>before, after, already (past)</td></tr>
<tr><td>Past perfect continuous</td><td>had been + V-ing</td><td>She <b>had been teaching</b> for ten years when she retired.</td><td>for, since (past)</td></tr>
<tr><td>Simple future</td><td>will + V1</td><td>She <b>will teach</b> tomorrow.</td><td>tomorrow, next week</td></tr>
<tr><td>Future continuous</td><td>will be + V-ing</td><td>She <b>will be teaching</b> at 10 a.m.</td><td>at this time tomorrow</td></tr>
<tr><td>Future perfect</td><td>will have + V3</td><td>She <b>will have finished</b> by March.</td><td>by (a future time)</td></tr>
<tr><td>Future perfect continuous</td><td>will have been + V-ing</td><td>By June she <b>will have been teaching</b> for 20 years.</td><td>by … for</td></tr></table>` },
    { h: "2. Classic tense errors (very common in exams)", html:
`<ul>
<li><b>Present perfect never goes with a past time word.</b> ✗ <i>I have met him yesterday.</i> ✓ <i>I met him yesterday.</i></li>
<li><b>Since</b> = point of time; <b>for</b> = period of time. <i>since Monday, since 2015 · for three days, for ten years.</i> With since/for use the perfect tense: ✗ <i>I am living here since 2020.</i> ✓ <i>I have been living here since 2020.</i></li>
<li><b>Two past actions</b>: the earlier one takes the past perfect. <i>The train <b>had left</b> before we <b>reached</b> the station.</i></li>
<li><b>No future tense after time/condition words</b> (when, if, unless, as soon as, before, after, until): ✗ <i>I will call you when I will reach.</i> ✓ <i>I will call you when I reach.</i></li>
<li><b>Stative verbs</b> (know, believe, understand, love, like, hate, want, belong, own, seem, contain) are not used in continuous forms. ✗ <i>I am knowing him.</i> ✓ <i>I know him.</i></li>
<li><b>It is time / It is high time + past tense:</b> <i>It is high time we <b>left</b>.</i></li>
<li><b>No sooner … than · Hardly / Scarcely … when</b> (past perfect + inverted order): <i>No sooner <b>had</b> he <b>arrived</b> than it started raining. Hardly <b>had</b> I <b>sat</b> down when the phone rang.</i></li>
<li><b>Conditionals:</b> Type 1 <i>If it <b>rains</b>, we <b>will</b> stay home.</i> · Type 2 <i>If I <b>were</b> rich, I <b>would</b> help.</i> · Type 3 <i>If you <b>had studied</b>, you <b>would have passed</b>.</i> (Never 'would' in the if-clause.)</li>
</ul>` },
    { h: "3. Subject–verb agreement: 12 rules", html:
`<ol>
<li>Singular subject → singular verb; plural subject → plural verb. <i>The boy <b>plays</b>. The boys <b>play</b>.</i></li>
<li><b>Each, every, either, neither, everyone, somebody, nobody, anyone</b> → singular. <i>Each of the girls <b>has</b> a book.</i></li>
<li><b>One of the + plural noun</b> → singular verb. <i>One of my friends <b>is</b> a doctor.</i></li>
<li><b>As well as, along with, together with, with, besides, in addition to</b> → verb agrees with the FIRST subject. <i>The captain, along with his players, <b>was</b> praised.</i></li>
<li><b>Either … or / neither … nor / not only … but also</b> → verb agrees with the NEAREST subject. <i>Neither the teacher nor the students <b>were</b> present. Neither the students nor the teacher <b>was</b> present.</i></li>
<li><b>A number of</b> (= many) → plural; <b>The number of</b> → singular. <i>A number of students <b>were</b> absent. The number of students <b>is</b> increasing.</i></li>
<li><b>Many a + singular noun</b> → singular verb. <i>Many a student <b>has</b> failed this paper.</i></li>
<li>Two subjects joined by <b>and</b> → plural, BUT if they refer to one person or idea → singular. <i>The secretary and treasurer <b>is</b> absent</i> (one person). <i>The secretary and the treasurer <b>are</b> absent</i> (two people). <i>Bread and butter <b>is</b> my breakfast.</i></li>
<li>Amount of money, time, distance or weight as one unit → singular. <i>Ten kilometres <b>is</b> a long walk. Five thousand rupees <b>is</b> a big sum.</i></li>
<li><b>Who / which / that</b> take the verb of the noun they refer to. <i>He is one of those players who <b>are</b> always on time.</i></li>
<li><b>There is / There are</b> agrees with the noun after it. <i>There <b>are</b> many reasons. There <b>is</b> a reason.</i></li>
<li>Titles of books/films and names of countries → singular. <i>'Great Expectations' <b>is</b> a novel. The United States <b>is</b> large.</i></li>
</ol>` }
  ],
  practice: [
    { q: "Choose the correct option: I ___ him at the market yesterday.", o: ["met", "have met", "had met", "have been meeting"], e: "'Yesterday' is a finished past time → simple past. Present perfect cannot take a past time word." },
    { q: "Choose the correct option: She ___ in Margao since 2018.", o: ["has been living", "is living", "lives", "lived"], e: "'Since 2018' with an action continuing to now → present perfect continuous." },
    { q: "Choose the correct option: I will phone you as soon as I ___ home.", o: ["reach", "will reach", "reached", "would reach"], e: "No future tense after time words like 'as soon as'; use simple present." },
    { q: "Choose the correct option: The film ___ before we reached the theatre.", o: ["had started", "started", "has started", "was starting"], e: "The earlier of two past actions takes the past perfect." },
    { q: "Choose the correct option: It is high time we ___ for the station.", o: ["left", "leave", "will leave", "have left"], e: "'It is high time' is followed by the simple past." },
    { q: "Choose the correct option: No sooner had he entered the room ___ the lights went off.", o: ["than", "when", "then", "that"], e: "'No sooner' always pairs with 'than'." },
    { q: "Choose the correct option: If I ___ you, I would accept the offer.", o: ["were", "was", "am", "had been"], e: "Type-2 imaginary condition uses 'were' for all persons." },
    { q: "Choose the correct option: If you had left earlier, you ___ the bus.", o: ["would have caught", "would catch", "will catch", "had caught"], e: "Type-3 (past unreal): if + had + V3 → would have + V3." },
    { q: "Choose the correct verb: Each of the players ___ given a medal.", o: ["was", "were", "are", "have been"], e: "'Each' takes a singular verb." },
    { q: "Choose the correct verb: The teacher, along with her students, ___ visiting the museum.", o: ["is", "are", "were", "have been"], e: "With 'along with', the verb agrees with the first subject ('the teacher')." },
    { q: "Choose the correct verb: Neither the manager nor the clerks ___ present.", o: ["were", "was", "is", "has been"], e: "With 'neither … nor', the verb agrees with the nearest subject ('clerks')." },
    { q: "Choose the correct verb: The number of tourists ___ increasing every year.", o: ["is", "are", "were", "have been"], e: "'The number of' is singular. ('A number of' would be plural.)" },
    { q: "Choose the correct verb: Many a student ___ made this mistake.", o: ["has", "have", "are", "were"], e: "'Many a' is followed by a singular noun and a singular verb." },
    { q: "Choose the correct verb: Ten kilometres ___ too far to walk in this heat.", o: ["is", "are", "were", "have been"], e: "A distance taken as one unit takes a singular verb." },
    { q: "Find the correct sentence.", o: ["I know the answer.", "I am knowing the answer.", "I am know the answer.", "I knowing the answer."], e: "'Know' is a stative verb — not used in the continuous form." }
  ],
  test: [
    { q: "Choose the correct option: He ___ the novel by next Sunday.", o: ["will have finished", "will finish", "finishes", "has finished"], e: "'By next Sunday' (a future deadline) → future perfect." },
    { q: "Choose the correct option: When I reached the stop, the bus ___.", o: ["had already left", "already left", "has already left", "leaves already"], e: "The bus left first → past perfect." },
    { q: "Choose the correct option: Hardly had we started the match ___ it began to rain.", o: ["when", "than", "then", "that"], e: "'Hardly / scarcely' pairs with 'when'." },
    { q: "Choose the correct verb: One of my cousins ___ in the navy.", o: ["is", "are", "were", "have been"], e: "'One of + plural noun' takes a singular verb." },
    { q: "Choose the correct verb: A number of students ___ absent today.", o: ["are", "is", "was", "has been"], e: "'A number of' means many → plural verb." },
    { q: "Choose the correct verb: Bread and butter ___ his usual breakfast.", o: ["is", "are", "were", "have been"], e: "'Bread and butter' is one dish (one idea) → singular." },
    { q: "Choose the correct option: She ___ for this company for ten years when she resigned.", o: ["had been working", "has been working", "was working", "is working"], e: "An action continuing up to a point in the past → past perfect continuous." },
    { q: "Choose the correct option: Look! The children ___ in the rain.", o: ["are dancing", "dance", "danced", "have danced"], e: "'Look!' signals an action happening now → present continuous." },
    { q: "Choose the correct verb: Either the principal or the teachers ___ to sign the form.", o: ["have", "has", "is", "was"], e: "With 'either … or', agree with the nearest subject ('teachers', plural)." },
    { q: "Find the INCORRECT sentence.", o: ["I have seen that film last week.", "I saw that film last week.", "I have seen that film twice.", "I had seen that film before you told me."], e: "Present perfect cannot be used with a finished past time like 'last week'." }
  ]
});

/* ───────────────────────────── DAY 3 ───────────────────────────── */
ENG10.days.push({
  id: 3, title: "Prepositions & Conjunctions", tag: "Grammar core",
  goal: "Choose the right preposition for time, place and fixed expressions, and use conjunction pairs correctly.",
  notes: [
    { h: "1. Prepositions of time", html:
`<table class="nt"><tr><th>Preposition</th><th>Use</th><th>Examples</th></tr>
<tr><td>at</td><td>exact time, festivals as a period, night</td><td>at 6 p.m., at noon, at night, at Diwali</td></tr>
<tr><td>on</td><td>days and dates</td><td>on Monday, on 19 December, on my birthday</td></tr>
<tr><td>in</td><td>months, years, seasons, parts of the day</td><td>in June, in 1961, in the monsoon, in the morning</td></tr>
<tr><td>since</td><td>point of time (with perfect tense)</td><td>since 2015, since morning</td></tr>
<tr><td>for</td><td>length of time</td><td>for two hours, for ten years</td></tr>
<tr><td>by</td><td>not later than</td><td>Submit it by Friday.</td></tr>
<tr><td>until / till</td><td>up to that time</td><td>Wait until 5 p.m.</td></tr>
<tr><td>during</td><td>within a period</td><td>during the vacation</td></tr>
<tr><td>within</td><td>before the end of</td><td>within a week</td></tr></table>` },
    { h: "2. Prepositions of place and movement", html:
`<ul>
<li><b>at</b> a point (at the bus stop, at the door) · <b>in</b> an enclosed space or a city/country (in the room, in Goa) · <b>on</b> a surface (on the table, on the wall).</li>
<li><b>in</b> = position; <b>into</b> = movement inside: <i>He jumped <b>into</b> the river. He is swimming <b>in</b> the river.</i></li>
<li><b>between</b> two; <b>among</b> more than two: <i>Divide it between the two brothers / among the five friends.</i></li>
<li><b>beside</b> = next to; <b>besides</b> = in addition to: <i>Sit beside me. Besides English, she knows Konkani.</i></li>
<li><b>above / over</b> (higher) · <b>below / under</b> (lower) · <b>across</b> (from one side to the other) · <b>along</b> (following the length) · <b>through</b> (inside, from one end to the other).</li>
</ul>` },
    { h: "3. Fixed prepositions — learn as one unit", html:
`<table class="nt"><tr><th>Word + preposition</th><th>Example</th></tr>
<tr><td>afraid <b>of</b>, aware <b>of</b>, capable <b>of</b>, fond <b>of</b>, proud <b>of</b>, guilty <b>of</b></td><td>He is fond <b>of</b> music.</td></tr>
<tr><td>accuse <b>of</b> · charge <b>with</b></td><td>He was accused <b>of</b> theft / charged <b>with</b> theft.</td></tr>
<tr><td>angry <b>with</b> a person · angry <b>at</b> a thing</td><td>angry with his son, angry at the delay</td></tr>
<tr><td>agree <b>with</b> a person · agree <b>to</b> a proposal</td><td>I agree with you. He agreed to the plan.</td></tr>
<tr><td>congratulate <b>on</b> · depend / rely / insist <b>on</b></td><td>I congratulate you <b>on</b> your success.</td></tr>
<tr><td>comply <b>with</b> · abide <b>by</b> · consist <b>of</b></td><td>You must comply <b>with</b> the rules.</td></tr>
<tr><td>differ <b>from</b> · different <b>from</b> · prevent / refrain / abstain <b>from</b></td><td>Refrain <b>from</b> smoking.</td></tr>
<tr><td>interested <b>in</b> · good <b>at</b> · married <b>to</b> · similar <b>to</b> · addicted <b>to</b></td><td>She is good <b>at</b> maths.</td></tr>
<tr><td>prefer A <b>to</b> B · superior / inferior / senior / junior <b>to</b></td><td>He is senior <b>to</b> me (never 'than').</td></tr>
<tr><td>responsible <b>for</b> · famous <b>for</b> · apologise <b>for</b> something, <b>to</b> someone</td><td>Goa is famous <b>for</b> its beaches.</td></tr>
<tr><td>independent <b>of</b> · dependent <b>on</b></td><td>She is independent <b>of</b> her parents.</td></tr>
<tr><td>No preposition after: <b>discuss, enter, reach, resemble, attack, order, request</b></td><td>✗ discuss about ✓ discuss the plan · ✗ reach at ✓ reach Panaji</td></tr></table>` },
    { h: "4. Conjunctions and correlative pairs", html:
`<ul>
<li><b>Pairs that must go together:</b> both … and · either … or · neither … nor · not only … but also · whether … or · no sooner … than · hardly/scarcely … when · so … that · such … that · such … as · though/although … yet (or nothing; <b>never "but"</b>).</li>
<li>✗ <i>Although he was ill, but he came.</i> ✓ <i>Although he was ill, he came.</i> / <i>He was ill, but he came.</i></li>
<li><b>Lest</b> is followed by <b>should</b> (never "not"): <i>Work hard lest you <b>should</b> fail.</i></li>
<li><b>Unless</b> = if not; <b>until</b> = up to the time. Don't add "not" after them: ✗ <i>Unless you do not work hard…</i> ✓ <i>Unless you work hard, you will fail.</i></li>
<li><b>Because</b> gives the direct reason; don't write "the reason is because" — write "the reason is that".</li>
<li><b>Parallel structure</b> after pairs: <i>She is not only intelligent but also hard-working</i> (adjective / adjective).</li>
</ul>` }
  ],
  practice: [
    { q: "Fill in: The meeting will start ___ 10 a.m.", o: ["at", "on", "in", "by"], e: "Exact clock time → 'at'." },
    { q: "Fill in: Goa was liberated ___ 19 December 1961.", o: ["on", "in", "at", "by"], e: "Specific date → 'on'." },
    { q: "Fill in: I have been waiting ___ two hours.", o: ["for", "since", "from", "by"], e: "A length of time → 'for'." },
    { q: "Fill in: He has lived in Ponda ___ 2015.", o: ["since", "for", "from", "in"], e: "A starting point of time with present perfect → 'since'." },
    { q: "Fill in: The boy jumped ___ the pond.", o: ["into", "in", "on", "at"], e: "Movement to the inside → 'into'." },
    { q: "Fill in: Distribute the sweets ___ all the children in the class.", o: ["among", "between", "within", "besides"], e: "More than two people → 'among'." },
    { q: "Fill in: ___ cricket, he also plays football.", o: ["Besides", "Beside", "Except", "Among"], e: "'Besides' means 'in addition to'." },
    { q: "Fill in: The officer was accused ___ taking a bribe.", o: ["of", "with", "for", "about"], e: "Fixed expression: accuse someone OF something." },
    { q: "Fill in: You must comply ___ the rules of the hostel.", o: ["with", "to", "by", "for"], e: "Fixed expression: comply WITH." },
    { q: "Fill in: She is senior ___ me in the department.", o: ["to", "than", "from", "over"], e: "Senior, junior, superior, inferior take 'to', never 'than'." },
    { q: "Find the correct sentence.", o: ["We discussed the problem.", "We discussed about the problem.", "We discussed on the problem.", "We discussed over the problem."], e: "'Discuss' takes a direct object — no preposition." },
    { q: "Find the correct sentence.", o: ["Although it was raining, the match continued.", "Although it was raining, but the match continued.", "Although it was raining, yet but the match continued.", "Although it was raining, so the match continued."], e: "'Although' is never paired with 'but'." },
    { q: "Fill in: Walk carefully lest you ___ slip.", o: ["should", "will", "not", "may not"], e: "'Lest' is followed by 'should'." },
    { q: "Fill in: She is not only clever ___ hard-working.", o: ["but also", "and also", "as well", "or also"], e: "The pair is 'not only … but also'." },
    { q: "Fill in: I congratulate you ___ your selection.", o: ["on", "for", "at", "with"], e: "Fixed expression: congratulate someone ON something." }
  ],
  test: [
    { q: "Fill in: The shops remain closed ___ Sundays.", o: ["on", "in", "at", "by"], e: "Days → 'on'." },
    { q: "Fill in: Please submit the form ___ Friday; no forms will be accepted after that.", o: ["by", "until", "since", "from"], e: "'By' = not later than." },
    { q: "Fill in: She is very good ___ drawing.", o: ["at", "in", "on", "for"], e: "Fixed expression: good AT." },
    { q: "Fill in: He prefers tea ___ coffee.", o: ["to", "than", "over", "from"], e: "Prefer A TO B." },
    { q: "Fill in: The two brothers divided the land ___ themselves.", o: ["between", "among", "within", "amongst"], e: "Two people → 'between'." },
    { q: "Find the correct sentence.", o: ["We reached Panaji at noon.", "We reached at Panaji at noon.", "We reached to Panaji at noon.", "We reached in Panaji at noon."], e: "'Reach' takes a direct object; no preposition." },
    { q: "Fill in: Unless you ___, you will miss the bus.", o: ["hurry", "do not hurry", "will hurry", "not hurry"], e: "'Unless' already means 'if not'; don't add another 'not'." },
    { q: "Fill in: Neither the coach ___ the captain was satisfied.", o: ["nor", "or", "and", "but"], e: "'Neither' pairs with 'nor'." },
    { q: "Fill in: She was so tired ___ she fell asleep at once.", o: ["that", "as", "than", "so"], e: "The pair is 'so … that'." },
    { q: "Fill in: He is angry ___ his younger brother.", o: ["with", "at", "on", "for"], e: "Angry WITH a person; angry AT a thing." }
  ]
});

/* ───────────────────────────── DAY 4 ───────────────────────────── */
ENG10.days.push({
  id: 4, title: "Active & Passive Voice", tag: "Transformation",
  goal: "Change any sentence between active and passive voice — all tenses, modals, questions and commands.",
  notes: [
    { h: "1. The basic rule", html:
`<p><b>Active:</b> the subject does the action. <i>The police <b>caught</b> the thief.</i><br/><b>Passive:</b> the subject receives the action. <i>The thief <b>was caught</b> by the police.</i></p>
<ol><li>Object of the active sentence becomes the subject.</li>
<li>Verb becomes: <b>form of 'be' (in the same tense) + V3 (past participle)</b>.</li>
<li>Subject becomes the agent with <b>by</b> (can be dropped when unknown or obvious: by someone, by people, by them).</li>
<li>Pronouns change case: I→me, we→us, he→him, she→her, they→them (and the reverse).</li></ol>
<p class="tip">💡 Only <b>transitive verbs</b> (verbs with an object) can be made passive. <i>He sleeps</i>, <i>She arrived</i> have no passive.</p>` },
    { h: "2. Tense-by-tense table", html:
`<table class="nt"><tr><th>Tense</th><th>Active</th><th>Passive</th></tr>
<tr><td>Simple present</td><td>She writes a letter.</td><td>A letter <b>is written</b> by her.</td></tr>
<tr><td>Present continuous</td><td>She is writing a letter.</td><td>A letter <b>is being written</b> by her.</td></tr>
<tr><td>Present perfect</td><td>She has written a letter.</td><td>A letter <b>has been written</b> by her.</td></tr>
<tr><td>Simple past</td><td>She wrote a letter.</td><td>A letter <b>was written</b> by her.</td></tr>
<tr><td>Past continuous</td><td>She was writing a letter.</td><td>A letter <b>was being written</b> by her.</td></tr>
<tr><td>Past perfect</td><td>She had written a letter.</td><td>A letter <b>had been written</b> by her.</td></tr>
<tr><td>Simple future</td><td>She will write a letter.</td><td>A letter <b>will be written</b> by her.</td></tr>
<tr><td>Future perfect</td><td>She will have written a letter.</td><td>A letter <b>will have been written</b> by her.</td></tr>
<tr><td>Modals</td><td>She can / must / should write a letter.</td><td>A letter <b>can / must / should be written</b> by her.</td></tr></table>
<p class="tip">💡 Perfect continuous tenses (has been writing, had been writing) and future continuous are normally <b>not</b> changed into passive in exams.</p>` },
    { h: "3. Special patterns", html:
`<ul>
<li><b>Commands (imperative):</b> <i>Open the door.</i> → <i>Let the door <b>be opened</b>.</i> · Polite requests → <i>You are requested to…</i>: <i>Please help me.</i> → <i>You are requested to help me.</i></li>
<li><b>Negative commands:</b> <i>Don't touch the wire.</i> → <i>Let the wire <b>not be touched</b>.</i></li>
<li><b>Yes/No questions:</b> <i>Did she write the letter?</i> → <i>Was the letter written by her?</i> · <i>Has he finished the work?</i> → <i>Has the work been finished by him?</i></li>
<li><b>Wh- questions:</b> <i>Who wrote this?</i> → <i><b>By whom</b> was this written?</i> · <i>Why did he call you?</i> → <i>Why were you called by him?</i></li>
<li><b>Two objects:</b> <i>The teacher gave me a book.</i> → <i>I was given a book by the teacher.</i> / <i>A book was given to me by the teacher.</i></li>
<li><b>"People say that…":</b> <i>People say that he is honest.</i> → <i><b>It is said</b> that he is honest.</i> / <i>He <b>is said to be</b> honest.</i></li>
<li><b>Prepositions other than "by":</b> known <b>to</b>, pleased <b>with</b>, satisfied <b>with</b>, surprised <b>at</b>, interested <b>in</b>, filled <b>with</b>, covered <b>with</b>. <i>Everybody knows him.</i> → <i>He is known <b>to</b> everybody.</i></li>
<li><b>Phrasal verbs keep their particle:</b> <i>They looked after the child.</i> → <i>The child was looked after by them.</i></li>
</ul>` }
  ],
  practice: [
    { q: "Change to passive: The farmer grows paddy.", o: ["Paddy is grown by the farmer.", "Paddy was grown by the farmer.", "Paddy is being grown by the farmer.", "Paddy has grown by the farmer."], e: "Simple present → is/are + V3." },
    { q: "Change to passive: She is cooking dinner.", o: ["Dinner is being cooked by her.", "Dinner is cooked by her.", "Dinner was being cooked by her.", "Dinner has been cooked by her."], e: "Present continuous → is/are being + V3." },
    { q: "Change to passive: They have repaired the road.", o: ["The road has been repaired by them.", "The road had been repaired by them.", "The road is repaired by them.", "The road has repaired by them."], e: "Present perfect → has/have been + V3." },
    { q: "Change to passive: The police arrested the smugglers.", o: ["The smugglers were arrested by the police.", "The smugglers are arrested by the police.", "The smugglers had been arrested by the police.", "The smugglers were being arrested by the police."], e: "Simple past → was/were + V3; plural subject 'smugglers' → 'were'." },
    { q: "Change to passive: He will finish the work tomorrow.", o: ["The work will be finished by him tomorrow.", "The work will finished by him tomorrow.", "The work would be finished by him tomorrow.", "The work will have finished by him tomorrow."], e: "Simple future → will be + V3." },
    { q: "Change to passive: You must obey the rules.", o: ["The rules must be obeyed by you.", "The rules must obeyed by you.", "The rules must have been obeyed by you.", "The rules are obeyed by you."], e: "Modal → modal + be + V3." },
    { q: "Change to passive: Shut the window.", o: ["Let the window be shut.", "The window is shut.", "Let the window shut.", "The window was shut by you."], e: "Command → Let + object + be + V3." },
    { q: "Change to passive: Who broke the glass?", o: ["By whom was the glass broken?", "Who was broken the glass by?", "By whom the glass was broken?", "Who has broken the glass?"], e: "'Who' → 'By whom' + question order (was the glass broken)." },
    { q: "Change to passive: Did he post the letter?", o: ["Was the letter posted by him?", "Did the letter posted by him?", "Was the letter post by him?", "Has the letter been posted by him?"], e: "Past simple question → Was/Were + subject + V3." },
    { q: "Change to passive: Everybody knows the minister.", o: ["The minister is known to everybody.", "The minister is known by everybody.", "The minister was known to everybody.", "The minister knows everybody."], e: "'Know' takes 'to' in the passive: known to." },
    { q: "Change to active: The song was sung by the children.", o: ["The children sang the song.", "The children sing the song.", "The children have sung the song.", "The children were singing the song."], e: "was + V3 → simple past active (sang)." },
    { q: "Change to passive: People say that he is a good teacher.", o: ["It is said that he is a good teacher.", "It was said that he is a good teacher.", "He is said that he is a good teacher.", "It is say that he is a good teacher."], e: "'People say that…' → 'It is said that…'." },
    { q: "Change to passive: Please lend me your pen.", o: ["You are requested to lend me your pen.", "Let your pen be lent to me please.", "Your pen is lent to me.", "Please your pen be lent."], e: "Polite request → 'You are requested to…'." },
    { q: "Which sentence CANNOT be changed into the passive voice?", o: ["The baby sleeps peacefully.", "The baby drank the milk.", "The dog bit the postman.", "She opened the gate."], e: "'Sleep' is intransitive — it has no object, so it has no passive." },
    { q: "Change to passive: The nurse looked after the patient.", o: ["The patient was looked after by the nurse.", "The patient was looked by the nurse.", "The patient was after looked by the nurse.", "The patient looked after the nurse."], e: "Phrasal verbs keep their particle: looked after." }
  ],
  test: [
    { q: "Change to passive: The students are planting trees.", o: ["Trees are being planted by the students.", "Trees are planted by the students.", "Trees were being planted by the students.", "Trees have been planted by the students."], e: "Present continuous → are being + V3." },
    { q: "Change to passive: She had already paid the bill.", o: ["The bill had already been paid by her.", "The bill has already been paid by her.", "The bill was already paid by her.", "The bill had already paid by her."], e: "Past perfect → had been + V3." },
    { q: "Change to passive: The committee will announce the results.", o: ["The results will be announced by the committee.", "The results would be announced by the committee.", "The results will announced by the committee.", "The results are announced by the committee."], e: "Will + be + V3." },
    { q: "Change to passive: Don't waste water.", o: ["Let water not be wasted.", "Water is not wasted.", "Let not water wasted.", "Water should not wasted."], e: "Negative command → Let + object + not be + V3." },
    { q: "Change to passive: Why did she scold the boy?", o: ["Why was the boy scolded by her?", "Why the boy was scolded by her?", "Why did the boy scolded by her?", "Why was she scolded by the boy?"], e: "Wh-word + was/were + subject + V3." },
    { q: "Change to passive: The teacher gave him a prize.", o: ["He was given a prize by the teacher.", "He is given a prize by the teacher.", "He was give a prize by the teacher.", "A prize gave him by the teacher."], e: "Two objects: either can be the subject; 'He was given a prize' is correct." },
    { q: "Change to active: The letter has been signed by the manager.", o: ["The manager has signed the letter.", "The manager signed the letter.", "The manager had signed the letter.", "The manager is signing the letter."], e: "has been + V3 → has + V3 (present perfect active)." },
    { q: "Change to passive: We can solve this problem easily.", o: ["This problem can be solved easily.", "This problem could be solved easily.", "This problem can solved easily.", "This problem can be solve easily."], e: "can + be + V3. 'By us' can be dropped." },
    { q: "Change to passive: The news surprised me.", o: ["I was surprised at the news.", "I was surprised by me.", "I am surprised at the news.", "The news was surprised by me."], e: "'Surprised' commonly takes 'at' in the passive." },
    { q: "Change to passive: Somebody has stolen my bicycle.", o: ["My bicycle has been stolen.", "My bicycle has stolen.", "My bicycle had been stolen by somebody.", "My bicycle was stolen by somebody has."], e: "Present perfect → has been + V3; the unknown agent 'somebody' is dropped." }
  ]
});

/* ───────────────────────────── DAY 5 ───────────────────────────── */
ENG10.days.push({
  id: 5, title: "Direct & Indirect Speech (Narration)", tag: "Transformation",
  goal: "Report statements, questions, commands and exclamations correctly — with the right tense, pronouns and time words.",
  notes: [
    { h: "1. Reporting verb and connector", html:
`<table class="nt"><tr><th>Type of sentence</th><th>Reporting verb</th><th>Connector</th></tr>
<tr><td>Statement</td><td>said / said to → <b>told</b></td><td>that</td></tr>
<tr><td>Yes/No question</td><td>asked, enquired</td><td>if / whether</td></tr>
<tr><td>Wh- question</td><td>asked, enquired</td><td>the wh-word itself</td></tr>
<tr><td>Command / request</td><td>ordered, told, requested, advised, begged</td><td>to + V1 (not to + V1)</td></tr>
<tr><td>Exclamation / wish</td><td>exclaimed (with joy / sorrow / surprise), wished, prayed</td><td>that</td></tr>
<tr><td>Suggestion with "Let's"</td><td>suggested, proposed</td><td>that we should + V1</td></tr></table>
<p class="tip">💡 In reported questions the sentence becomes a statement: no question mark, subject before verb. ✗ <i>He asked where was I going.</i> ✓ <i>He asked where I was going.</i></p>` },
    { h: "2. Tense changes (when the reporting verb is in the past)", html:
`<table class="nt"><tr><th>Direct</th><th>Indirect</th></tr>
<tr><td>simple present: "I <b>am</b> tired."</td><td>simple past: he said that he <b>was</b> tired</td></tr>
<tr><td>present continuous: "I <b>am going</b>."</td><td>past continuous: <b>was going</b></td></tr>
<tr><td>present perfect: "I <b>have finished</b>."</td><td>past perfect: <b>had finished</b></td></tr>
<tr><td>simple past: "I <b>saw</b> him."</td><td>past perfect: <b>had seen</b></td></tr>
<tr><td>will / can / may / shall</td><td>would / could / might / should</td></tr>
<tr><td>must (obligation)</td><td>had to</td></tr></table>
<p><b>No tense change when:</b> (1) the reporting verb is in the present or future (<i>He says that he is tired</i>), (2) the reported speech is a universal truth, scientific fact or habitual action (<i>The teacher said that the earth <b>revolves</b> round the sun</i>).</p>` },
    { h: "3. Pronouns and time/place words", html:
`<p><b>SON rule for pronouns:</b> 1st person changes according to the <b>S</b>ubject of the reporting verb; 2nd person according to the <b>O</b>bject; 3rd person — <b>N</b>o change.</p>
<p><i>Ravi said to me, "<b>I</b> will help <b>you</b>."</i> → <i>Ravi told me that <b>he</b> would help <b>me</b>.</i></p>
<table class="nt"><tr><th>Direct</th><th>Indirect</th><th>Direct</th><th>Indirect</th></tr>
<tr><td>now</td><td>then</td><td>today</td><td>that day</td></tr>
<tr><td>tonight</td><td>that night</td><td>tomorrow</td><td>the next day / the following day</td></tr>
<tr><td>yesterday</td><td>the previous day / the day before</td><td>last week</td><td>the previous week</td></tr>
<tr><td>next week</td><td>the following week</td><td>ago</td><td>before</td></tr>
<tr><td>this / these</td><td>that / those</td><td>here</td><td>there</td></tr></table>` },
    { h: "4. Worked examples", html:
`<ul>
<li><i>She said, "I am writing a letter."</i> → She said that she <b>was writing</b> a letter.</li>
<li><i>He said to me, "Did you see the match yesterday?"</i> → He asked me <b>if I had seen</b> the match <b>the previous day</b>.</li>
<li><i>The teacher said to us, "Where do you live?"</i> → The teacher asked us <b>where we lived</b>.</li>
<li><i>The officer said to the constable, "Close the gate."</i> → The officer <b>ordered</b> the constable <b>to close</b> the gate.</li>
<li><i>Mother said to me, "Don't play in the rain."</i> → Mother <b>told me not to play</b> in the rain.</li>
<li><i>He said, "What a beautiful sunset!"</i> → He <b>exclaimed</b> that it was a very beautiful sunset.</li>
<li><i>She said, "Let's go for a walk."</i> → She <b>suggested that we should go</b> for a walk.</li>
<li><i>He said, "May God bless you!"</i> → He <b>prayed that God might bless me</b>.</li>
</ul>` }
  ],
  practice: [
    { q: "Change to indirect speech: He said, \"I am busy.\"", o: ["He said that he was busy.", "He said that he is busy.", "He said that I was busy.", "He told that he was busy."], e: "Present → past; 'I' → 'he' (subject); 'said' without an object stays 'said'." },
    { q: "Change to indirect speech: She said to me, \"I will meet you tomorrow.\"", o: ["She told me that she would meet me the next day.", "She told me that she will meet me tomorrow.", "She said me that she would meet me the next day.", "She told me that I would meet her the next day."], e: "said to → told; will → would; you → me; tomorrow → the next day." },
    { q: "Change to indirect speech: Ravi said, \"I have finished my homework.\"", o: ["Ravi said that he had finished his homework.", "Ravi said that he has finished his homework.", "Ravi said that he finished my homework.", "Ravi told that he had finished his homework."], e: "Present perfect → past perfect; I/my → he/his." },
    { q: "Change to indirect speech: He said to me, \"Are you coming?\"", o: ["He asked me if I was coming.", "He asked me if I am coming.", "He asked me was I coming.", "He told me if I was coming."], e: "Yes/No question → asked + if/whether + statement order + tense backshift." },
    { q: "Change to indirect speech: The man said to the boy, \"Where do you live?\"", o: ["The man asked the boy where he lived.", "The man asked the boy where did he live.", "The man asked the boy where he lives.", "The man told the boy where he lived."], e: "Wh-question: keep 'where', use statement order, backshift tense." },
    { q: "Change to indirect speech: The teacher said, \"The sun rises in the east.\"", o: ["The teacher said that the sun rises in the east.", "The teacher said that the sun rose in the east.", "The teacher said that the sun had risen in the east.", "The teacher told that the sun rises in the east."], e: "Universal truth — no change of tense." },
    { q: "Change to indirect speech: The captain said to the soldiers, \"March forward.\"", o: ["The captain ordered the soldiers to march forward.", "The captain ordered the soldiers that march forward.", "The captain said the soldiers to march forward.", "The captain ordered to the soldiers march forward."], e: "Command → ordered + object + to + V1." },
    { q: "Change to indirect speech: Mother said to him, \"Don't waste your time.\"", o: ["Mother told him not to waste his time.", "Mother told him to not waste your time.", "Mother told him don't waste his time.", "Mother said him not to waste his time."], e: "Negative command → told + object + not to + V1; your → his." },
    { q: "Change to indirect speech: She said, \"Let's start early.\"", o: ["She suggested that we should start early.", "She suggested to start early.", "She said let us start early.", "She ordered that we start early."], e: "'Let's' → suggested that we should + V1." },
    { q: "Change to indirect speech: He said, \"What a lovely garden!\"", o: ["He exclaimed that it was a very lovely garden.", "He exclaimed what a lovely garden it is.", "He said what a lovely garden.", "He asked that it was a lovely garden."], e: "Exclamation → exclaimed that + it was a very …" },
    { q: "Change to indirect speech: She said, \"I bought this saree yesterday.\"", o: ["She said that she had bought that saree the previous day.", "She said that she bought this saree yesterday.", "She said that she had bought this saree yesterday.", "She said that she has bought that saree the previous day."], e: "Past → past perfect; this → that; yesterday → the previous day." },
    { q: "Change to indirect speech: He says, \"I am going to Panaji.\"", o: ["He says that he is going to Panaji.", "He says that he was going to Panaji.", "He said that he was going to Panaji.", "He says that I am going to Panaji."], e: "Reporting verb in the present ('says') → no tense change." },
    { q: "Change to direct speech: He told me that he would help me.", o: ["He said to me, \"I will help you.\"", "He said to me, \"He will help me.\"", "He said, \"I would help you.\"", "He said to me, \"I would help me.\""], e: "Reverse the changes: would → will; he → I; me → you." },
    { q: "Change to indirect speech: The beggar said to the lady, \"Please give me some food.\"", o: ["The beggar requested the lady to give him some food.", "The beggar ordered the lady to give him some food.", "The beggar requested the lady to give me some food.", "The beggar said the lady please give him some food."], e: "Polite request → requested + to + V1; me → him." },
    { q: "Change to indirect speech: He said to me, \"Can you swim?\"", o: ["He asked me if I could swim.", "He asked me if I can swim.", "He asked me could I swim.", "He told me if I could swim."], e: "can → could; question → asked if + statement order." }
  ],
  test: [
    { q: "Change to indirect speech: She said, \"I am reading a novel.\"", o: ["She said that she was reading a novel.", "She said that she is reading a novel.", "She said that she had read a novel.", "She told that she was reading a novel."], e: "Present continuous → past continuous." },
    { q: "Change to indirect speech: The coach said to the players, \"You have played very well.\"", o: ["The coach told the players that they had played very well.", "The coach told the players that you had played very well.", "The coach told the players that they have played very well.", "The coach said the players that they had played very well."], e: "said to → told; 'you' changes with the object (the players) → 'they'; have played → had played." },
    { q: "Change to indirect speech: The officer said to me, \"Why are you late?\"", o: ["The officer asked me why I was late.", "The officer asked me why was I late.", "The officer asked me why I am late.", "The officer told me why I was late."], e: "Wh-question: statement order (I was), backshift." },
    { q: "Change to indirect speech: The doctor said to the patient, \"Take this medicine twice a day.\"", o: ["The doctor advised the patient to take that medicine twice a day.", "The doctor advised the patient to take this medicine twice a day.", "The doctor said the patient to take that medicine twice a day.", "The doctor advised the patient that take that medicine twice a day."], e: "Advice → advised + to + V1; this → that." },
    { q: "Change to indirect speech: He said, \"I met her three days ago.\"", o: ["He said that he had met her three days before.", "He said that he met her three days ago.", "He said that he had met her three days ago.", "He said that he has met her three days before."], e: "Past → past perfect; ago → before." },
    { q: "Change to indirect speech: She said to me, \"Do you like mangoes?\"", o: ["She asked me whether I liked mangoes.", "She asked me whether I like mangoes.", "She asked me do I like mangoes.", "She told me whether I liked mangoes."], e: "Yes/No question → asked whether + backshift (like → liked)." },
    { q: "Change to indirect speech: He said, \"Alas! I have lost my purse.\"", o: ["He exclaimed with sorrow that he had lost his purse.", "He exclaimed with joy that he had lost his purse.", "He said alas that he lost his purse.", "He exclaimed with sorrow that he has lost my purse."], e: "'Alas' shows sorrow → exclaimed with sorrow; have lost → had lost." },
    { q: "Change to indirect speech: The teacher said, \"Honesty is the best policy.\"", o: ["The teacher said that honesty is the best policy.", "The teacher said that honesty was the best policy.", "The teacher said that honesty had been the best policy.", "The teacher told that honesty is the best policy."], e: "A universal truth / proverb keeps its tense." },
    { q: "Change to indirect speech: The guard said to us, \"Don't park here.\"", o: ["The guard told us not to park there.", "The guard told us not to park here.", "The guard told us don't park there.", "The guard said us not to park there."], e: "Negative command → told + not to; here → there." },
    { q: "Change to indirect speech: She said, \"I must leave now.\"", o: ["She said that she had to leave then.", "She said that she must leave now.", "She said that she had to leave now.", "She said that I had to leave then."], e: "must (obligation) → had to; now → then." }
  ]
});

/* ───────────────────────────── DAY 6 ───────────────────────────── */
ENG10.days.push({
  id: 6, title: "Error Spotting & Sentence Improvement", tag: "Most-tested",
  goal: "Find the error in any sentence quickly using a fixed checklist, and choose the best improvement.",
  notes: [
    { h: "1. The 8-point error checklist", html:
`<p>When a question says <i>"Find the part with an error"</i>, check these in order:</p>
<ol><li><b>Subject–verb agreement</b> (Day 2) — is the subject singular or plural?</li>
<li><b>Tense</b> — does a time word (yesterday, since, by next year) clash with the verb?</li>
<li><b>Articles</b> (Day 1) — a/an/the missing or extra?</li>
<li><b>Prepositions</b> (Day 3) — wrong or extra (discuss about, reach at)?</li>
<li><b>Pronouns</b> — correct case and agreement?</li>
<li><b>Adjective / adverb</b> — comparatives, wrong form?</li>
<li><b>Conjunction pairs</b> — although…but, no sooner…when?</li>
<li><b>Redundancy / wrong word</b> — return back, repeat again, more better?</li></ol>
<p class="tip">💡 Read the whole sentence once for meaning, then test each part. If nothing is wrong, choose "No error" with confidence — it IS sometimes the answer.</p>` },
    { h: "2. Pronoun rules", html:
`<ul>
<li>After prepositions use the object form: <i>between you and <b>me</b></i> (✗ between you and I), <i>for him and <b>me</b></i>.</li>
<li>After 'than' / 'as', complete the sentence in your mind: <i>He is taller than <b>I</b> (am).</i></li>
<li><b>Who</b> = subject, <b>whom</b> = object: <i>The man <b>who</b> called you… / The man <b>whom</b> you called…</i></li>
<li>Order of pronouns: <b>2-3-1</b> for good things (<i>You, he and I</i> will go), <b>1-2-3</b> for admitting a fault (<i>I, you and he</i> are to blame).</li>
<li><b>Each other</b> for two, <b>one another</b> for more than two (traditional exam rule).</li>
<li><b>One</b> must be followed by <b>one's</b>: <i>One should do one's duty</i> (✗ his duty).</li>
<li><b>Everyone / each / anybody</b> + his or her (or 'their' in modern usage; exams usually prefer 'his or her').</li>
<li>Reflexive pronouns need a subject to reflect: ✗ <i>Myself and Ravi went.</i> ✓ <i>Ravi and I went.</i></li>
</ul>` },
    { h: "3. Adjectives, adverbs, modals and verb patterns", html:
`<ul>
<li><b>No double comparatives:</b> ✗ <i>more better, most best, more easier</i> ✓ <i>better, best, easier</i>.</li>
<li><b>Latin comparatives take 'to':</b> senior, junior, superior, inferior, prior, prefer → <b>to</b> (never 'than').</li>
<li><b>Elder / eldest</b> for people in the same family (never with 'than'); <b>older</b> for general comparison: <i>my elder brother; he is older than me.</i></li>
<li><b>Less</b> (uncountable) vs <b>fewer</b> (countable); <b>much</b> vs <b>many</b>.</li>
<li><b>Too</b> = more than needed (negative); <b>very</b> = to a high degree. <i>The tea is <b>too</b> hot to drink.</i></li>
<li><b>Enough</b> after an adjective: <i>old enough</i> (✗ enough old).</li>
<li><b>Hardly / scarcely / seldom</b> are already negative — don't add 'not'.</li>
<li><b>Gerund after:</b> look forward to, object to, be used to, avoid, enjoy, mind, finish, suggest: <i>I look forward to <b>meeting</b> you.</i></li>
<li><b>Used to + V1</b> (past habit) vs <b>be used to + V-ing</b> (accustomed): <i>I used to walk. I am used to walking.</i></li>
<li><b>Question tags:</b> positive statement → negative tag; negative statement → positive tag. <i>She is ready, <b>isn't she</b>? Let's go, <b>shall we</b>? I am late, <b>aren't I</b>?</i></li>
</ul>` },
    { h: "4. Redundancy and wrong-word errors", html:
`<table class="nt"><tr><th>✗ Wrong</th><th>✓ Right</th></tr>
<tr><td>return back, revert back, repeat again</td><td>return, revert, repeat</td></tr>
<tr><td>the reason is because</td><td>the reason is that</td></tr>
<tr><td>discuss about, order for, request for (as verbs)</td><td>discuss, order, request</td></tr>
<tr><td>cope up with</td><td>cope with</td></tr>
<tr><td>one of the best student</td><td>one of the best students</td></tr>
<tr><td>I am having a car</td><td>I have a car</td></tr>
<tr><td>Kindly do the needful</td><td>Kindly (state the exact action)</td></tr>
<tr><td>He is knowing the answer</td><td>He knows the answer</td></tr>
<tr><td>since two years</td><td>for two years</td></tr>
<tr><td>I have seen him yesterday</td><td>I saw him yesterday</td></tr></table>
<p class="tip">💡 For "sentence improvement" questions, first find the error, then pick the option that fixes it <b>without creating a new error</b>. If the sentence is already correct, choose "No improvement".</p>` }
  ],
  practice: [
    { q: "Find the part with an error: (A) Between you and I, / (B) the plan / (C) will not work. / (D) No error", o: ["A", "B", "C", "D"], e: "After the preposition 'between', use 'me': between you and me." },
    { q: "Find the part with an error: (A) She is / (B) more better / (C) at maths than me. / (D) No error", o: ["B", "A", "C", "D"], e: "Double comparative: 'better' already means 'more good'." },
    { q: "Find the part with an error: (A) He is senior / (B) than me / (C) in the office. / (D) No error", o: ["B", "A", "C", "D"], e: "Senior takes 'to': senior to me." },
    { q: "Find the part with an error: (A) One should respect / (B) his parents / (C) and teachers. / (D) No error", o: ["B", "A", "C", "D"], e: "'One' is followed by 'one's': one's parents." },
    { q: "Find the part with an error: (A) I look forward / (B) to meet you / (C) next week. / (D) No error", o: ["B", "A", "C", "D"], e: "'Look forward to' is followed by a gerund: to meeting." },
    { q: "Find the part with an error: (A) He returned back / (B) from Mumbai / (C) last night. / (D) No error", o: ["A", "B", "C", "D"], e: "'Return' already means come back; 'back' is redundant." },
    { q: "Find the part with an error: (A) She is one of / (B) the best student / (C) in the class. / (D) No error", o: ["B", "A", "C", "D"], e: "'One of the' is followed by a plural noun: the best students." },
    { q: "Find the part with an error: (A) The man whom / (B) you met yesterday / (C) is my uncle. / (D) No error", o: ["D", "A", "B", "C"], e: "'Whom' is correct: it is the object of 'met'. The sentence has no error." },
    { q: "Choose the correct question tag: She can drive, ___?", o: ["can't she", "can she", "doesn't she", "isn't she"], e: "Positive statement with 'can' → negative tag 'can't she'." },
    { q: "Choose the correct question tag: Let's go to the beach, ___?", o: ["shall we", "will we", "don't we", "let we"], e: "'Let's' always takes 'shall we'." },
    { q: "Improve the underlined part: The tea is very hot to drink.", o: ["too hot to drink", "much hot to drink", "so hot to drink", "No improvement"], e: "'Too … to' shows that something is more than needed: too hot to drink." },
    { q: "Improve the underlined part: He is not enough old to vote.", o: ["not old enough to vote", "not enough older to vote", "enough not old to vote", "No improvement"], e: "'Enough' comes after the adjective: old enough." },
    { q: "Improve the underlined part: I am used to walk five kilometres every day.", o: ["used to walking", "use to walk", "used to walked", "No improvement"], e: "'Be used to' (accustomed) is followed by -ing." },
    { q: "Find the part with an error: (A) He could hardly / (B) not see / (C) in the fog. / (D) No error", o: ["B", "A", "C", "D"], e: "'Hardly' is already negative; remove 'not'." },
    { q: "Find the part with an error: (A) The reason for his absence / (B) is because / (C) he was ill. / (D) No error", o: ["B", "A", "C", "D"], e: "Use 'the reason is that', not 'because'." }
  ],
  test: [
    { q: "Find the part with an error: (A) Myself and my sister / (B) went to the market / (C) in the evening. / (D) No error", o: ["A", "B", "C", "D"], e: "A reflexive pronoun cannot be a subject: 'My sister and I went…'." },
    { q: "Find the part with an error: (A) He is the most / (B) cleverest boy / (C) in the class. / (D) No error", o: ["B", "A", "C", "D"], e: "Double superlative: 'most cleverest' → 'cleverest'." },
    { q: "Find the part with an error: (A) There is less / (B) students in the class / (C) today. / (D) No error", o: ["A", "B", "C", "D"], e: "'Students' is countable → 'There are fewer students'." },
    { q: "Find the part with an error: (A) He is my / (B) elder brother / (C) and a doctor. / (D) No error", o: ["D", "A", "B", "C"], e: "'Elder brother' is correct for a family member. No error." },
    { q: "Choose the correct question tag: You didn't call me, ___?", o: ["did you", "didn't you", "do you", "have you"], e: "Negative statement → positive tag with the same auxiliary (did)." },
    { q: "Find the part with an error: (A) We must cope up / (B) with the new rules / (C) quickly. / (D) No error", o: ["A", "B", "C", "D"], e: "The correct phrase is 'cope with' (no 'up')." },
    { q: "Improve the underlined part: I am having two cars.", o: ["I have two cars.", "I had having two cars.", "I am have two cars.", "No improvement"], e: "'Have' (possess) is stative — not used in the continuous form." },
    { q: "Find the part with an error: (A) The two brothers / (B) love one another / (C) very much. / (D) No error", o: ["B", "A", "C", "D"], e: "Exam rule: 'each other' for two people." },
    { q: "Find the part with an error: (A) He objected to / (B) work on / (C) Sundays. / (D) No error", o: ["B", "A", "C", "D"], e: "'Object to' takes a gerund: objected to working." },
    { q: "Choose the correct question tag: I am right, ___?", o: ["aren't I", "amn't I", "am I not I", "isn't I"], e: "The standard tag for 'I am' is 'aren't I'." }
  ]
});

/* ───────────────────────────── DAY 7 ───────────────────────────── */
ENG10.days.push({
  id: 7, title: "Vocabulary: Synonyms, Antonyms, One-Word Substitution & Spelling", tag: "Vocabulary",
  goal: "Answer vocabulary questions fast using roots, elimination and a core list of high-frequency words.",
  links: [[1, 4, 9, 13, 81, 83], [71, 72, 73], [84, 85]],
  notes: [
    { h: "1. How to crack synonym and antonym questions", html:
`<ol><li><b>Make a short sentence</b> with the given word — this fixes its meaning.</li>
<li><b>Use the root</b> (Word Power method): <i>bene</i> = good, <i>mal</i> = bad, <i>loqu</i> = speak, <i>vers</i> = turn…</li>
<li><b>Check the positive/negative tone</b>: an antonym of a positive word must be negative.</li>
<li><b>Eliminate</b> options with a different part of speech or a different tone.</li>
<li><b>Watch for traps</b>: options that sound similar (eminent/imminent) or are related but not equal.</li></ol>` },
    { h: "2. 40 high-frequency synonym/antonym pairs", html:
`<table class="nt"><tr><th>Word</th><th>Synonym</th><th>Antonym</th></tr>
<tr><td>abundant</td><td>plentiful</td><td>scarce</td></tr><tr><td>ancient</td><td>old, antique</td><td>modern</td></tr>
<tr><td>brave</td><td>courageous, valiant</td><td>cowardly</td></tr><tr><td>candid</td><td>frank</td><td>evasive</td></tr>
<tr><td>diligent</td><td>hard-working</td><td>lazy, indolent</td></tr><tr><td>enormous</td><td>huge, immense</td><td>tiny</td></tr>
<tr><td>frugal</td><td>thrifty</td><td>extravagant</td></tr><tr><td>generous</td><td>liberal, munificent</td><td>mean, stingy</td></tr>
<tr><td>humble</td><td>modest</td><td>arrogant, proud</td></tr><tr><td>hostile</td><td>unfriendly</td><td>friendly, amicable</td></tr>
<tr><td>obey</td><td>comply</td><td>defy, disobey</td></tr><tr><td>optimistic</td><td>hopeful</td><td>pessimistic</td></tr>
<tr><td>permanent</td><td>lasting</td><td>temporary, transient</td></tr><tr><td>praise</td><td>commend, laud</td><td>criticise, condemn</td></tr>
<tr><td>prosperity</td><td>affluence</td><td>poverty, adversity</td></tr><tr><td>rigid</td><td>stiff, inflexible</td><td>flexible</td></tr>
<tr><td>shallow</td><td>superficial</td><td>deep, profound</td></tr><tr><td>timid</td><td>shy, fearful</td><td>bold</td></tr>
<tr><td>transparent</td><td>clear</td><td>opaque</td></tr><tr><td>vague</td><td>unclear, ambiguous</td><td>clear, explicit</td></tr>
<tr><td>accept</td><td>receive, agree</td><td>reject</td></tr><tr><td>artificial</td><td>man-made</td><td>natural</td></tr>
<tr><td>barren</td><td>infertile</td><td>fertile</td></tr><tr><td>compulsory</td><td>mandatory</td><td>optional</td></tr>
<tr><td>conceal</td><td>hide</td><td>reveal</td></tr><tr><td>expand</td><td>enlarge</td><td>contract, shrink</td></tr>
<tr><td>famous</td><td>renowned, eminent</td><td>obscure, unknown</td></tr><tr><td>guilty</td><td>culpable</td><td>innocent</td></tr>
<tr><td>increase</td><td>augment</td><td>decrease, curtail</td></tr><tr><td>loyal</td><td>faithful</td><td>disloyal, treacherous</td></tr>
<tr><td>maximum</td><td>highest</td><td>minimum</td></tr><tr><td>neat</td><td>tidy</td><td>untidy, messy</td></tr>
<tr><td>polite</td><td>courteous</td><td>rude</td></tr><tr><td>rapid</td><td>swift</td><td>slow</td></tr>
<tr><td>rare</td><td>uncommon, scarce</td><td>common</td></tr><tr><td>strong</td><td>robust, sturdy</td><td>weak, feeble</td></tr>
<tr><td>success</td><td>triumph</td><td>failure</td></tr><tr><td>victory</td><td>win, triumph</td><td>defeat</td></tr>
<tr><td>wealthy</td><td>rich, affluent</td><td>poor, indigent</td></tr><tr><td>wise</td><td>sagacious</td><td>foolish</td></tr></table>` },
    { h: "3. 30 one-word substitutions you must know", html:
`<table class="nt"><tr><th>Description</th><th>Word</th><th>Description</th><th>Word</th></tr>
<tr><td>one who cannot read or write</td><td>illiterate</td><td>one who knows many languages</td><td>polyglot</td></tr>
<tr><td>one who loves mankind</td><td>philanthropist</td><td>one who hates mankind</td><td>misanthrope</td></tr>
<tr><td>one who does not believe in God</td><td>atheist</td><td>one who walks in sleep</td><td>somnambulist</td></tr>
<tr><td>a person who cannot sleep</td><td>insomniac</td><td>one who never drinks alcohol</td><td>teetotaller</td></tr>
<tr><td>one who collects stamps</td><td>philatelist</td><td>one who collects coins</td><td>numismatist</td></tr>
<tr><td>a life history written by oneself</td><td>autobiography</td><td>a speech made without preparation</td><td>extempore</td></tr>
<tr><td>that which cannot be read</td><td>illegible</td><td>that which cannot be avoided</td><td>inevitable</td></tr>
<tr><td>that which cannot be defeated</td><td>invincible</td><td>that which cannot be corrected</td><td>incorrigible</td></tr>
<tr><td>happening every year</td><td>annual</td><td>happening every two years</td><td>biennial</td></tr>
<tr><td>a place where bees are kept</td><td>apiary</td><td>a place where birds are kept</td><td>aviary</td></tr>
<tr><td>a place where weapons are stored</td><td>arsenal</td><td>a place where aircraft are kept</td><td>hangar</td></tr>
<tr><td>a place where dead bodies are kept</td><td>mortuary</td><td>a place for the burial of the dead</td><td>cemetery</td></tr>
<tr><td>killing of one's brother</td><td>fratricide</td><td>killing of a king</td><td>regicide</td></tr>
<tr><td>government by the people</td><td>democracy</td><td>rule by one person with total power</td><td>autocracy</td></tr>
<tr><td>a person who is 100 years old</td><td>centenarian</td><td>one who is new to a job</td><td>novice</td></tr></table>
<p class="tip">💡 More: Word Power Lessons 71–73 have 39 one-word substitutions with roots and games.</p>` },
    { h: "4. Spelling rules that solve most spelling questions", html:
`<ul>
<li><b>i before e except after c</b> (when the sound is 'ee'): believe, achieve, receive, ceiling. Exceptions: seize, weird, either, neither, foreign.</li>
<li><b>Doubling the final consonant</b> before -ed/-ing when the last syllable is stressed: begin → beginning, occur → occurred, refer → referred; but visit → visited, benefit → benefited (stress not on the last syllable).</li>
<li><b>Drop the silent e</b> before a vowel suffix: write → writing, hope → hoping; keep it before a consonant suffix: hope → hopeful. Exceptions: argument, truly, ninth.</li>
<li><b>y → i</b> after a consonant: happy → happiness, carry → carried; keep y before -ing: carrying.</li>
<li><b>Most-missed words:</b> accommodate, embarrass, occurrence, separate, definitely, necessary, privilege, committee, maintenance, pronunciation, receipt, guarantee, questionnaire, millennium, conscientious.</li></ul>
<p class="tip">💡 Word Power Lessons 84–85 drill 26 spelling demons with the Spell-It game.</p>` }
  ],
  practice: [
    { q: "Choose the synonym of DILIGENT.", o: ["hard-working", "intelligent", "careless", "talkative"], e: "Diligent = careful and hard-working." },
    { q: "Choose the antonym of FRUGAL.", o: ["extravagant", "thrifty", "careful", "economical"], e: "Frugal = careful with money; the opposite is extravagant." },
    { q: "Choose the synonym of CANDID.", o: ["frank", "secretive", "clever", "polite"], e: "Candid = honest and straightforward." },
    { q: "Choose the antonym of TRANSPARENT.", o: ["opaque", "clear", "visible", "obvious"], e: "Opaque = does not let light through." },
    { q: "Choose the antonym of ABUNDANT.", o: ["scarce", "plentiful", "ample", "rich"], e: "Abundant = plentiful; opposite = scarce." },
    { q: "Choose the synonym of LOQUACIOUS.", o: ["talkative", "silent", "eloquent", "angry"], e: "Root loqu = speak; loquacious = talking a lot." },
    { q: "Choose the antonym of BENEVOLENT.", o: ["malevolent", "kind", "generous", "benign"], e: "bene (good) ↔ mal (bad): benevolent ↔ malevolent." },
    { q: "One word for: 'One who does not drink alcohol'.", o: ["teetotaller", "vegetarian", "ascetic", "glutton"], e: "A teetotaller never drinks alcohol." },
    { q: "One word for: 'That which cannot be read'.", o: ["illegible", "illiterate", "ineligible", "invisible"], e: "il (not) + leg (read) + ible = illegible. (Ineligible = not qualified.)" },
    { q: "One word for: 'A place where aircraft are kept'.", o: ["hangar", "hanger", "harbour", "dockyard"], e: "Hangar (with -ar) is for aircraft; a hanger is for clothes." },
    { q: "One word for: 'One who collects coins'.", o: ["numismatist", "philatelist", "antiquarian", "cartographer"], e: "Numismatist = coins; philatelist = stamps." },
    { q: "Choose the correctly spelt word.", o: ["accommodate", "accomodate", "acommodate", "accommadate"], e: "Double c, double m: accommodate." },
    { q: "Choose the correctly spelt word.", o: ["separate", "seperate", "separete", "seprate"], e: "There is 'a rat' in sep-a-rat-e." },
    { q: "Choose the correctly spelt word.", o: ["occurrence", "occurence", "ocurrence", "occurrance"], e: "Double c, double r, -ence: occurrence." },
    { q: "Choose the synonym of EMINENT.", o: ["famous", "about to happen", "dangerous", "ordinary"], e: "Eminent = famous and respected. 'About to happen' is imminent — a common trap." }
  ],
  test: [
    { q: "Choose the synonym of HOSTILE.", o: ["unfriendly", "hospitable", "friendly", "calm"], e: "Hostile = unfriendly, aggressive." },
    { q: "Choose the antonym of PERMANENT.", o: ["temporary", "lasting", "eternal", "stable"], e: "Permanent ↔ temporary." },
    { q: "Choose the antonym of HUMBLE.", o: ["arrogant", "modest", "meek", "simple"], e: "Humble ↔ arrogant/proud." },
    { q: "Choose the synonym of AUGMENT.", o: ["increase", "decrease", "argue", "examine"], e: "Augment = increase." },
    { q: "One word for: 'Killing of one's brother'.", o: ["fratricide", "patricide", "regicide", "homicide"], e: "frater = brother; fratricide." },
    { q: "One word for: 'A speech made without preparation'.", o: ["extempore", "monologue", "soliloquy", "eulogy"], e: "Extempore = without preparation." },
    { q: "One word for: 'Happening every two years'.", o: ["biennial", "biannual", "annual", "perennial"], e: "Biennial = every two years; biannual = twice a year." },
    { q: "Choose the correctly spelt word.", o: ["embarrass", "embarass", "embarras", "emmbarrass"], e: "Double r and double s: embarrass." },
    { q: "Choose the correctly spelt word.", o: ["receipt", "reciept", "receit", "reseipt"], e: "'i before e except after c' + silent p: receipt." },
    { q: "Choose the antonym of OPTIMISTIC.", o: ["pessimistic", "hopeful", "positive", "cheerful"], e: "Optimistic ↔ pessimistic." }
  ]
});

/* ───────────────────────────── DAY 8 ───────────────────────────── */
ENG10.days.push({
  id: 8, title: "Idioms, Phrasal Verbs & Fill in the Blanks", tag: "Vocabulary in use",
  goal: "Know the meanings of common idioms and phrasal verbs, and fill blanks using grammar clues and word partners (collocations).",
  links: [[74, 75], [76, 77], [59, 60, 68]],
  notes: [
    { h: "1. 30 idioms that appear most often", html:
`<table class="nt"><tr><th>Idiom</th><th>Meaning</th></tr>
<tr><td>a piece of cake</td><td>very easy</td></tr><tr><td>once in a blue moon</td><td>very rarely</td></tr>
<tr><td>burn the midnight oil</td><td>study or work late at night</td></tr><tr><td>beat about the bush</td><td>avoid the main point</td></tr>
<tr><td>break the ice</td><td>start a conversation in an awkward situation</td></tr><tr><td>cry over spilt milk</td><td>regret what cannot be changed</td></tr>
<tr><td>a bolt from the blue</td><td>a complete surprise</td></tr><tr><td>at the eleventh hour</td><td>at the last moment</td></tr>
<tr><td>hit the nail on the head</td><td>be exactly right</td></tr><tr><td>let the cat out of the bag</td><td>reveal a secret</td></tr>
<tr><td>spill the beans</td><td>reveal a secret</td></tr><tr><td>under the weather</td><td>slightly unwell</td></tr>
<tr><td>a white elephant</td><td>a costly but useless possession</td></tr><tr><td>turn a blind eye</td><td>pretend not to notice</td></tr>
<tr><td>the last straw</td><td>the final problem that makes things unbearable</td></tr><tr><td>add fuel to the fire</td><td>make a bad situation worse</td></tr>
<tr><td>in hot water</td><td>in trouble</td></tr><tr><td>on cloud nine</td><td>extremely happy</td></tr>
<tr><td>a red-letter day</td><td>a memorable day</td></tr><tr><td>bite the bullet</td><td>face something unpleasant bravely</td></tr>
<tr><td>by hook or by crook</td><td>by any means, fair or unfair</td></tr><tr><td>to cut corners</td><td>do something cheaply or carelessly</td></tr>
<tr><td>to get cold feet</td><td>become nervous and back out</td></tr><tr><td>to see eye to eye</td><td>to agree completely</td></tr>
<tr><td>to call a spade a spade</td><td>to speak plainly</td></tr><tr><td>a blessing in disguise</td><td>something good that seemed bad at first</td></tr>
<tr><td>to keep one's fingers crossed</td><td>to hope for good luck</td></tr><tr><td>to pull someone's leg</td><td>to tease or joke with someone</td></tr>
<tr><td>to be all ears</td><td>to listen eagerly</td></tr><tr><td>to face the music</td><td>to accept the consequences</td></tr></table>` },
    { h: "2. 20 phrasal verbs with one-word meanings", html:
`<table class="nt"><tr><th>Phrasal verb</th><th>Meaning</th><th>Phrasal verb</th><th>Meaning</th></tr>
<tr><td>call off</td><td>cancel</td><td>put off</td><td>postpone</td></tr>
<tr><td>bring up</td><td>raise (a child, a topic)</td><td>carry out</td><td>perform, execute</td></tr>
<tr><td>look into</td><td>investigate</td><td>look after</td><td>take care of</td></tr>
<tr><td>look down on</td><td>despise</td><td>look up to</td><td>admire, respect</td></tr>
<tr><td>give up</td><td>stop, abandon</td><td>give in</td><td>surrender</td></tr>
<tr><td>turn down</td><td>reject</td><td>take after</td><td>resemble (a parent)</td></tr>
<tr><td>put up with</td><td>tolerate</td><td>make up for</td><td>compensate</td></tr>
<tr><td>run out of</td><td>use up completely</td><td>break down</td><td>stop working; collapse</td></tr>
<tr><td>set up</td><td>establish</td><td>do away with</td><td>abolish</td></tr>
<tr><td>come across</td><td>find by chance</td><td>back out</td><td>withdraw from a promise</td></tr></table>` },
    { h: "3. Fill in the blanks — how to choose", html:
`<ol><li><b>Grammar first</b>: does the blank need a noun, verb, adjective or adverb? Singular or plural? Which tense?</li>
<li><b>Word partners (collocations)</b>: some words naturally go together.</li></ol>
<table class="nt"><tr><th>make</th><th>do</th></tr>
<tr><td>make a mistake, a decision, a promise, progress, an effort, money, a noise</td><td>do homework, your duty, a favour, business, the dishes, harm, justice</td></tr></table>
<ul>
<li><b>say</b> something (say hello) · <b>tell</b> someone something (tell me the truth, tell a story, tell a lie)</li>
<li><b>rise</b> (no object: the sun rises, prices rose) · <b>raise</b> (with object: raise your hand, raise prices)</li>
<li><b>lie</b> (no object: lie / lay / lain — to rest) · <b>lay</b> (with object: lay / laid / laid — to put down): <i>The hen laid an egg. He lay on the bed.</i></li>
<li><b>borrow</b> from · <b>lend</b> to: <i>Can you lend me ₹100? Can I borrow your pen?</i></li>
<li><b>affect</b> (verb) · <b>effect</b> (noun) — Word Power Lesson 59.</li>
<li><b>Fixed phrases:</b> heavy rain, strong tea, fast colour, keen interest, deep sleep, pay attention, take a decision / make a decision, commit a crime, lodge a complaint, file an FIR.</li></ul>` }
  ],
  practice: [
    { q: "Meaning of the idiom: 'once in a blue moon'", o: ["very rarely", "every month", "at night", "very sadly"], e: "A 'blue moon' is rare — so the idiom means very rarely." },
    { q: "Meaning of the idiom: 'to burn the midnight oil'", o: ["to study late at night", "to waste money", "to cook at night", "to start a fire"], e: "From studying by oil lamps late at night." },
    { q: "Meaning of the idiom: 'a white elephant'", o: ["a costly but useless possession", "a rare animal", "a valuable gift", "a peaceful person"], e: "Something expensive to keep that is of little use." },
    { q: "Meaning of the idiom: 'to see eye to eye'", o: ["to agree completely", "to stare at someone", "to quarrel", "to look carefully"], e: "To see eye to eye = to agree." },
    { q: "Meaning of the idiom: 'to face the music'", o: ["to accept the consequences", "to enjoy a concert", "to sing loudly", "to avoid punishment"], e: "To face the music = to accept the results of one's actions." },
    { q: "Meaning of the phrasal verb: 'put off'", o: ["postpone", "remove", "extinguish", "insult"], e: "Put off = postpone." },
    { q: "Meaning of the phrasal verb: 'take after'", o: ["resemble", "follow", "chase", "adopt"], e: "To take after a parent = to resemble them." },
    { q: "Meaning of the phrasal verb: 'look down on'", o: ["despise", "admire", "search", "investigate"], e: "Look down on = regard as inferior; opposite of look up to." },
    { q: "Fill in: Please ___ me the truth.", o: ["tell", "say", "speak", "talk"], e: "'Tell' takes a person as object: tell me the truth." },
    { q: "Fill in: Everyone makes ___ sometimes.", o: ["mistakes", "homework", "duty", "favours"], e: "Collocation: make a mistake. (Do homework, do your duty, do a favour.)" },
    { q: "Fill in: The sun ___ in the east.", o: ["rises", "raises", "rose up", "arises"], e: "'Rise' has no object; 'raise' needs an object." },
    { q: "Fill in: Could you ___ me your bicycle for a day?", o: ["lend", "borrow", "give back", "loan from"], e: "You LEND something TO someone; you BORROW something FROM someone." },
    { q: "Fill in: The hen ___ an egg this morning.", o: ["laid", "lay", "lied", "lain"], e: "Lay (put down) → laid; it takes an object (an egg)." },
    { q: "Fill in: The villagers ___ a complaint at the police station.", o: ["lodged", "did", "made up", "told"], e: "Collocation: lodge a complaint." },
    { q: "Meaning of the idiom: 'to get cold feet'", o: ["to become nervous and back out", "to fall ill", "to walk in the rain", "to be very calm"], e: "To get cold feet = to lose courage at the last moment." }
  ],
  test: [
    { q: "Meaning of the idiom: 'a bolt from the blue'", o: ["a complete surprise", "a thunderstorm", "a lucky chance", "a blue light"], e: "Like lightning from a clear sky — completely unexpected." },
    { q: "Meaning of the idiom: 'to beat about the bush'", o: ["to avoid the main point", "to hunt animals", "to work hard", "to clean the garden"], e: "To talk around a subject without coming to the point." },
    { q: "Meaning of the idiom: 'to pull someone's leg'", o: ["to tease someone", "to hurt someone", "to help someone walk", "to insult someone"], e: "To joke with someone in a friendly way." },
    { q: "Meaning of the phrasal verb: 'call off'", o: ["cancel", "telephone", "shout", "invite"], e: "Call off = cancel." },
    { q: "Meaning of the phrasal verb: 'run out of'", o: ["use up completely", "escape from", "run fast", "go outside"], e: "We ran out of petrol = the petrol was used up." },
    { q: "Meaning of the phrasal verb: 'look into'", o: ["investigate", "look inside", "admire", "ignore"], e: "Look into = investigate." },
    { q: "Fill in: You should ___ your homework before playing.", o: ["do", "make", "take", "have"], e: "Collocation: do homework." },
    { q: "Fill in: The government decided to ___ the price of milk.", o: ["raise", "rise", "arise", "rose"], e: "'Raise' takes an object (the price)." },
    { q: "Fill in: He ___ on the bed because he was tired.", o: ["lay", "laid", "lied", "layed"], e: "Lie (rest) → lay (past). 'Laid' is the past of lay (put down)." },
    { q: "Meaning of the idiom: 'to call a spade a spade'", o: ["to speak plainly", "to dig the ground", "to tell lies", "to be polite"], e: "To speak frankly and directly." }
  ]
});

/* ───────────────────────────── DAY 9 ───────────────────────────── */
ENG10.days.push({
  id: 9, title: "Sentence Rearrangement & Cloze Test", tag: "Reading skills",
  goal: "Put jumbled sentences in logical order and fill blanks in a passage using meaning, grammar and linking words.",
  passages: {
    C1: "Goa's khazan lands are low-lying fields along rivers and estuaries. For centuries, villagers have (1) ___ these fields with embankments and sluice gates that control the flow of salt water. During the monsoon, the gates are opened to let rainwater (2) ___ out to the river. In the dry season, they let in water for fish and prawns. This clever system allows farmers to grow rice (3) ___ also earn from fishing. Sadly, many embankments are now broken (4) ___ of neglect. Experts believe that the khazan system must be (5) ___ before it is lost forever.",
    C2: "The Konkan Railway is one of the great engineering achievements of modern India. It runs for about 740 kilometres (1) ___ Roha in Maharashtra and Thokur near Mangaluru. The engineers had to build hundreds of bridges and (2) ___ tunnels through the hills of the Western Ghats. Heavy rain and soft soil made the work extremely (3) ___. Despite these problems, the line was completed in the 1990s. Today it carries thousands of passengers and tonnes of goods every day, and it has (4) ___ the travel time between Mumbai and Mangaluru. For Goa, it has become an important (5) ___ to the rest of the country."
  },
  notes: [
    { h: "1. Sentence rearrangement (jumbled sentences)", html:
`<p>You get 4–6 sentences (often labelled P, Q, R, S) and must find the logical order.</p>
<ol>
<li><b>Find the opening sentence.</b> It introduces the topic and usually has a noun, not a pronoun (he, it, they, this) or a linking word (however, therefore, also).</li>
<li><b>Find mandatory pairs.</b> A sentence with a pronoun (he, she, it, this, these) must come right after the sentence that names the noun it refers to.</li>
<li><b>Follow linking words.</b> 'However / but' shows contrast; 'therefore / so / as a result' shows a result; 'also / moreover' adds a point; 'first, then, finally' shows order.</li>
<li><b>Follow time order</b> for stories and processes (morning → evening; cause → effect).</li>
<li><b>Find the closing sentence</b>: a conclusion, result or general statement.</li>
<li><b>Use the options!</b> Once you know the first sentence and one pair, eliminate options — often only one remains.</li></ol>` },
    { h: "2. Worked example", html:
`<p><b>P:</b> It was so heavy that he could not lift it alone. <b>Q:</b> Ramesh found an old wooden box in his grandfather's attic. <b>R:</b> Inside, they discovered letters written during the freedom struggle. <b>S:</b> So he called his sister, and together they carried it downstairs.</p>
<p><b>Q</b> introduces the box (opening, names the noun). <b>P</b> says 'it' (the box) was heavy. <b>S</b> says 'so' — the result. <b>R</b> says 'inside, they' — after they carried it. Answer: <b>QPSR</b>.</p>` },
    { h: "3. Cloze test (passage with blanks)", html:
`<ol><li><b>Read the whole passage first</b> without filling anything — understand the topic and tone.</li>
<li>For each blank check <b>grammar</b>: part of speech, tense, singular/plural, article, preposition.</li>
<li>Check <b>meaning</b>: does the word fit the sentence before and after it?</li>
<li>Check <b>linking words</b>: and / but / because / so / although — they show the relationship between ideas.</li>
<li>Check <b>collocations</b>: 'heavy rain', 'make progress', 'pay attention'.</li>
<li>Read the completed sentence once more to confirm.</li></ol>` }
  ],
  practice: [
    { q: "Rearrange: P: Then she added the spices and vegetables. Q: First, Maria heated oil in a pan. R: Finally, she served the curry with hot rice. S: After a few minutes, the onions turned golden brown.", o: ["QSPR", "QPSR", "SQPR", "QRSP"], e: "First (Q) → onions brown (S) → then spices (P) → finally served (R)." },
    { q: "Rearrange: P: However, they soon realised the bridge was closed. Q: The family set out for Panaji early in the morning. R: So they had to take a longer route via Ponda. S: They planned to cross the river by the new bridge.", o: ["QSPR", "QPSR", "SQPR", "QSRP"], e: "Set out (Q) → plan (S) → however closed (P) → so longer route (R)." },
    { q: "Rearrange: P: It helps farmers check weather and crop prices. Q: Mobile phones have changed village life in many ways. R: Students also use it to attend online classes. S: Even small shops now accept payments through it.", o: ["QPRS", "PQRS", "QRPS", "SQPR"], e: "Q opens the topic; P, R ('also') and S ('even') give examples — QPRS." },
    { q: "Rearrange: P: The teacher asked him why he was late. Q: Rohan reached school half an hour late. R: He explained that his bus had broken down. S: She accepted his reason and let him in.", o: ["QPRS", "QRPS", "PQRS", "QPSR"], e: "Late (Q) → asked why (P) → explained (R) → accepted (S)." },
    { q: "Rearrange: P: As a result, the river overflowed its banks. Q: It rained heavily for three days. R: Many low-lying houses were flooded. S: The authorities moved the families to safer places.", o: ["QPRS", "PQRS", "QRPS", "QPSR"], e: "Cause (Q) → result (P) → houses flooded (R) → rescue (S)." },
    { q: "Rearrange: P: These waste pickers sort plastic, paper and glass. Q: Every city produces tonnes of garbage daily. R: Much of it is collected by waste pickers. S: The sorted material is sold for recycling.", o: ["QRPS", "QPRS", "RQPS", "QRSP"], e: "Garbage (Q) → collected by waste pickers (R) → 'these waste pickers' sort (P) → sold (S)." },
    { q: "Cloze C1, blank (1): For centuries, villagers have ___ these fields with embankments…", p: "C1", o: ["protected", "destroyed", "ignored", "sold"], e: "Embankments and sluice gates protect the fields." },
    { q: "Cloze C1, blank (2): …the gates are opened to let rainwater ___ out to the river.", p: "C1", o: ["flow", "flows", "flowing", "flowed"], e: "After 'let + object', use the base verb: let rainwater flow." },
    { q: "Cloze C1, blank (3): This clever system allows farmers to grow rice ___ also earn from fishing.", p: "C1", o: ["and", "but", "or", "because"], e: "Two benefits added together → 'and'." },
    { q: "Cloze C1, blank (4): Sadly, many embankments are now broken ___ of neglect.", p: "C1", o: ["because", "inspite", "although", "instead"], e: "'Because of' gives the reason." },
    { q: "Cloze C1, blank (5): Experts believe that the khazan system must be ___ before it is lost forever.", p: "C1", o: ["restored", "abandoned", "forgotten", "exported"], e: "'Before it is lost' → it must be restored (repaired and revived)." },
    { q: "Rearrange: P: She practised every evening after school. Q: Priya wanted to win the district chess competition. R: Her hard work paid off when she won the final. S: She also studied games played by famous players.", o: ["QPSR", "QSPR", "PQSR", "QPRS"], e: "Goal (Q) → practised (P) → also studied (S) → won (R)." }
  ],
  test: [
    { q: "Cloze C2, blank (1): It runs for about 740 kilometres ___ Roha in Maharashtra and Thokur near Mangaluru.", p: "C2", o: ["between", "among", "from", "across"], e: "Between two places: between Roha and Thokur." },
    { q: "Cloze C2, blank (2): The engineers had to build hundreds of bridges and ___ tunnels through the hills.", p: "C2", o: ["dig", "dug", "digging", "digs"], e: "After 'had to build … and', the parallel base verb is 'dig'." },
    { q: "Cloze C2, blank (3): Heavy rain and soft soil made the work extremely ___.", p: "C2", o: ["difficult", "difficulty", "difficultly", "easy"], e: "'Made the work + adjective'; the problems made it difficult." },
    { q: "Cloze C2, blank (4): …it has ___ the travel time between Mumbai and Mangaluru.", p: "C2", o: ["reduced", "increased", "reduce", "reducing"], e: "Present perfect (has + V3), and a new railway shortens travel time → reduced." },
    { q: "Cloze C2, blank (5): For Goa, it has become an important ___ to the rest of the country.", p: "C2", o: ["link", "barrier", "distance", "border"], e: "A railway connects — it is a link." },
    { q: "Rearrange: P: Then he filled in the application form online. Q: Anil saw the GSSC advertisement in the newspaper. R: Finally, he paid the fee and downloaded the receipt. S: He checked that he met all the eligibility conditions.", o: ["QSPR", "QPSR", "SQPR", "QSRP"], e: "Saw advert (Q) → checked eligibility (S) → then form (P) → finally fee (R)." },
    { q: "Rearrange: P: This made it difficult for the fishermen to go to sea. Q: A cyclone warning was issued for the coast. R: The government announced compensation for their losses. S: Strong winds and high waves lashed the shore for two days.", o: ["QSPR", "QPSR", "SQPR", "QSRP"], e: "Warning (Q) → winds and waves (S) → 'this' made it difficult (P) → compensation (R)." },
    { q: "Rearrange: P: But he did not give up. Q: Suresh failed in his first attempt at the exam. R: He studied harder and cleared it the next year. S: He was disappointed for a few days.", o: ["QSPR", "QPSR", "SQPR", "QRSP"], e: "Failed (Q) → disappointed (S) → but did not give up (P) → cleared (R)." },
    { q: "Which sentence is most likely to OPEN a paragraph?", o: ["Goa celebrates many festivals throughout the year.", "It is celebrated with great enthusiasm.", "However, the monsoon brings its own festivals.", "They also decorate their houses with lamps."], e: "The opening sentence introduces the topic with a noun, not a pronoun (It, They) or a linking word (However)." },
    { q: "Rearrange: P: Within minutes, the fire brigade arrived. Q: Smoke was seen coming out of a shop in the market. R: Shopkeepers nearby immediately called for help. S: The fire was put out before it could spread.", o: ["QRPS", "QPRS", "RQPS", "QRSP"], e: "Smoke (Q) → called for help (R) → fire brigade arrived (P) → fire put out (S)." }
  ]
});

/* ───────────────────────────── DAY 10 ───────────────────────────── */
ENG10.days.push({
  id: 10, title: "Reading Comprehension + Full CBT-II English Mock", tag: "Exam day practice",
  goal: "Answer comprehension questions accurately and fast, then take a full 20-question English mock in 20 minutes.",
  passages: {
    R1: "Dudhsagar, one of India's tallest waterfalls, lies on the Mandovi river in the Bhagwan Mahavir Wildlife Sanctuary on the Goa–Karnataka border. The water falls about 310 metres down a steep rock face in four tiers. Its name, meaning 'sea of milk', comes from the white foam that the water forms as it crashes down the rocks. The falls are at their most dramatic during the monsoon, from June to September, but this is also when visitors are not allowed to approach them, because the swollen river and slippery paths make the area dangerous. Once the monsoon ends, thousands of tourists travel by jeep through the forest to reach the base of the falls. Environmentalists, however, warn that too many vehicles are damaging the fragile forest. They suggest limiting the number of jeeps each day and encouraging visitors to respect the sanctuary's rules, so that future generations can also enjoy this natural wonder.",
    R2: "Many people believe that success depends mainly on talent. Research on learning, however, suggests that steady practice matters even more. A student who studies for one hour every day usually remembers more than one who studies for seven hours on a single day before the exam. This is because the brain needs time and repetition to turn new information into long-term memory. Short breaks, enough sleep and regular revision all help this process. Testing yourself is also powerful: when you try to recall an answer without looking at your notes, the memory becomes stronger. In contrast, simply re-reading the same pages again and again gives a false feeling of confidence. The lesson is simple. Talent may give you a head start, but daily effort, smart revision and self-testing decide who reaches the finish line.",
    R3: "Village libraries once played an important role in rural Goa. Run by local clubs and parishes, they offered newspapers, magazines and books in Konkani, Marathi, English and Portuguese. In the evenings, farmers, fishermen and students would gather there to read the news and discuss it. With the arrival of television and later smartphones, many of these libraries lost their readers and some were forced to close. In recent years, though, a few villages have revived their libraries by adding computers, free Wi-Fi and coaching sessions for competitive exams. These new 'reading rooms' have once again become meeting places for young people. Their success shows that institutions can survive change if they adapt to the needs of a new generation instead of resisting it."
  },
  notes: [
    { h: "1. The six question types in comprehension", html:
`<table class="nt"><tr><th>Type</th><th>What it asks</th><th>How to answer</th></tr>
<tr><td>Main idea / title</td><td>What is the passage mainly about?</td><td>Look at the first and last sentences; choose the option that covers the WHOLE passage, not one detail.</td></tr>
<tr><td>Fact / detail</td><td>What does the passage say about X?</td><td>Find the keyword in the passage; read that sentence carefully.</td></tr>
<tr><td>Inference</td><td>What can be concluded?</td><td>The answer is not written directly but must be supported by the text. Avoid extreme options (always, never, all).</td></tr>
<tr><td>Vocabulary in context</td><td>Meaning of a word as used in the passage</td><td>Replace the word with each option in the sentence; pick the one that keeps the meaning.</td></tr>
<tr><td>Tone / attitude</td><td>How does the writer feel?</td><td>Look for emotional words: worried, critical, hopeful, neutral.</td></tr>
<tr><td>True / not true</td><td>Which statement is (not) correct?</td><td>Check each option against the text; eliminate.</td></tr></table>` },
    { h: "2. Strategy for the exam", html:
`<ol><li><b>Skim the passage first</b> (1 minute for 150–200 words): topic, main point, structure.</li>
<li><b>Read the questions</b> and underline keywords.</li>
<li><b>Go back to the text</b> for each answer — never answer from memory or general knowledge.</li>
<li><b>Eliminate</b>: options that are true in real life but not stated; options that are too extreme; options that cover only part of the passage (for title/main idea).</li>
<li><b>Time plan for CBT-II English:</b> 20 questions in about 20 minutes — leaves 55 minutes for Reasoning, Maths and History/Geography. Attempt every question: there is no negative marking.</li></ol>
<p class="tip">💡 After this lesson, take the <b>Full Mock</b> below: 20 mixed questions in 20 minutes, just like the English section of CBT-II.</p>` }
  ],
  practice: [
    { q: "Passage R1: What is the main idea of the passage?", p: "R1", o: ["Dudhsagar is a famous waterfall that must be protected from excessive tourism.", "Dudhsagar is the tallest waterfall in the world.", "Jeep drivers earn a lot of money at Dudhsagar.", "The monsoon is the best time to visit Dudhsagar."], e: "The passage describes the waterfall and ends with the need to protect the forest from too many visitors." },
    { q: "Passage R1: Why is the waterfall called 'sea of milk'?", p: "R1", o: ["Because of the white foam formed by the falling water", "Because cows graze near it", "Because the river water is white", "Because it flows into the sea"], e: "The passage says the name comes from the white foam the water forms." },
    { q: "Passage R1: Why are visitors not allowed near the falls during the monsoon?", p: "R1", o: ["The swollen river and slippery paths make it dangerous.", "The forest department is closed.", "The water dries up.", "The jeeps are being repaired."], e: "Stated directly: the swollen river and slippery paths make the area dangerous." },
    { q: "Passage R1: The word 'fragile' in the passage means —", p: "R1", o: ["easily damaged", "very large", "ancient", "beautiful"], e: "Too many vehicles are 'damaging the fragile forest' — easily harmed." },
    { q: "Passage R1: What is the attitude of the environmentalists?", p: "R1", o: ["concerned", "indifferent", "excited", "amused"], e: "They 'warn' about damage and suggest limits — they are concerned." },
    { q: "Passage R2: According to the passage, what matters more than talent?", p: "R2", o: ["steady practice", "intelligence", "luck", "expensive coaching"], e: "'Research on learning, however, suggests that steady practice matters even more.'" },
    { q: "Passage R2: Why does daily study work better than one long session?", p: "R2", o: ["The brain needs time and repetition to form long-term memory.", "Long sessions are not allowed.", "Daily study is more enjoyable.", "Exams test only recent topics."], e: "Stated: the brain needs time and repetition to turn information into long-term memory." },
    { q: "Passage R2: What does the writer say about re-reading the same pages repeatedly?", p: "R2", o: ["It gives a false feeling of confidence.", "It is the best way to learn.", "It improves sleep.", "It makes memory stronger than self-testing."], e: "'Simply re-reading … gives a false feeling of confidence.'" },
    { q: "Passage R2: Which is the most suitable title for the passage?", p: "R2", o: ["Practice Beats Talent", "The History of Exams", "Why Sleep Is Important", "Talent Is Everything"], e: "The whole passage argues that daily effort and self-testing matter more than talent." },
    { q: "Passage R2: The phrase 'head start' in the passage means —", p: "R2", o: ["an early advantage", "a headache", "the first chapter", "a quick decision"], e: "Talent gives you an early advantage, but effort decides who finishes." }
  ],
  test: [
    { q: "Passage R3: What is the passage mainly about?", p: "R3", o: ["How village libraries declined and then revived by adapting to change", "Why television is harmful", "The history of Portuguese books in Goa", "How to start a coaching class"], e: "The passage covers the old role, the decline and the revival of village libraries." },
    { q: "Passage R3: Why did many village libraries lose their readers?", p: "R3", o: ["Because of television and smartphones", "Because books became expensive", "Because the clubs closed", "Because people stopped reading Konkani"], e: "'With the arrival of television and later smartphones, many of these libraries lost their readers.'" },
    { q: "Passage R3: How have some villages revived their libraries?", p: "R3", o: ["By adding computers, Wi-Fi and exam coaching", "By selling old books", "By banning smartphones", "By charging high fees"], e: "Stated directly in the passage." },
    { q: "Passage R3: The word 'revived' in the passage means —", p: "R3", o: ["brought back to life", "closed down", "sold", "rebuilt in a new place"], e: "The libraries were given new life — revived." },
    { q: "Passage R3: What lesson does the writer draw?", p: "R3", o: ["Institutions survive if they adapt to new needs.", "Old institutions should be closed.", "Technology destroys culture.", "Young people do not read."], e: "Last sentence: institutions can survive change if they adapt." },
    { q: "Choose the correct article: She is ___ European tourist.", o: ["a", "an", "the", "no article"], e: "'European' starts with a 'yoo' (consonant) sound → 'a'." },
    { q: "Change to passive: The workers are repairing the bridge.", o: ["The bridge is being repaired by the workers.", "The bridge is repaired by the workers.", "The bridge was being repaired by the workers.", "The bridge has been repaired by the workers."], e: "Present continuous → is being + V3." },
    { q: "Change to indirect speech: He said to me, \"Where are you going?\"", o: ["He asked me where I was going.", "He asked me where was I going.", "He told me where I was going.", "He asked me where I am going."], e: "Wh-question: statement order + backshift." },
    { q: "Choose the synonym of CANDID.", o: ["frank", "hidden", "sweet", "brave"], e: "Candid = frank, honest." },
    { q: "One word for: 'one who knows many languages'.", o: ["polyglot", "linguist", "bilingual", "translator"], e: "poly (many) + glot (tongue) = polyglot." }
  ],
  mock: [
    { q: "Choose the correct article: The officer waited for ___ hour.", o: ["an", "a", "the", "no article"], e: "Silent h → vowel sound → 'an'." },
    { q: "Choose the correct verb: Each of the students ___ given a certificate.", o: ["was", "were", "are", "have been"], e: "'Each' → singular verb." },
    { q: "Choose the correct option: I ___ in Mapusa since 2019.", o: ["have been living", "am living", "lived", "live"], e: "Since + continuing action → present perfect continuous." },
    { q: "Fill in: He is accused ___ cheating.", o: ["of", "for", "with", "about"], e: "Accuse OF." },
    { q: "Fill in: No sooner had the bell rung ___ the students rushed out.", o: ["than", "when", "then", "that"], e: "No sooner … than." },
    { q: "Change to passive: The committee has approved the plan.", o: ["The plan has been approved by the committee.", "The plan had been approved by the committee.", "The plan is approved by the committee.", "The plan has approved by the committee."], e: "Present perfect → has been + V3." },
    { q: "Change to indirect speech: She said, \"I am tired.\"", o: ["She said that she was tired.", "She said that she is tired.", "She told that she was tired.", "She said that I was tired."], e: "Present → past; I → she." },
    { q: "Find the part with an error: (A) He is senior / (B) than me / (C) by two years. / (D) No error", o: ["B", "A", "C", "D"], e: "Senior TO." },
    { q: "Find the part with an error: (A) One of my friend / (B) lives / (C) in Vasco. / (D) No error", o: ["A", "B", "C", "D"], e: "One of my friends (plural noun)." },
    { q: "Choose the correct question tag: He doesn't like tea, ___?", o: ["does he", "doesn't he", "is he", "did he"], e: "Negative statement → positive tag." },
    { q: "Choose the antonym of SCARCE.", o: ["abundant", "rare", "few", "limited"], e: "Scarce ↔ abundant." },
    { q: "Choose the synonym of VALIANT.", o: ["brave", "cowardly", "strong-smelling", "valuable"], e: "Valiant = brave." },
    { q: "One word for: 'that which cannot be avoided'.", o: ["inevitable", "invincible", "inexplicable", "inaudible"], e: "in + evit (avoid) + able." },
    { q: "Choose the correctly spelt word.", o: ["necessary", "neccessary", "necesary", "nessecary"], e: "One c, double s." },
    { q: "Meaning of the idiom: 'at the eleventh hour'", o: ["at the last moment", "at 11 o'clock", "very early", "after midnight"], e: "At the last possible moment." },
    { q: "Meaning of the phrasal verb: 'turn down'", o: ["reject", "fall", "lower the head", "arrive"], e: "Turn down an offer = reject it." },
    { q: "Fill in: He ___ a promise to help us.", o: ["made", "did", "took", "gave up"], e: "Collocation: make a promise." },
    { q: "Rearrange: P: So she took an umbrella. Q: Rekha was getting ready for college. R: She noticed dark clouds in the sky. S: It started raining as soon as she left.", o: ["QRPS", "QPRS", "RQPS", "QRSP"], e: "Getting ready (Q) → clouds (R) → so umbrella (P) → rain (S)." },
    { q: "Passage R1: When do tourists travel by jeep to the base of Dudhsagar?", p: "R1", o: ["After the monsoon ends", "During the monsoon", "Only in June", "Only at night"], e: "'Once the monsoon ends, thousands of tourists travel by jeep…'" },
    { q: "Passage R2: Which method makes memory stronger, according to the passage?", p: "R2", o: ["Testing yourself without looking at notes", "Re-reading the same pages", "Studying seven hours in one day", "Skipping breaks"], e: "'Testing yourself is also powerful … the memory becomes stronger.'" }
  ]
});
