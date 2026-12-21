/* study-progress.js — remembers Study Material progress for My Progress.
   · chapters read (notes)            → read["history/3"]
   · worksheet timed tests            → tests["N1"] = {r, n, at}
   · practice answers already live in police-study.html's "psProgress.v1"
   Saved on this device; when the student is signed in with Google it is
   also copied to their account (users/{uid}.study) so it follows them
   to another phone. Load after auth.js (optional) and before page code. */
(function () {
  "use strict";
  var KEY = "ebStudy.v1", PKEY = "psProgress.v1";
  // Totals used for "x of y" (chapters incl. timeline & revision pages)
  var CHAPTERS = { history: 23, geography: 16, traffic: 15, computer: 12 };

  function read(k) { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } }
  var S = read(KEY); S.read = S.read || {}; S.tests = S.tests || {}; S.remotePractice = S.remotePractice || {}; S.mods = S.mods || {};

  function practiceLocal() {
    var p = read(PKEY), out = {};
    Object.keys(p).forEach(function (code) { out[code] = Object.keys(p[code] || {}).length; });
    return out;
  }
  function practice() {
    var l = practiceLocal(), r = S.remotePractice || {}, out = {};
    Object.keys(l).concat(Object.keys(r)).forEach(function (k) { out[k] = Math.max(l[k] || 0, r[k] || 0); });
    return out;
  }

  var pushT = null;
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function push() {
    var A = window.ExcelAuth;
    if (!A || !A.ok || !A.user || typeof firebase === "undefined") return;
    clearTimeout(pushT);
    pushT = setTimeout(function () {
      try {
        firebase.firestore().collection("users").doc(A.user.uid)
          .set({ study: { read: S.read, tests: S.tests, practice: practice(), mods: S.mods, updatedAt: Date.now() } }, { merge: true })
          .catch(function () {});
      } catch (e) {}
    }, 600);
  }
  function save() { saveLocal(); push(); }

  function pull(u) {
    try {
      firebase.firestore().collection("users").doc(u.uid).get().then(function (snap) {
        var st = (snap.exists && snap.data().study) || {};
        Object.keys(st.read || {}).forEach(function (k) { if (!S.read[k]) S.read[k] = st.read[k]; });
        Object.keys(st.tests || {}).forEach(function (k) {
          var a = S.tests[k], b = st.tests[k];
          if (!a || (b && (b.at || 0) > (a.at || 0))) S.tests[k] = b;
        });
        S.remotePractice = st.practice || {};
        Object.keys(st.mods || {}).forEach(function (m) { S.mods[m] = mergeMod(S.mods[m] || {}, st.mods[m] || {}); });
        saveLocal(); push(); emit();
      }).catch(function () {});
    } catch (e) {}
  }

  // Module progress (Word Power, English 10-Day …): { itemId: { read, games:{}, test:[r,n], at } }
  function better(a, b) { if (!a) return b; if (!b) return a; return (b[0] / (b[1] || 1)) > (a[0] / (a[1] || 1)) ? b : a; }
  function mergeMod(a, b) {
    var out = {};
    Object.keys(a).concat(Object.keys(b)).forEach(function (k) {
      var x = a[k] || {}, y = b[k] || {}, o = {};
      if (typeof x !== "object" || typeof y !== "object") { out[k] = x || y; return; }
      Object.keys(x).concat(Object.keys(y)).forEach(function (f) {
        if (f === "test" || f === "prac") o[f] = better(x[f], y[f]);
        else if (f === "games") { o.games = {}; Object.keys(x.games || {}).concat(Object.keys(y.games || {})).forEach(function (g) { o.games[g] = 1; }); }
        else if (f === "at") o.at = Math.max(x.at || 0, y.at || 0);
        else o[f] = x[f] || y[f];
      });
      out[k] = o;
    });
    return out;
  }

  var cbs = [];
  function emit() { cbs.forEach(function (cb) { try { cb(); } catch (e) {} }); }

  window.EBStudy = {
    CHAPTERS: CHAPTERS,
    markRead: function (subject, i) { var k = subject + "/" + i; if (!S.read[k]) { S.read[k] = Date.now(); save(); emit(); } },
    isRead: function (subject, i) { return !!S.read[subject + "/" + i]; },
    readCount: function (subject) { return Object.keys(S.read).filter(function (k) { return k.indexOf(subject + "/") === 0; }).length; },
    markTest: function (code, r, n) { S.tests[code] = { r: r, n: n, at: Date.now() }; save(); emit(); },
    test: function (code) { return S.tests[code] || null; },
    practice: practice,
    getMod: function (name) { return JSON.parse(JSON.stringify(S.mods[name] || {})); },
    setMod: function (name, obj) { S.mods[name] = obj || {}; save(); emit(); },
    mergeMod: function (name, obj) { S.mods[name] = mergeMod(S.mods[name] || {}, obj || {}); save(); emit(); },
    onChange: function (cb) { cbs.push(cb); }
  };

  function hook() {
    if (!window.ExcelAuth) return;
    var last = null;
    ExcelAuth.onChange(function (u) {
      if (u && u.uid !== last && ExcelAuth.ok && typeof firebase !== "undefined") { last = u.uid; pull(u); }
      if (!u) last = null;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hook); else hook();
})();
