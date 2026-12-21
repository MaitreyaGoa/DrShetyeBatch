/* study-page.js — Section 2 · Study Material (study.html)
   Subjects come from STUDY_SUBJECTS in config.js. Each subject works the
   Goa Police way: 1 Learn → 2 Practise (3 levels, instant answers) → 3 Timed tests.
   URL: study.html#history, #maths … */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var SUBS = window.STUDY_SUBJECTS || [];
  var byId = {}; SUBS.forEach(function (s) { byId[s.id] = s; });

  // ── subject cards ──
  function vis(s) {
    if (s.img) return '<div class="subj-vis"><img src="' + esc(s.img) + '" alt="' + esc(s.name) + ' mind map" loading="lazy"/></div>';
    return '<div class="subj-vis" style="background:' + esc(s.visBg || "#EAF0FF") + ";color:" + esc(s.visFg || "#1B2A6B") +
      ";font-size:" + (s.vis && s.vis.length < 4 ? "46px" : "28px") + (s.visFont ? ";font-family:" + esc(s.visFont) : "") + '">' + esc(s.vis || s.name) + "</div>";
  }
  function card(s, cur) {
    return '<a class="subj-card glass' + (s.id === cur ? " on" : "") + '" href="#' + s.id + '">' + vis(s) +
      '<div class="nm">' + esc(s.name) + '</div><div class="ds">' + esc(s.soon ? "Coming soon" : s.desc || "") + "</div></a>";
  }
  function renderGrids(cur) {
    $("coreGrid").innerHTML = SUBS.filter(function (s) { return s.group === "core"; }).map(function (s) { return card(s, cur); }).join("") +
      '<div class="subj-soon">+ More core subjects<br/>will be added here</div>';
    $("aptGrid").innerHTML = SUBS.filter(function (s) { return s.group !== "core"; }).map(function (s) { return card(s, cur); }).join("");
  }

  // ── lazy data (big files load only when a subject is opened) ──
  var loading = {};
  function need(file, test, cb) {
    if (test()) { cb(); return; }
    if (loading[file]) { loading[file].push(cb); return; }
    loading[file] = [cb];
    var sc = document.createElement("script"); sc.src = file;
    sc.onload = sc.onerror = function () { var l = loading[file]; loading[file] = null; l.forEach(function (f) { f(); }); };
    document.body.appendChild(sc);
  }

  // ── levels for timed tests from config.js ──
  function levelOf(t) {
    if (/^eng_rc\d|^math_part(8|9|1\d)$/.test(t.id)) return 3;
    if (/_ldc|^reason_ac|^math_level2/.test(t.id)) return 2;
    return 1;
  }
  var LEVEL_NAMES = { 1: "Level 1 · Basic", 2: "Level 2 · Exam level", 3: "Level 3 · Advanced (CAT level)" };
  function timedTests(s) {
    if (!s.tests) return [];
    return (window.TOPIC_TESTS || []).concat(window.PART_TESTS || []).filter(function (t) { return t.live && t.subject === s.tests; });
  }
  function testUrl(t) { return "test.html?id=" + encodeURIComponent(t.id); }

  // ── subject detail ──
  function renderDetail(s) {
    var box = $("detail");
    if (!s) { box.innerHTML = ""; box.style.display = "none"; return; }
    box.style.display = "";
    if (s.soon) {
      box.innerHTML = head(s) + '<div class="card-g empty-box"><b style="color:var(--navy-2)">' + esc(s.name) + " material is being prepared.</b><br/>It will appear here as soon as it is ready.</div>";
      return;
    }
    box.innerHTML = head(s) + '<div class="steps"><div class="card-g step" id="stLearn"></div><div class="card-g step" id="stPractice"></div><div class="card-g step" id="stTimed"></div></div>';
    fillTimed(s);
    if (s.notes) need("police-study-notes.js", function () { return !!window.PS_NOTES; }, function () { fillLearn(s); });
    else fillLearn(s);
    if (s.sheets) need("police-study-data.js", function () { return !!window.PS_SHEETS; }, function () { fillPractice(s); fillLearn(s); fillTimed(s); });
    else fillPractice(s);
  }
  function head(s) {
    return '<div class="section-head" style="margin:6px 0 14px"><div><span class="eyebrow">Study Material › ' + esc(s.name) + "</span>" +
      '<h2 class="section-title" style="font-size:clamp(1.5rem,3vw,2.1rem)">' + esc(s.name) + "</h2>" +
      '<p class="section-sub">Read the notes, practise with instant answers at three levels, then take a timed test.</p></div>' +
      '<a class="pill" href="#">✕ Close</a></div>';
  }
  function stepHead(n, color, title, sub) {
    return '<h3><b style="background:' + color + '">' + n + "</b>" + title + '</h3><div class="sub">' + sub + "</div>";
  }
  // sheets and chapters tagged "PYQ" are listed first, under a PYQ FOCUS heading
  function sheetsOf(s) { var l = (window.PS_SHEETS || []).filter(function (w) { return w.subject === s.sheets; }); return l.filter(function (w) { return w.tag; }).concat(l.filter(function (w) { return !w.tag; })); }
  var PYQ_ROW = ' style="background:linear-gradient(90deg,#FFF4D6,#fff);border-color:#F2D58A"';
  function grouped(list, row) {
    var p = list.filter(function (x) { return x.tag; }), r = list.filter(function (x) { return !x.tag; });
    if (!p.length) return r.map(row).join("");
    return '<div class="lvl-h">⭐ PYQ FOCUS · START HERE</div>' + p.map(row).join("") + '<div class="lvl-h">FULL COURSE</div>' + r.map(row).join("");
  }

  function fillLearn(s) {
    var el = $("stLearn"); if (!el) return;
    var h = stepHead(1, "var(--green)", "Learn", s.notes ? "Chapter notes — tick marks show what you have read." : "Concept notes for every topic.");
    if (s.notes) {
      var nb = (window.PS_NOTES || {})[s.notes];
      if (!nb) h += '<div class="muted">Loading chapters…</div>';
      else h += grouped(nb.chapters, function (c) {
        var i = nb.chapters.indexOf(c), done = window.EBStudy && EBStudy.isRead(s.notes, i);
        return '<a class="lrow"' + (c.tag ? PYQ_ROW : "") + ' href="police-study.html#notes/' + s.notes + "/" + i + '"><span>' + esc(c.title) + '</span><span class="r">' + (done ? '<span class="ok">✓ Read</span>' : '<span class="muted">Read →</span>') + "</span></a>";
      });
    } else {
      var ws = sheetsOf(s);
      h += ws.map(function (w) { return '<a class="lrow" href="police-study.html#ws/' + w.code + '/learn"><span>' + esc(w.title) + '</span><span class="r muted">Concepts →</span></a>'; }).join("");
      if (!ws.length && s.sheets) h += '<div class="muted">Loading topics…</div>';
    }
    if (s.wordpower) {
      h += '<div class="lvl-h">CBT-II ENGLISH · 10-DAY COURSE</div><a class="lrow" href="english-cbt2.html" style="background:linear-gradient(90deg,#EAF0FF,#fff);border-color:#C9D6FF">' +
        '<span>📘 <b>English in 10 Days</b> — complete CBT-II English course<br/><small class="muted" style="font-weight:500">Grammar · vocabulary · error spotting · cloze · comprehension · 262 questions · full mock</small></span><span class="r" style="color:var(--navy)">Open →</span></a>';
      h += '<div class="lvl-h">VOCABULARY · SYNONYMS · ANTONYMS</div><a class="lrow" href="word-power.html" style="background:linear-gradient(90deg,#E8F5EC,#fff);border-color:#BFE3C8">' +
        '<span>🧠 <b>Word Power</b> — vocabulary through roots<br/><small class="muted" style="font-weight:500">100 lessons · 1,290+ words · games &amp; tests</small></span><span class="r" style="color:var(--green)">Open →</span></a>';
    }
    if (s.book) {
      var b = (window.PDF_RESOURCES || []).filter(function (r) { return r.title === s.book; })[0];
      if (b) h += '<div class="lvl-h">REFERENCE BOOK</div><a class="lrow" href="' + esc(b.url) + '" target="_blank" rel="noopener"><span>📘 ' + esc(b.title) + '</span><span class="r muted">Open PDF ↗</span></a>';
    }
    el.innerHTML = h;
  }

  function fillPractice(s) {
    var el = $("stPractice"); if (!el) return;
    var h = stepHead(2, "var(--blue)", "Practise", "Instant answers with explanations. L1 Easy · L2 Medium · L3 Advanced.");
    var ws = s.sheets ? sheetsOf(s) : [];
    if (ws.length) {
      var pr = window.EBStudy ? EBStudy.practice() : {};
      h += grouped(ws, function (w) {
        var n = w.q.length, d = Math.min(pr[w.code] || 0, n);
        return '<div class="lrow" style="flex-wrap:wrap"><span style="flex:1 1 160px">' + esc(w.title) +
          '<span class="bar" style="display:block;margin-top:6px;max-width:220px"><i style="width:' + Math.round(d * 100 / n) + '%"></i></span>' +
          '<small class="muted">' + d + " / " + n + " tried</small></span>" +
          '<span class="r"><a class="lv" href="police-study.html#ws/' + w.code + '/practice/L1">L1</a><a class="lv" href="police-study.html#ws/' + w.code +
          '/practice/L2">L2</a><a class="lv" href="police-study.html#ws/' + w.code + '/practice/L3">L3</a></span></div>';
      });
    } else if (s.sheets) {
      h += '<div class="muted">Loading worksheets…</div>';
    } else if (s.notes) {
      h += '<div class="lrow" style="display:block">Each chapter has practice questions inside. Open a chapter and tap <b>“Hide answers — test yourself”</b>.</div>' +
        (s.notes === "computer"
          ? '<a class="lrow" href="police-study.html#notes/computer/0"><span>Start with Chapter 1 — 179 MCQs with explanations</span><span class="r muted">Open →</span></a>' +
            '<a class="lrow" href="police-study.html#notes/computer/10"><span>Keyboard shortcuts — quick revision</span><span class="r muted">Open →</span></a>'
          : '<a class="lrow" href="police-study.html#notes/' + s.notes + '/' + ((window.EBStudy && EBStudy.CHAPTERS[s.notes]) ? EBStudy.CHAPTERS[s.notes] - 1 : 0) + '"><span>Rapid revision — 100 one-liners</span><span class="r muted">Open →</span></a>');
    } else {
      h += '<div class="muted">Practice sets coming soon.</div>';
    }
    el.innerHTML = h;
  }

  function fillTimed(s) {
    var el = $("stTimed"); if (!el) return;
    var h = stepHead(3, "var(--navy)", "Timed tests", "Exam-style tests with a timer, score and solutions.");
    var list = timedTests(s), any = false;
    [1, 2, 3].forEach(function (lv) {
      var l = list.filter(function (t) { return levelOf(t) === lv; });
      if (!l.length) return;
      any = true;
      h += '<div class="lvl-h">' + LEVEL_NAMES[lv].toUpperCase() + " · " + l.length + "</div>" + l.map(function (t) {
        return '<a class="lrow" href="' + testUrl(t) + '"><span>' + esc(t.title) + '</span><span class="r muted">' + Math.round(t.duration / 60) + " min →</span></a>";
      }).join("");
    });
    if (s.sheets) {
      var ws = sheetsOf(s);
      if (ws.length) {
        any = true;
        h += '<div class="lvl-h">TOPIC SELF-TESTS</div>' + ws.map(function (w) {
          var r = window.EBStudy && EBStudy.test(w.code);
          return '<a class="lrow" href="police-study.html#ws/' + w.code + '/test"><span>' + esc(w.title) + '</span><span class="r">' +
            (r ? '<span class="ok">' + r.r + "/" + r.n + "</span>" : '<span class="muted">Start →</span>') + "</span></a>";
        }).join("");
      } else if (!window.PS_SHEETS) { h += '<div class="muted">Loading…</div>'; any = true; }
    }
    if (!any && s.id === "computer") h += '<div class="lrow" style="display:block">20 computer questions in every LDC / JA / DEO CBT-II mock and the MTS CBT-II mock.</div>' +
      '<a class="lrow" href="tests.html#ldc2"><span>LDC / JA / DEO CBT-II mocks</span><span class="r muted">→</span></a>' +
      '<a class="lrow" href="tests.html#advt56"><span>MTS CBT-II mock · Advt 5 & 6 mocks</span><span class="r muted">→</span></a>';
    else if (!any) h += '<div class="lrow" style="display:block">Timed questions on this subject are part of the GSSC CBT-II mocks.</div><a class="lrow" href="tests.html#cbt2"><span>Open CBT-II mock tests</span><span class="r muted">→</span></a>';
    el.innerHTML = h;
  }

  // ── more tools: books, question bank, live class, syllabus, games ──
  function renderTools() {
    var tools = [
      ["📅", "Full Syllabus Plan", "Topic-wise plan for every subject", "CBT2.html"],
      ["🖊", "Live Blackboard", "Teacher draws, you see it live", "blackboard/student.html"],
      ["🔴", "Live Class", "Join when a class is live", "livestream.html"],
      ["💡", "Gyaan Champion", "GK quiz game", "gk-champion.html"],
      ["🧩", "Reasoning Champion", "Reasoning quiz game", "reasoning-champion.html"],
      ["📖", "Student Guide", "How to sign in, take tests and see results", "studentmanual.html"]
    ];
    $("toolsGrid").innerHTML = tools.map(function (t) {
      return '<a class="tile t-quick glass" href="' + t[3] + '"><span class="arrow">↗</span><div class="q-ico" style="background:rgba(27,42,107,.07)">' + t[0] +
        "</div><div><h4>" + esc(t[1]) + "</h4><small>" + esc(t[2]) + "</small></div></a>";
    }).join("");
    var qb = window.QUESTION_BANK || [];
    if (qb.length && qb[0].questions && qb[0].questions.length) {
      var L = ["A", "B", "C", "D", "E"];
      $("qbank").innerHTML = '<div class="cap">Question bank · ' + esc(qb[0].label || qb[0].date) + "</div>" + '<div class="card-g">' + qb[0].questions.map(function (q, i) {
        return '<div class="qbank-item" data-ans="' + esc(q.answer) + '"><div class="qb-num">Q' + (i + 1) + '</div><div class="qb-text">' + esc(q.text) + '</div><ul class="qb-options">' +
          q.options.map(function (o, j) { return '<li class="qb-option" data-l="' + L[j] + '"><span class="qb-lbl">' + L[j] + ".</span>" + esc(o) + "</li>"; }).join("") +
          '</ul><div class="qb-explanation hidden">💡 ' + esc(q.explanation) + "</div></div>";
      }).join("") + "</div>";
    }
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest(".qb-option"); if (!o) return;
    var item = o.closest(".qbank-item"); if (item.classList.contains("answered")) return;
    item.classList.add("answered");
    var ans = item.getAttribute("data-ans");
    Array.prototype.forEach.call(item.querySelectorAll(".qb-option"), function (x) {
      if (x.getAttribute("data-l") === ans) x.classList.add("qb-correct"); else if (x === o) x.classList.add("qb-wrong");
    });
    var ex = item.querySelector(".qb-explanation"); if (ex) ex.classList.remove("hidden");
  });

  function route() {
    var id = location.hash.replace(/^#/, "");
    var s = byId[id] || null;
    renderGrids(s ? s.id : "");
    renderDetail(s);
    if (s) { var d = $("detail"); setTimeout(function () { d.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30); }
  }
  window.addEventListener("hashchange", route);
  if (window.EBStudy) EBStudy.onChange(function () { var s = byId[location.hash.replace(/^#/, "")]; if (s && !s.soon) { fillLearn(s); fillPractice(s); fillTimed(s); } });
  renderTools();
  route();
})();
