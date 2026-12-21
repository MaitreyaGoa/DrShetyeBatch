// ── PASSWORD SWITCH ─────────────────────────────────────────
// true  = every test asks for its password (currently "excelbicholim" for all tests)
// false = tests open with the student's name only
var REQUIRE_PASSWORDS = true;

// ╔══════════════════════════════════════════════════════════╗
// ║         Dr Shetye Academic Program – MASTER CONFIG       ║
// ║  Edit this file to control tests, PDFs, question bank    ║
// ║  Admin access: Google sign-in only (see admin-gate.js)   ║
// ╚══════════════════════════════════════════════════════════╝

var SCRIPT_URL     = "https://script.google.com/macros/s/AKfycbwc7NM-tgwtxCjZOOyLaFnLe41spGbr-0hzmYChly6cXjbzV4jrXSmelLxXN9IxPK2ZBA/exec";

// ──────────────────────────────────────────────────────────
// 00. DAILY TESTS — retired (Daily Quiz section removed from homepage).
//     Kept as an empty list so older pages that read it do not break.
// ──────────────────────────────────────────────────────────
var DAILY_TESTS = [];

// ──────────────────────────────────────────────────────────
// 0. MONTHLY TESTS  (Monthly Full Tests — English + Reasoning + Maths + GK)
//    100 marks · 4 sections × 25 marks · 90 minutes
// ──────────────────────────────────────────────────────────
var MONTHLY_TESTS = [
  {
    id:          "monthly_may26",
    month:       "May",
    title:       "May 2026 Monthly Full Test",
    description: "English 25Q · Reasoning 25Q · Maths 25Q · GK 25Q · 100 Questions",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  100,
    sections:    { "English": 25, "Reasoning": 25, "Maths": 25, "General Knowledge": 25 },
    questionsFile: "questions/monthly_may25.js",
    live:        true
  },
    {
    id:          "monthly_june26",
    month:       "June",
    title:       "June 2026 Monthly Full Test",
    description: "English 25Q · Reasoning 25Q · Maths 25Q · GK 25Q · 100 Questions",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  100,
    sections:    { "English": 25, "Reasoning": 25, "Maths": 25, "General Knowledge": 25 },
    questionsFile: "questions/monthly_jun25.js",
    live:        true
  }
  ,{
    id:          "monthly_july26",
    month:       "July",
    title:       "July 2026 Monthly Full Test",
    description: "English 25Q · Reasoning 25Q · Maths 25Q · GK 25Q · 100 Questions",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  100,
    sections:    { "English": 25, "Reasoning": 25, "Maths": 25, "General Knowledge": 25 },
    questionsFile: "questions/monthly_jul25.js",
    live:        true
  }
  ,{
    id:          "monthly_aug26",
    month:       "August",
    title:       "August 2026 Monthly Full Test",
    description: "English 25Q · Reasoning 25Q · Maths 25Q · GK 25Q · 100 Questions",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  100,
    sections:    { "English": 25, "Reasoning": 25, "Maths": 25, "General Knowledge": 25 },
    questionsFile: "questions/monthly_aug26.js",
    live:        true
  }
  ,{
    id:          "monthly_sep26",
    month:       "September",
    title:       "September 2026 Monthly Full Test",
    description: "English 25Q · Reasoning 25Q · Maths 25Q · GK 25Q · 100 Questions",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  100,
    sections:    { "English": 25, "Reasoning": 25, "Maths": 25, "General Knowledge": 25 },
    questionsFile: "questions/monthly_sep26.js",
    live:        true
  }
  ,{
    id:          "monthly_oct26",
    month:       "October",
    title:       "October 2026 Monthly Full Test",
    description: "English 25Q · Reasoning 25Q · Maths 25Q · GK 25Q · 100 Questions",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  100,
    sections:    { "English": 25, "Reasoning": 25, "Maths": 25, "General Knowledge": 25 },
    questionsFile: "questions/monthly_oct26.js",
    live:        false
  }
];

// ──────────────────────────────────────────────────────────
// 1a. GSSC TESTS  (Goa State Service Commission — PC / Clerk / Junior posts)
// ──────────────────────────────────────────────────────────
var GSSC_TESTS = [
  // ── NEW 21 Dec 2026 · GSSC Advt 5 & 6 of 2026 — CBT-I mocks (Konkani 10 · English 20 · Numerical 10 · Reasoning 20) + MTS CBT-II ──
  {
    id:          "gssc_advt56_cbt1_mock1",
    title:       "GSSC Advt 5 & 6 CBT-I Mock 1 (MTS · Driver · Sailor · Vet Asst · FSO)",
    description: "CBT-I for all 28 posts of Advt 5 & 6 of 2026 · Konkani 10 · English 20 · Numerical 10 · Reasoning 20 · 60 Questions · best official PYQs",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    {"Konkani":  10, "English":  20, "Numerical Ability":  10, "Reasoning":  20},
    questionsFile: "questions/gssc_advt56_cbt1_mock1.js",
    live:        true
  },
  {
    id:          "gssc_advt56_cbt1_mock2",
    title:       "GSSC Advt 5 & 6 CBT-I Mock 2 (MTS · Driver · Sailor · Vet Asst · FSO)",
    description: "CBT-I for all 28 posts of Advt 5 & 6 of 2026 · Konkani 10 · English 20 · Numerical 10 · Reasoning 20 · 60 Questions · best official PYQs",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    {"Konkani":  10, "English":  20, "Numerical Ability":  10, "Reasoning":  20},
    questionsFile: "questions/gssc_advt56_cbt1_mock2.js",
    live:        true
  },
  {
    id:          "gssc_advt56_cbt1_mock3",
    title:       "GSSC Advt 5 & 6 CBT-I Mock 3 (MTS · Driver · Sailor · Vet Asst · FSO)",
    description: "CBT-I for all 28 posts of Advt 5 & 6 of 2026 · Konkani 10 · English 20 · Numerical 10 · Reasoning 20 · 60 Questions · best official PYQs",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    {"Konkani":  10, "English":  20, "Numerical Ability":  10, "Reasoning":  20},
    questionsFile: "questions/gssc_advt56_cbt1_mock3.js",
    live:        true
  },
  {
    id:          "gssc_advt5_mts_cbt2_mock1",
    title:       "GSSC MTS / Bailiff / Court Master CBT-II Mock 1",
    description: "Advt 5 of 2026 CBT-II · English 20 · Numerical 10 · Reasoning 10 · Basic Computer Knowledge 20 · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    {"English":  20, "Numerical Ability":  10, "Reasoning":  10, "Computer Knowledge":  20},
    questionsFile: "questions/gssc_advt5_mts_cbt2_mock1.js",
    live:        true
  },
  // ── History of Goa — Full Mock Tests (GSSC CBT-II pattern, 40 Q each) ──
  {
    id:          "goa_history_mock14",
    title:       "History of Goa — Full Mock Test 14",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock14.js",
    live:        true
  },
  {
    id:          "goa_history_mock13",
    title:       "History of Goa — Full Mock Test 13",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock13.js",
    live:        true
  },
  {
    id:          "goa_history_mock12",
    title:       "History of Goa — Full Mock Test 12",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock12.js",
    live:        true
  },
  {
    id:          "goa_history_mock11",
    title:       "History of Goa — Full Mock Test 11",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock11.js",
    live:        true
  },
  {
    id:          "goa_history_mock10",
    title:       "History of Goa — Full Mock Test 10",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock10.js",
    live:        true
  },
  {
    id:          "goa_history_mock09",
    title:       "History of Goa — Full Mock Test 9",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock09.js",
    live:        true
  },
  {
    id:          "goa_history_mock08",
    title:       "History of Goa — Full Mock Test 8",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock08.js",
    live:        true
  },
  {
    id:          "goa_history_mock07",
    title:       "History of Goa — Full Mock Test 7",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock07.js",
    live:        true
  },
  {
    id:          "goa_history_mock06",
    title:       "History of Goa — Full Mock Test 6",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock06.js",
    live:        true
  },
  {
    id:          "goa_history_mock05",
    title:       "History of Goa — Full Mock Test 5",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock05.js",
    live:        true
  },
  {
    id:          "goa_history_mock04",
    title:       "History of Goa — Full Mock Test 4",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock04.js",
    live:        true
  },
  {
    id:          "goa_history_mock03",
    title:       "History of Goa — Full Mock Test 3",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock03.js",
    live:        true
  },
  {
    id:          "goa_history_mock02",
    title:       "History of Goa — Full Mock Test 2",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock02.js",
    live:        true
  },
  {
    id:          "goa_history_mock01",
    title:       "History of Goa — Full Mock Test 1",
    description: "GSSC CBT-II pattern · History of Goa · 40 Questions · Ancient Goa to Liberation, village system, culture & eminent people",
    password:    "excelbicholim",
    duration:    2400,
    totalMarks:  40,
    sections:    { "History of Goa": 40 },
    questionsFile: "questions/goa_history_mock01.js",
    live:        true
  },
  // ── GSSC LDC / JA / DEO CBT-II Mocks — 2026 pattern (English 30 · Numerical 10 · Reasoning 20 · Computer 20) ──


  {
    id:          "ldc_cbt2_mock04",
    title:       "GSSC LDC CBT-II Full Mock Test 4",
    description: "LDC / Recovery Clerk · Junior Assistant · DEO CBT-II · English · Numerical · Reasoning · Computer Proficiency · 80 Questions",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 30, "Numerical Ability": 10, "Reasoning": 20, "Computer Knowledge": 20 },
    questionsFile: "questions/ldc_cbt2_mock04.js",
    live:        true
  },
  {
    id:          "ldc_cbt2_mock03",
    title:       "GSSC LDC CBT-II Full Mock Test 3",
    description: "LDC / Recovery Clerk · Junior Assistant · DEO CBT-II · English · Numerical · Reasoning · Computer Proficiency · 80 Questions",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 30, "Numerical Ability": 10, "Reasoning": 20, "Computer Knowledge": 20 },
    questionsFile: "questions/ldc_cbt2_mock03.js",
    live:        true
  },
  {
    id:          "ldc_cbt2_mock02",
    title:       "GSSC LDC CBT-II Full Mock Test 2",
    description: "LDC / Recovery Clerk · Junior Assistant · DEO CBT-II · English · Numerical · Reasoning · Computer Proficiency · 80 Questions",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 30, "Numerical Ability": 10, "Reasoning": 20, "Computer Knowledge": 20 },
    questionsFile: "questions/ldc_cbt2_mock02.js",
    live:        true
  },
  {
    id:          "ldc_cbt2_mock01",
    title:       "GSSC LDC CBT-II Full Mock Test 1",
    description: "LDC / Recovery Clerk · Junior Assistant · DEO CBT-II · English · Numerical · Reasoning · Computer Proficiency · 80 Questions",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 30, "Numerical Ability": 10, "Reasoning": 20, "Computer Knowledge": 20 },
    questionsFile: "questions/ldc_cbt2_mock01.js",
    live:        true
  },
  {
    id:          "ldc_cbt2_mock05",
    title:       "GSSC LDC CBT-II Full Mock Test 5",
    description: "LDC / Recovery Clerk · Junior Assistant · DEO · DTP CBT-II (3 Jan 2027) · English 30 · Numerical 10 · Reasoning 20 · Computer 20 · 80 Questions · PYQ-based",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    {"English":  30, "Numerical Ability":  10, "Reasoning":  20, "Computer Knowledge":  20},
    questionsFile: "questions/ldc_cbt2_mock05.js",
    live:        true
  },
  {
    id:          "ldc_cbt2_mock06",
    title:       "GSSC LDC CBT-II Full Mock Test 6",
    description: "LDC / Recovery Clerk · Junior Assistant · DEO · DTP CBT-II (3 Jan 2027) · English 30 · Numerical 10 · Reasoning 20 · Computer 20 · 80 Questions · PYQ-based",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    {"English":  30, "Numerical Ability":  10, "Reasoning":  20, "Computer Knowledge":  20},
    questionsFile: "questions/ldc_cbt2_mock06.js",
    live:        true
  },
  // ── GSSC LDC / Recovery Clerk CBT-I Mocks (Konkani 10 · English 20 · Reasoning-I 10 · Numerical 10 · Reasoning-II 10) ──
  // Homepage shows the list newest-first, so these appear at the top of "GSSC Mock Tests" (Test 8 → Test 1).
  {
    id:          "ldc_mock01",
    title:       "GSSC LDC Full Mock Test 1",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock01.js",
    live:        true
  },
  {
    id:          "ldc_mock02",
    title:       "GSSC LDC Full Mock Test 2",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock02.js",
    live:        true
  },
  {
    id:          "ldc_mock03",
    title:       "GSSC LDC Full Mock Test 3",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock03.js",
    live:        true
  },
  {
    id:          "ldc_mock04",
    title:       "GSSC LDC Full Mock Test 4",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock04.js",
    live:        true
  },
  {
    id:          "ldc_mock05",
    title:       "GSSC LDC Full Mock Test 5",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock05.js",
    live:        true
  },
  {
    id:          "ldc_mock06",
    title:       "GSSC LDC Full Mock Test 6",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock06.js",
    live:        true
  },
  {
    id:          "ldc_mock07",
    title:       "GSSC LDC Full Mock Test 7",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock07.js",
    live:        true
  },
  {
    id:          "ldc_mock08",
    title:       "GSSC LDC Full Mock Test 8",
    description: "LDC / Recovery Clerk CBT-I · Konkani · English · Reasoning · Numerical · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/ldc_mock08.js",
    live:        true
  },

  // ── CBT-II Mocks for all 14 posts of GSSC Advt. No. 2 of 2026, grouped exactly as GSSC conducts CBT-II ──
  // Group A common paper: Platoon Cdr, PC Armed, Asst Supdt, Warden, Matron, Lascar, Escort (History of Goa)
  // Forest common paper: Round Forester + Forest Guard (Geography of Goa) · Separate: RFO (80 marks/100 min), PC Driver, Greaser, Electrician
  // Listed bottom-up because the homepage shows newest-first. Add new mocks of a group directly after that group's last entry.
  {
    id:          "gssc_cbt2_electrician_mock1",
    title:       "CBT 2 Electrician Mock 1",
    description: "CBT-II · Constable (Electrician) · Reasoning · Numerical · English · Trade (Electrician) · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Trade (Electrician)": 20 },
    questionsFile: "questions/gssc_cbt2_electrician_mock1.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_electrician_mock2",
    title:       "CBT 2 Electrician Mock 2",
    description: "CBT-II · Constable (Electrician) · Reasoning · Numerical · English · Trade (Electrician) · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Trade (Electrician)": 20 },
    questionsFile: "questions/gssc_cbt2_electrician_mock2.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_electrician_mock3",
    title:       "CBT 2 Electrician Mock 3",
    description: "CBT-II · Constable (Electrician) · Reasoning · Numerical · English · Trade (Electrician) · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Trade (Electrician)": 20 },
    questionsFile: "questions/gssc_cbt2_electrician_mock3.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_greaser_mock1",
    title:       "CBT 2 Greaser Mock 1",
    description: "CBT-II · Constable (Greaser) · Reasoning · Numerical · English · Trade (Diesel Mechanic / Fitter) · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Trade (Diesel Mechanic / Fitter)": 20 },
    questionsFile: "questions/gssc_cbt2_greaser_mock1.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_greaser_mock2",
    title:       "CBT 2 Greaser Mock 2",
    description: "CBT-II · Constable (Greaser) · Reasoning · Numerical · English · Trade (Diesel Mechanic / Fitter) · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Trade (Diesel Mechanic / Fitter)": 20 },
    questionsFile: "questions/gssc_cbt2_greaser_mock2.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_greaser_mock3",
    title:       "CBT 2 Greaser Mock 3",
    description: "CBT-II · Constable (Greaser) · Reasoning · Numerical · English · Trade (Diesel Mechanic / Fitter) · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Trade (Diesel Mechanic / Fitter)": 20 },
    questionsFile: "questions/gssc_cbt2_greaser_mock3.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_rfo_mock1",
    title:       "CBT 2 RFO Mock 1",
    description: "CBT-II · Range Forest Officer · Reasoning · Numerical · English · Subject (Forestry & Science) · 80 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Subject (Forestry & Science)": 40 },
    questionsFile: "questions/gssc_cbt2_rfo_mock1.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_rfo_mock2",
    title:       "CBT 2 RFO Mock 2",
    description: "CBT-II · Range Forest Officer · Reasoning · Numerical · English · Subject (Forestry & Science) · 80 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Subject (Forestry & Science)": 40 },
    questionsFile: "questions/gssc_cbt2_rfo_mock2.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_rfo_mock3",
    title:       "CBT 2 RFO Mock 3",
    description: "CBT-II · Range Forest Officer · Reasoning · Numerical · English · Subject (Forestry & Science) · 80 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Subject (Forestry & Science)": 40 },
    questionsFile: "questions/gssc_cbt2_rfo_mock3.js",
    live:        true
  },


  {
    id:          "gssc_cbt2_rfo_mock4",
    title:       "CBT 2 RFO Mock 4",
    description: "CBT-II · Range Forest Officer · Reasoning · Numerical · English · Subject (Forestry & Science) · 80 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Subject (Forestry & Science)": 40 },
    questionsFile: "questions/gssc_cbt2_rfo_mock4.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_rfo_mock5",
    title:       "CBT 2 RFO Mock 5",
    description: "CBT-II · Range Forest Officer (3 Jan 2027) · Reasoning · Numerical · English (PYQ) · Subject (Forestry & Science, incl. Goa forests) · 80 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    {"Reasoning":  10, "Numerical Ability":  10, "English":  20, "Subject (Forestry & Science)":  40},
    questionsFile: "questions/gssc_cbt2_rfo_mock5.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_rfo_mock6",
    title:       "CBT 2 RFO Mock 6",
    description: "CBT-II · Range Forest Officer (3 Jan 2027) · Reasoning · Numerical · English (PYQ) · Subject (Forestry & Science, incl. Goa forests) · 80 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    {"Reasoning":  10, "Numerical Ability":  10, "English":  20, "Subject (Forestry & Science)":  40},
    questionsFile: "questions/gssc_cbt2_rfo_mock6.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_pcdriver_mock1",
    title:       "CBT 2 PC Driver Mock 1",
    description: "CBT-II · Police Constable Driver (Grade-III) · Reasoning · Numerical · English · Traffic Rules & Vehicle Maintenance · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Traffic Rules & Vehicle Maintenance": 20 },
    questionsFile: "questions/gssc_cbt2_pcdriver_mock1.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_pcdriver_mock2",
    title:       "CBT 2 PC Driver Mock 2",
    description: "CBT-II · Police Constable Driver (Grade-III) · Reasoning · Numerical · English · Traffic Rules & Vehicle Maintenance · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Traffic Rules & Vehicle Maintenance": 20 },
    questionsFile: "questions/gssc_cbt2_pcdriver_mock2.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_pcdriver_mock3",
    title:       "CBT 2 PC Driver Mock 3",
    description: "CBT-II · Police Constable Driver (Grade-III) · Reasoning · Numerical · English · Traffic Rules & Vehicle Maintenance · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Traffic Rules & Vehicle Maintenance": 20 },
    questionsFile: "questions/gssc_cbt2_pcdriver_mock3.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_pcdriver_mock4",
    title:       "CBT 2 PC Driver Mock 4",
    description: "CBT-II · Police Constable Driver (Grade-III) · Reasoning · Numerical · English · Traffic Rules & Vehicle Maintenance · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Traffic Rules & Vehicle Maintenance": 20 },
    questionsFile: "questions/gssc_cbt2_pcdriver_mock4.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_forest_mock1",
    title:       "CBT 2 Forest Mock 1",
    description: "CBT-II · Round Forester · Forest Guard · Reasoning · Numerical · English · Geography of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Geography of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_forest_mock1.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_forest_mock2",
    title:       "CBT 2 Forest Mock 2",
    description: "CBT-II · Round Forester · Forest Guard · Reasoning · Numerical · English · Geography of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Geography of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_forest_mock2.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_forest_mock3",
    title:       "CBT 2 Forest Mock 3",
    description: "CBT-II · Round Forester · Forest Guard · Reasoning · Numerical · English · Geography of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Geography of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_forest_mock3.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_forest_mock4",
    title:       "CBT 2 Forest Mock 4",
    description: "CBT-II · Round Forester · Forest Guard · Reasoning · Numerical · English · Geography of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "Geography of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_forest_mock4.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_groupA_mock1",
    title:       "CBT 2 Group A Mock 1",
    description: "CBT-II · Platoon Cdr · PC Armed · Asst Supdt · Warden · Matron · Lascar · Escort · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_groupA_mock1.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_groupA_mock2",
    title:       "CBT 2 Group A Mock 2",
    description: "CBT-II · Platoon Cdr · PC Armed · Asst Supdt · Warden · Matron · Lascar · Escort · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_groupA_mock2.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_groupA_mock3",
    title:       "CBT 2 Group A Mock 3",
    description: "CBT-II · Platoon Cdr · PC Armed · Asst Supdt · Warden · Matron · Lascar · Escort · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_groupA_mock3.js",
    live:        true
  },
  {
    id:          "gssc_cbt2_groupA_mock4",
    title:       "CBT 2 Group A Mock 4",
    description: "CBT-II · Platoon Cdr · PC Armed · Asst Supdt · Warden · Matron · Lascar · Escort · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_cbt2_groupA_mock4.js",
    live:        true
  },

  // ── Goa Police CBT-II Mocks (GSSC Advt. No. 2 of 2026: Reasoning 10 · Numerical 10 · English 20 · History of Goa 20) ──
  // Kept at the END of this list so they show ABOVE the LDC mocks (homepage is newest-first).
  // Add Mock 2, 3, 4 … after this entry.
  {
    id:          "gssc_police_cbt2_mock1",
    title:       "CBT 2 Goa Police Mock 1",
    description: "Police Constable CBT-II · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_police_cbt2_mock1.js",
    live:        true
  },
  {
    id:          "gssc_police_cbt2_mock2",
    title:       "CBT 2 Goa Police Mock 2",
    description: "Police Constable CBT-II · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_police_cbt2_mock2.js",
    live:        true
  },
  {
    id:          "gssc_police_cbt2_mock3",
    title:       "CBT 2 Goa Police Mock 3",
    description: "Police Constable CBT-II · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_police_cbt2_mock3.js",
    live:        true
  },
  {
    id:          "gssc_police_cbt2_mock4",
    title:       "CBT 2 Goa Police Mock 4",
    description: "Police Constable CBT-II · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_police_cbt2_mock4.js",
    live:        true
  },
  {
    id:          "gssc_police_cbt2_mock5",
    title:       "CBT 2 Goa Police Mock 5",
    description: "Police Constable CBT-II · Reasoning · Numerical · English · History of Goa · 60 Questions · No negative marking",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning": 10, "Numerical Ability": 10, "English": 20, "History of Goa": 20 },
    questionsFile: "questions/gssc_police_cbt2_mock5.js",
    live:        true
  }
];

// ──────────────────────────────────────────────────────────
// 1b. GPSC TESTS  (Goa Public Service Commission — JSO / Group A & B)
// ──────────────────────────────────────────────────────────
var GPSC_TESTS = [
  // ── NEW 21 Dec 2026 · JSO Screening Test (CBRT) — next stage after pre-screening · 75 marks · 90 min ──

  {
    id:          "fulltest3",
    title:       "JSO Pre-Screening Test 1",
    description: "General Intelligence & Reasoning 50Q · English 10Q",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "General Intelligence & Reasoning": 50, "English Comprehension": 10 },
    questionsFile: "questions/fulltest3.js",
    live:        true
  },
  {
    id:          "fulltest5",
    title:       "JSO Pre-Screening Test 2",
    description: "General Intelligence & Reasoning 50Q · English 10Q",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "General Intelligence & Reasoning": 50, "English Comprehension": 10 },
    questionsFile: "questions/fulltest5.js",
    live:        true
  },
  {
    id:          "fulltest6",
    title:       "JSO Pre-Screening Test 3",
    description: "General Intelligence & Reasoning 50Q · English 10Q",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "General Intelligence & Reasoning": 50, "English Comprehension": 10 },
    questionsFile: "questions/fulltest6.js",
    live:        true
  },
  {
    id:          "fulltest7",
    title:       "JSO Pre-Screening Test 4",
    description: "General Intelligence & Reasoning 50Q · English 10Q",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "General Intelligence & Reasoning": 50, "English Comprehension": 10 },
    questionsFile: "questions/fulltest7.js",
    live:        true
  },
  {
    id:          "gpsc_jso_screening_mock1",
    title:       "GPSC JSO Screening Test — Mock 1",
    description: "Junior Scale Officer (GCS) Screening CBRT pattern · Reasoning 25 · English 10 · Polity 10 · Current Affairs 10 · History 5 · Geography 5 · Environment 5 · Sci & Tech 5 · 75 Q · 90 min",
    password:    "excelbicholim",
    duration:    5400,
    totalMarks:  75,
    sections:    {"Reasoning & Analytical Ability":  25, "English":  10, "Polity & Governance":  10, "Current Affairs":  10, "History & National Movement":  5, "Geography":  5, "Environment & Ecology":  5, "Science & Technology":  5},
    questionsFile: "questions/gpsc_jso_screening_mock1.js",
    live:        true
  }

];

// Keep FULL_TESTS as combined for backward compatibility
var FULL_TESTS = GSSC_TESTS.concat(GPSC_TESTS);

// ──────────────────────────────────────────────────────────
// 2. PREVIOUS YEAR QUESTION TESTS (PYQ)
// ──────────────────────────────────────────────────────────
var PYQ_TESTS = [
  {
    id:          "pyq_gssc1",
    title:       "Goa Police Constable — PYQ Paper 1",
    description: "Official GSSC Police Constable paper · 50 Questions · English 30 | Maths 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    3900,
    totalMarks:  50,
    sections:    { "English": 30, "Maths": 10, "Reasoning": 10 },
    questionsFile: "questions/pyq_gssc1.js",
    live:        true
  },

  {
    id:          "pyq_gssc2",
    title:       "Goa Police Constable — PYQ Paper 2",
    description: "Official GSSC Police Constable paper · 50 Questions · English 30 | Maths 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    3900,
    totalMarks:  50,
    sections:    { "English": 30, "Maths": 10, "Reasoning": 10 },
    questionsFile: "questions/pyq_gssc2.js",
    live:        false
  },
  {
    id:          "pyq_gssc3",
    title:       "GSSC PYQ — Paper 3",
    description: "Official GSSC Paper · 60 Questions",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Maths": 10, "Reasoning": 10 },
    questionsFile: "questions/pyq_gssc3.js",
    live:        false
  },
  {
    id:          "pyq_gpsc_jso2024",
    title:       "GPSC Junior Scale Officer (GCS) Prescreening — 2024",
    description: "Official GPSC paper · 18 Feb 2024 · 60 Q · English Comprehension 10 | Reasoning & Aptitude 50",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "English Comprehension": 10, "Reasoning & Aptitude": 50 },
    questionsFile: "questions/pyq_gpsc_jso2024.js",
    live:        true
  },
  {
    id:          "pyq_gpsc_jso2024r",
    title:       "GPSC Junior Scale Officer (GCS) Prescreening (Repeat) — 2024",
    description: "Official GPSC paper · 3 Mar 2024 · 60 Q · Reasoning & Aptitude 50 | English Comprehension 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Reasoning & Aptitude": 50, "English Comprehension": 10 },
    questionsFile: "questions/pyq_gpsc_jso2024r.js",
    live:        true
  },
  {
    id:          "pyq_ldc2025",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025",
    description: "Adv. No. 3 of 2024 · 25 Jan 2025 · 60 Q · Konkani 10 | English 20 | Reasoning-I 10 | Numerical 10 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile: "questions/pyq_ldc2025.js",
    live:        true
  },
  {
    id:          "pyq_psi2026",
    title:       "GSSC Police Sub Inspector CBT-II — 2026",
    description: "Adv. No. 1 of 2025 · 25 Jan 2026 · 60 Q · English 20 | Numerical 10 | Reasoning 10 | Constitution & Polity 20",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 10, "Constitution & Polity": 20 },
    questionsFile: "questions/pyq_psi2026.js",
    live:        true
  },
  {
    id:          "pyq_lab2026",
    title:       "GSSC Laboratory Assistant / Technician CBT-I — 2026",
    description: "Adv. No. 3 of 2025 · 28 Feb 2026 · 60 Q · Konkani 10 | English 20 | Numerical 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile: "questions/pyq_lab2026.js",
    live:        true
  },
  {
    id:          "pyq_gpsc_mam2026",
    title:       "GPSC Mamlatdar / Jt. Mamlatdar / Vigilance Officer — 2026",
    description: "Official GPSC paper · 29 Mar 2026 · 60 Q · Polity & Goa laws 25 | English RC 10 | Current Affairs 10 | Grammar 5 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Polity & Governance": 25, "English Comprehension": 10, "Current Affairs": 10, "English Grammar": 5, "Reasoning & Aptitude": 10 },
    questionsFile: "questions/pyq_gpsc_mam2026.js",
    live:        true
  },
  {
    id:          "pyq_grpc2026b",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Shift 1",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 8:45 AM · 60 Q · Konkani 10 | English 21 | Numerical 15 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 21, "Numerical Ability": 15, "Reasoning": 14 },
    questionsFile: "questions/pyq_grpc2026b.js",
    live:        true
  },
  {
    id:          "pyq_cbt2026",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Shift 3",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 12:45 PM · 60 Q · Konkani 10 | English 20 | Numerical 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile: "questions/pyq_cbt2026.js",
    live:        true
  },
  {
    id:          "pyq_may26a",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 3 May Shift 3",
    description: "Adv. No. 3 of 2025 · 3 May 2026, 2:00 PM · 60 Q · Konkani 10 | English 20 | Numerical 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile: "questions/pyq_may26a.js",
    live:        true
  },
  {
    id:          "pyq_may26b",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 3 May Shift 4",
    description: "Adv. No. 3 of 2025 · 3 May 2026, 4:15 PM · 60 Q · Konkani 10 | English 20 | Numerical 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile: "questions/pyq_may26b.js",
    live:        true
  },
  {
    id:          "pyq_rfo2026",
    title:       "GSSC Range Forest Officer CBT-I — 2026 · 10 May Shift 3",
    description: "Adv. No. 2 of 2026 · 10 May 2026, 2:00 PM · 60 Q · Konkani 10 | English 30 (2 passages) | Numerical 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile: "questions/pyq_rfo2026.js",
    live:        true
  },
  {
    id:          "pyq_rfo2026b",
    title:       "GSSC Range Forest Officer CBT-I — 2026 · 10 May Shift 4",
    description: "Adv. No. 2 of 2026 · 10 May 2026, 4:15 PM · 60 Q · Konkani 10 | English 30 (2 passages) | Numerical 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile: "questions/pyq_rfo2026b.js",
    live:        true
  },
  {
    id:          "pyq_pc2026",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026",
    description: "Adv. No. 2 of 2026 · 31 May 2026 · 60 Q · Konkani 10 | English 30 | Numerical 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile: "questions/pyq_pc2026.js",
    live:        true
  },
  {
    id:          "pyq_jan25",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025 · 11 Jan",
    description: "Adv. No. 3 of 2024 · 11 Jan 2025, 2:15 PM · 60 Q · Konkani 10 | English 20 | Numerical 10 | Reasoning-I 10 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile: "questions/pyq_jan25.js",
    live:        true
  },
  {
    id:          "pyq_jul25a",
    title:       "GSSC CBT-I — 2025 · 27 Jul Shift 1",
    description: "Adv. No. 1 of 2025 · 27 Jul 2025, 12:00 PM · 60 Q · Konkani 10 | English 20 | Reasoning-I 5 | Numerical 20 | Reasoning-II 5",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 5, "Numerical Ability": 20, "Reasoning-II": 5 },
    questionsFile: "questions/pyq_jul25a.js",
    live:        true
  },
  {
    id:          "pyq_jul25b",
    title:       "GSSC CBT-I — 2025 · 27 Jul Shift 2",
    description: "Adv. No. 1 of 2025 · 27 Jul 2025, 2:15 PM · 60 Q · Konkani 10 | English 20 | Reasoning-I 5 | Numerical 20 | Reasoning-II 5",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 5, "Numerical Ability": 20, "Reasoning-II": 5 },
    questionsFile: "questions/pyq_jul25b.js",
    live:        true
  },
  {
    id:          "pyq_jul25c",
    title:       "GSSC CBT-I — 2025 · 27 Jul Shift 3",
    description: "Adv. No. 1 of 2025 · 27 Jul 2025, 4:15 PM · 60 Q · Konkani 10 | English 20 | Reasoning-I 5 | Numerical 20 | Reasoning-II 5",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 5, "Numerical Ability": 20, "Reasoning-II": 5 },
    questionsFile: "questions/pyq_jul25c.js",
    live:        true
  },
  {
    id:          "pyq_ldc_cbt2_2025",
    title:       "GSSC LDC / Recovery Clerk CBT-II — 2025 · 23 Mar",
    description: "Adv. No. 3 of 2024 · 23 Mar 2025 · 59 Q · English 20 | Numerical & Data Interpretation 20 | Reasoning 19",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "English": 20, "Numerical Ability": 20, "Reasoning": 19 },
    questionsFile:"questions/pyq_ldc_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_cbt2_2026",
    title:       "GSSC Group C CBT-II (Talathi · VP Secretary · Accounts Clerk) — 2026",
    description: "Adv. No. 3 of 2025 · 80 Q · English 20 | Numerical 10 | Reasoning 10 | History of Goa 20 | Data Interpretation 20",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 10, "History of Goa": 20, "Data Interpretation": 20 },
    questionsFile:"questions/pyq_ldc_grpc_cbt2_2026.js",
    live:        true
  },
  {
    id:          "pyq_tech_accountant_cbt2_2025",
    title:       "GSSC Accountant / STI / ASTO CBT-II — 2025 · 6 Dec",
    description: "6 Dec 2025 · 80 Q · English 10 | Accountancy, Commerce & Taxation 37 | Numerical 13 | Economics 20",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 10, "Accountancy, Commerce & Taxation": 37, "Numerical Ability": 13, "Economics": 20 },
    questionsFile:"questions/pyq_tech_accountant_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_tech_investigator_cbt2",
    title:       "GSSC Investigator CBT-II",
    description: "Official GSSC paper · 80 Q · English 10 | Numerical 10 | Reasoning 10 | Statistics 30 | Data Interpretation 20",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 10, "Numerical Ability": 10, "Reasoning": 10, "Statistics": 30, "Data Interpretation": 20 },
    questionsFile:"questions/pyq_tech_investigator_cbt2.js",
    live:        true
  },
  {
    id:          "pyq_tech_legalmetrology_cbt2",
    title:       "GSSC Inspector of Legal Metrology CBT-II",
    description: "Official GSSC paper · 80 Q · English 20 | Numerical 10 | Reasoning 10 | Science & Technology 40",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 10, "Science & Technology": 40 },
    questionsFile:"questions/pyq_tech_legalmetrology_cbt2.js",
    live:        true
  },
  {
    id:          "pyq_tech_je_civil_cbt2_2025",
    title:       "GSSC Junior Engineer (Civil) CBT-II — 2025 · 23 Nov",
    description: "23 Nov 2025 · 80 Q · English 20 | Numerical 10 | Reasoning 10 | Civil Engineering 40",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 10, "Civil Engineering": 40 },
    questionsFile:"questions/pyq_tech_je_civil_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_tech_je_electrical_cbt2_2025",
    title:       "GSSC Junior Engineer (Electrical) CBT-II — 2025 · 6 Dec",
    description: "6 Dec 2025 · 79 Q · English 20 | Numerical 10 | Reasoning 9 | Electrical Engineering 40",
    password:    "excelbicholim",
    duration:    5925,
    totalMarks:  79,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 9, "Electrical Engineering": 40 },
    questionsFile:"questions/pyq_tech_je_electrical_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_tech_je_mech_cbt2_2025",
    title:       "GSSC Junior Engineer (Mechanical / Electrical) CBT-II — 2025 · 6 Dec",
    description: "6 Dec 2025 · 80 Q · English 20 | Numerical 10 | Reasoning 10 | Electrical Engg 20 | Mechanical Engg 20",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 10, "Electrical Engineering": 20, "Mechanical Engineering": 20 },
    questionsFile:"questions/pyq_tech_je_mech_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_tech_ta_civil_cbt2_2025",
    title:       "GSSC Technical Assistant (Civil) CBT-II — 2025 · 14 Sep",
    description: "14 Sep 2025 · 79 Q · English 19 | Maths & Numerical 11 | Reasoning 9 | Civil Engineering 40",
    password:    "excelbicholim",
    duration:    5925,
    totalMarks:  79,
    sections:    { "English": 19, "Mathematics & Numerical": 11, "Reasoning": 9, "Civil Engineering": 40 },
    questionsFile:"questions/pyq_tech_ta_civil_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_07b1",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 7 Nov Batch 1",
    description: "Adv. No. 3 of 2026 · 7 Nov 2026, 9:15 AM · 54 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  54,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_nov26_07b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_07b2",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 7 Nov Batch 2",
    description: "Adv. No. 3 of 2026 · 7 Nov 2026, 11:30 AM · 56 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 16",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  56,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 16 },
    questionsFile:"questions/pyq_ldc_nov26_07b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_07b3",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 7 Nov Batch 3",
    description: "Adv. No. 3 of 2026 · 7 Nov 2026, 2:00 PM · 53 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 13",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  53,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 13 },
    questionsFile:"questions/pyq_ldc_nov26_07b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_07b4",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 7 Nov Batch 4",
    description: "Adv. No. 3 of 2026 · 7 Nov 2026, 4:20 PM · 52 Q · Konkani 10 | English 19 | Numerical Ability 10 | Reasoning 13",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  52,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 10, "Reasoning": 13 },
    questionsFile:"questions/pyq_ldc_nov26_07b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_14b1",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 14 Nov Batch 1",
    description: "Adv. No. 3 of 2026 · 14 Nov 2026, 9:15 AM · 57 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 17",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  57,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 17 },
    questionsFile:"questions/pyq_ldc_nov26_14b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_14b2",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 14 Nov Batch 2",
    description: "Adv. No. 3 of 2026 · 14 Nov 2026, 11:30 AM · 57 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 17",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  57,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 17 },
    questionsFile:"questions/pyq_ldc_nov26_14b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_14b3",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 14 Nov Batch 3",
    description: "Adv. No. 3 of 2026 · 14 Nov 2026, 2:00 PM · 56 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 16",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  56,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 16 },
    questionsFile:"questions/pyq_ldc_nov26_14b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_14b4",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 14 Nov Batch 4",
    description: "Adv. No. 3 of 2026 · 14 Nov 2026, 4:15 PM · 56 Q · Konkani 10 | English 19 | Numerical Ability 10 | Reasoning 17",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  56,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 10, "Reasoning": 17 },
    questionsFile:"questions/pyq_ldc_nov26_14b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_15b1",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 15 Nov Batch 1",
    description: "Adv. No. 3 of 2026 · 15 Nov 2026, 8:45 AM · 56 Q · Konkani 10 | English 19 | Numerical Ability 10 | Reasoning 17",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  56,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 10, "Reasoning": 17 },
    questionsFile:"questions/pyq_ldc_nov26_15b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_15b2",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 15 Nov Batch 2",
    description: "Adv. No. 3 of 2026 · 15 Nov 2026, 10:45 AM · 56 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 16",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  56,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 16 },
    questionsFile:"questions/pyq_ldc_nov26_15b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_15b3",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 15 Nov Batch 3",
    description: "Adv. No. 3 of 2026 · 15 Nov 2026, 12:45 PM · 55 Q · Konkani 10 | English 19 | Numerical Ability 9 | Reasoning 17",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  55,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 9, "Reasoning": 17 },
    questionsFile:"questions/pyq_ldc_nov26_15b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_15b4",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 15 Nov Batch 4",
    description: "Adv. No. 3 of 2026 · 15 Nov 2026, 2:45 PM · 57 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 17",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  57,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 17 },
    questionsFile:"questions/pyq_ldc_nov26_15b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_15b5",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 15 Nov Batch 5",
    description: "Adv. No. 3 of 2026 · 15 Nov 2026, 4:45 PM · 59 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 19",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 19 },
    questionsFile:"questions/pyq_ldc_nov26_15b5.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_21b1",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 21 Nov Batch 1",
    description: "Adv. No. 3 of 2026 · 21 Nov 2026, 9:15 AM · 58 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 18",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 18 },
    questionsFile:"questions/pyq_ldc_nov26_21b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_21b2",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 21 Nov Batch 2",
    description: "Adv. No. 3 of 2026 · 21 Nov 2026, 11:35 AM · 55 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  55,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_nov26_21b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_21b3",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 21 Nov Batch 3",
    description: "Adv. No. 3 of 2026 · 21 Nov 2026, 2:00 PM · 57 Q · Konkani 10 | English 19 | Numerical Ability 10 | Reasoning 18",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  57,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 10, "Reasoning": 18 },
    questionsFile:"questions/pyq_ldc_nov26_21b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_21b4",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 21 Nov Batch 4",
    description: "Adv. No. 3 of 2026 · 21 Nov 2026, 4:15 PM · 57 Q · Konkani 10 | English 19 | Numerical Ability 10 | Reasoning 18",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  57,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 10, "Reasoning": 18 },
    questionsFile:"questions/pyq_ldc_nov26_21b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_22b1",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 22 Nov Batch 1",
    description: "Adv. No. 3 of 2026 · 22 Nov 2026, 9:15 AM · 55 Q · Konkani 10 | English 19 | Numerical Ability 10 | Reasoning 16",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  55,
    sections:    { "Konkani": 10, "English": 19, "Numerical Ability": 10, "Reasoning": 16 },
    questionsFile:"questions/pyq_ldc_nov26_22b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_22b2",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 22 Nov Batch 2",
    description: "Adv. No. 3 of 2026 · 22 Nov 2026, 11:30 AM · 58 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 18",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 18 },
    questionsFile:"questions/pyq_ldc_nov26_22b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_22b3",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 22 Nov Batch 3",
    description: "Adv. No. 3 of 2026 · 22 Nov 2026, 2:00 PM · 60 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 20",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 20 },
    questionsFile:"questions/pyq_ldc_nov26_22b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_nov26_22b4",
    title:       "GSSC LDC / DTP / DEO / Junior Assistant CBT-I — 2026 · 22 Nov Batch 4",
    description: "Adv. No. 3 of 2026 · 22 Nov 2026, 4:15 PM · 59 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning 19",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning": 19 },
    questionsFile:"questions/pyq_ldc_nov26_22b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_jan25_12a",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025 · 12 Jan, 11:30 AM",
    description: "Adv. No. 3 of 2024 · 12 Jan 2025, 11:30 AM · 59 Q · Konkani 10 | English 20 | Numerical Ability 9 | Reasoning-I 10 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 9, "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile:"questions/pyq_ldc_jan25_12a.js",
    live:        true
  },
  {
    id:          "pyq_ldc_jan25_12b",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025 · 12 Jan, 4:15 PM",
    description: "Adv. No. 3 of 2024 · 12 Jan 2025, 4:15 PM · 60 Q · Konkani 10 | English 20 | Numerical Ability 10 | Reasoning-I 10 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 10, "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile:"questions/pyq_ldc_jan25_12b.js",
    live:        true
  },
  {
    id:          "pyq_ldc_jan25_18a",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025 · 18 Jan, 11:30 AM",
    description: "Adv. No. 3 of 2024 · 18 Jan 2025, 11:30 AM · 58 Q · Konkani 10 | English 20 | Reasoning-I 8 | Numerical Ability 10 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 8, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile:"questions/pyq_ldc_jan25_18a.js",
    live:        true
  },
  {
    id:          "pyq_ldc_jan25_19a",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025 · 19 Jan, 9:15 AM",
    description: "Adv. No. 3 of 2024 · 19 Jan 2025, 9:15 AM · 57 Q · Konkani 10 | English 20 | Reasoning-I 7 | Numerical Ability 10 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  57,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 7, "Numerical Ability": 10, "Reasoning-II": 10 },
    questionsFile:"questions/pyq_ldc_jan25_19a.js",
    live:        true
  },
  {
    id:          "pyq_ldc_jan25_25b",
    title:       "GSSC LDC / Recovery Clerk CBT — 2025 · 25 Jan, 11:30 AM",
    description: "Adv. No. 3 of 2024 · 25 Jan 2025, 11:30 AM · 58 Q · Konkani 10 | English 20 | Reasoning-I 10 | Numerical Ability 8 | Reasoning-II 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 10, "English": 20, "Reasoning-I": 10, "Numerical Ability": 8, "Reasoning-II": 10 },
    questionsFile:"questions/pyq_ldc_jan25_25b.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_16b1",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 16 May Batch 1",
    description: "Adv. No. 2 of 2026 · 16 May 2026, 9:15 AM · 59 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 9",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 9 },
    questionsFile:"questions/pyq_pol_may26_16b1.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_16b2",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 16 May Batch 2",
    description: "Adv. No. 2 of 2026 · 16 May 2026, 11:30 AM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_16b2.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_16b3",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 16 May Batch 3",
    description: "Adv. No. 2 of 2026 · 16 May 2026, 2:00 PM · 59 Q · Konkani 9 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 9, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_16b3.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_16b4",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 16 May Batch 4",
    description: "Adv. No. 2 of 2026 · 16 May 2026, 4:15 PM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_16b4.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_17b1",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 17 May Batch 1",
    description: "Adv. No. 2 of 2026 · 17 May 2026, 9:15 AM · 58 Q · Konkani 8 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 8, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_17b1.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_17b2",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 17 May Batch 2",
    description: "Adv. No. 2 of 2026 · 17 May 2026, 11:30 AM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_17b2.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_17b3",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 17 May Batch 3",
    description: "Adv. No. 2 of 2026 · 17 May 2026, 2:00 PM · 59 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 9",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 9 },
    questionsFile:"questions/pyq_pol_may26_17b3.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_17b4",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 17 May Batch 4",
    description: "Adv. No. 2 of 2026 · 17 May 2026, 4:15 PM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_17b4.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_24b1",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 24 May Batch 1",
    description: "Adv. No. 2 of 2026 · 24 May 2026, 8:45 AM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_24b1.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_24b2",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 24 May Batch 2",
    description: "Adv. No. 2 of 2026 · 24 May 2026, 10:45 AM · 59 Q · Konkani 9 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 9, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_24b2.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_24b3",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 24 May Batch 3",
    description: "Adv. No. 2 of 2026 · 24 May 2026, 12:45 PM · 58 Q · Konkani 9 | English 30 | Numerical Ability 10 | Reasoning 9",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 9, "English": 30, "Numerical Ability": 10, "Reasoning": 9 },
    questionsFile:"questions/pyq_pol_may26_24b3.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_24b4",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 24 May Batch 4",
    description: "Adv. No. 2 of 2026 · 24 May 2026, 2:45 PM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_24b4.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_24b5",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 24 May Batch 5",
    description: "Adv. No. 2 of 2026 · 24 May 2026, 4:45 PM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_24b5.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_30b1",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 30 May Batch 1",
    description: "Adv. No. 2 of 2026 · 30 May 2026, 9:15 AM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_30b1.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_30b2",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 30 May Batch 2",
    description: "Adv. No. 2 of 2026 · 30 May 2026, 11:30 AM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_30b2.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_30b3",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 30 May Batch 3",
    description: "Adv. No. 2 of 2026 · 30 May 2026, 2:00 PM · 59 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 9",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 9 },
    questionsFile:"questions/pyq_pol_may26_30b3.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_30b4",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 30 May Batch 4",
    description: "Adv. No. 2 of 2026 · 30 May 2026, 4:15 PM · 59 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 9",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 9 },
    questionsFile:"questions/pyq_pol_may26_30b4.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_31b1",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 31 May Batch 1",
    description: "Adv. No. 2 of 2026 · 31 May 2026, 9:15 AM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_31b1.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_31b3",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 31 May Batch 3",
    description: "Adv. No. 2 of 2026 · 31 May 2026, 2:00 PM · 60 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 10",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 10 },
    questionsFile:"questions/pyq_pol_may26_31b3.js",
    live:        true
  },
  {
    id:          "pyq_pol_may26_31b4",
    title:       "GSSC Police Constable / Forest Guard CBT-I — 2026 · 31 May Batch 4",
    description: "Adv. No. 2 of 2026 · 31 May 2026, 4:15 PM · 59 Q · Konkani 10 | English 30 | Numerical Ability 10 | Reasoning 9",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 30, "Numerical Ability": 10, "Reasoning": 9 },
    questionsFile:"questions/pyq_pol_may26_31b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_02b1",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 2 May Batch 1",
    description: "Adv. No. 3 of 2025 · 2 May 2026, 9:15 AM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_may26_02b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_02b2",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 2 May Batch 2",
    description: "Adv. No. 3 of 2025 · 2 May 2026, 11:30 AM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_may26_02b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_02b3",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 2 May Batch 3",
    description: "Adv. No. 3 of 2025 · 2 May 2026, 2:00 PM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_may26_02b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_02b4",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 2 May Batch 4",
    description: "Adv. No. 3 of 2025 · 2 May 2026, 4:15 PM · 59 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_grpc_may26_02b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_03b1",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 3 May Batch 1",
    description: "Adv. No. 3 of 2025 · 3 May 2026, 9:15 AM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_may26_03b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_03b2",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 3 May Batch 2",
    description: "Adv. No. 3 of 2025 · 3 May 2026, 11:30 AM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_may26_03b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_03b3",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 3 May Batch 3",
    description: "Adv. No. 3 of 2025 · 3 May 2026, 2:00 PM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_may26_03b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_may26_03b4",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 3 May Batch 4",
    description: "Adv. No. 3 of 2025 · 3 May 2026, 4:15 PM · 59 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_grpc_may26_03b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a25b1",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 25 Apr Batch 1",
    description: "Adv. No. 3 of 2025 · 25 Apr 2026, 9:15 AM · 59 Q · Konkani 9 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 9, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a25b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a25b2",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 25 Apr Batch 2",
    description: "Adv. No. 3 of 2025 · 25 Apr 2026, 11:30 AM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a25b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a25b3",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 25 Apr Batch 3",
    description: "Adv. No. 3 of 2025 · 25 Apr 2026, 2:00 PM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a25b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a25b4",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 25 Apr Batch 4",
    description: "Adv. No. 3 of 2025 · 25 Apr 2026, 4:15 PM · 59 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a25b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a26b1",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Batch 1",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 8:45 AM · 59 Q · Konkani 10 | English 21 | Numerical Ability 14 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 21, "Numerical Ability": 14, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a26b1.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a26b2",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Batch 2",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 10:45 AM · 59 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a26b2.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a26b3",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Batch 3",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 12:45 PM · 60 Q · Konkani 10 | English 20 | Numerical Ability 15 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 15, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a26b3.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a26b4",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Batch 4",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 2:45 PM · 59 Q · Konkani 10 | English 20 | Numerical Ability 14 | Reasoning 15",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  59,
    sections:    { "Konkani": 10, "English": 20, "Numerical Ability": 14, "Reasoning": 15 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a26b4.js",
    live:        true
  },
  {
    id:          "pyq_ldc_grpc_apr26_a26b5",
    title:       "GSSC Group C CBT-I (Talathi · VP Secretary · Accounts Clerk) — 2026 · 26 Apr Batch 5",
    description: "Adv. No. 3 of 2025 · 26 Apr 2026, 4:45 PM · 58 Q · Konkani 9 | English 20 | Numerical Ability 15 | Reasoning 14",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  58,
    sections:    { "Konkani": 9, "English": 20, "Numerical Ability": 15, "Reasoning": 14 },
    questionsFile:"questions/pyq_ldc_grpc_apr26_a26b5.js",
    live:        true
  },
  {
    id:          "pyq_tech_ta_mechelec_cbt2_2025",
    title:       "GSSC Technical Assistant (Mechanical & Electrical) CBT-II — 2025 · 13 Sep",
    description: "13 Sep 2025 · 75 Q · English 20 | Mathematics & Numerical 8 | Reasoning 10 | Mechanical & Electrical Engineering 37",
    password:    "excelbicholim",
    duration:    5625,
    totalMarks:  75,
    sections:    { "English": 20, "Mathematics & Numerical": 8, "Reasoning": 10, "Mechanical & Electrical Engineering": 37 },
    questionsFile:"questions/pyq_tech_ta_mechelec_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_tech_jrgeologist_cbt2",
    title:       "GSSC Junior Geologist CBT-II — official paper",
    description: "CBT-II · 80 Q · English 20 | Numerical Ability 10 | Reasoning 10 | Geology 40",
    password:    "excelbicholim",
    duration:    6000,
    totalMarks:  80,
    sections:    { "English": 20, "Numerical Ability": 10, "Reasoning": 10, "Geology": 40 },
    questionsFile:"questions/pyq_tech_jrgeologist_cbt2.js",
    live:        true
  },
  {
    id:          "pyq_tech_asstmechanic_cbt2_2025",
    title:       "GSSC Assistant Mechanic CBT-II — 2025 · 6 Dec",
    description: "6 Dec 2025 · 60 Q · English 10 | Numerical & Reasoning 10 | Electrical/Electronics & Mechanical 40",
    password:    "excelbicholim",
    duration:    4500,
    totalMarks:  60,
    sections:    { "English": 10, "Numerical & Reasoning": 10, "Electrical/Electronics & Mechanical": 40 },
    questionsFile:"questions/pyq_tech_asstmechanic_cbt2_2025.js",
    live:        true
  },
  {
    id:          "pyq_tech_gps_konkani_cbt2_2026",
    title:       "GSSC Primary Teacher (Govt. Primary School, Konkani) CBT-II — 2026 · 10 May",
    description: "10 May 2026 · 78 Q · English 10 | Numerical Ability 8 | Reasoning 10 | Konkani 40 | Child Development & Pedagogy 10",
    password:    "excelbicholim",
    duration:    5850,
    totalMarks:  78,
    sections:    { "English": 10, "Numerical Ability": 8, "Reasoning": 10, "Konkani": 40, "Child Development & Pedagogy": 10 },
    questionsFile:"questions/pyq_tech_gps_konkani_cbt2_2026.js",
    live:        true
  },
  {
    id:          "pyq_tech_gps_marathi_cbt2_2026",
    title:       "GSSC Primary Teacher (Govt. Primary School, Marathi) CBT-II — 2026 · 10 May",
    description: "10 May 2026 · 79 Q · English 10 | Numerical Ability 10 | Reasoning 9 | Marathi 40 | Child Development & Pedagogy 10",
    password:    "excelbicholim",
    duration:    5925,
    totalMarks:  79,
    sections:    { "English": 10, "Numerical Ability": 10, "Reasoning": 9, "Marathi": 40, "Child Development & Pedagogy": 10 },
    questionsFile:"questions/pyq_tech_gps_marathi_cbt2_2026.js",
    live:        true
  }
];

// ──────────────────────────────────────────────────────────
// 3. PART TESTS  (section-wise)
// ──────────────────────────────────────────────────────────
var PART_TESTS = [

  // ── ENGLISH ──
  {
    id: "eng_part1", subject: "english",
    title: "English Part Test 1", description: "Synonyms · Antonyms · Grammar · Idioms · 30 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 30,
    sections: { "English": 30 },
    questionsFile: "questions/eng_part1.js", live: true
  },
  {
    id: "eng_part2", subject: "english",
    title: "English Part Test 2", description: "GSSC Police Constable · 30 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 30,
    sections: { "English": 30 },
    questionsFile: "questions/eng_part2.js", live: true
  },
  {
    id: "eng_part3", subject: "english",
    title: "English Part Test 3", description: "GSSC Police Constable · 30 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 30,
    sections: { "English": 30 },
    questionsFile: "questions/eng_part3.js", live: true
  },
  {
    id: "eng_part4", subject: "english",
    title: "English Part Test 4", description: "GSSC Police Constable · 30 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 30,
    sections: { "English": 30 },
    questionsFile: "questions/eng_part2.js", live: false
  },
  {
    id: "eng_rc1", subject: "english",
    title: "English RC — CAT Level Test 1",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc1.js", live: true
  },
  {
    id: "eng_rc9", subject: "english",
    title: "English RC — CAT Level Test 9",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc9.js", live: true
  },
  {
    id: "eng_rc8", subject: "english",
    title: "English RC — CAT Level Test 8",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc8.js", live: true
  },
  {
    id: "eng_rc7", subject: "english",
    title: "English RC — CAT Level Test 7",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc7.js", live: true
  },
  {
    id: "eng_rc6", subject: "english",
    title: "English RC — CAT Level Test 6",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc6.js", live: true
  },
  {
    id: "eng_rc5", subject: "english",
    title: "English RC — CAT Level Test 5",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc5.js", live: true
  },
  {
    id: "eng_rc4", subject: "english",
    title: "English RC — CAT Level Test 4",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc4.js", live: true
  },
  {
    id: "eng_rc3", subject: "english",
    title: "English RC — CAT Level Test 3",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc3.js", live: true
  },
  {
    id: "eng_rc2", subject: "english",
    title: "English RC — CAT Level Test 2",
    description: "2 Passages · 6 Questions each · CAT / IIM Level · 12 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 12,
    sections: { "English": 12 },
    questionsFile: "questions/eng_rc2.js", live: true
  },
  {
    id:          "eng_rc10",
    subject:     "english",
    title:       "English RC — CAT Level Test 10",
    description: "3 Passages · 5 Questions each · CAT / IIM Level · 15 Q · 20 min",
    password:    "excelbicholim",
    duration:    1200,
    totalMarks:  15,
    sections:    { "English": 15 },
    questionsFile: "questions/eng_rc10.js",
    solutionLink: "",
    live:        true
  },
  {
    id:          "eng_rc11",
    subject:     "english",
    title:       "English RC — CAT Level Test 11",
    description: "3 Passages · 5 Questions each · CAT / IIM Level · 15 Q · 30 min",
    password:    "excelbicholim",
    duration:    1800,
    totalMarks:  15,
    sections:    { "English": 15 },
    questionsFile: "questions/eng_rc11.js",
    solutionLink: "https://drive.google.com/file/d/1MDfjg_Q7ROLHvxJSvPLKQuZg0YEYQ_ck/view",
    live:        true
  },
  {
    id:          "eng_rc12",
    subject:     "english",
    title:       "English RC — CAT Level Test 12",
    description: "3 Passages · 5 Questions each · CAT / IIM Level · 15 Q",
    password:    "excelbicholim",
    duration:    1800,
    totalMarks:  15,
    sections:    { "English": 15 },
    questionsFile: "questions/eng_rc12.js",
    solutionLink: "https://drive.google.com/file/d/1lbLtEmS7ALgeZTN--_eDSeCPTFBJBtiB/view",
    live:        true
  },
  {
    id:          "eng_rc13",
    subject:     "english",
    title:       "English RC — CAT Level Test 13",
    description: "3 Passages · 5 Questions each · CAT / IIM Level · 15 Q",
    password:    "excelbicholim",
    duration:    1800,
    totalMarks:  15,
    sections:    { "English": 15 },
    questionsFile: "questions/eng_rc13.js",
    solutionLink: "https://drive.google.com/file/d/1UxMb7VPKJRZAwGjWicbeSE6ydMq8vZtM/view",
    live:        true
  },
  {
    id:          "eng_rc14",
    subject:     "english",
    title:       "English RC — CAT Level Test 14",
    description: "3 Passages · 5 Questions each · CAT / IIM Level · 15 Q",
    password:    "excelbicholim",
    duration:    1800,
    totalMarks:  15,
    sections:    { "English": 15 },
    questionsFile: "questions/eng_rc14.js",
    solutionLink: "https://drive.google.com/file/d/1Y5-FA-gu1sNnSLkGh3sfB4rIF17hgEHh/view",
    live:        true
  },

  // ── MATHS ──
  {
    id: "math_part15", subject: "maths",
    title: "Maths Part Test 15 — CAT Level",
    description: "Statistics · Mensuration · AP · Set Theory · Permutations · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part15.js", live: true
  },
  {
    id: "math_part14", subject: "maths",
    title: "Maths Part Test 14 — CAT Level (Commercial Maths)",
    description: "CI · Successive Discounts · Profit Chains · Shares · Alligation · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part14.js", live: true
  },
  {
    id: "math_part13", subject: "maths",
    title: "Maths Part Test 13 — CAT Level",
    description: "Speed-Stoppage · Quadratics · Tangents · Probability · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part13.js", live: true
  },
  {
    id: "math_part12", subject: "maths",
    title: "Maths Part Test 12 — CAT Level",
    description: "GP · 3D Mensuration · Number System · Permutations · AP · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part12.js", live: true
  },
  {
    id: "math_part11", subject: "maths",
    title: "Maths Part Test 11 — CAT Level",
    description: "Quadratics · Pipes & Cisterns · Set Theory · Series · Time-Work · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part11.js", live: true
  },
  {
    id: "math_part10", subject: "maths",
    title: "Maths Part Test 10 — CAT Level",
    description: "Speed-Distance · Clocks · Number Theory · Geometry · P&C · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part10.js", live: true
  },
  {
    id: "math_part9", subject: "maths",
    title: "Maths Part Test 9 — CAT Level (Commercial Maths)",
    description: "Profit/Loss · CI/SI · Mixtures · Partnership · Shares · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part9.js", live: true
  },
  {
    id: "math_part8", subject: "maths",
    title: "Maths Part Test 8 — CAT Level",
    description: "Extreme Difficulty · Number Theory · Logs · Geometry · P&C · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part8.js", live: true
  },
  {
    id: "math_dq1", subject: "maths",
    title: "Maths Daily Quiz 1", description: "Mixed Topics · 15 Q",
    password: "excelbicholim", duration: 900, totalMarks: 15,
    sections: { "Maths": 15 },
    questionsFile: "questions/math_dq1.js", live: true
  },
  {
    id: "math_part1", subject: "maths",
    title: "Maths Part Test 1", description: "Profit Loss · Time Work · Algebra · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part1.js", live: true
  },
  {
    id: "math_part2", subject: "maths",
    title: "Maths Part Test 2", description: "Profit Loss · SI · LCM · Pipes · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part2.js", live: true
  },
  {
    id: "math_part3", subject: "maths",
    title: "Maths Part Test 3", description: "GSSC Police Constable · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part3.js", live: true
  },
  {
    id: "math_part4", subject: "maths",
    title: "Maths Part Test 4", description: "GSSC Police Constable Difficult · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part4.js", live: true
  },
  {
    id: "math_part5", subject: "maths",
    title: "Maths Part Test 5", description: "GSSC Police Constable Moderate · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part5.js", live: true
  },
  {
    id: "math_part6", subject: "maths",
    title: "Maths Part Test 6", description: "Maths Advance · 20 Q",
    password: "excelbicholim", duration: 1200, totalMarks: 20,
    sections: { "Maths": 20 },
    questionsFile: "questions/math_part6.js", live: true
  },
  {
    id: "math_part7", subject: "maths",
    title: "Maths Part Test 7", description: "Maths Basic · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Maths": 10 },
    questionsFile: "questions/math_part7.js", live: false
  },
  {
    id:          "math_level2_jul14",
    subject:     "maths",
    title:       "Maths Level 2 Test — July 14th 2026",
    description: "CAT / IIM Level · PYQ-style · 30 Topics · Mixed Commercial & Pure Maths",
    password:    "excelbicholim",
    duration:    2700,
    totalMarks:  30,
    sections:    { "Maths": 30 },
    questionsFile: "questions/math_level2_jul14.js",
    solutionLink: "https://drive.google.com/file/d/1r7vdhyHx5hmXcr-Gn-gGlT7cWsIX6aCs/view",
    live:        true
  },
  {
    id:          "math_level2_jul20",
    subject:     "maths",
    title:       "Maths Level 2 Test — July 20th 2026",
    description: "CAT / IIM Level · PYQ-style · 30 Topics · Mixed Commercial & Pure Maths",
    password:    "excelbicholim",
    duration:    2700,
    totalMarks:  30,
    sections:    { "Maths": 30 },
    questionsFile: "questions/math_level2_jul20.js",
    solutionLink: "https://drive.google.com/file/d/13Ih170VwQ-Vs136EsUz9PUHXVcFiGveU/view",
    live:        true
  },
  {
    id:          "math_level2_jul29",
    subject:     "maths",
    title:       "Maths Level 2 Test — July 29th 2026",
    description: "CAT / IIM Level · PYQ-style · 30 Topics · Mixed Commercial & Pure Maths",
    password:    "excelbicholim",
    duration:    2700,
    totalMarks:  30,
    sections:    { "Maths": 30 },
    questionsFile: "questions/math_level2_aug3.js",
    solutionLink: "https://drive.google.com/file/d/1rtyAQrFmqtUAHsjkva3qNoRa6bo4niyo/view",
    live:        true
  },
  {
    id:          "math_level2_aug10",
    subject:     "maths",
    title:       "Maths Level 2 Test — August 10th 2026",
    description: "CAT / IIM Level · PYQ-style · 30 Topics · Mixed Commercial & Pure Maths",
    password:    "excelbicholim",
    duration:    2700,
    totalMarks:  30,
    sections:    { "Maths": 30 },
    questionsFile: "questions/math_level2_aug10.js",
    solutionLink: "https://drive.google.com/file/d/15GvvBpwUsjkqehvJUA-MbPrt8niCCSIP/view",
    live:        true
  },
  {
    id:          "math_level2_aug24",
    subject:     "maths",
    title:       "Maths Level 2 Test — August 24th 2026",
    description: "CAT / IIM Level · PYQ-style · 30 Topics · Mixed Commercial & Pure Maths",
    password:    "excelbicholim",
    duration:    2700,
    totalMarks:  30,
    sections:    { "Maths": 30 },
    questionsFile: "questions/math_level2_aug24.js",
    solutionLink: "https://drive.google.com/file/d/1lPwg3FbAMDGFCqtYlzpQG7nVVfjDyA2N/view",
    live:        true
  },

  // ── REASONING ──
  {
    id: "reason_part1", subject: "reasoning",
    title: "Reasoning Part Test 1", description: "GSSC Police Constable · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Reasoning": 10 },
    questionsFile: "questions/reason_part1.js", live: true
  },
  {
    id: "reason_part2", subject: "reasoning",
    title: "Reasoning Part Test 2", description: "GSSC Part Test · 10 Q",
    password: "excelbicholim", duration: 600, totalMarks: 10,
    sections: { "Reasoning": 10 },
    questionsFile: "questions/reason_part2.js", live: true
  },
  {
    id: "reason_part3", subject: "reasoning",
    title: "Reasoning Part Test 3", description: "GSSC Part Test · 20 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 20,
    sections: { "Reasoning": 20 },
    questionsFile: "questions/reason_part3.js", live: false
  },
  {
    id:          "reason_ac1",
    subject:     "reasoning",
    title:       "Analogy & Classification — Part Test 1",
    description: "NTSE/SSC PYQ · Analogy (15Q) + Classification (15Q)",
    password:    "excelbicholim",
    duration:    2100,
    totalMarks:  30,
    sections:    { "Reasoning": 30 },
    questionsFile: "questions/reason_ac1.js",
    solutionLink: "https://drive.google.com/file/d/1f5EPm8S4-EU0wW4OEgYpwPw8ceP_xP7K/view",
    live:        true
  },

  // ── KONKANI ──
  {
    id: "kon_part1", subject: "konkani",
    title: "Konkani Part Test 1", description: "Grammar & Comprehension · 20 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 20,
    sections: { "Konkani": 20 },
    questionsFile: "questions/kon_part1.js", live: false
  },
  {
    id: "kon_part2", subject: "konkani",
    title: "Konkani Part Test 2", description: "Vocabulary & Usage · 20 Q",
    password: "excelbicholim", duration: 1800, totalMarks: 20,
    sections: { "Konkani": 20 },
    questionsFile: "questions/kon_part2.js", live: false
  },

  // ── GSSC LDC PRACTICE SETS (Oct 2026) ──
  {
    id:          "reason_ldc1",
    subject:     "reasoning",
    title:       "LDC Reasoning Practice — Set 1",
    description: "GSSC LDC · 20 Q · Figures (mirror, folding, dice, series, Venn…) + Verbal (coding, series, directions, blood relation, syllogism…)",
    password:    "excelbicholim",
    duration:    1500,
    totalMarks:  20,
    sections:    { "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile: "questions/reason_ldc1.js",
    live:        true
  },
  {
    id:          "reason_ldc2",
    subject:     "reasoning",
    title:       "LDC Reasoning Practice — Set 2",
    description: "GSSC LDC · 20 Q · Cube net, painted cube, dot situation, counting + clock, calendar, circular seating, inequality, data sufficiency…",
    password:    "excelbicholim",
    duration:    1500,
    totalMarks:  20,
    sections:    { "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile: "questions/reason_ldc2.js",
    live:        true
  },
  {
    id:          "reason_ldc3",
    subject:     "reasoning",
    title:       "LDC Reasoning Practice — Set 3",
    description: "GSSC LDC · 20 Q · Mirror & clock image, balance scale, grouping, paper punching, series, triangles, dice, Venn + coding, series, blood relation, shadow direction, syllogism, ranking, seating",
    password:    "excelbicholim",
    duration:    1500,
    totalMarks:  20,
    sections:    { "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile: "questions/reason_ldc3.js",
    live:        true
  },
  {
    id:          "reason_ldc4",
    subject:     "reasoning",
    title:       "LDC Reasoning Practice — Set 4",
    description: "GSSC LDC · 20 Q · Mirror & water image, cube net, rectangles, figure matrix, odd figure, rotation, embedded figure, Venn numbers + coded relations, directions, inequality, calendar, clock, ordering",
    password:    "excelbicholim",
    duration:    1500,
    totalMarks:  20,
    sections:    { "Reasoning-I": 10, "Reasoning-II": 10 },
    questionsFile: "questions/reason_ldc4.js",
    live:        true
  },
  {
    id:          "math_ldcA",
    subject:     "maths",
    title:       "LDC Numerical Ability — Set A",
    description: "GSSC LDC · 10 Q · Percentage, profit, CI–SI, work, trains, partnership, average, mensuration, LCM, probability",
    password:    "excelbicholim",
    duration:    900,
    totalMarks:  10,
    sections:    { "Maths": 10 },
    questionsFile: "questions/math_ldcA.js",
    live:        true
  },
  {
    id:          "math_ldcB",
    subject:     "maths",
    title:       "LDC Numerical Ability — Set B",
    description: "GSSC LDC · 10 Q · BODMAS, LCM, ages, boats, pipes, mixture, heights & distances, statistics, cylinder, algebra",
    password:    "excelbicholim",
    duration:    900,
    totalMarks:  10,
    sections:    { "Maths": 10 },
    questionsFile: "questions/math_ldcB.js",
    live:        true
  },
  {
    id:          "math_ldcC",
    subject:     "maths",
    title:       "LDC Numerical Ability — Set C",
    description: "GSSC LDC · 10 Q · Discount, ratio, average speed, work & wages, CI half-yearly, unit digit, triangle area, bar graph, population, simplification",
    password:    "excelbicholim",
    duration:    900,
    totalMarks:  10,
    sections:    { "Maths": 10 },
    questionsFile: "questions/math_ldcC.js",
    live:        true
  },
  {
    id:          "math_ldcD",
    subject:     "maths",
    title:       "LDC Numerical Ability — Set D",
    description: "GSSC LDC · 10 Q · False weight, average, ages, trains, alligation, room walls, pie chart, SI, remainders, coins",
    password:    "excelbicholim",
    duration:    900,
    totalMarks:  10,
    sections:    { "Maths": 10 },
    questionsFile: "questions/math_ldcD.js",
    live:        true
  },
  {
    id:          "eng_ldc1",
    subject:     "english",
    title:       "LDC English Practice — Set 1",
    description: "GSSC LDC · 20 Q · Voice, narration, vocabulary, idioms, grammar, error spotting, rearrangement, spelling",
    password:    "excelbicholim",
    duration:    1200,
    totalMarks:  20,
    sections:    { "English": 20 },
    questionsFile: "questions/eng_ldc1.js",
    live:        true
  },
  {
    id:          "eng_ldc2",
    subject:     "english",
    title:       "LDC English Practice — Set 2",
    description: "GSSC LDC · 20 Q · Voice, narration, vocabulary, idioms, grammar, error spotting, rearrangement, spelling",
    password:    "excelbicholim",
    duration:    1200,
    totalMarks:  20,
    sections:    { "English": 20 },
    questionsFile: "questions/eng_ldc2.js",
    live:        true
  },
  {
    id:          "eng_ldc3",
    subject:     "english",
    title:       "LDC English Practice — Set 3",
    description: "GSSC LDC · 20 Q · Voice, narration, vocabulary, idioms, grammar, error spotting, rearrangement, spelling",
    password:    "excelbicholim",
    duration:    1200,
    totalMarks:  20,
    sections:    { "English": 20 },
    questionsFile: "questions/eng_ldc3.js",
    live:        true
  },
  {
    id:          "eng_ldc4",
    subject:     "english",
    title:       "LDC English Practice — Set 4",
    description: "GSSC LDC · 20 Q · Voice, narration, vocabulary, idioms, grammar, error spotting, rearrangement, spelling",
    password:    "excelbicholim",
    duration:    1200,
    totalMarks:  20,
    sections:    { "English": 20 },
    questionsFile: "questions/eng_ldc4.js",
    live:        true
  }
];

// ──────────────────────────────────────────────────────────
// 4. PDF RESOURCES
// ──────────────────────────────────────────────────────────
var PDF_RESOURCES = [
  {
    category: "books",
    title:    "GOA SSC English Reference Book",
    subject:  "General",
    date:     "2025-05-14",
    url:      "https://drive.google.com/file/d/1CL9lbCk5z8_kydKrgNv8fmFr4qI2SJdo/view"
  },
  {
    category: "books",
    title:    "GOA SSC Maths Reference Book",
    subject:  "General",
    date:     "2025-05-14",
    url:      "https://drive.google.com/file/d/1lszCjggWuqbN4K11O9evJXyGmJ3P2TBE/view"
  }
];

// ──────────────────────────────────────────────────────────
// 5. DAILY QUESTION BANK
// ──────────────────────────────────────────────────────────
var QUESTION_BANK = [
  {
    date:    "2025-05-14",
    label:   "Today",
    subject: "Mixed",
    questions: [
      {
        id: "qb_1",
        text: "Which article is used before a vowel sound?",
        options: ["A", "An", "The", "None"],
        answer: "B",
        explanation: "'An' is used before words starting with a vowel sound. E.g., 'an apple', 'an hour'."
      },
      {
        id: "qb_2",
        text: "What is 15% of 200?",
        options: ["20", "25", "30", "35"],
        answer: "C",
        explanation: "15% of 200 = (15/100) × 200 = 30."
      },
      {
        id: "qb_3",
        text: "Opposite of 'Expand' is:",
        options: ["Grow", "Contract", "Increase", "Develop"],
        answer: "B",
        explanation: "Contract means to reduce in size, which is the opposite of expand."
      },
      {
        id: "qb_4",
        text: "Find the odd one: Cat, Dog, Parrot, Crow",
        options: ["Cat", "Dog", "Parrot", "Crow"],
        answer: "D",
        explanation: "Crow is a wild bird. Cat, Dog, Parrot are domestic/pet animals."
      },
      {
        id: "qb_5",
        text: "A train runs at 60 km/h. Distance covered in 2.5 hours?",
        options: ["120 km", "140 km", "150 km", "160 km"],
        answer: "C",
        explanation: "Distance = Speed × Time = 60 × 2.5 = 150 km."
      }
    ]
  }
];

// ──────────────────────────────────────────────────────────
// 6. TOPIC TESTS  (topic-wise drill tests)
// ──────────────────────────────────────────────────────────
var TOPIC_TESTS = [

  // ── MATHS TOPICS ──
  { id:"topic_pl",  subject:"maths", topic:"Profit & Loss",
    title:"Profit & Loss", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_profit_loss.js", live:true },
  { id:"topic_si",  subject:"maths", topic:"Simple & Compound Interest",
    title:"SI & CI", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_si_ci.js", live:true },
  { id:"topic_sdt", subject:"maths", topic:"Speed, Distance & Time",
    title:"Speed, Distance & Time", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_speed_distance.js", live:true },
  { id:"topic_tw",  subject:"maths", topic:"Time, Work & Pipes",
    title:"Time, Work & Pipes", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_time_work.js", live:true },
  { id:"topic_pct", subject:"maths", topic:"Percentages",
    title:"Percentages", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_percentages.js", live:true },
  { id:"topic_avg", subject:"maths", topic:"Averages",
    title:"Averages", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_averages.js", live:true },
  { id:"topic_rp",  subject:"maths", topic:"Ratio & Proportion",
    title:"Ratio & Proportion", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_ratio_proportion.js", live:true },
  { id:"topic_ns",  subject:"maths", topic:"Number System & LCM/HCF",
    title:"Number System & LCM/HCF", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_number_system.js", live:true },
  { id:"topic_men", subject:"maths", topic:"Mensuration",
    title:"Mensuration", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Maths":10}, questionsFile:"questions/topic_mensuration.js", live:true },

  // ── ENGLISH TOPICS ──
  { id:"topic_ten", subject:"english", topic:"Tenses",
    title:"Tenses", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_tenses.js", live:true },
  { id:"topic_ap",  subject:"english", topic:"Articles & Prepositions",
    title:"Articles & Prepositions", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_articles_prepositions.js", live:true },
  { id:"topic_sa",  subject:"english", topic:"Synonyms & Antonyms",
    title:"Synonyms & Antonyms", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_synonyms_antonyms.js", live:true },
  { id:"topic_ed",  subject:"english", topic:"Error Detection",
    title:"Error Detection", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_error_detection.js", live:true },
  { id:"topic_fb",  subject:"english", topic:"Fill in the Blanks",
    title:"Fill in the Blanks", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_fill_blanks.js", live:true },
  { id:"topic_ip",  subject:"english", topic:"Idioms & Phrases",
    title:"Idioms & Phrases", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_idioms_phrases.js", live:true },
  { id:"topic_ows", subject:"english", topic:"One Word Substitution",
    title:"One Word Substitution", description:"15 topic-focused questions",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_one_word_substitution.js", live:true },
  { id:"topic_rc",  subject:"english", topic:"Reading Comprehension",
    title:"Reading Comprehension", description:"3 passages · 15 questions",
    password:"excelbicholim", duration:1200, totalMarks:15,
    sections:{"English":15}, questionsFile:"questions/topic_reading_comprehension.js", live:true },

  // ── REASONING TOPICS ──
  { id:"topic_sp",  subject:"reasoning", topic:"Series & Patterns",
    title:"Series & Patterns", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_series_patterns.js", live:true },
  { id:"topic_br",  subject:"reasoning", topic:"Blood Relations",
    title:"Blood Relations", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_blood_relations.js", live:true },
  { id:"topic_ds",  subject:"reasoning", topic:"Direction Sense",
    title:"Direction Sense", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_direction_sense.js", live:true },
  { id:"topic_cd",  subject:"reasoning", topic:"Coding & Decoding",
    title:"Coding & Decoding", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_coding_decoding.js", live:true },
  { id:"topic_an",  subject:"reasoning", topic:"Analogy",
    title:"Analogy", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_analogy.js", live:true },
  { id:"topic_syl", subject:"reasoning", topic:"Syllogism",
    title:"Syllogism", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_syllogism.js", live:true },
  { id:"topic_ra",  subject:"reasoning", topic:"Ranking & Arrangement",
    title:"Ranking & Arrangement", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_ranking_arrangement.js", live:true },
  { id:"topic_mo",  subject:"reasoning", topic:"Mathematical Operations",
    title:"Mathematical Operations", description:"10 topic-focused questions",
    password:"excelbicholim", duration:600, totalMarks:10,
    sections:{"Reasoning":10}, questionsFile:"questions/topic_mathematical_operations.js", live:true },
  { id:"topic_mwi", subject:"reasoning", topic:"Mirror & Water Images",
    title:"Mirror & Water Images", description:"15 picture-based questions · letters, figures & clocks",
    password:"excelbicholim", duration:900, totalMarks:15,
    sections:{"Reasoning":15}, questionsFile:"questions/topic_mirror_water.js", live:true }
];

// ──────────────────────────────────────────────────────────
// 8. SCHOLARSHIP & OLYMPIAD TESTS
//    stdClass: "10" | "9" | "8" | "7" | "6"
//    subject: used for grouping within class tab
// ──────────────────────────────────────────────────────────
// Scholarship & Olympiad tests — removed from the portal (Dec 2026). Kept empty so older pages keep working.
var SCHOLARSHIP_TESTS = [];
// ──────────────────────────────────────────────────────────
// Std 10 core subject tests — removed from the portal (Dec 2026). Kept empty so older pages keep working.
var SPECIAL_TESTS = [];

// ── ALL_TESTS: used by test.js to find every test by ID ──
// FULL_TESTS itself stays as fulltest1-7 only (for homepage display)
// test.js checks window.ALL_TESTS first, then falls back to FULL_TESTS
// ──────────────────────────────────────────────────────────
// CAT PREPARATION  (opens in cat-test.html — CAT exam interface)
// engine: "cat" → home.js sends these tests to cat-test.html
// ──────────────────────────────────────────────────────────
var CAT_TESTS = [
  {
    id:          "cat_mock1",
    engine:      "cat",
    title:       "CAT Full-Length Mock Test 1",
    description: "VARC 24 · DILR 22 · QA 22 · MCQ +3/−1 · TITA +3/0 · 40 min per section",
    password:    "excelbicholim",
    duration:    7200,
    totalMarks:  204,
    sections:    { "VARC": 24, "DILR": 22, "QA": 22 },
    questionsFile: "questions/cat_mock1.js",
    live:        true
  },
  {
    id:          "cat_mock2",
    engine:      "cat",
    title:       "CAT Full-Length Mock Test 2",
    description: "VARC 24 · DILR 22 · QA 22 · MCQ +3/−1 · TITA +3/0 · 40 min per section",
    password:    "excelbicholim",
    duration:    7200,
    totalMarks:  204,
    sections:    { "VARC": 24, "DILR": 22, "QA": 22 },
    questionsFile: "questions/cat_mock2.js",
    live:        true
  }
];

// ──────────────────────────────────────────────────────────
// SESSION TESTS — removed
// ──────────────────────────────────────────────────────────
// 28–29 Nov session tests — removed (Dec 2026). Kept empty so older pages keep working.
var SESSION_TESTS = [];

// ══════════════════════════════════════════════════════════
// TEACHER ELIGIBILITY TESTS — GTET (GBSHSE) & CTET (CBSE)
// Full study portal: tet.html · 150 Qs · 150 min · 1 mark each · no negative marking
// Each mock comes in Konkani / Marathi Language-II versions; Paper II also in
// Maths & Science / Social Studies streams. Listed bottom-up (pages show newest-first).
// ══════════════════════════════════════════════════════════
var TET_TESTS = [
  {
    id:          "tet_ctet_p2_m1_ss_mar",
    title:       "CTET Paper II Mock 1 · Social Studies (Marathi)",
    description: "CTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Marathi 30 · Social Studies 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Marathi (Language II)": 30, "Social Studies": 60 },
    questionsFile: "questions/tet_ctet_p2_m1_ss_mar.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_ctet_p2_m1_ss_kon",
    title:       "CTET Paper II Mock 1 · Social Studies (Konkani)",
    description: "CTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Konkani 30 · Social Studies 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Konkani (Language II)": 30, "Social Studies": 60 },
    questionsFile: "questions/tet_ctet_p2_m1_ss_kon.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_ctet_p2_m1_ms_mar",
    title:       "CTET Paper II Mock 1 · Maths & Science (Marathi)",
    description: "CTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Marathi 30 · Maths & Science 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Marathi (Language II)": 30, "Mathematics": 30, "Science": 30 },
    questionsFile: "questions/tet_ctet_p2_m1_ms_mar.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_ctet_p2_m1_ms_kon",
    title:       "CTET Paper II Mock 1 · Maths & Science (Konkani)",
    description: "CTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Konkani 30 · Maths & Science 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Konkani (Language II)": 30, "Mathematics": 30, "Science": 30 },
    questionsFile: "questions/tet_ctet_p2_m1_ms_kon.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_ctet_p1_m1_mar",
    title:       "CTET Paper I Mock 1 (Marathi)",
    description: "CTET Paper I · Classes I–V · CDP 30 · English 30 · Marathi 30 · Maths 30 · EVS 30 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Marathi (Language II)": 30, "Mathematics": 30, "Environmental Studies": 30 },
    questionsFile: "questions/tet_ctet_p1_m1_mar.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_ctet_p1_m1_kon",
    title:       "CTET Paper I Mock 1 (Konkani)",
    description: "CTET Paper I · Classes I–V · CDP 30 · English 30 · Konkani 30 · Maths 30 · EVS 30 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Konkani (Language II)": 30, "Mathematics": 30, "Environmental Studies": 30 },
    questionsFile: "questions/tet_ctet_p1_m1_kon.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_gtet_p2_m1_ss_mar",
    title:       "GTET Paper II Mock 1 · Social Studies (Marathi)",
    description: "GTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Marathi 30 · Social Studies 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Marathi (Language II)": 30, "Social Studies": 60 },
    questionsFile: "questions/tet_gtet_p2_m1_ss_mar.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_gtet_p2_m1_ss_kon",
    title:       "GTET Paper II Mock 1 · Social Studies (Konkani)",
    description: "GTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Konkani 30 · Social Studies 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Konkani (Language II)": 30, "Social Studies": 60 },
    questionsFile: "questions/tet_gtet_p2_m1_ss_kon.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_gtet_p2_m1_ms_mar",
    title:       "GTET Paper II Mock 1 · Maths & Science (Marathi)",
    description: "GTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Marathi 30 · Maths & Science 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Marathi (Language II)": 30, "Mathematics": 30, "Science": 30 },
    questionsFile: "questions/tet_gtet_p2_m1_ms_mar.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_gtet_p2_m1_ms_kon",
    title:       "GTET Paper II Mock 1 · Maths & Science (Konkani)",
    description: "GTET Paper II · Classes VI–VIII · CDP 30 · English 30 · Konkani 30 · Maths & Science 60 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Konkani (Language II)": 30, "Mathematics": 30, "Science": 30 },
    questionsFile: "questions/tet_gtet_p2_m1_ms_kon.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_gtet_p1_m1_mar",
    title:       "GTET Paper I Mock 1 (Marathi)",
    description: "GTET Paper I · Classes I–V · CDP 30 · English 30 · Marathi 30 · Maths 30 · EVS 30 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Marathi (Language II)": 30, "Mathematics": 30, "Environmental Studies": 30 },
    questionsFile: "questions/tet_gtet_p1_m1_mar.js",
    added:       "2026-12-03",
    live:        true
  },
  {
    id:          "tet_gtet_p1_m1_kon",
    title:       "GTET Paper I Mock 1 (Konkani)",
    description: "GTET Paper I · Classes I–V · CDP 30 · English 30 · Konkani 30 · Maths 30 · EVS 30 · 150 Qs · No negative marking",
    password:    "excelbicholim",
    duration:    9000,
    totalMarks:  150,
    sections:    { "Child Development & Pedagogy": 30, "English (Language I)": 30, "Konkani (Language II)": 30, "Mathematics": 30, "Environmental Studies": 30 },
    questionsFile: "questions/tet_gtet_p1_m1_kon.js",
    added:       "2026-12-03",
    live:        true
  }
];

var ALL_TESTS = (GSSC_TESTS       || [])
  .concat(GPSC_TESTS         || [])
  .concat(DAILY_TESTS        || [])
  .concat(MONTHLY_TESTS      || [])
  .concat(PYQ_TESTS          || [])
  .concat(PART_TESTS         || [])
  .concat(TOPIC_TESTS        || [])
  .concat(SPECIAL_TESTS      || [])
  .concat(SCHOLARSHIP_TESTS  || [])
  .concat(CAT_TESTS          || [])
  .concat(TET_TESTS          || [])
  .concat(SESSION_TESTS      || []);


// ══════════════════════════════════════════════════════════
// SITE STRUCTURE (Dec 2026) — 5 sections: Mock Tests · Study
// Material · Classes · My Progress · Results.
// To add a NEW recruitment: put its tests in GSSC_TESTS / GPSC_TESTS
// as usual, then add one entry at the TOP of its body in EXAM_GROUPS.
// Older recruitments stay listed below it.
// ══════════════════════════════════════════════════════════
var EXAM_GROUPS = [
  { key: "advt56", body: "GSSC", short: "Advt. 5 & 6/2026 · MTS & others", title: "GSSC Advt. 5 & 6 of 2026 — 708 posts",
    tag: "GSSC Advt. No. 5 & 6 of 2026 · apply by 4–5 Jan 2027", sub: "MTS (507) · Drivers · Sailor · Milkman · Police Band · Vet. Assistant · Food Safety Officer and more — common CBT-I mocks plus MTS CBT-II with computer.",
    pattern: "CBT-I: Konkani 10 · English 20 · Numerical Ability 10 · Reasoning 20 — 60 marks · 75 min · Konkani min 4 · no negative marking",
    from: "GSSC_TESTS", match: /^gssc_advt5/,
    pyq: /^pyq_ldc_nov26_|^pyq_pol_may26_|^pyq_pc2026$/, study: ["computer", "maths", "reasoning", "english", "konkani"] },
  { key: "cbt2", body: "GSSC", short: "CBT-II · Advt. 2/2026", title: "GSSC CBT-II Mock Series",
    tag: "GSSC Advt. No. 2 of 2026", sub: "Goa Police, Jail, Forest & technical posts — post-wise mocks on the official CBT-II pattern.",
    pattern: "Police Constable pattern: Reasoning 10 · Numerical Ability 10 · English 20 · History of Goa 20 — 60 marks · 75 min · no negative marking",
    from: "GSSC_TESTS", match: /^gssc_(cbt2|police_cbt2)_/, posts: true,
    pyq: /^pyq_(gssc1|gssc2|psi2026|pc2026)$|^pyq_pol_/, study: ["history", "geography", "traffic", "maths", "reasoning", "english"] },
  { key: "goahist", body: "GSSC", short: "History of Goa · 14 mocks", title: "History of Goa — Full Mock Tests",
    tag: "GSSC CBT-II · Group C / Talathi / Police", sub: "14 full mocks covering every History of Goa question in our study material, plus new questions on the previous-year pattern.",
    pattern: "History of Goa · 40 questions · 40 marks · 40 min · no negative marking",
    from: "GSSC_TESTS", match: /^goa_history_mock/,
    pyq: /^pyq_ldc_grpc_cbt2_2026$/, study: ["history"] },
  { key: "ldc2", body: "GSSC", short: "CBT-II LDC · Advt. 3/2026", title: "GSSC CBT-II · LDC / JA / DEO",
    tag: "GSSC Advt. No. 3 of 2026", sub: "LDC / Recovery Clerk · Junior Assistant · DEO — full mocks on the 2026 CBT-II pattern, now with Computer Proficiency.",
    pattern: "English & Comprehension 30 · Numerical Ability 10 · Reasoning 20 · Basic Computer Proficiency 20 — 80 marks · 100 min · no negative marking",
    from: "GSSC_TESTS", match: /^ldc_cbt2_mock/,
    pyq: /^pyq_ldc_cbt2_2025$|^pyq_ldc_grpc_cbt2_2026$/, study: ["computer", "english", "reasoning", "maths"] },
  { key: "ldc", body: "GSSC", short: "CBT-I LDC · Advt. 3/2026", title: "GSSC CBT-I · LDC / Group C",
    tag: "GSSC Advt. No. 3 of 2026", sub: "LDC · DTP Operator · DEO · Junior Assistant — full mocks and sectional sets.",
    from: "GSSC_TESTS", match: /^ldc_mock/, extraFrom: "PART_TESTS", extraMatch: /_ldc/, extraLabel: "Sectional sets",
    pyq: /^pyq_(ldc2025|jan25|jul25a|jul25b|jul25c|grpc2026b|cbt2026|may26a|may26b|lab2026|gssc3)$|^pyq_ldc_/, study: ["maths", "reasoning", "english", "konkani"] },
  { key: "jso", body: "GPSC", short: "JSO Pre-Screening & Screening", title: "GPSC JSO — Pre-Screening & Screening",
    tag: "GPSC", sub: "Junior Scale Officer — pre-screening (reasoning + English) and the new Screening Test mock (75 marks: reasoning, English, polity, current affairs, GK).",
    from: "GPSC_TESTS", pyq: /^pyq_gpsc_/, study: ["reasoning", "english"] },
  { key: "gtet", body: "Teacher Eligibility (TET)", short: "GTET · Goa TET", title: "GTET — Goa Teacher Eligibility Test",
    tag: "GBSHSE · GTET January 2027", sub: "Paper I (Classes I–V) and Paper II (Classes VI–VIII) full mocks on the official pattern. Notes, practice and exam guide: excelbicholim.in/tet.html",
    pattern: "150 MCQs · 150 marks · 2½ hours · no negative marking · English (Language I) + Konkani or Marathi (Language II) · pass 60% (55% SC/ST/OBC/PwD)",
    from: "TET_TESTS", match: /^tet_gtet_/ },
  { key: "ctet", body: "Teacher Eligibility (TET)", short: "CTET · Central TET", title: "CTET — Central Teacher Eligibility Test",
    tag: "CBSE · CTET", sub: "Paper I and Paper II full mocks on the CBSE pattern, with Konkani or Marathi as Language II. Notes, practice and exam guide: excelbicholim.in/tet.html#ctet",
    pattern: "150 MCQs · 150 marks · 2½ hours · no negative marking · pass 60%",
    from: "TET_TESTS", match: /^tet_ctet_/ },
  { key: "cat", body: "Other exams", short: "CAT / IIM", title: "CAT Preparation",
    tag: "CAT / IIM", sub: "Full-length CAT mocks in the real CAT exam interface.", from: "CAT_TESTS" },
  { key: "pyq", body: "Across all exams", short: "Previous Year Papers", title: "Previous Year Papers",
    tag: "Official papers", sub: "Official GSSC & GPSC question papers, as timed tests.", from: "PYQ_TESTS" },
  { key: "monthly", body: "Across all exams", short: "Monthly Full Tests", title: "Monthly Full Tests",
    tag: "Full length", sub: "100 marks · English, Reasoning, Maths and GK · 90 minutes.", from: "MONTHLY_TESTS" }
];

// Study Material subjects. Core subjects read notes from police-study-notes.js;
// worksheets come from police-study-data.js (by subject name). Add a new
// subject here when its material is ready.
var STUDY_SUBJECTS = [
  { id: "history",   group: "core",     name: "History of Goa",   notes: "history",   sheets: "General History of Goa",
    img: "notes-img/history-010.webp", desc: "15 chapters · PYQ Focus · 400 practice questions" },
  { id: "geography", group: "core",     name: "Geography of Goa", notes: "geography",
    img: "notes-img/geography-005.webp", desc: "14 chapters · quick facts · 100 one-liners" },
  { id: "traffic",   group: "core",     name: "Traffic Rules",    notes: "traffic",
    img: "notes-img/traffic-005.webp", desc: "Signs, rules of the road, documents, penalties · for PC Driver" },
  { id: "computer",  group: "core",     name: "Computer Awareness", notes: "computer",
    img: "notes-img/computer-001.webp", desc: "12 chapters · notes + 179 practice MCQs · LDC / JA / DEO / MTS CBT-II" },
  { id: "maths",     group: "aptitude", name: "Maths",            sheets: "Numerical Ability", tests: "maths",
    vis: "x² + 2x = 15", visBg: "#EAF0FF", visFg: "#1B2A6B", book: "GOA SSC Maths Reference Book", desc: "12 topics · Number system to mensuration" },
  { id: "reasoning", group: "aptitude", name: "Reasoning",        sheets: "Reasoning", tests: "reasoning",
    vis: "A → C → E → ?", visBg: "#FFF4D6", visFg: "#9A6B00", desc: "11 topics · Series to syllogism, calendar & clock" },
  { id: "english",   group: "aptitude", name: "English",          sheets: "English", tests: "english",
    vis: "Aa", visBg: "#E8F5EC", visFg: "#1E7A35", visFont: "Georgia,serif", book: "GOA SSC English Reference Book", wordpower: true, desc: "10 topics · Comprehension, grammar, vocabulary, voice & narration" },
  { id: "konkani",   group: "aptitude", name: "Konkani",          sheets: "Konkani", tests: "konkani",
    vis: "कोंकणी", visBg: "#FDECEC", visFg: "#B3141A", desc: "6 topics · Script, vocabulary, grammar, sentences, literature & culture" }
];

// Results section — newest first. Add a new result portal at the top.
var RESULT_PORTALS = [
  { group: "GSSC Advt. No. 2 of 2026 · Goa Police, Jail & Forest", title: "CBT-II Result (20 Dec) — 11 posts: Merit, Seats & Cut-offs",
    desc: "PC Male/Female · PC Armed · Warden · Matron · Platoon Cdr · Asst Supdt · Lascar · Escort · Round Forester · Forest Guard — sorted merit lists, category-wise selection lists, expected cut-offs, who holds a seat in another post and your chance to move up", url: "CBT2result.html", style: "red", badge: "New · 21 Dec 2026" },
  { group: "GSSC Advt. No. 2 of 2026 · Goa Police", title: "PC Driver (Grade-III) — CBT-II Result & Merit List",
    desc: "Provisional result of 13 Dec sorted into a merit list · expected UR/OBC/ST/SC/EWS cut-offs for 111 seats · ties · name search · ExcelBicholim students", url: "DRIVERresult.html", style: "dark", badge: "15 Dec 2026" },
  { group: "GSSC Advt. No. 3 of 2026 · LDC / JA / DEO / DTP", title: "LDC Final Result & CBT-II Eligibility (8–9 Dec)",
    desc: "Final CBT-I result · 1,236 called for CBT-II · cut-offs for every list · answer key changes · search your name", url: "LDCresult.html", style: "dark", badge: "9 Dec 2026" },
  { group: "GSSC Advt. No. 2 of 2026 · Goa Police & Forest", title: "CBT-II Eligibility — Goa Police & Forest (final lists)",
    desc: "PC Male · PC Female · PC Armed · Platoon Cdr · Forest Guard · Round Forester · RFO — rank finder, cut-offs, seats · CBT-II 20 Dec", url: "PCcbt2.html", style: "dark", badge: "CBT-II 20 Dec" },
  { group: "GSSC Advt. No. 2 of 2026 · Goa Police, Jail & Forest", title: "CBT-II Eligibility Analyser",
    desc: "Your rank in all 11 lists · PC Male now from the official 1 Dec list · rank after higher-post removal", url: "CBT2eligibility.html", style: "dark", badge: "CBT-II" },
  { group: "GSSC Advt. No. 2 of 2026 · Goa Police, Jail & Forest", title: "PET Eligibility Lists",
    desc: "All posts in one place · search, filter and sort", url: "PCresult.html", style: "glass", badge: "PET" },
  { group: "ExcelBicholim", title: "ExcelBicholim Merit List",
    desc: "GSSC CBT-I results & rank search — see where you stand", url: "results.html", style: "glass", badge: "Merit" }
];

// Classes section — student selections / achievements. Add one line per
// student, newest first, e.g.
//   { name: "Student Name", post: "Police Constable", exam: "GSSC 2026" },
// The Achievements block on classes.html shows only when this list has entries.
var ACHIEVEMENTS = [];
