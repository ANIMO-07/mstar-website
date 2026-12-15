/*
 * Header/footer include.
 *
 * Every <div data-include="header-desktop"></div> is replaced by the matching entry of
 * window.PARTIALS (assets/js/partials.js). The placeholder is *replaced*, not wrapped, so the
 * header/footer stay direct children of the layout wrapper (the sticky header depends on that).
 *
 * Also highlights the current section in the desktop nav from <body data-nav="impact|community|school">.
 */
(function () {
  "use strict";

  [].forEach.call(document.querySelectorAll("[data-include]"), function (placeholder) {
    var name = placeholder.getAttribute("data-include");
    var html = window.PARTIALS && window.PARTIALS[name];
    if (!html) {
      console.error('include: unknown partial "' + name + '"');
      return;
    }
    var template = document.createElement("template");
    template.innerHTML = html.trim();
    placeholder.replaceWith(template.content);
  });

  var current = document.body.getAttribute("data-nav");
  if (current) {
    [].forEach.call(
      document.querySelectorAll('.dv .nav a[data-nav="' + current + '"]'),
      function (a) {
        a.classList.add("on");
      },
    );
  }
})();
