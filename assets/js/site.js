/* MSTAR site behaviour. Each page contains a desktop layout (.dv) and a mobile layout (.mv);
   CSS shows only one of them. Everything here is written to ignore pages/layouts without the widget. */
(function () {
  "use strict";

  /* ---- #anchor links: the mobile copy of an id carries an "-m" suffix; scroll to whichever copy is visible ---- */
  function visible(el) {
    return el && el.getClientRects().length > 0;
  }
  /* the mobile layout shows the partner-type panels differently; fall back to the section that holds them */
  var FALLBACK = {
    academic: "ways-to-engage",
    industry: "ways-to-engage",
    government: "ways-to-engage",
    alumni: "ways-to-engage",
  };
  function find(id) {
    return [document.getElementById(id), document.getElementById(id + "-m")].filter(visible)[0];
  }
  function scrollToHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = find(id) || (FALLBACK[id] && find(FALLBACK[id]));
    if (el) el.scrollIntoView();
  }
  window.addEventListener("hashchange", scrollToHash);
  window.addEventListener("load", function () {
    setTimeout(scrollToHash, 0);
  });

  /* ---- Partner with us: "Ways to Engage" carousel (desktop layout) ---- */
  var wt = document.getElementById("wtrack");
  if (wt) {
    var pills = document.querySelectorAll("#wpills a"),
      wn = wt.children.length;
    var wstep = function () {
      return wt.children[0].getBoundingClientRect().width + 48;
    };
    var wmax = function () {
      return wn - 2;
    };
    var wcur = function () {
      return Math.min(wmax(), Math.round(wt.scrollLeft / wstep()));
    };
    var wgo = function (i) {
      i = Math.max(0, Math.min(wmax(), i));
      wt.scrollTo({ left: i * wstep(), behavior: "smooth" });
    };
    var wupd = function () {
      var c = wcur();
      [].forEach.call(pills, function (a, i) {
        a.className = i === c || i === c + 1 ? "on" : "";
      });
    };
    window.wMove = function (d) {
      wgo(wcur() + d);
    };
    [].forEach.call(pills, function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        wgo(i);
      });
    });
    wt.addEventListener("scroll", wupd);
    var whash = function () {
      var id = location.hash.slice(1);
      for (var i = 0; i < wn; i++) {
        if (wt.children[i].id === id) {
          wgo(i);
          return;
        }
      }
    };
    window.addEventListener("hashchange", whash);
    window.addEventListener("load", whash);
    wupd();
  }

  /* ---- Faculty profile: PhD students carousel (desktop layout) ---- */
  var pt = document.getElementById("phdtrack"),
    pd = document.getElementById("phddots");
  if (pt && pd) {
    var pn = pt.children.length,
      per = 4,
      pages = Math.ceil(pn / per);
    for (var i = 0; i < pages; i++) pd.appendChild(document.createElement("i"));
    var pstep = function () {
      return pt.children[0].getBoundingClientRect().width + 20;
    };
    var pupd = function () {
      var p = Math.round(pt.scrollLeft / (pstep() * per));
      [].forEach.call(pd.children, function (x, i) {
        x.className = i === p ? "on" : "";
      });
    };
    window.phdMove = function (dir) {
      var max = pt.scrollWidth - pt.clientWidth,
        x = pt.scrollLeft + dir * pstep() * per;
      if (x > max + 4) x = 0;
      if (x < 0) x = dir < 0 ? max : 0;
      pt.scrollTo({ left: x, behavior: "smooth" });
    };
    pt.addEventListener("scroll", pupd);
    pupd();
  }
})();
