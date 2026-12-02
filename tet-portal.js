/* tet-portal.js — GTET & CTET Teacher Portal (tet.html)
   Exam facts below are taken only from the official notices:
   · GBSHSE — Information Bulletin, GTET January 2027 (gbshse.in)
   · CBSE  — CTET Information Bulletin 2026, notice of 14.09.2026 (22nd edition dates), notice of 25.08.2026 (ctet.nic.in)
   Content: tet-notes.js (TET_NOTES), tet-data.js (TET_SHEETS), mocks in config.js (TET_TESTS). */
(function () {
"use strict";

var SRC = {
  gtetBulletin: "https://www.gbshse.in/Admin_website_api/Files/announcement/161327-information_bulletin_gtet-january-2027.pdf",
  gbshse: "https://www.gbshse.in",
  gtetPortal: "https://gtet.co.in",
  ctet: "https://ctet.nic.in",
  ctetBulletin: "https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf",
  ctetDates: "https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/09/20260914325514446.pdf",
  ctetReopen: "https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/08/20260825641447501.pdf",
  ctetArchive: "https://ctet.nic.in/archive/"
};

var NOTES_META = [
  { id: "cdp",     ico: "🧠", bg: "linear-gradient(135deg,#EFE6FF,#D9C7FF)", title: "Child Development & Pedagogy", papers: "Paper I · Paper II", desc: "Principles of development, Piaget, Vygotsky, Kohlberg, learning theories, intelligence, inclusive education, curriculum and assessment." },
  { id: "english", ico: "🔤", bg: "linear-gradient(135deg,#FFF4D6,#FFE29A)", title: "English (Language I) & Pedagogy", papers: "Paper I · Paper II", desc: "Comprehension strategy, poetry devices, grammar essentials, Krashen, methods, LSRW skills, assessment and remedial teaching." },
  { id: "lang2",   ico: "🅺", bg: "linear-gradient(135deg,#FDECEC,#FFC9C9)", title: "Language II — Konkani / Marathi", papers: "Paper I · Paper II", desc: "Pattern, pedagogy terms in Devanagari, Konkani essentials, Marathi grammar (शब्दांच्या जाती, संधी, समास, अलंकार)." },
  { id: "maths",   ico: "➗", bg: "linear-gradient(135deg,#E7ECFF,#CFD9FF)", title: "Mathematics & Pedagogy", papers: "Paper I · Paper II (M&S)", desc: "Numbers, operations, fractions, geometry, mensuration, data — and methods, van Hiele, CAM, error analysis." },
  { id: "evs",     ico: "🌿", bg: "linear-gradient(135deg,#E3F7E9,#C5EFD2)", title: "Environmental Studies & Pedagogy", papers: "Paper I", desc: "Six EVS themes with Goa examples, and EVS pedagogy — integrated approach, methods, evaluation." },
  { id: "science", ico: "🔬", bg: "linear-gradient(135deg,#E0F2FF,#BFE3FF)", title: "Science & Pedagogy", papers: "Paper II (M&S)", desc: "Food, materials, living world, motion, electricity, light, sound, natural phenomena — plus science pedagogy." },
  { id: "sst",     ico: "🏛", bg: "linear-gradient(135deg,#FBEBDD,#F5D2B0)", title: "Social Studies & Pedagogy", papers: "Paper II (SS)", desc: "Ancient, medieval and modern India, Geography, Social & Political Life, and social-science pedagogy." }
];
var SUBJ = [["all", "All"], ["Child Development & Pedagogy", "🧠 CDP"], ["English & Pedagogy", "🔤 English"], ["Language II (Konkani / Marathi)", "🅺 Language II"], ["Mathematics", "➗ Maths"], ["Environmental Studies", "🌿 EVS"], ["Science (Paper II)", "🔬 Science"], ["Social Studies (Paper II)", "🏛 Social Studies"]];

/* ---------------- Official exam information ---------------- */
var EXAMS = {
  gtet: {
    key: "gtet", short: "GTET", full: "Goa Teacher Eligibility Test", body: "Goa Board of Secondary & Higher Secondary Education (GBSHSE), Alto Betim",
    tag: "🌴 GBSHSE · GTET January 2027", examDate: "2027-01-09", dateLabel: "9 & 10 January 2027",
    intro: "Qualifying test for teachers of Classes I–VIII in Goa's government, aided and private schools. Paper I is for Classes I–V, Paper II for Classes VI–VIII. English is Language I for every candidate; Language II is Konkani or Marathi.",
    updates: [
      { d: "1–15 Dec 2026", from: "2026-12-01", to: "2026-12-15", t: "<b>Online application window.</b> Last date to submit: <b>15 December 2026, 4:00 pm</b>. Fee is paid during the application.", src: SRC.gtetBulletin },
      { d: "16–19 Dec 2026", from: "2026-12-16", to: "2026-12-19", t: "<b>Correction window</b> — only by email to support@gtet.co.in, and only for name, parents' names, date of birth, category, PwD category and Paper II subject. One chance only.", src: SRC.gtetBulletin },
      { d: "4–6 Jan 2027", from: "2027-01-04", to: "2027-01-06", t: "<b>Biometric enrolment & training (compulsory)</b>, 2:00–6:00 pm, at your allotted exam centre. Time slot is sent by email/SMS. Carry admit card and photo ID.", src: SRC.gtetBulletin },
      { d: "Before the exam", from: "2027-01-01", to: "2027-01-08", t: "<b>Admit card</b> — you will get an email when it is ready; download it from the GTET portal.", src: SRC.gtetBulletin },
      { d: "9 & 10 Jan 2027", from: "2027-01-09", to: "2027-01-10", t: "<b>GTET January 2027 examination</b> — Paper I and Paper II, 2½ hours each. Centres: <b>Mapusa, Ponda, Margao</b>. Reach 60 min early; gates close 30 min before the start.", src: SRC.gtetBulletin }
    ],
    papers: [
      { name: "Paper I — Classes I to V", rows: [["Child Development & Pedagogy", "30", "Compulsory"], ["Language I — English", "30", "Compulsory"], ["Language II — Konkani or Marathi", "30", "Compulsory (your choice)"], ["Mathematics", "30", "Compulsory"], ["Environmental Studies", "30", "Compulsory"]] },
      { name: "Paper II — Classes VI to VIII", rows: [["Child Development & Pedagogy", "30", "Compulsory"], ["Language I — English", "30", "Compulsory"], ["Language II — Konkani or Marathi", "30", "Compulsory (your choice)"], ["Mathematics & Science (Maths/Science teachers)", "60", "Choose one of these two"], ["Social Studies / Social Science (SS teachers)", "60", "Choose one of these two"]] }
    ],
    patternNotes: [
      "150 MCQs · 150 marks · <b>2½ hours</b> per paper · 4 options, 1 correct · <b>no negative marking</b>.",
      "The question paper is in <b>English</b>, except Language II, which is set in Konkani or Marathi.",
      "Questions follow the <b>SCERT syllabus</b> (Classes I–V for Paper I, VI–VIII for Paper II); difficulty may go up to the Secondary (Paper I) / Senior Secondary (Paper II) stage.",
      "CDP split in GTET: Child Development 10 · Learning 10 · Curriculum, Pedagogy & Evaluation 7 · Inclusive Education 3.",
      "Each language: Comprehension 15 + Pedagogy 15. Paper I Maths and EVS: Content 15 + Pedagogy 15. Paper II Maths and Science: Content 20 + Pedagogy 10 each. Social Studies: History 20 · Geography 10 · Social & Political Life 10 · Pedagogy 20.",
      "If you choose Paper II (or both), you must select Maths & Science or Social Studies — applications without this choice are rejected."
    ],
    elig: {
      p1: ["11 — Senior Secondary with at least 50% + passed/final-year 2-year Diploma in Elementary Education", "12 — Senior Secondary with at least 45% + passed/final-year 2-year D.El.Ed. (NCTE 2002 norms)", "13 — Senior Secondary with at least 50% + passed/final-year 4-year B.El.Ed.", "14 — Senior Secondary with at least 50% + passed/final-year 2-year Diploma in Education (Special Education)", "15 — Graduation with at least 50% + B.Ed. (must complete a 6-month Bridge Course within 2 years of appointment to Classes I–V)"],
      p2: ["21 — Graduation + passed/final-year 2-year Diploma in Elementary Education", "22 — Graduation with at least 50% + passing/appearing B.Ed.", "23 — Graduation with at least 45% + passing/appearing B.Ed. (NCTE norms)", "24 — Senior Secondary with at least 50% + passed/final-year 4-year B.El.Ed.", "25 — Senior Secondary with at least 50% + passed/final-year 4-year B.A./B.Sc.Ed. or B.A.Ed./B.Sc.Ed.", "26 — Graduation with at least 50% + passing/appearing B.Ed. (Special Education)"],
      notes: ["Teacher-education courses must be NCTE-recognised; special-education courses RCI-recognised.", "Up to 5% relaxation in qualifying marks of the minimum qualification for SC/ST/OBC/differently abled candidates.", "Candidates currently pursuing a recognised teacher-education course may also apply. The Board does not verify eligibility — check it yourself before applying."]
    },
    qualify: [["General", "60% — 90 out of 150"], ["SC / ST / OBC / PwD", "55% — 83 out of 150"]],
    qualifyNotes: ["Certificate validity: <b>lifetime</b>. No limit on attempts; you may reappear to improve your score.", "Qualifying GTET is one eligibility condition — it does not by itself guarantee a job. Marksheets for all candidates; eligibility certificates for successful candidates."],
    fees: [["General / OBC", "₹1,800", "₹3,000"], ["SC / ST", "₹900", "₹1,500"], ["Persons with Disabilities", "Exempted", "Exempted"]],
    feeNote: "Fee table as printed in the bulletin (its layout is hard to read — confirm on the GTET portal before paying). Payment by debit/credit card, net banking or UPI. Fees are non-refundable.",
    day: ["Biometric enrolment on 4–6 January is <b>mandatory</b> to sit the exam.", "Carry a printed admit card and a valid photo ID.", "Centre opens 60 minutes before the exam; <b>gates close 30 minutes before</b> the start.", "Mobile phones, watches, calculators and similar items are not allowed.", "Differently abled candidates get <b>30 extra minutes</b> per paper."],
    contact: "Helpline 1800 102 5012 · support@gtet.co.in · gbshse.in",
    links: [["GTET Jan 2027 Information Bulletin (PDF)", SRC.gtetBulletin], ["GBSHSE website", SRC.gbshse], ["GTET application portal", SRC.gtetPortal]]
  },
  ctet: {
    key: "ctet", short: "CTET", full: "Central Teacher Eligibility Test", body: "Central Board of Secondary Education (CBSE), Delhi",
    tag: "🇮🇳 CBSE · CTET 22nd edition", examDate: "2026-12-12", dateLabel: "12 & 13 December 2026",
    intro: "National eligibility test for teachers of Classes I–VIII in central government schools (KVS, NVS and others), and accepted by many States and private schools. Goa candidates can take Language I as English and Language II as Konkani (code 24) or Marathi (code 11).",
    updates: [
      { d: "25 Aug–1 Sep 2026", from: "2026-08-25", to: "2026-09-01", t: "<b>Applications re-opened</b> for eligible candidates who missed the May–June window (following a Supreme Court judgment). Earlier applicants did not need to apply again.", src: SRC.ctetReopen },
      { d: "14 Sep 2026", from: "2026-09-14", to: "2026-09-14", t: "<b>Exam dates notified:</b> the 22nd edition of CTET will be held on <b>12 and 13 December 2026</b>.", src: SRC.ctetDates },
      { d: "15 days before", from: "2026-11-27", to: "2026-12-11", t: "<b>Exam city intimation</b> — your city and exam date are shown on ctet.nic.in about 15 days before the exam.", src: SRC.ctetDates },
      { d: "2 days before", from: "2026-12-10", to: "2026-12-11", t: "<b>Admit card</b> on ctet.nic.in two days before the exam — it shows your centre.", src: SRC.ctetDates },
      { d: "12 & 13 Dec 2026", from: "2026-12-12", to: "2026-12-13", t: "<b>CTET examination.</b> As per the bulletin, Paper II is in the morning (9:30 am–12:00 noon) and Paper I in the afternoon (2:30–5:00 pm) — confirm the shift on your admit card.", src: SRC.ctetBulletin }
    ],
    papers: [
      { name: "Paper I — Classes I to V", rows: [["Child Development & Pedagogy", "30", "Compulsory"], ["Language I (e.g. English)", "30", "Compulsory"], ["Language II (e.g. Konkani/Marathi/Hindi)", "30", "Compulsory — must differ from Language I"], ["Mathematics", "30", "Compulsory"], ["Environmental Studies", "30", "Compulsory"]] },
      { name: "Paper II — Classes VI to VIII", rows: [["Child Development & Pedagogy", "30", "Compulsory"], ["Language I", "30", "Compulsory"], ["Language II", "30", "Compulsory"], ["Mathematics & Science (Maths/Science teachers)", "60", "Choose one of these two"], ["Social Studies / Social Science (SS teachers)", "60", "Choose one of these two"]] }
    ],
    patternNotes: [
      "150 MCQs · 150 marks · <b>2½ hours</b> per paper · 4 options · <b>no negative marking</b>.",
      "The main question paper is bilingual (Hindi/English); language papers are in the languages on your admit card. 27 languages are offered.",
      "CDP split in CTET: Child Development 15 · Inclusive Education 5 · Learning & Pedagogy 10.",
      "Languages: Comprehension 15 + Pedagogy 15. Paper I Maths and EVS: Content 15 + Pedagogy 15. Paper II: Maths 20 + 10, Science 20 + 10; Social Studies 40 content + 20 pedagogy.",
      "Questions are based on the NCERT syllabus (Classes I–V / VI–VIII) but their difficulty can go up to the Secondary / Senior Secondary stage.",
      "Paper II applicants must choose Maths & Science or Social Science — otherwise the application is rejected."
    ],
    elig: {
      p1: ["Minimum qualifications are as per NCTE regulations (D.El.Ed., B.El.Ed., or Graduation + B.Ed. with conditions). The CTET bulletin refers candidates to the NCTE website (ncte.gov.in) for the exact list.", "Candidates must satisfy themselves about eligibility; admission to the test does not confirm eligibility — the recruiting agency verifies it."],
      p2: ["Minimum qualifications as per NCTE (Graduation + B.Ed./D.El.Ed., B.El.Ed., B.A./B.Sc.Ed., etc.). See ncte.gov.in.", "Up to 5% relaxation in qualifying marks of the minimum qualification for SC/ST/OBC/differently abled candidates, as per NCTE."],
      notes: ["Qualifying CTET is one of the eligibility conditions — it does not confer a right to recruitment or employment."]
    },
    qualify: [["All candidates", "60% or more (90 out of 150)"], ["Reserved categories", "Concessions, if any, are given by the recruiting authority under its own reservation policy"]],
    qualifyNotes: ["Certificate validity: <b>lifetime</b> for all categories.", "No limit on attempts; qualified candidates may reappear to improve their score."],
    fees: [["General / OBC (NCL)", "₹1,000", "₹1,200"], ["SC / ST / Differently abled", "₹500", "₹600"]],
    feeNote: "GST extra · debit/credit card or net banking · non-refundable. Answer-key challenge: ₹1,000 per question (refunded only if accepted).",
    day: ["Download the admit card from ctet.nic.in (two days before) and check the centre in advance.", "Report about two hours early; gates close at the exam start time (bulletin: 9:30 am for Paper II, 2:30 pm for Paper I).", "Answer in the languages printed on your admit card.", "Bring only what the admit card allows; electronic devices are not permitted."],
    contact: "ctet.nic.in · Helpdesk links on the CTET website",
    links: [["CTET Information Bulletin 2026 (PDF)", SRC.ctetBulletin], ["Notice: dates of the 22nd edition (PDF)", SRC.ctetDates], ["CTET official website", SRC.ctet]]
  }
};

var CTET_PYQ = [["Feb 2026", "question-paper-feb-2026"], ["Dec 2024", "question-paper-dec-2024"], ["July 2024", "question-paper-july-2024"], ["January 2024", "question-paper-january-2024"], ["August 2023", "question-paper-august-2023"], ["December 2022", "question-paper-december-2022"], ["December 2021", "question-paper-december-2021"], ["January 2021", "question-paper-january-2021"], ["December 2019", "question-paper-december-2019"], ["July 2019", "question-paper-july-2019"]];

/* Syllabus checklist (headings from the official bulletins) */
var SYL = {
  common: [
    { h: "Child Development & Pedagogy", n: "cdp", t: ["Growth & development: concepts and principles", "Heredity, environment and socialization", "Piaget, Vygotsky, Kohlberg — constructs and critique", "Child-centred and progressive education", "Intelligence — multi-dimensional and emotional; measurement", "Personality, adjustment and mental health", "Language and thought", "Gender as a social construct; individual differences", "How children think and learn; why children 'fail'", "Learning theories: conditioning, cognitivism, constructivism", "Motivation, attention, memory, emotion; transfer of learning", "Critical thinking, problem solving, creativity", "Curriculum: concept, principles, types, transaction", "CCE, school-based assessment, assessment for/of learning", "Test construction: blueprint, question bank, item analysis", "Inclusive education: disadvantaged, CWSN, learning disabilities, gifted"] },
    { h: "Language I — English", n: "english", t: ["Unseen prose / drama passage", "Unseen poem — figures of speech, rhyme, tone", "Grammar and verbal ability in context", "Acquisition vs learning; principles of language teaching", "Methods & approaches (GT, direct, CLT, structural, TPR)", "Listening & speaking; pronunciation, stress, modulation", "Reading & writing; role of grammar", "Diverse classrooms; errors and disorders", "Evaluation of LSRW skills", "Teaching-learning materials; remedial teaching"] },
    { h: "Language II — Konkani / Marathi", n: "lang2", t: ["Unseen prose passage", "Unseen poem (GTET) / second prose passage (CTET)", "Grammar: gender, number, parts of speech, संधी, समास, अलंकार", "Vocabulary: synonyms, opposites, idioms", "Language pedagogy (same as Language I)"] }
  ],
  p1: [
    { h: "Mathematics (Paper I)", n: "maths", t: ["Numbers, place value, operations", "Fractions, decimals, money", "Geometry, shapes, solids around us", "Measurement: length, weight, volume, time", "Data handling and patterns", "Nature of maths, NCF 2005, community maths", "Methods: inductive, deductive, analytic, synthetic, heuristic", "Competency-based teaching; Concept Attainment Model", "Teaching-learning materials", "Evaluation, error analysis, diagnostic & remedial teaching"] },
    { h: "Environmental Studies (Paper I)", n: "evs", t: ["Family and friends; work and play; animals; plants", "Food", "Shelter", "Water", "Travel", "Things we make and do", "Concept, scope and integrated nature of EVS", "Methods: observation, project, role play, storytelling, games, exhibition", "Teaching materials incl. local resources and ICT", "Evaluation, diagnostic & remedial teaching"] }
  ],
  p2ms: [
    { h: "Mathematics (Paper II)", n: "maths", t: ["Number system: integers, fractions, playing with numbers", "Algebra; ratio and proportion", "Geometry, symmetry, constructions", "Mensuration", "Data handling", "Maths pedagogy (10 marks)"] },
    { h: "Science (Paper II)", n: "science", t: ["Food", "Materials of daily use", "The world of the living", "Moving things, people and ideas", "How things work: electricity, magnets", "Natural phenomena", "Natural resources", "Science pedagogy (10 marks)"] }
  ],
  p2ss: [
    { h: "Social Studies (Paper II)", n: "sst", t: ["History: earliest societies to Mauryas and Guptas", "History: new kings, Sultans, Mughals, regional cultures", "History: Company rule, 1857, reformers, national movement, India after 1947", "Geography: Earth, globe, latitudes/longitudes", "Geography: air, water, environment, resources, agriculture", "Social & Political Life: diversity, government, local and state government", "Social & Political Life: Constitution, Parliament, judiciary, social justice, media, gender", "Pedagogy: methods, sources, local history, practical geography, evaluation"] }
  ]
};

/* ---------------- helpers ---------------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, 1800); }
function store(k, d) { try { return JSON.parse(localStorage.getItem(k) || "null") || d; } catch (e) { return d; } }
function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function dt(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }

var SHEETS = window.TET_SHEETS || [], NOTES = window.TET_NOTES || {};
var KEY = "tetProgress.v1", prog = store(KEY, {});
function save() { put(KEY, prog); }
var SKEY = "tetSyllabus.v1", syl = store(SKEY, {});
var exam = store("tetExam", "gtet");

function byCode(c) { for (var i = 0; i < SHEETS.length; i++) if (SHEETS[i].code === c) return i; return -1; }
function stats(code) { var s = SHEETS[byCode(code)], p = prog[code] || {}, d = 0, r = 0; for (var k in p) { d++; if (s && s.q[k] && p[k] === s.q[k][2]) r++; } return { done: d, right: r }; }

/* ---------------- HUB ---------------- */
var curSub = "all";
function mocksFor(ex) {
  var all = (window.TET_TESTS || []).filter(function (t) { return t.live && t.id.indexOf("tet_" + ex + "_") === 0; });
  var groups = {}, order = [];
  all.forEach(function (t) {
    var g = t.id.replace(/_(kon|mar)$/, "");
    if (!groups[g]) { groups[g] = { id: g, title: t.title.replace(/ \((Konkani|Marathi)\)$/, ""), t: t, v: {} }; order.push(g); }
    groups[g].v[/_kon$/.test(t.id) ? "kon" : "mar"] = t;
  });
  order.sort();
  return order.map(function (k) { return groups[k]; });
}
function status(u) {
  var t = today(), a = dt(u.from), b = dt(u.to);
  if (t > b) return '<span class="st done">Over</span>';
  if (t >= a) return '<span class="st now">Now</span>';
  return '<span class="st next">Upcoming</span>';
}
function table(head, rows) {
  return '<div class="tbl-wrap"><table><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr>" +
    rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
}
function sylLists(ex) {
  return [
    { k: "p1", label: "Paper I (Classes I–V)", parts: SYL.common.concat(SYL.p1) },
    { k: "p2ms", label: "Paper II · Maths & Science", parts: SYL.common.concat(SYL.p2ms) },
    { k: "p2ss", label: "Paper II · Social Studies", parts: SYL.common.concat(SYL.p2ss) }
  ];
}
var sylTab = store("tetSylTab", "p1"), planTab = "beg", glTab = "pattern";

function renderHub() {
  var E = EXAMS[exam];
  $$(".exam-switch a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-ex") === exam); });
  document.title = E.short + " Preparation Portal – ExcelBicholim";
  var days = Math.round((dt(E.examDate) - today()) / 864e5);
  var tq = 0, td = 0, tr = 0; SHEETS.forEach(function (s) { tq += s.q.length; var st = stats(s.code); td += st.done; tr += st.right; });
  var nch = 0; NOTES_META.forEach(function (n) { nch += (NOTES[n.id] && NOTES[n.id].chapters.length) || 0; });
  var mocks = mocksFor(exam), nm = 0; mocks.forEach(function (m) { nm += Object.keys(m.v).length; });
  var h = "";

  // hero
  h += '<div class="hero' + (exam === "ctet" ? " ctet" : "") + '"><span class="tag">' + E.tag + '</span>' +
    "<h1>" + E.short + " — " + E.full + "</h1><p>" + E.intro + "</p>" +
    '<div class="big">Exam: ' + E.dateLabel + (days > 0 ? " · " + days + " days to go" : days === 0 ? " · today" : "") + "</div>" +
    '<div class="kpis"><div class="kpi"><b>' + (days > 0 ? days : "–") + '</b><span>Days to the exam</span></div>' +
    '<div class="kpi"><b>' + nch + '</b><span>Chapters of notes</span></div>' +
    '<div class="kpi"><b>' + tq + '</b><span>Practice questions</span></div>' +
    '<div class="kpi"><b>' + nm + '</b><span>Full mock tests (150 Qs)</span></div></div>' +
    '<div class="cta"><a class="p" href="#' + exam + '/study">📘 Start studying</a><a class="g" href="#' + exam + '/mocks">📝 Take a full mock</a><a class="g" href="#' + exam + '/guide">📋 Exam guide</a></div></div>';
  h += '<div class="jump">' + [["updates", "🔔 Updates"], ["guide", "📋 Exam pattern"], ["path", "🧭 How to prepare"], ["study", "📘 Notes"], ["practice", "✍️ Practice"], ["mocks", "📝 Mock tests"], ["pyq", "📄 Previous papers"], ["syllabus", "✅ Syllabus tracker"], ["faq", "❓ FAQ"]].map(function (j) { return '<a href="#' + exam + "/" + j[0] + '">' + j[1] + "</a>"; }).join("") + "</div>";

  // updates
  h += sec("updates", "Important updates", "Next " + E.short + " dates", "From the official " + (exam === "gtet" ? "GBSHSE" : "CBSE") + " notices. Always confirm on the official website.");
  h += '<div class="upd">' + E.updates.map(function (u) {
    return '<div class="upd-row glass"><div class="d">' + u.d + "</div><div class=\"t\">" + u.t + status(u) + (u.src ? ' <a class="src" href="' + u.src + '" target="_blank" rel="noopener">Official notice ↗</a>' : "") + "</div></div>";
  }).join("") + "</div>";
  var other = EXAMS[exam === "gtet" ? "ctet" : "gtet"];
  h += '<p class="src-line">Also preparing for ' + other.short + '? Its exam is on <b>' + other.dateLabel + '</b> — <a href="#' + other.key + '">open the ' + other.short + " section</a>.</p>";

  // glance
  h += sec("guide", "Exam guide", E.short + " at a glance", E.body);
  h += '<div class="tabs" id="glTabs">' + [["pattern", "📐 Pattern"], ["elig", "🎓 Eligibility"], ["qual", "🏅 Qualifying marks & fees"], ["day", "🗓 Exam day"]].map(function (t) { return '<button class="tab' + (glTab === t[0] ? " on" : "") + '" data-gl="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>";
  h += '<div class="glance glass">' + glanceHTML(E) + "</div>";

  // path
  h += sec("path", "How to prepare", "Your preparation path", "Study material first, then practice, then full mocks — for every level of learner.");
  h += '<div class="path">' + [
    ["1", "Read the notes", "Start with Child Development & Pedagogy — it is 30 marks in both papers and in both exams.", "study"],
    ["2", "Practise topic-wise", "Worksheets at 3 levels with instant answers and explanations. Aim for 80%+.", "practice"],
    ["3", "Take full mocks", "150 questions, 150 minutes, exactly like the real paper. Review every wrong answer.", "mocks"],
    ["4", "Previous papers & revision", "Solve official previous papers and tick off the syllabus tracker.", "pyq"]
  ].map(function (s) { return '<a class="step glass" href="#' + exam + "/" + s[3] + '"><div class="n">' + s[0] + "</div><h4>" + s[1] + "</h4><p>" + s[2] + "</p></a>"; }).join("") + "</div>";
  h += '<div class="lvlplan" style="margin-top:14px"><div class="tabs" id="planTabs">' + [["beg", "🌱 Beginner"], ["mid", "📈 Intermediate"], ["adv", "🚀 Advanced"]].map(function (t) { return '<button class="tab' + (planTab === t[0] ? " on" : "") + '" data-plan="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<div class="plan glass">' + planHTML(E, days) + "</div></div>";

  // notes
  h += sec("study", "Step 1 · Study material", "Read the subject notes", "Chapter-wise notes with tables, key points, exam traps and a quick check in every chapter.");
  h += '<div class="notes-grid">' + NOTES_META.map(function (n) {
    var c = (NOTES[n.id] && NOTES[n.id].chapters.length) || 0;
    return '<a class="note-card glass" href="#notes/' + n.id + '"><div class="ico" style="background:' + n.bg + '">' + n.ico + "</div><h3>" + esc(n.title) + "</h3><p>" + esc(n.desc) + '</p><div class="meta"><span class="chip ok">✓ ' + c + ' chapters</span><span class="chip">' + n.papers + "</span></div></a>";
  }).join("") + "</div>";

  // practice
  h += sec("practice", "Step 2 · Practice", "Topic-wise worksheets", "Each sheet: key points + 15 questions in 3 levels (Easy · Medium · Advanced) + a timed test.");
  h += '<div class="toolbar"><div style="display:flex;gap:8px;flex-wrap:wrap">' + SUBJ.map(function (s) { return '<button class="fchip' + (s[0] === curSub ? " on" : "") + '" data-sub="' + esc(s[0]) + '">' + s[1] + "</button>"; }).join("") + "</div></div>";
  h += '<div class="ws-grid" id="wsGrid"></div>';
  h += '<p class="src-line">Your practice: ' + td + " tried · " + (td ? Math.round(tr * 100 / td) + "% correct" : "no attempts yet") + " (saved on this device).</p>";

  // mocks
  h += sec("mocks", "Step 3 · Full mock tests", "Full-length " + E.short + " mocks", "150 questions · 150 minutes · official section order · no negative marking. Pick your Language II.");
  h += '<div class="mock-grid">' + mocks.map(function (m) {
    var t = m.t;
    return '<div class="mock glass"><h4>' + esc(m.title) + '</h4><div class="meta">' + esc(t.description.replace(/ · (Konkani|Marathi) 30/, " · Language II 30")) + '</div><div class="sec">' +
      Object.keys(t.sections).map(function (k) { return "<span>" + esc(k.replace(/(Konkani|Marathi) \(Language II\)/, "Language II")) + " " + t.sections[k] + "</span>"; }).join("") + '</div><div class="row">' +
      (m.v.kon ? '<a href="test.html?id=' + m.v.kon.id + '">Konkani version →</a>' : "") + (m.v.mar ? '<a class="mar" href="test.html?id=' + m.v.mar.id + '">Marathi version →</a>' : "") + "</div></div>";
  }).join("") + "</div>";
  h += '<div class="note-box">Tests open in the ExcelBicholim test engine: timer, question palette, section-wise score and full answer review. Signed-in students start without a password; otherwise use the class password. In these mocks the 15 Language II <b>pedagogy</b> questions are in English so that Konkani and Marathi candidates can both use them; in the real paper they are set in your Language II. More mocks are added regularly — also listed under <a href="tests.html#' + exam + '"><b>Mock Tests → ' + E.short + "</b></a>.</div>";

  // pyq
  h += sec("pyq", "Step 4 · Previous papers", "Previous year question papers", exam === "ctet" ? "Official CTET question papers published by CBSE." : "Official sources for GTET papers and keys.");
  if (exam === "ctet") {
    h += '<div class="pyq-list">' + CTET_PYQ.map(function (p) { return '<a class="glass" href="https://ctet.nic.in/' + p[1] + '/" target="_blank" rel="noopener">CTET ' + p[0] + "<span>↗</span></a>"; }).join("") +
      '<a class="glass" href="' + SRC.ctetArchive + '" target="_blank" rel="noopener">All papers & final answer keys<span>↗</span></a></div>' +
      '<div class="note-box">CBSE publishes each paper on ctet.nic.in as zip files (all sets, Paper I and Paper II). Solve one full paper in 150 minutes, then check with the final answer key in the same archive. The latest paper is <b>February 2026</b>.</div>';
  } else {
    h += '<div class="pyq-list"><a class="glass" href="' + SRC.gbshse + '" target="_blank" rel="noopener">GBSHSE — announcements & answer keys<span>↗</span></a><a class="glass" href="' + SRC.gtetPortal + '" target="_blank" rel="noopener">GTET portal<span>↗</span></a><a class="glass" href="#ctet/pyq">CTET official papers (same pattern)<span>→</span></a></div>' +
      '<div class="note-box">GTET follows the same structure as CTET (CDP, two languages, Maths/EVS or Maths & Science / Social Studies). Official GTET question papers will be added here as soon as GBSHSE publishes them; until then, practise with the full GTET mocks above and the official CTET papers.</div>';
  }

  // syllabus
  h += sec("syllabus", "Syllabus tracker", "Tick off every topic", "Headings follow the official " + E.short + " syllabus. Your ticks are saved on this device.");
  var L = sylLists(exam), cur = L.filter(function (x) { return x.k === sylTab; })[0] || L[0];
  h += '<div class="tabs" id="sylTabs">' + L.map(function (x) { return '<button class="tab' + (x.k === cur.k ? " on" : "") + '" data-syl="' + x.k + '">' + x.label + "</button>"; }).join("") + "</div>";
  var tot = 0, ok = 0;
  var cards = cur.parts.map(function (p) {
    var n = 0;
    var items = p.t.map(function (t, i) { var id = p.h + "|" + i, c = !!syl[id]; tot++; if (c) { ok++; n++; } return '<label class="' + (c ? "ok" : "") + '"><input type="checkbox" data-id="' + esc(id) + '"' + (c ? " checked" : "") + "/><span>" + esc(t) + "</span></label>"; }).join("");
    return '<div class="syl-card glass"><h4>' + esc(p.h) + "<small>" + n + "/" + p.t.length + '</small></h4><div class="syl-bar"><i style="width:' + Math.round(n * 100 / p.t.length) + '%"></i></div>' + items + '<a class="chip" style="display:inline-block;margin-top:8px" href="#notes/' + p.n + '">Open notes →</a></div>';
  }).join("");
  h += '<p class="src-line" style="margin:0 0 10px"><b>' + ok + " of " + tot + "</b> topics done (" + Math.round(ok * 100 / tot) + "%)</p>";
  h += '<div class="syl">' + cards + "</div>";

  // faq
  h += sec("faq", "FAQ", "Common questions", "");
  h += '<div class="faq">' + faqs(E).map(function (f) { return '<details class="glass"><summary>' + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + "</div>";
  h += '<p class="src-line">Sources: ' + E.links.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + "</a>"; }).join(" · ") + ". Contact: " + E.contact + ".</p>";

  $("#hub").innerHTML = h;
  renderGrid();
}
function sec(id, eb, title, sub) { return '<div class="sec-h" id="' + exam + "-" + id + '"><div><div class="eyebrow">' + eb + "</div><h2>" + title + "</h2>" + (sub ? "<p>" + sub + "</p>" : "") + "</div></div>"; }

function glanceHTML(E) {
  if (glTab === "pattern") {
    return E.papers.map(function (p) { return "<h3>" + p.name + "</h3>" + table(["Section", "MCQs / Marks", "Status"], p.rows.concat([["<b>Total</b>", "<b>150</b>", "2½ hours"]])); }).join("") +
      "<h3>Key points</h3><ul>" + E.patternNotes.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }
  if (glTab === "elig") {
    return "<h3>Paper I (Classes I–V)</h3><ul>" + E.elig.p1.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      "<h3>Paper II (Classes VI–VIII)</h3><ul>" + E.elig.p2.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      "<h3>Remember</h3><ul>" + E.elig.notes.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }
  if (glTab === "qual") {
    return "<h3>Qualifying marks</h3>" + table(["Category", "Pass mark"], E.qualify) + "<ul>" + E.qualifyNotes.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      "<h3>Examination fee</h3>" + table(["Category", "One paper", "Both papers"], E.fees) + "<p>" + E.feeNote + "</p>";
  }
  return "<h3>On the exam day</h3><ul>" + E.day.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
}

function planHTML(E, days) {
  var wk = Math.max(1, Math.floor(days / 7));
  if (planTab === "beg") return "<h4>If you are starting from zero</h4><ul>" +
    "<li><b>Week 1:</b> CDP chapters 1–5 (development, heredity, Piaget, Vygotsky, Kohlberg) + worksheet C1. One hour daily of English comprehension.</li>" +
    "<li><b>Week 2:</b> CDP chapters 6–10 + worksheets C2–C4. Read the Language II notes and do L1.</li>" +
    "<li><b>Week 3:</b> Maths content and pedagogy (N1–N3) and EVS or your Paper II subject.</li>" +
    "<li><b>Week 4 onwards:</b> one full mock every 3 days; between mocks, revise only the topics you got wrong.</li>" +
    "<li>Pedagogy questions reward <b>child-centred, activity-based, inclusive</b> answers — avoid options with punishment, rote learning or labelling.</li></ul>" +
    "<p class='src-line'>About " + wk + " week" + (wk > 1 ? "s" : "") + " are left before " + E.short + " — compress the plan if needed.</p>";
  if (planTab === "mid") return "<h4>If you have studied before</h4><ul>" +
    "<li>Take one full mock now to find your weak sections.</li>" +
    "<li>Spend 70% of time on the two weakest sections; read the 'Exam trap' boxes in the notes.</li>" +
    "<li>Do every worksheet's Level 2 and Level 3; aim for 80%.</li>" +
    "<li>Solve at least two official CTET previous papers in exam conditions.</li>" +
    "<li>Target: <b>100+</b> in mocks (pass mark is 90 for General, 83 for reserved categories in GTET).</li></ul>";
  return "<h4>If you are already scoring 100+</h4><ul>" +
    "<li>Full mock every alternate day; analyse every wrong and guessed answer.</li>" +
    "<li>Work on speed: Language comprehension in 12 minutes per language; leave nothing blank — there is no negative marking.</li>" +
    "<li>Revise theorists, Acts and dates (RTE 2009, RPwD 2016, NCF 2005, NEP 2020) from the notes' tables.</li>" +
    "<li>Practise Paper II content at the senior-secondary level of difficulty the bulletin mentions.</li></ul>";
}

function faqs(E) {
  var g = E.key === "gtet";
  return [
    ["Is there negative marking?", "No. Every question carries one mark and there is no negative marking in " + E.short + ". Attempt every question."],
    ["Can I write both Paper I and Paper II?", "Yes. You may apply for either or both papers (both: Classes I–VIII). The fee is higher for both papers."],
    ["What are the pass marks?", g ? "60% (90/150) for General candidates and 55% (83/150) for SC, ST, OBC and PwD candidates, as per the GTET January 2027 bulletin." : "60% (90/150). Concessions for reserved categories are decided by the recruiting authority."],
    ["How long is the certificate valid?", "For life, as per the current bulletin. You can reappear to improve your score."],
    ["Which Language II should I choose?", g ? "GTET offers Konkani or Marathi as Language II (English is Language I). Choose the language you read and write most comfortably — the Language II section, including pedagogy, is set in that language." : "Any language from the list other than your Language I. Goa candidates can take, for example, English as Language I and Konkani (code 24), Marathi (code 11) or Hindi as Language II."],
    ["Are the mock tests on this portal the actual previous papers?", "No. They are original full-length mocks written on the official pattern and syllabus. Official previous papers are linked in the 'Previous papers' section."],
    ["Does qualifying " + E.short + " give me a job?", "No. It is an eligibility condition. Recruitment (for example GSSC primary teacher posts in Goa) is a separate process."]
  ];
}

function renderGrid() {
  var el = $("#wsGrid"); if (!el) return;
  var list = SHEETS.filter(function (s) { return curSub === "all" || s.subject === curSub; });
  el.innerHTML = list.map(function (s) {
    var st = stats(s.code), pct = Math.round(st.done * 100 / s.q.length);
    return '<a class="ws-card glass" href="#ws/' + s.code + '"><div class="ws-top"><div class="code s-' + s.code[0] + '">' + s.code + "</div><div><h4>" + esc(s.title) + "</h4><small>" + esc(s.subject) + " · " + s.q.length + " Qs</small></div></div>" +
      '<div class="bar"><i style="width:' + pct + '%"></i></div><div class="ws-foot"><span>' + (st.done ? st.done + "/" + s.q.length + " tried · " + st.right + " correct" : "Not started") + "</span><span>" + (pct === 100 ? "✅ Done" : pct + "%") + "</span></div></a>";
  }).join("") || '<div class="empty">No worksheet in this subject yet.</div>';
}

document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-sub]"); if (b) { curSub = b.getAttribute("data-sub"); $$(".fchip").forEach(function (x) { x.classList.toggle("on", x === b); }); renderGrid(); return; }
  b = e.target.closest("[data-gl]"); if (b) { glTab = b.getAttribute("data-gl"); $$("#glTabs .tab").forEach(function (x) { x.classList.toggle("on", x === b); }); $(".glance").innerHTML = glanceHTML(EXAMS[exam]); return; }
  b = e.target.closest("[data-plan]"); if (b) { planTab = b.getAttribute("data-plan"); $$("#planTabs .tab").forEach(function (x) { x.classList.toggle("on", x === b); }); $(".plan").innerHTML = planHTML(EXAMS[exam], Math.round((dt(EXAMS[exam].examDate) - today()) / 864e5)); return; }
  b = e.target.closest("[data-syl]"); if (b) { sylTab = b.getAttribute("data-syl"); put("tetSylTab", sylTab); var y = window.scrollY; renderHub(); window.scrollTo(0, y); return; }
});
document.addEventListener("change", function (e) {
  var c = e.target.closest(".syl-card input"); if (!c) return;
  var id = c.getAttribute("data-id"); if (c.checked) syl[id] = 1; else delete syl[id]; put(SKEY, syl);
  var y = window.scrollY; renderHub(); window.scrollTo(0, y);
});

/* ---------------- WORKSHEET ---------------- */
var LEVELS = [["L1", "LEVEL 1 · EASY", 0, .3], ["L2", "LEVEL 2 · MEDIUM", .3, .7], ["L3", "LEVEL 3 · ADVANCED", .7, 1]];
function lr(L, n) { n = n || cur.q.length; return [Math.round(L[2] * n), Math.round(L[3] * n)]; }
var cur = null, curTab = "learn", curLvl = "all", test = null, timerId = null;
function openSheet(code, tab) {
  var i = byCode(code); if (i < 0) { location.hash = exam; return; }
  cur = SHEETS[i]; curTab = tab || "learn"; curLvl = "all"; stopTest();
  $("#shCode").className = "code s-" + cur.code[0]; $("#shCode").textContent = cur.code;
  $("#shTitle").textContent = cur.title; $("#shSub").textContent = cur.subject + " · GTET & CTET practice · " + cur.q.length + " questions";
  $("#sheetNotes").href = "#notes/" + (cur.notes || "cdp");
  $("#prevSheet").onclick = function () { location.hash = "#ws/" + SHEETS[(i - 1 + SHEETS.length) % SHEETS.length].code; };
  $("#nextSheet").onclick = function () { location.hash = "#ws/" + SHEETS[(i + 1) % SHEETS.length].code; };
  renderTab();
}
$$("#tabs .tab").forEach(function (b) {
  b.onclick = function () {
    if (test && !test.done && !confirm("Leave the timed test? Your answers will be lost.")) return;
    stopTest(); curTab = b.getAttribute("data-t"); renderTab(); window.scrollTo({ top: 0, behavior: "smooth" });
  };
});
function renderTab() {
  $$("#tabs .tab").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-t") === curTab); });
  if (curTab === "learn") renderLearn(); else if (curTab === "practice") renderPractice(); else renderTestIntro();
}
function renderLearn() {
  var h = '<div class="concepts glass">';
  cur.concepts.forEach(function (b) {
    var t = b[0];
    if (t === "h") h += "<h3>" + rich(b[1]) + "</h3>";
    else if (t === "p") h += "<p>" + rich(b[1]) + "</p>";
    else if (t === "b") h += "<ul>" + b[1].map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("") + "</ul>";
    else if (t === "trap") h += '<div class="trap"><div class="lab">⚠ Exam trap</div><ul>' + b[1].map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("") + "</ul></div>";
  });
  h += '<div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn green" id="goPr">Start practice →</button><button class="btn gold" id="goTe">Take timed test</button><a class="btn ghost" href="#notes/' + (cur.notes || "cdp") + '">📘 Read full notes</a></div></div>';
  $("#pane").innerHTML = h;
  $("#goPr").onclick = function () { curTab = "practice"; renderTab(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  $("#goTe").onclick = function () { curTab = "test"; renderTab(); window.scrollTo({ top: 0, behavior: "smooth" }); };
}
function passageHTML(key) {
  var P = (cur.passages || {})[key]; if (!P) return "";
  return '<div class="passage"><div class="lab">📖 ' + esc(P.label) + "</div>" + String(P.text || "").split(/\n/).map(function (x) { return "<p>" + rich(x) + "</p>"; }).join("") + "</div>";
}
function qHTML(i, mode) {
  var q = cur.q[i], p = prog[cur.code] || {}, ans = mode === "practice" ? p[i] : (test ? test.ans[i] : undefined);
  var reveal = mode === "practice" ? ans !== undefined : (mode === "review");
  var h = '<div class="qcard glass" id="q' + i + '"><div class="qtop"><div class="qn">' + (i + 1) + '</div><div class="qt">' + esc(q[0]) + '</div></div><div class="opts">';
  q[1].forEach(function (o, k) {
    var cls = "opt";
    if (reveal) { if (k === q[2]) cls += " right"; else if (k === ans) cls += " wrong"; }
    else if (k === ans) cls += " sel";
    h += '<button class="' + cls + '" data-i="' + i + '" data-k="' + k + '"' + (reveal ? " disabled" : "") + '><span class="k">' + "ABCD"[k] + "</span><span>" + esc(o) + "</span></button>";
  });
  h += "</div>";
  if (reveal) { var ok = ans === q[2]; h += '<div class="expl">' + (ans === undefined ? '<b class="no">Not attempted.</b> ' : (ok ? '<b class="ok">✓ Correct.</b> ' : '<b class="no">✗ Correct answer: ' + "ABCD"[q[2]] + ".</b> ")) + rich(q[3]) + "</div>"; }
  return h + "</div>";
}
function listHTML(mode) {
  var h = "", lastP = null;
  LEVELS.forEach(function (L) {
    if (mode === "practice" && curLvl !== "all" && curLvl !== L[0]) return;
    h += '<div class="lvl-h"><span class="' + L[0] + '">' + L[1] + "</span><i></i></div>";
    var R = lr(L); for (var i = R[0]; i < R[1]; i++) { var pk = cur.q[i][4]; if (pk && pk !== lastP) h += passageHTML(pk); lastP = pk; h += qHTML(i, mode); }
  });
  return h;
}
function renderPractice() {
  var st = stats(cur.code);
  var lv = '<button class="lvl' + (curLvl === "all" ? " on" : "") + '" data-l="all">All ' + cur.q.length + "</button>" + LEVELS.map(function (L) { return '<button class="lvl' + (curLvl === L[0] ? " on" : "") + '" data-l="' + L[0] + '">' + L[0].replace("L", "Level ") + "</button>"; }).join("");
  $("#pane").innerHTML = '<div class="pbar glass"><span class="stat">Tried <b id="pDone">' + st.done + "</b>/" + cur.q.length + '</span><span class="stat">Correct <b id="pRight" style="color:var(--green)">' + st.right + '</b></span><span class="sp"></span>' + lv + '<button class="btn ghost" id="pReset">↺ Reset</button></div><div id="qs">' + listHTML("practice") + "</div>";
  $$(".pbar .lvl").forEach(function (b) { b.onclick = function () { curLvl = b.getAttribute("data-l"); renderPractice(); }; });
  $("#pReset").onclick = function () { if (confirm("Clear your answers for " + cur.code + "?")) { delete prog[cur.code]; save(); renderPractice(); toast("Progress cleared"); } };
  $("#qs").onclick = function (e) {
    var b = e.target.closest(".opt"); if (!b || b.disabled) return;
    var i = +b.getAttribute("data-i"), k = +b.getAttribute("data-k");
    (prog[cur.code] = prog[cur.code] || {})[i] = k; save();
    var card = $("#q" + i), tmp = document.createElement("div"); tmp.innerHTML = qHTML(i, "practice"); card.replaceWith(tmp.firstChild);
    var st = stats(cur.code); $("#pDone").textContent = st.done; $("#pRight").textContent = st.right;
    if (st.done === cur.q.length) toast("🎉 Sheet complete — " + st.right + "/" + cur.q.length + " correct!");
  };
}
function stopTest() { if (timerId) { clearInterval(timerId); timerId = null; } test = null; }
function renderTestIntro() {
  $("#pane").innerHTML = '<div class="result glass"><div style="font-size:40px">⏱</div><h3>Timed self-test</h3>' +
    '<p style="color:var(--muted);margin-top:6px;max-width:520px;margin-inline:auto;font-size:14px;line-height:1.6">Answers stay hidden until you submit — like the real exam. TET gives 1 minute per question (150 questions in 150 minutes).</p><div class="row" style="margin-top:16px">' +
    LEVELS.map(function (L) { var R = lr(L), n = R[1] - R[0]; return '<button class="btn" data-n="' + L[0] + '">Level ' + L[0].slice(1) + " · " + n + " Qs · " + n + " min</button>"; }).join("") +
    '<button class="btn gold" data-n="all">Full sheet · ' + cur.q.length + " Qs · " + cur.q.length + " min</button></div></div>";
  $$("#pane [data-n]").forEach(function (b) { b.onclick = function () { startTest(b.getAttribute("data-n")); }; });
}
function startTest(which) {
  var idx = []; LEVELS.forEach(function (L) { if (which === "all" || which === L[0]) { var R = lr(L); for (var i = R[0]; i < R[1]; i++) idx.push(i); } });
  test = { idx: idx, ans: {}, left: idx.length * 60, done: false };
  var h = '<div class="pbar glass"><span class="timer" id="tm"></span><span class="stat">Answered <b id="tA">0</b>/' + idx.length + '</span><span class="sp"></span><button class="btn green" id="tSub">Submit test</button></div><div id="qs">', lastP = null;
  idx.forEach(function (i) { var pk = cur.q[i][4]; if (pk && pk !== lastP) h += passageHTML(pk); lastP = pk; h += qHTML(i, "test"); });
  $("#pane").innerHTML = h + '</div><div style="text-align:center;margin:18px 0"><button class="btn green" id="tSub2">Submit test</button></div>';
  $("#qs").onclick = function (e) {
    var b = e.target.closest(".opt"); if (!b || !test || test.done) return;
    var i = +b.getAttribute("data-i"), k = +b.getAttribute("data-k");
    if (test.ans[i] === k) delete test.ans[i]; else test.ans[i] = k;
    $$(".opt", $("#q" + i)).forEach(function (o) { o.classList.toggle("sel", test.ans[i] === +o.getAttribute("data-k")); });
    $("#tA").textContent = Object.keys(test.ans).length;
  };
  $("#tSub").onclick = $("#tSub2").onclick = function () { var un = test.idx.length - Object.keys(test.ans).length; if (un > 0 && !confirm(un + " question(s) not answered. Submit anyway?")) return; finishTest(); };
  tick(); timerId = setInterval(tick, 1000); window.scrollTo({ top: 0, behavior: "smooth" });
}
function tick() {
  if (!test) return;
  var m = Math.floor(test.left / 60), s = test.left % 60, el = $("#tm");
  if (el) { el.textContent = "⏱ " + m + ":" + (s < 10 ? "0" : "") + s; el.classList.toggle("low", test.left <= 60); }
  if (test.left <= 0) { toast("Time up! Submitting…"); finishTest(); return; }
  test.left--;
}
function finishTest() {
  if (!test || test.done) return; test.done = true; if (timerId) { clearInterval(timerId); timerId = null; }
  var n = test.idx.length, r = 0, w = 0;
  test.idx.forEach(function (i) { if (test.ans[i] === undefined) return; if (test.ans[i] === cur.q[i][2]) r++; else w++; });
  if (window.EBStudy && EBStudy.markTest) EBStudy.markTest("TET-" + cur.code, r, n);
  var p = prog[cur.code] = prog[cur.code] || {}; test.idx.forEach(function (i) { if (test.ans[i] !== undefined && p[i] === undefined) p[i] = test.ans[i]; }); save();
  var pct = Math.round(r * 100 / n), col = pct >= 70 ? "var(--green)" : pct >= 45 ? "var(--amber)" : "var(--red)";
  var msg = pct >= 80 ? "Excellent! Exam-ready on this topic." : pct >= 60 ? "Good — that is above the 60% pass line. Review the wrong ones." : pct >= 40 ? "Fair. Re-read the key points and try again." : "Revise the notes first, then retake.";
  var h = '<div class="result glass"><div class="ring" style="background:conic-gradient(' + col + " " + pct * 3.6 + 'deg,rgba(27,42,107,.1) 0)"><div>' + r + "/" + n + "</div></div><h3>" + msg + "</h3>" +
    '<div class="row"><div class="rbox" style="color:var(--green)"><b>' + r + '</b>Correct</div><div class="rbox" style="color:var(--red)"><b>' + w + '</b>Wrong</div><div class="rbox"><b>' + (n - r - w) + '</b>Skipped</div><div class="rbox" style="color:var(--navy)"><b>' + pct + "%</b>Score</div></div>" +
    '<div class="row" style="margin-top:16px"><button class="btn" id="again">Retake</button><button class="btn ghost" id="toLearn">Key points</button></div></div><h3 style="font-family:var(--display);color:var(--navy);margin:10px 0">Answer review</h3>';
  var lastP = null; test.idx.forEach(function (i) { var pk = cur.q[i][4]; if (pk && pk !== lastP) h += passageHTML(pk); lastP = pk; h += qHTML(i, "review"); });
  $("#pane").innerHTML = h;
  $("#again").onclick = function () { stopTest(); renderTestIntro(); };
  $("#toLearn").onclick = function () { stopTest(); curTab = "learn"; renderTab(); };
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------- NOTES ---------------- */
var qstat = { r: 0, t: 0 };
function openNotes(id) {
  var nb = NOTES[id], meta = NOTES_META.filter(function (n) { return n.id === id; })[0];
  if (!nb || !meta) { location.hash = exam; return; }
  $("#nbTitle").textContent = meta.ico + " " + meta.title;
  $("#toc").innerHTML = nb.chapters.map(function (c, i) { return '<a href="#notes/' + id + "/" + i + '" data-i="' + i + '">' + esc(c.title) + "</a>"; }).join("");
}
function showChapter(id, i) {
  qstat = { r: 0, t: 0 };
  var nb = NOTES[id]; if (!nb) return; i = Math.max(0, Math.min(nb.chapters.length - 1, i | 0));
  if (window.EBStudy && EBStudy.markRead) EBStudy.markRead("tet-" + id, i);
  $("#doc").innerHTML = '<div class="ch-count">Chapter ' + (i + 1) + " of " + nb.chapters.length + "</div>" + nb.chapters[i].html + '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:26px">' +
    (i > 0 ? '<a class="btn ghost" href="#notes/' + id + "/" + (i - 1) + '">‹ Previous</a>' : "<span></span>") +
    (i < nb.chapters.length - 1 ? '<a class="btn" href="#notes/' + id + "/" + (i + 1) + '">Next chapter ›</a>' : '<a class="btn green" href="#' + exam + '/practice">Practise this subject →</a>') + "</div>";
  $$("#toc a").forEach(function (a) { a.classList.toggle("on", +a.getAttribute("data-i") === i); });
  var nq = $$("#doc .mcq").length;
  if (nq) $("#doc").insertAdjacentHTML("beforeend", '<div class="qscore" id="qscore">✅ <span id="qsc">0</span> right · <span id="qtr">0</span>/' + nq + " quick-check MCQs tried</div>");
}
$("#tocBtn").addEventListener("click", function () { $("#toc").classList.toggle("open"); });
$("#toc").addEventListener("click", function (e) { if (e.target.closest("a")) $("#toc").classList.remove("open"); });
$("#doc").addEventListener("click", function (e) {
  var b = e.target.closest(".mo"); if (!b || b.disabled) return;
  var box = b.closest(".mcq"), a = box.getAttribute("data-a"), k = b.getAttribute("data-k");
  $$(".mo", box).forEach(function (o) { o.disabled = true; var kk = o.getAttribute("data-k"); if (kk === a) o.classList.add("right"); else if (kk === k) o.classList.add("wrong"); });
  var fb = $(".mfb", box); if (k === a) { fb.className = "mfb ok"; fb.textContent = "✓ Correct!"; qstat.r++; } else { fb.className = "mfb no"; fb.textContent = "✗ Correct answer: " + a; }
  qstat.t++; if ($("#qsc")) { $("#qsc").textContent = qstat.r; $("#qtr").textContent = qstat.t; }
});
$("#zoom").addEventListener("click", function () { this.classList.remove("on"); });

/* ---------------- ROUTER ---------------- */
var lastNotes = null;
function backHref() { return "#" + exam; }
function route() {
  var h = location.hash.replace(/^#/, ""), parts = h.split("/");
  ["home", "sheet", "notes"].forEach(function (v) { $("#v-" + v).classList.remove("on"); });
  $("#sheetBack").href = backHref() + "/practice"; $("#notesBack").href = backHref() + "/study";
  if (parts[0] === "ws" && parts[1]) { $("#v-sheet").classList.add("on"); if (!cur || cur.code !== parts[1]) openSheet(parts[1], parts[2]); window.scrollTo(0, 0); return; }
  if (parts[0] === "notes" && parts[1]) { $("#v-notes").classList.add("on"); if (lastNotes !== parts[1]) { openNotes(parts[1]); lastNotes = parts[1]; } showChapter(parts[1], +(parts[2] || 0)); window.scrollTo(0, 0); return; }
  stopTest(); cur = null; lastNotes = null;
  if (parts[0] === "gtet" || parts[0] === "ctet") { exam = parts[0]; put("tetExam", exam); }
  $("#v-home").classList.add("on"); renderHub();
  var target = parts[1] ? document.getElementById(exam + "-" + parts[1]) : null;
  if (target) setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30); else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
window.addEventListener("beforeunload", function (e) { if (test && !test.done) { e.preventDefault(); e.returnValue = ""; } });
if (window.EBStudy && EBStudy.onChange) EBStudy.onChange(function () { if ($("#v-home").classList.contains("on")) renderGrid(); });
route();
})();
