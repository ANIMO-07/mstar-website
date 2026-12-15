/*
 * Light / dark theme.
 *
 * Loaded in <head> so the saved theme is applied before the page paints (no flash). The dark theme is
 * just a set of CSS variables under :root[data-theme="dark"] (assets/css/base.css); this script sets or
 * removes that attribute and remembers the choice. The toggle button lives in the footer
 * (assets/js/partials.js) and is picked up by click delegation, so it works after the footer is injected.
 */
(function () {
  "use strict";

  var KEY = "mstar-theme";
  var root = document.documentElement;

  function saved() {
    try {
      return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
    } catch (e) {
      return "light"; // storage blocked (private mode etc.): fall back to light
    }
  }

  function apply(theme) {
    if (theme === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    [].forEach.call(document.querySelectorAll("[data-theme-toggle]"), function (button) {
      button.setAttribute("aria-pressed", theme === "dark");
    });
  }

  apply(saved());
  // the footer (and its toggle) is injected at the end of <body>: sync the button state once it exists
  document.addEventListener("DOMContentLoaded", function () {
    apply(saved());
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-theme-toggle]")) return;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {
      /* ignore: the theme still changes for this page view */
    }
    apply(next);
  });

  // keep other open tabs in sync
  window.addEventListener("storage", function (event) {
    if (event.key === KEY) apply(saved());
  });
})();
