/*
 * Header and footer markup, written once.
 *
 * include.js copies each entry into every <div data-include="name"></div> on the page, so changing
 * a header or footer here changes it on every page. The markup lives in JavaScript (rather than in
 * separate .html files) so the site also works when index.html is simply double-clicked: browsers
 * refuse to fetch() other files from file://, but they do run <script src> files.
 */
window.PARTIALS = {
  // ---- header-desktop ----
  "header-desktop": `
<!-- Desktop header: announcement bar + main nav. Included on every page by assets/js/include.js. -->
<div class="ann">
  <a href="https://iitk.ac.in" target="_blank" rel="noopener">IIT Kanpur ↗</a>
  <span>
    [Placeholder] Admissions open for BTech in Space Science &amp; Engineering, 2027 batch&nbsp;
    <a href="school.html#programs"><b>Learn more →</b></a>
  </span>
</div>

<nav>
  <a class="brand" href="index.html">
    <img class="brand__iitk" src="assets/img/iitk_logo.png" alt="IIT Kanpur" />
    <span class="brand__divider"></span>
    <img class="brand__mstar" src="assets/img/mstar_logo.png" alt="MSTAR" />
    <div>
      <small>
        Millennium school of
        <br />
        Space Technology And Research
      </small>
    </div>
  </a>
  <div class="nav">
    <a data-nav="impact" href="impact.html">Impact</a>
    <a data-nav="community" href="community.html">Community</a>
    <a data-nav="school" href="school.html">School</a>
    <a class="btn" href="index.html#join">Join Us</a>
    <div class="search">
      <i></i>
      Search
    </div>
  </div>
</nav>
`,

  // ---- footer-desktop ----
  "footer-desktop": `
<!-- Desktop footer. Included on every page by assets/js/include.js. -->
<footer class="mfoot">
  <div class="top">
    <div class="b">
      <a class="bl" href="index.html">
        <img class="mfoot__logo" src="assets/img/mstar_logo.png" alt="MSTAR" />
        <div>
          <small>
            Millennium school of
            <br />
            Space Technology And Research
          </small>
        </div>
      </a>
      <div class="ct">
        <span>IIT Kanpur, Kanpur 208016</span>
        <span>mstar@iitk.ac.in</span>
        <span>+91 00000 00000</span>
      </div>
      <a class="in" href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn ↗</a>
    </div>
    <div class="c">
      <h4>Impact</h4>
      <a href="impact.html#research-centres">Research Centres</a>
      <a href="impact.html#lab-to-orbit">Lab to Orbit Missions</a>
      <a href="impact.html#publications">Publications</a>
      <a href="impact.html#startups">Innovation &amp; Startups</a>
      <a href="impact.html#data">Data &amp; Open Resources</a>
    </div>
    <div class="c">
      <h4>Community</h4>
      <a href="community.html#news">News</a>
      <a href="community.html#events">Events</a>
      <a href="community.html#partners">Partnerships &amp; Outreach</a>
      <a href="antariksh-stemporium.html">Antariksh STEMporium</a>
      <a href="partner-with-us.html">Partner With Us</a>
    </div>
    <div class="c">
      <h4>School</h4>
      <a href="school.html#programs">Academic Programs</a>
      <a href="school.html#people">People</a>
      <a href="https://www.iitk.ac.in/space" target="_blank" rel="noopener">Department of SPASE</a>
      <a href="school.html">About MSTAR</a>
      <a href="partner-with-us.html">Join Us</a>
    </div>
  </div>
  <div class="bot">
    <div class="cp">© YYYY MSTAR, IIT Kanpur. All rights reserved.</div>
    <div class="lk">
      <a href="404.html">Privacy</a>
      <a href="404.html">Sitemap</a>
    </div>
  </div>
</footer>
`,

  // ---- header-mobile ----
  "header-mobile": `
<!-- Mobile header: announcement bar + logo + hamburger menu. Included on every page by assets/js/include.js. -->
<div class="ann">
  <a href="https://iitk.ac.in" target="_blank" rel="noopener">IIT Kanpur ↗</a>
  <span>
    [Placeholder] Admissions open for BTech in Space Science &amp; Engineering, 2027 batch
    <a href="school.html#programs"><b>Learn more →</b></a>
  </span>
</div>

<nav>
  <a class="brand" href="index.html">
    <img class="brand__iitk" src="assets/img/iitk_logo.png" alt="IIT Kanpur" />
    <span class="brand__divider"></span>
    <img class="brand__mstar" src="assets/img/mstar_logo.png" alt="MSTAR" />
    <div>
      <small>
        Millennium school of
        <br />
        Space Technology
        <br />
        And Research
      </small>
    </div>
  </a>
  <details class="mm">
    <summary class="menu">
      <i></i>
      <i></i>
      <i></i>
    </summary>
    <div class="mpanel">
      <a data-nav="impact" href="impact.html">Impact</a>
      <a data-nav="community" href="community.html">Community</a>
      <a data-nav="school" href="school.html">School</a>
      <a class="btn" href="index.html#join">Join Us</a>
      <div class="sbox">Search</div>
    </div>
  </details>
</nav>
`,

  // ---- footer-mobile ----
  "footer-mobile": `
<!-- Mobile footer (accordion links). Included on every page by assets/js/include.js. -->
<footer class="mfoot">
  <a class="bl" href="index.html">
    <img class="mfoot__logo" src="assets/img/mstar_logo.png" alt="MSTAR" />
    <div>
      <small>
        Millennium school of
        <br />
        Space Technology And Research
      </small>
    </div>
  </a>
  <div class="info">
    <div class="info__row">
      <span class="info__item info__item--first">✉ mstar@iitk.ac.in</span>
      <span class="info__sep"></span>
      <span class="info__item info__item--last">☎ +91 00000 00000</span>
    </div>
    <span class="info__addr">⌖ IIT Kanpur, Kanpur 208016</span>
  </div>
  <div class="cta">
    <a class="p" href="partner-with-us.html">Partner with us</a>
    <a href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn ↗</a>
  </div>
  <div class="acc">
    <details open>
      <summary class="row">
        <span>Impact</span>
        <span class="pm"></span>
      </summary>
      <div class="lnks">
        <a href="impact.html#research-centres">Research Centres</a>
        <a href="impact.html#lab-to-orbit">Lab to Orbit Missions</a>
        <a href="impact.html#publications">Publications</a>
        <a href="impact.html#startups">Innovation &amp; Startups</a>
        <a href="impact.html#data">Data &amp; Open Resources</a>
      </div>
    </details>
    <details>
      <summary class="row">
        <span>Community</span>
        <span class="pm"></span>
      </summary>
      <div class="lnks">
        <a href="community.html#news">News</a>
        <a href="community.html#events">Events</a>
        <a href="community.html#partners">Partnerships &amp; Outreach</a>
        <a href="antariksh-stemporium.html">Antariksh STEMporium</a>
        <a href="partner-with-us.html">Partner With Us</a>
          Give Back
        </a>
      </div>
    </details>
    <details>
      <summary class="row">
        <span>School</span>
        <span class="pm"></span>
      </summary>
      <div class="lnks">
        <a href="school.html#programs">Academic Programs</a>
        <a href="school.html#people">People</a>
        <a href="https://www.iitk.ac.in/space" target="_blank" rel="noopener">
          Department of SPASE
        </a>
        <a href="school.html">About MSTAR</a>
        <a href="partner-with-us.html">Join Us</a>
      </div>
    </details>
  </div>
  <div class="bot">
    <div>
      <div>© YYYY MSTAR, IIT Kanpur.</div>
      <div class="bot__rights">All rights reserved.</div>
      <div class="lk">
        <a href="404.html">Privacy</a>
        <a href="404.html">Sitemap</a>
      </div>
    </div>
    <div class="up">↑</div>
  </div>
</footer>
`,
};
