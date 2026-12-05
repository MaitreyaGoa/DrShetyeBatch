/* progress-page.js — Section 4 · My Progress (progress.html)
   Tests: from the student's Google account (users/{uid}/attempts).
   Study material: from study-progress.js (this device + account copy). */
(function () {
  "use strict";
  var A = window.ExcelAuth, app = document.getElementById("app");
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var attempts = [], loadedFor = null, sheets = null;

  var ALL = (window.ALL_TESTS || []).concat(window.CAT_TESTS || []);
  var byId = {}; ALL.forEach(function (t) { if (t && t.id && !byId[t.id]) byId[t.id] = t; });
  ALL = Object.keys(byId).map(function (k) { return byId[k]; });

  function testUrl(id) { var t = byId[id]; return (t && t.engine === "cat" ? "cat-test.html" : "test.html") + "?id=" + encodeURIComponent(id); }
  function pctColor(p) { return p >= 80 ? "#15803d" : p >= 60 ? "#0d9488" : p >= 40 ? "#d97706" : "#dc2626"; }
  function fmtDate(ms) {
    if (!ms) return "";
    var d = new Date(ms);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + ", " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  }
  function fmtDur(s) { if (!s) return ""; var m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + "h " + (m % 60) + "m" : m + "m " + (s % 60) + "s"; }
  function subjectOf(name) {
    var n = String(name || "").toLowerCase();
    if (/varc|verbal/.test(n)) return "VARC (CAT)";
    if (/dilr/.test(n)) return "DILR (CAT)";
    if (/^qa$|quant/.test(n)) return "QA (CAT)";
    if (/english/.test(n)) return "English";
    if (/reason|intelligence/.test(n)) return "Reasoning";
    if (/math|numerical|aptitude/.test(n)) return "Maths";
    if (/konkani/.test(n)) return "Konkani";
    if (/history of goa|goa history/.test(n)) return "Goa History";
    if (/geography/.test(n)) return "Goa Geography";
    if (/traffic/.test(n)) return "Traffic Rules";
    if (/general knowledge|gk|awareness/.test(n)) return "General Knowledge";
    return name || "Other";
  }
  function stat(v, l) { return '<div class="statbox"><div class="n">' + v + '</div><div class="l">' + l + "</div></div>"; }

  // ── study material progress ──
  function studyHtml() {
    var S = window.EBStudy; if (!S) return "";
    var subs = (window.STUDY_SUBJECTS || []).filter(function (s) { return !s.soon; });
    var pr = S.practice(), rows = "", chaptersRead = 0, chaptersAll = 0, qDone = 0, qAll = 0;
    subs.forEach(function (s) {
      var parts = [], done = 0, total = 0;
      if (s.notes) {
        var r = S.readCount(s.notes), c = S.CHAPTERS[s.notes] || 0;
        chaptersRead += r; chaptersAll += c; done += r; total += c;
        parts.push(r + "/" + c + " chapters read");
      }
      if (s.sheets && sheets) {
        var ws = sheets.filter(function (w) { return w.subject === s.sheets; });
        var d = 0, n = 0, tdone = 0;
        ws.forEach(function (w) { n += w.q.length; d += Math.min(pr[w.code] || 0, w.q.length); if (S.test(w.code)) tdone++; });
        qDone += d; qAll += n; done += d; total += n;
        if (n) parts.push(d + "/" + n + " practice Qs" + (ws.length ? " · " + tdone + "/" + ws.length + " self-tests" : ""));
      }
      if (!total) return;
      var p = Math.round(done * 100 / total);
      rows += '<a class="lrow" href="study.html#' + s.id + '" style="flex-wrap:wrap"><span style="flex:1 1 200px">' + esc(s.name) +
        '<span class="bar" style="display:block;margin-top:6px"><i style="width:' + p + '%"></i></span><small class="muted">' + esc(parts.join(" · ")) + "</small></span>" +
        '<span class="r" style="font-weight:800;color:var(--navy)">' + p + "%</span></a>";
    });
    // Course modules saved through EBStudy.setMod (Word Power, English in 10 Days)
    function modRow(href, name, p, detail) {
      return '<a class="lrow" href="' + href + '" style="flex-wrap:wrap"><span style="flex:1 1 200px">' + esc(name) +
        '<span class="bar" style="display:block;margin-top:6px"><i style="width:' + p + '%"></i></span><small class="muted">' + esc(detail) + "</small></span>" +
        '<span class="r" style="font-weight:800;color:var(--navy)">' + p + "%</span></a>";
    }
    if (S.getMod) {
      var cp = S.getMod("cbt2plan"), cDays = Object.keys(cp).filter(function (k) { return /^\d{4}-/.test(k); }), cBlocks = 0, cTests = 0, cSum = 0;
      cDays.forEach(function (k) { var r = cp[k] || {}; ["s", "e", "r", "n", "t", "m", "a"].forEach(function (b) { if (r[b]) cBlocks++; }); if (r.test) { cTests++; cSum += r.test[0] / r.test[1]; } });
      if (cDays.length) rows += modRow("cbt2-plan.html", "CBT-II 14-Day Plan (6–19 Dec)", Math.min(100, Math.round(cBlocks * 100 / 70)), cBlocks + "/70 blocks done · " + cTests + "/14 daily tests" + (cTests ? " (avg " + Math.round(cSum * 100 / cTests) + "%)" : ""));
      var e10 = S.getMod("eng10"), eRead = 0, eTest = 0, eSum = 0;
      for (var di = 1; di <= 10; di++) { var dd = e10["d" + di] || {}; if (dd.read) eRead++; if (dd.test) { eTest++; eSum += dd.test[0] / dd.test[1]; } }
      if (eRead || e10.mock) {
        var eDet = eRead + "/10 days studied · " + eTest + "/10 day tests" + (eTest ? " (avg " + Math.round(eSum * 100 / eTest) + "%)" : "") + (e10.mock && e10.mock.test ? " · mock best " + e10.mock.test[0] + "/" + e10.mock.test[1] : "");
        rows += modRow("english-cbt2.html", "English in 10 Days (CBT-II)", Math.round((eRead + eTest) * 5), eDet);
      }
      var wp = S.getMod("wp"), wl = Object.keys(wp).filter(function (k) { return /^\d+$/.test(k); }), wStart = 0, wPass = 0, wGames = 0;
      wl.forEach(function (k) { var r = wp[k] || {}; if (r.read) wStart++; if (r.test && r.test[0] >= 8) wPass++; wGames += Object.keys(r.games || {}).length; });
      var wTotal = (window.WP_TOTAL || 100);
      if (wStart || wPass) rows += modRow("word-power.html", "Word Power (vocabulary)", Math.round(wPass * 100 / wTotal), wPass + "/" + wTotal + " lessons passed · " + wStart + " started · " + wGames + " games done" + (wp.mega && wp.mega.test ? " · grand test best " + wp.mega.test[0] + "/" + wp.mega.test[1] : ""));
    }
    return { rows: rows, chaptersRead: chaptersRead, chaptersAll: chaptersAll, qDone: qDone, qAll: qAll };
  }

  function studyCard() {
    var s = studyHtml(); if (!s) return "";
    return '<div class="card-g"><h2 class="pg-h">Study material completed</h2>' +
      (s.rows || '<div class="empty-box">Start with any subject in <a href="study.html">Study Material</a> — your progress shows here.</div>') + "</div>";
  }

  // ── signed out ──
  function renderSignedOut() {
    var inApp = A && A.inAppBrowser();
    var s = studyHtml() || {};
    app.innerHTML =
      '<div class="card-g" style="text-align:center;margin-bottom:16px"><h2 class="pg-h" style="justify-content:center">See all your progress</h2>' +
      '<p class="muted" style="margin:0 0 14px;font-size:14px">Sign in with Google to see every test you have taken, your scores and your progress on any phone. No password needed.</p>' +
      '<div id="gbtn" style="max-width:360px;margin:0 auto"></div>' +
      (inApp ? '<p style="color:#b91c1c;font-size:13px;font-weight:600;margin-top:12px">You are inside the Instagram/Facebook app. Tap ⋮ → "Open in Chrome" first, then sign in.</p>' : "") +
      (A && A.lastError ? '<p style="color:#b91c1c;font-size:13px;font-weight:600;margin-top:12px">' + esc(A.lastError) + "</p>" : "") + "</div>" +
      '<div class="pg-stats">' + stat((s.chaptersRead || 0) + '<span class="muted" style="font-size:16px"> / ' + (s.chaptersAll || 0) + "</span>", "Chapters read (this phone)") +
        stat(s.qDone || 0, "Practice questions tried") + "</div>" + studyCard();
    if (A && A.ok) document.getElementById("gbtn").appendChild(A.googleButton("Sign in with Google"));
  }

  // ── signed in ──
  function renderShell(u) {
    var nm = A.name();
    app.innerHTML =
      '<div class="card-g pg-prof"><div class="pic">' + A.avatar(u, nm) + "</div>" +
        '<div style="flex:1;min-width:0"><div class="nm" id="pName">' + esc(nm) + '</div><div class="muted" style="font-size:13px">' + esc(u.email || "") + "</div>" +
        '<div class="edit-row" id="editRow"><input id="nameIn" maxlength="60" value="' + esc(nm) + '"/><button class="btn-sm-primary" id="nameSave">Save</button><button class="pill" id="nameCancel">Cancel</button></div></div>' +
        '<div class="pills"><button class="pill" id="editName">✎ Edit name</button><button class="pill" id="signOut">Sign out</button></div>' +
      '<p class="muted" style="width:100%;margin:4px 0 0;font-size:12.5px">This name appears on your results and the toppers list.</p></div>' +
      '<div id="dash"><div class="empty-box">Loading your progress…</div></div>';
    document.getElementById("signOut").onclick = function () { A.signOut(); };
    var row = document.getElementById("editRow");
    document.getElementById("editName").onclick = function () { row.style.display = "flex"; document.getElementById("nameIn").focus(); };
    document.getElementById("nameCancel").onclick = function () { row.style.display = "none"; };
    document.getElementById("nameSave").onclick = function () {
      var v = document.getElementById("nameIn").value.trim();
      if (v.length < 2) { alert("Please enter your full name."); return; }
      A.updateName(v).then(function () { document.getElementById("pName").textContent = v; row.style.display = "none"; })
        .catch(function () { alert("Could not save. Please try again."); });
    };
  }

  function renderDash() {
    var dash = document.getElementById("dash"); if (!dash) return;
    var s = studyHtml() || {};
    var n = attempts.length;
    var pcts = attempts.map(function (a) { return a.pct || 0; });
    var avg = n ? Math.round(pcts.reduce(function (t, x) { return t + x; }, 0) / n) : 0;
    var best = n ? Math.round(Math.max.apply(null, pcts)) : 0;
    var uniq = {}; attempts.forEach(function (a) { uniq[a.testId] = 1; });
    var h = '<div class="pg-stats">' +
      stat(n, "Tests taken") + stat(n ? avg + "%" : "–", "Average score") + stat(n ? best + "%" : "–", "Best score") +
      stat((s.chaptersRead || 0) + '<span class="muted" style="font-size:16px"> / ' + (s.chaptersAll || 0) + "</span>", "Chapters read") +
      stat(s.qDone || 0, "Practice questions tried") + "</div>";
    h += '<div class="grid-2">' + studyCard() +
      (n ? '<div class="card-g"><h2 class="pg-h">Test scores over time</h2>' + chartSvg() + '<p class="muted" style="margin:6px 0 0;font-size:12.5px">Score % in your last ' + Math.min(n, 20) + " tests (oldest → latest).</p>" + subjectsHtml() + "</div>"
         : '<div class="card-g empty-box"><div style="font-size:30px">📝</div><b style="color:var(--ink)">No tests yet</b><br/>Take your first mock test — your score and progress will show up here.<br/><br/><a class="btn-sm-primary" href="tests.html">Browse mock tests →</a></div>') + "</div>";
    if (n) {
      h += '<div class="card-g" style="margin-top:16px"><h2 class="pg-h">Test history <span class="muted" style="font-weight:500;font-size:13px">· ' + n + " attempts · " + Object.keys(uniq).length + ' different tests</span></h2>' +
        '<input id="q" class="pg-search" placeholder="Search your tests…"/><div id="list"></div></div>';
    }
    h += nextHtml();
    dash.innerHTML = h;
    if (n) { document.getElementById("q").oninput = function () { renderList(this.value); }; renderList(""); }
  }

  function chartSvg() {
    var pts = attempts.slice(0, 20).reverse();
    var W = 640, H = 200, L = 34, R = 12, T = 12, B = 26, w = W - L - R, h = H - T - B;
    var x = function (i) { return L + (pts.length === 1 ? w / 2 : (i * w) / (pts.length - 1)); };
    var y = function (p) { return T + h - (Math.max(0, Math.min(100, p)) / 100) * h; };
    var g = "";
    [0, 25, 50, 75, 100].forEach(function (v) {
      g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="rgba(27,42,107,.08)"/><text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#9ca3af">' + v + "</text>";
    });
    var path = pts.map(function (a, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(a.pct || 0).toFixed(1); }).join(" ");
    var area = path + " L" + x(pts.length - 1).toFixed(1) + " " + (T + h) + " L" + x(0).toFixed(1) + " " + (T + h) + " Z";
    var dots = pts.map(function (a, i) {
      return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(a.pct || 0).toFixed(1) + '" r="4" fill="#fff" stroke="' + pctColor(a.pct || 0) + '" stroke-width="2.5"><title>' + esc(a.testTitle) + " — " + (a.pct || 0) + "%</title></circle>";
    }).join("");
    return '<svg viewBox="0 0 ' + W + " " + H + '" style="width:100%;height:auto" role="img" aria-label="Score trend">' + g +
      '<path d="' + area + '" fill="rgba(27,42,107,.07)"/><path d="' + path + '" fill="none" stroke="#1B2A6B" stroke-width="2.5" stroke-linejoin="round"/>' + dots + "</svg>";
  }

  function subjectsHtml() {
    var agg = {};
    attempts.forEach(function (a) {
      (a.sections || []).forEach(function (s) {
        if (!s.max) return;
        var k = subjectOf(s.name);
        agg[k] = agg[k] || { got: 0, max: 0 };
        agg[k].got += Math.max(0, s.score || 0); agg[k].max += s.max;
      });
    });
    var rows = Object.keys(agg).map(function (k) { return { k: k, p: Math.round((agg[k].got / agg[k].max) * 100) }; }).sort(function (a, b) { return a.p - b.p; });
    if (!rows.length) return "";
    var html = rows.map(function (r) {
      return '<div style="display:flex;align-items:center;gap:10px;margin-top:8px;font-size:13px"><span style="width:130px;flex:none">' + esc(r.k) +
        '</span><span class="bar" style="flex:1"><i style="width:' + r.p + "%;background:" + pctColor(r.p) + '"></i></span><b style="width:42px;text-align:right">' + r.p + "%</b></div>";
    }).join("");
    var weak = rows[0];
    var tip = rows.length > 1 && weak.p < 70 ? '<div class="lrow" style="margin-top:12px;display:block">💡 <b>Focus area: ' + esc(weak.k) + "</b> — your lowest subject at " + weak.p + '%. Practise it in <a href="study.html">Study Material</a> this week.</div>' : "";
    return '<div class="lvl-h" style="margin-top:16px">SUBJECT STRENGTH (FROM TESTS)</div>' + html + tip;
  }

  function renderList(filter) {
    var f = String(filter || "").toLowerCase();
    var list = attempts.filter(function (a) { return !f || String(a.testTitle || "").toLowerCase().indexOf(f) >= 0; });
    var el = document.getElementById("list");
    if (!list.length) { el.innerHTML = '<div class="empty-box">No matching tests.</div>'; return; }
    el.innerHTML = list.map(function (a) {
      var p = a.pct || 0;
      var meta = [fmtDate(a.clientTime)];
      if (a.totalQ) meta.push((a.correct || 0) + " correct · " + (a.wrong || 0) + " wrong · " + (a.skipped || 0) + " skipped");
      if (a.timeUsedSec) meta.push("⏱ " + fmtDur(a.timeUsedSec));
      var chips = (a.sections || []).map(function (s) { return '<span class="sec-tag">' + esc(s.name) + " " + s.score + (s.max ? "/" + s.max : "") + "</span>"; }).join("");
      var live = byId[a.testId] && byId[a.testId].live;
      return '<div class="pg-att"><div class="pct" style="background:' + pctColor(p) + '">' + Math.round(p) + "%<small>" + a.score + "/" + a.outOf + "</small></div>" +
        '<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:14px">' + esc(a.testTitle || a.testId) + '</div><div class="muted" style="font-size:12px;margin-top:2px">' + esc(meta.join("  ·  ")) + "</div>" +
        (chips ? '<div class="test-row-tags" style="margin-top:6px">' + chips + "</div>" : "") + "</div>" +
        (live ? '<a class="btn-sm-primary" href="' + testUrl(a.testId) + '">Retake</a>' : "") + "</div>";
    }).join("");
  }

  function nextHtml() {
    var done = {}; attempts.forEach(function (a) { done[a.testId] = 1; });
    var todo = ALL.filter(function (t) { return t.live && !done[t.id] && /^(gssc_|ldc_mock|pyq_|monthly_)/.test(t.id); }).reverse();
    if (!todo.length) return "";
    return '<div class="card-g" style="margin-top:16px"><h2 class="pg-h">Suggested next tests</h2>' + todo.slice(0, 5).map(function (t) {
      return '<a class="lrow" href="' + testUrl(t.id) + '"><span>' + esc(t.title) + '</span><span class="r" style="color:var(--green);font-weight:700">Start →</span></a>';
    }).join("") + '<a class="lrow" href="tests.html" style="justify-content:center;color:var(--navy)">See all mock tests →</a></div>';
  }

  function render() {
    if (!A) { app.innerHTML = '<div class="card-g empty-box">Sign-in could not load. Please refresh the page.</div>'; return; }
    if (!A.ready) return;
    if (!A.ok || !A.user) { loadedFor = null; renderSignedOut(); return; }
    var u = A.user;
    if (loadedFor === u.uid) { renderDash(); return; }
    loadedFor = u.uid;
    renderShell(u);
    A.listAttempts(300).then(function (list) { attempts = list; renderDash(); })
      .catch(function (e) {
        var d = document.getElementById("dash");
        if (d) d.innerHTML = '<div class="card-g empty-box">Could not load your history. Please refresh.<br/><span class="muted">' + esc(e && e.code || "") + "</span></div>";
      });
  }

  // worksheet totals (for practice %) — loaded in the background
  var sc = document.createElement("script"); sc.src = "police-study-data.js";
  sc.onload = function () { sheets = window.PS_SHEETS || null; if (A && A.ready) { if (A.user) renderDash(); else renderSignedOut(); } };
  document.body.appendChild(sc);

  if (window.EBStudy) EBStudy.onChange(function () { if (A && A.ready) { if (A.user) renderDash(); else renderSignedOut(); } });
  if (A) A.onChange(function () { render(); }); else render();
})();
