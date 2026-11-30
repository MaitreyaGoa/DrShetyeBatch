/* ═══════════════════════════════════════════════════════════════
   site-shell.js — one shared header, footer and mobile dock for every
   main page of excelbicholim.in. Styles come from site.css.
   Use: <body data-page="tests"> … <div id="shellHeader"></div> …
        <div id="shellFooter"></div> and load this file right after the header placeholder.
   The 5 main sections are listed once, in SECTIONS below.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  var SECTIONS = [
    { id: "tests",    href: "tests.html",      label: "Mock Tests",     ico: "📝", short: "Tests" },
    { id: "study",    href: "study.html",      label: "Study Material", ico: "📚", short: "Study" },
    { id: "classes",  href: "classes.html",    label: "Classes",        ico: "🕡", short: "Classes" },
    { id: "progress", href: "progress.html",   label: "My Progress",    ico: "📈", short: "Progress" },
    { id: "results",  href: "allresults.html", label: "Results",        ico: "🏆", short: "Results" }
  ];
  window.EB_SECTIONS = SECTIONS;
  var page = (document.body && document.body.getAttribute("data-page")) || "";

  function navLinks() {
    return SECTIONS.map(function (s) {
      return '<a href="' + s.href + '"' + (s.id === page ? ' class="hot" aria-current="page"' : "") + ">" + s.label + "</a>";
    }).join("");
  }

  var header =
    '<header class="site-header" id="siteHeader"><div class="header-inner">' +
      '<a href="index.html" class="brand" aria-label="ExcelBicholim home">' +
        '<img src="images/excelbicholim-wordmark.png" class="brand-logo" alt="ExcelBicholim.in" width="167" height="44"/>' +
        '<span class="brand-divider"></span>' +
        '<span class="brand-patron"><img src="images/dr-shetye-photo.jpg" alt="Dr. Chandrkant P. Shetye"/>' +
        "<span><b>Dr Shetye Academic Programme</b>GSSC · GPSC · Govt Exams</span></span>" +
      "</a>" +
      '<nav class="main-nav" aria-label="Main">' + navLinks() + "</nav>" +
      '<div class="header-actions"><div id="authHeader"></div>' +
        '<a class="admin-btn" href="admin.html" aria-label="Admin" style="text-decoration:none">⚙<span class="admin-txt"> Admin</span></a></div>' +
    "</div></header>";

  var footer = "<footer class=\"site-footer\" id=\"contact\"> <div class=\"footer-inner\"> <div class=\"footer-top\"> <div> <div class=\"footer-logo-chip\"><img src=\"images/excelbicholim-logo.jpg\" alt=\"ExcelBicholim.in \u2014 an initiative by Dr. Chandrkant Shetye\" loading=\"lazy\"/></div> <p class=\"footer-desc\">A premier academic initiative by Dr. Chandrkant P. Shetye, MLA Bicholim, empowering Goa's youth through competitive exam preparation \u2014 GSSC, GPSC, Goa Police and more.</p> <div class=\"footer-coord\"> <div class=\"footer-coord-avatar\">\ud83d\udc68\u200d\ud83c\udfeb</div> <div> <div class=\"footer-coord-name\">Maitreya Hinde</div> <div class=\"footer-coord-role\">Academic Coordinator</div> <a class=\"footer-coord-phone\" href=\"tel:+917358425108\">\ud83d\udcde 7358425108</a><br/> <a href=\"https://www.facebook.com/MaitreyaHinde\" target=\"_blank\" class=\"footer-coord-fb\"> <svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z\"/></svg> Facebook Profile </a> </div> </div> </div> <div class=\"footer-socials\"> <div class=\"footer-socials-title\">Connect</div> <div class=\"footer-links\"> <a href=\"https://www.facebook.com/HindeClasses\" target=\"_blank\" class=\"footer-social-link\"> <div class=\"fsl-icon\" style=\"background:rgba(24,119,242,0.12);\"> <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"#1877f2\"><path d=\"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z\"/></svg> </div> <div><div class=\"fsl-name\">Hinde Classes</div><div class=\"fsl-desc\">Facebook Page</div></div> <div class=\"fsl-arrow\">\u2197</div> </a> <a href=\"https://www.instagram.com/hinde_classes/\" target=\"_blank\" class=\"footer-social-link\"> <div class=\"fsl-icon\" style=\"background:rgba(225,29,72,0.1);\"> <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"#e11d48\"><path d=\"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z\"/></svg> </div> <div><div class=\"fsl-name\">Hinde Classes</div><div class=\"fsl-desc\">Instagram Page</div></div> <div class=\"fsl-arrow\">\u2197</div> </a> <a href=\"https://www.hindeclasses.com/\" target=\"_blank\" class=\"footer-social-link\"> <div class=\"fsl-icon\" style=\"background:rgba(99,102,241,0.1);\">\ud83c\udf10</div> <div><div class=\"fsl-name\">Hinde Classes</div><div class=\"fsl-desc\">Official Website</div></div> <div class=\"fsl-arrow\">\u2197</div> </a> <a href=\"https://www.facebook.com/MHCdigital\" target=\"_blank\" class=\"footer-social-link\"> <div class=\"fsl-icon\" style=\"background:rgba(16,185,129,0.1);\">\ud83d\udcbb</div> <div><div class=\"fsl-name\">MHC Digital</div><div class=\"fsl-desc\">Developed By</div></div> <div class=\"fsl-arrow\">\u2197</div> </a> </div> </div> </div> <div class=\"footer-bottom\"> <div class=\"footer-copy\">\u00a9 2026 <strong>ExcelBicholim \u00b7 Dr Shetye Academic Programme</strong> \u00b7 Patron: Dr. Chandrkant P. Shetye, MLA Bicholim</div> <a href=\"https://www.facebook.com/MHCdigital\" target=\"_blank\" class=\"footer-dev\">Developed by <strong>MHC Digital</strong> \u2197</a> </div> </div> </footer>";

  var dock =
    '<nav class="dock" aria-label="Quick navigation">' +
      SECTIONS.map(function (s) {
        return '<a href="' + s.href + '"' + (s.id === page ? ' class="on"' : "") + "><span>" + s.ico + "</span>" + s.short + "</a>";
      }).join("") +
    "</nav>";

  function put(id, html) {
    var el = document.getElementById(id);
    if (el) { el.outerHTML = html; return true; }
    return false;
  }
  // Header is placed right away (load this file just after the header placeholder);
  // the footer placeholder comes later in the page, so wait for it if needed.
  put("shellHeader", header);
  if (!put("shellFooter", footer + dock)) {
    document.addEventListener("DOMContentLoaded", function () { put("shellFooter", footer + dock); });
  }

  function mountAuth() {
    if (window.ExcelAuth) ExcelAuth.mountHeader(document.getElementById("authHeader"));
  }
  if (window.ExcelAuth) mountAuth();
  else document.addEventListener("DOMContentLoaded", mountAuth);

  function onScroll() { var hdr = document.getElementById("siteHeader"); if (hdr) hdr.classList.toggle("scrolled", (window.scrollY || 0) > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
