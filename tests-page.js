/* tests-page.js — Section 1 · Mock Tests (tests.html)
   Groups come from EXAM_GROUPS in config.js. URL: tests.html#cbt2, #cbt2/pyq … */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function arr(n) { return Array.isArray(window[n]) ? window[n] : []; }
  function liveOnly(a) { return a.filter(function (t) { return t && t.live; }); }

  var GROUPS = (window.EXAM_GROUPS || []).map(function (g) {
    var tests = liveOnly(arr(g.from)).filter(function (t) { return !g.match || g.match.test(t.id); }).slice().reverse();
    var extra = g.extraFrom ? liveOnly(arr(g.extraFrom)).filter(function (t) { return g.extraMatch.test(t.id); }) : [];
    var pyq = g.pyq ? liveOnly(arr("PYQ_TESTS")).filter(function (t) { return g.pyq.test(t.id); }).slice().reverse() : [];
    return { g: g, tests: tests, extra: extra, pyq: pyq, count: tests.length + extra.length };
  });
  var byKey = {}; GROUPS.forEach(function (x) { byKey[x.g.key] = x; });

  var ALL = [], seen = {};
  GROUPS.forEach(function (x) { x.tests.concat(x.extra, x.pyq).forEach(function (t) { if (!seen[t.id]) { seen[t.id] = 1; ALL.push(t); } }); });

  var best = {};                 // testId -> {score,outOf,pct}
  var state = { key: GROUPS.length ? GROUPS[0].g.key : "", tab: "main", post: "all", status: "all", body: "all", q: "" };

  // ── helpers ──
  function postOf(t) {
    var m = /CBT\s*2\s+(.+?)\s+Mock/i.exec(t.title || "");
    var p = m ? m[1] : "Other";
    if (/goa police/i.test(p)) return "Police Constable";
    if (/^group a$/i.test(p)) return "Group A · 7 posts";
    if (/^forest$/i.test(p)) return "Forest Guard";
    return p;
  }
  function testUrl(t) { return (t.engine === "cat" ? "cat-test.html" : "test.html") + "?id=" + encodeURIComponent(t.id); }
  function isNew(t) {
    if (!t.added) return false;
    var d = Date.parse(t.added); return d && (Date.now() - d) < 10 * 864e5;
  }

  function row(t) {
    var b = best[t.id];
    var secTags = Object.keys(t.sections || {}).map(function (s) { return '<span class="sec-tag">' + esc(s) + ": " + esc(t.sections[s]) + "</span>"; }).join("");
    var sol = t.solutionLink ? '<a class="btn-sm-solution" href="' + esc(t.solutionLink) + '" target="_blank" rel="noopener">Solutions</a>' : "";
    return '<div class="test-row" data-id="' + esc(t.id) + '">' +
      '<div class="test-row-info"><div class="test-row-top"><span class="test-row-title">' + esc(t.title) + "</span>" +
        (isNew(t) ? '<span class="badge-new">NEW</span>' : "") +
        (b ? '<span class="badge-done">✓ Attempted · ' + esc(b.score) + "/" + esc(b.outOf) + "</span>" : "") + "</div>" +
        '<div class="test-row-meta">' + esc(t.description || "") + " · ⏱ " + Math.round((t.duration || 0) / 60) + " min · " + esc(t.totalMarks) + " marks</div>" +
        '<div class="test-row-tags">' + secTags + "</div></div>" +
      '<div class="test-row-actions">' +
        '<button class="btn-sm-gold" type="button" data-top5="' + esc(t.id) + '" aria-label="Top scorers">🏅</button>' + sol +
        '<a class="btn-sm-primary" href="' + testUrl(t) + '">' + (b ? "Retake" : "Start →") + "</a>" +
      "</div></div>" +
      '<div class="top5-panel" id="top5-' + esc(t.id) + '"></div>';
  }

  function listHtml(list) {
    if (!list.length) return '<div class="empty-box">No tests match this filter.</div>';
    return '<div class="part-wrap"><div class="test-list">' + list.map(row).join("") + "</div></div>";
  }

  // ── rail ──
  function renderRail() {
    var html = "", lastBody = "";
    GROUPS.forEach(function (x) {
      if (x.g.body !== lastBody) { html += '<div class="rcap">' + esc(x.g.body) + (x.g.body === "GSSC" ? " · newest first" : "") + "</div>"; lastBody = x.g.body; }
      html += '<a href="#' + x.g.key + '"' + (x.g.key === state.key && !state.q ? ' class="on"' : "") + ">" + esc(x.g.short) + "<span>" + x.count + "</span></a>";
    });
    $("railList").innerHTML = html;
  }

  // ── main ──
  function renderMain() {
    var main = $("mainCol");
    if (state.q) { renderSearch(main); return; }
    var x = byKey[state.key]; if (!x) { main.innerHTML = '<div class="empty-box">No tests yet.</div>'; return; }
    var g = x.g;
    var tabs = [["main", g.extraFrom ? "Full Mocks" : "Tests", x.tests.length]];
    if (x.extra.length) tabs.push(["extra", g.extraLabel || "More", x.extra.length]);
    if (x.pyq.length) tabs.push(["pyq", "Previous Papers", x.pyq.length]);
    if (g.study && g.study.length) tabs.push(["study", "Study for this exam", ""]);
    if (!tabs.some(function (t) { return t[0] === state.tab; })) state.tab = "main";

    var h = '<section class="dark-card exam-hero"><div style="flex:1 1 320px"><span class="tag">' + esc(g.tag || g.body) + "</span>" +
      "<h1 style=\"font-size:clamp(1.6rem,3vw,2.2rem)\">" + esc(g.title) + "</h1><p>" + esc(g.sub || "") + "</p>" +
      (g.pattern ? '<p style="color:rgba(255,255,255,.88);font-weight:600">' + esc(g.pattern) + "</p>" : "") + "</div>" +
      '<span class="live">' + x.count + " tests live</span></section>";

    h += '<div class="toolbar"><div class="subject-tabs" role="tablist">' + tabs.map(function (t) {
      return '<button class="sub-tab' + (t[0] === state.tab ? " active" : "") + '" role="tab" data-tab="' + t[0] + '">' + esc(t[1]) + (t[2] !== "" ? " (" + t[2] + ")" : "") + "</button>";
    }).join("") + "</div>";
    if (state.tab !== "study" && window.ExcelAuth && ExcelAuth.user) {
      h += '<div class="pills">' + [["all", "All"], ["todo", "Not attempted"], ["done", "Attempted"]].map(function (p) {
        return '<button class="pill' + (p[0] === state.status ? " on" : "") + '" data-status="' + p[0] + '">' + p[1] + "</button>";
      }).join("") + "</div>";
    }
    h += "</div>";

    var list = state.tab === "extra" ? x.extra : state.tab === "pyq" ? x.pyq : x.tests;

    if (state.tab === "main" && g.posts) {
      var posts = {}; x.tests.forEach(function (t) { var p = postOf(t); posts[p] = (posts[p] || 0) + 1; });
      var names = Object.keys(posts).sort(function (a, b) { return posts[b] - posts[a] || a.localeCompare(b); });
      h += '<div class="pills"><button class="pill' + (state.post === "all" ? " on" : "") + '" data-post="all">All posts · ' + x.tests.length + "</button>" +
        names.map(function (n) { return '<button class="pill' + (state.post === n ? " on" : "") + '" data-post="' + esc(n) + '">' + esc(n) + " · " + posts[n] + "</button>"; }).join("") + "</div>";
      if (state.post !== "all") list = list.filter(function (t) { return postOf(t) === state.post; });
    }
    if (g.key === "pyq") {
      h += '<div class="pills">' + [["all", "All papers"], ["GSSC", "GSSC"], ["GPSC", "GPSC"]].map(function (p) {
        return '<button class="pill' + (state.body === p[0] ? " on" : "") + '" data-body="' + p[0] + '">' + p[1] + "</button>";
      }).join("") + "</div>";
      if (state.body !== "all") list = list.filter(function (t) { return state.body === "GPSC" ? /gpsc/i.test(t.title) : !/gpsc/i.test(t.title); });
    }
    if (state.status !== "all") list = list.filter(function (t) { return state.status === "done" ? !!best[t.id] : !best[t.id]; });

    if (state.tab === "study") {
      var subs = (window.STUDY_SUBJECTS || []).filter(function (s) { return g.study.indexOf(s.id) !== -1; });
      h += '<div class="grid-auto">' + subs.map(function (s) {
        return '<a class="tile t-quick glass" style="min-height:120px" href="study.html#' + s.id + '"><span class="arrow">↗</span><div><h4>' + esc(s.name) +
          "</h4><small>" + esc(s.soon ? "Coming soon" : s.desc || "") + "</small></div></a>";
      }).join("") + "</div>";
    } else {
      h += listHtml(list);
    }
    main.innerHTML = h;
  }

  function renderSearch(main) {
    var q = state.q.toLowerCase();
    var hits = ALL.filter(function (t) { return (t.title + " " + (t.description || "")).toLowerCase().indexOf(q) !== -1; });
    main.innerHTML = '<div class="section-head" style="margin-bottom:0"><div><span class="eyebrow">Search</span><h2 class="section-title" style="font-size:1.6rem">' +
      hits.length + " test" + (hits.length === 1 ? "" : "s") + " for “" + esc(state.q) + "”</h2></div></div>" + listHtml(hits);
  }

  function render() { renderRail(); renderMain(); }

  // ── routing ──
  function fromHash() {
    var p = location.hash.replace(/^#/, "").split("/");
    if (p[0] && byKey[p[0]]) {
      if (p[0] !== state.key) { state.post = "all"; state.body = "all"; }
      state.key = p[0]; state.tab = p[1] || "main"; state.q = ""; $("testSearch").value = "";
    }
    render();
  }
  window.addEventListener("hashchange", function () { fromHash(); window.scrollTo({ top: 0, behavior: "smooth" }); });

  // ── events ──
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab],[data-post],[data-status],[data-body],[data-top5]");
    if (!t) return;
    if (t.hasAttribute("data-tab")) { location.hash = state.key + (t.getAttribute("data-tab") === "main" ? "" : "/" + t.getAttribute("data-tab")); return; }
    if (t.hasAttribute("data-post")) { state.post = t.getAttribute("data-post"); renderMain(); return; }
    if (t.hasAttribute("data-status")) { state.status = t.getAttribute("data-status"); renderMain(); return; }
    if (t.hasAttribute("data-body")) { state.body = t.getAttribute("data-body"); renderMain(); return; }
    if (t.hasAttribute("data-top5")) toggleTop5(t.getAttribute("data-top5"), t);
  });
  var timer;
  $("testSearch").addEventListener("input", function () {
    var v = this.value.trim();
    clearTimeout(timer); timer = setTimeout(function () { state.q = v; render(); }, 150);
  });

  // ── top scorers (same Google Sheet as before) ──
  var top5Timers = {};
  function findTest(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }
  function toggleTop5(id, btn) {
    var panel = $("top5-" + id), t = findTest(id); if (!panel || !t) return;
    if (panel.classList.contains("open")) {
      panel.classList.remove("open"); btn.textContent = "🏅";
      if (top5Timers[id]) { clearInterval(top5Timers[id]); delete top5Timers[id]; }
      return;
    }
    panel.classList.add("open"); btn.textContent = "✕";
    fetchTop5(t, panel);
    top5Timers[id] = setInterval(function () { fetchTop5(t, panel); }, 30000);
  }
  function fetchTop5(t, panel) {
    if (!window.SCRIPT_URL) { panel.innerHTML = '<p class="top5-empty">Leaderboard unavailable.</p>'; return; }
    if (!panel.innerHTML) panel.innerHTML = '<p class="top5-empty">⏳ Loading…</p>';
    var cb = "cb_" + t.id.replace(/[^a-z0-9]/gi, "_") + "_" + Date.now();
    var s = document.createElement("script");
    window[cb] = function (res) { renderTop5(res, t, panel); delete window[cb]; s.remove(); };
    s.src = SCRIPT_URL + "?action=read&testId=" + encodeURIComponent(t.id) + "&callback=" + cb;
    s.onerror = function () { panel.innerHTML = '<p class="top5-empty">Could not load.</p>'; delete window[cb]; };
    document.head.appendChild(s);
  }
  function renderTop5(res, t, panel) {
    var outOf = t.totalMarks || 50;
    if (!res || !res.success || !res.data || !res.data.length) {
      panel.innerHTML = '<div class="top5-hdr">🏆 ' + esc(t.title) + ' <span class="top5-count">0 attempted</span></div><p class="top5-empty">No submissions yet — be the first!</p>';
      return;
    }
    var medals = ["🥇", "🥈", "🥉"];
    panel.innerHTML = '<div class="top5-hdr">🏆 ' + esc(t.title) + ' <span class="top5-count">' + res.data.length + ' attempted</span></div><ol class="top5-list">' +
      res.data.slice(0, 10).map(function (r, i) {
        var pct = Math.round((r.total / outOf) * 100);
        return '<li class="top5-item"><span class="top5-rank">' + (i < 3 ? medals[i] : i + 1) + '</span><div class="top5-info"><span class="top5-name">' + esc(r.name) +
          '</span><div class="top5-bar-wrap"><div class="top5-bar" style="width:' + Math.max(4, pct) + '%"></div></div></div><span class="top5-score">' + esc(r.total) +
          '<span class="top5-outof">/' + outOf + "</span></span></li>";
      }).join("") + '</ol><div class="top5-footer">🔄 Auto-refreshes every 30s</div>';
  }

  // ── signed-in: mark attempted tests ──
  if (window.ExcelAuth) {
    var loadedFor = null;
    ExcelAuth.onChange(function (u) {
      if (!u) { best = {}; loadedFor = null; render(); return; }
      if (loadedFor === u.uid) return;
      loadedFor = u.uid;
      ExcelAuth.listAttempts(300).then(function (list) {
        best = {};
        list.forEach(function (a) {
          var b = best[a.testId];
          if (!b || (a.pct || 0) > b.pct) best[a.testId] = { score: a.score, outOf: a.outOf, pct: a.pct || 0 };
        });
        render();
      }).catch(function () {});
    });
  }

  fromHash();
})();
