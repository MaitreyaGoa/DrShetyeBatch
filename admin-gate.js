/* ═══════════════════════════════════════════════════════════════
   admin-gate.js — admin pages open only for the admin Google account.
   Replaces the old shared admin password (which was visible to anyone
   reading config.js). Needs the Firebase SDKs, config.js and auth.js
   loaded first, and this line in the page <head>:
     <style id="ebAdmGateCss">body>*:not(#ebAdmGate){display:none!important}</style>
   To add another admin, add their Gmail address below AND in the
   Firestore security rules.
   When the admin is confirmed, the page gets the "eb-admin-ok" event.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  var ADMIN_EMAILS = ["maitreyahhh@gmail.com"];
  window.EB_ADMIN_EMAILS = ADMIN_EMAILS;

  function isAdmin(u) {
    return !!(u && u.email && ADMIN_EMAILS.indexOf(String(u.email).toLowerCase()) !== -1);
  }
  window.EB_isAdmin = isAdmin;

  var box = null, opened = false;
  function show(html, withButton, withSignOut) {
    if (!box) {
      box = document.createElement("div");
      box.id = "ebAdmGate";
      box.style.cssText = "max-width:420px;margin:12vh auto;padding:28px;border-radius:18px;background:#fff;border:1px solid #e5e7eb;box-shadow:0 20px 40px -20px rgba(27,42,107,.35);font:15px/1.5 Inter,system-ui,-apple-system,'Segoe UI',sans-serif;color:#1f2937;text-align:center";
      document.body.appendChild(box);
    }
    box.innerHTML = '<div style="font-weight:800;font-size:20px;color:#0E1A4A;margin-bottom:8px">Admin access</div>' + html;
    if (withButton && window.ExcelAuth) {
      var b = ExcelAuth.googleButton("Sign in with admin Google account");
      b.style.marginTop = "14px";
      box.appendChild(b);
    }
    if (withSignOut && window.ExcelAuth) {
      var s = document.createElement("button");
      s.type = "button"; s.textContent = "Use a different account";
      s.style.cssText = "margin-top:14px;padding:10px 16px;border-radius:10px;border:1px solid #d1d5db;background:#fff;font:600 14px Inter,system-ui,sans-serif;cursor:pointer";
      s.onclick = function () { ExcelAuth.signOut(); };
      box.appendChild(s);
    }
    var back = document.createElement("a");
    back.href = "/"; back.textContent = "← Back to website";
    back.style.cssText = "display:block;margin-top:16px;color:#1B2A6B;font-weight:600;text-decoration:none";
    box.appendChild(back);
  }

  function open() {
    if (opened) return;
    opened = true;
    var css = document.getElementById("ebAdmGateCss");
    if (css) css.parentNode.removeChild(css);
    if (box) box.parentNode.removeChild(box);
    try { window.dispatchEvent(new Event("eb-admin-ok")); } catch (e) {}
  }

  function run() {
    if (!window.ExcelAuth) { show("<p>Sign-in could not load. Please refresh the page.</p>"); return; }
    show("<p>Checking your sign-in…</p>");
    ExcelAuth.onChange(function (u) {
      if (opened) { if (!isAdmin(u)) location.reload(); return; }
      if (!ExcelAuth.ok) { show("<p>Google sign-in could not load. Check your internet and refresh.</p>"); return; }
      if (isAdmin(u)) { open(); return; }
      if (u) { show("<p>The account <b>" + ExcelAuth.esc(u.email || "") + "</b> is not an admin account.</p>", false, true); return; }
      show("<p>Please sign in with the admin Google account. No password needed.</p>", true);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
