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
  var CHAPTERS = { history: 17, geography: 16, traffic: 15 };

  function read(k) { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } }
  var S = read(KEY); S.read = S.read || {}; S.tests = S.tests || {}; S.remotePractice = S.remotePractice || {};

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
          .set({ study: { read: S.read, tests: S.tests, practice: practice(), updatedAt: Date.now() } }, { merge: true })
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
        saveLocal(); push(); emit();
      }).catch(function () {});
    } catch (e) {}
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
