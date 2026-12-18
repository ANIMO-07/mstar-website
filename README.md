# MSTAR website (layout prototype)

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.

## Run it locally

Just open `index.html` in a browser. No server, no install.

## Folder structure

```
index.html, impact.html, ...   one file per page (the site is flat: every page links to every other)
assets/
  css/base.css                 design tokens, reset, the desktop/mobile switch
  css/desktop.css              all desktop styles (scoped under .dv)
  css/mobile.css               all mobile styles (scoped under .mv)
  css/utilities.css            one-purpose helper classes (replaces repeated inline styles)
  js/partials.js               header + footer markup, written once, used by every page
  js/include.js                puts the header/footer into each page
  js/site.js                   #anchor scrolling, "Ways to Engage" carousel, PhD carousel
  img/                         logos
```

## How it works

### One page, two layouts

The mobile and desktop designs are different layouts, so every page contains both:

```html
<div class="pg dv">...desktop layout...</div>
<div class="pg mv">...mobile layout...</div>
```

`base.css` shows exactly one of them: mobile at 1023px and below, desktop above. Resizing the
browser switches live; there is no redirect and no separate mobile site. The breakpoint is defined in
one place (`base.css`).

All desktop CSS is scoped under `.dv` and all mobile CSS under `.mv`, so the two layouts can never
affect each other.

### Shared header and footer

The header and footer (one version for desktop, one for mobile) are written once in
`assets/js/partials.js`. Pages contain a placeholder, which `include.js` replaces with that markup
as the page loads:

```html
<div data-include="header-desktop"></div>
```

Change the header or footer in `partials.js` and every page changes. (The markup lives in a `.js`
file rather than separate `.html` files so the site also works when opened straight from disk.)
The current section is highlighted in the desktop nav from `<body data-nav="impact">` (use `impact`,
`community` or `school`; omit it for no highlight).

### CSS

- Each rule exists once. Rules are grouped by component under `/* ==== Section ==== */` comments.
- Where a page genuinely differs, the difference is a small override at the end of `desktop.css`,
  prefixed with `.page-<name>` (every `<body>` has `class="page-<name>"`).
- `utilities.css` holds helpers such as `fs-16`, `gap-16`, `flex-1`, `h-110`. They are `!important`,
  so they behave like the inline styles they replaced. Rare, one-off styles are still inline.

### Theme (colours and fonts)

The palette comes from the Figma "Theme 3" export and lives in one place, the `:root` block of
`assets/css/base.css`:

| Token                          | Use                                                                                                                                                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--navy`                       | dark surfaces: announcement bar, footer                                                                                                                  |
| `--blue`                       | primary buttons                                                                                                                                          |
| `--heading`                    | section headings (every `h2`)                                                                                                                            |
| `--accent`                     | terracotta: "view all" links (`class="link link-accent"`), news categories, event details, carousel controls, Join Us buttons, the Greater Than Us strip |
| `--g50` / `--g100`             | page background / alternate section background                                                                                                           |
| `--g200`                       | borders and lines                                                                                                                                        |
| `--g500` / `--g700` / `--g900` | muted text / secondary text / primary text (`--g900` is the one navy, `#0B1B3A`, same as `--navy`)                                                       |

Fonts are DM Sans (everything) and Archivo (nav "Join Us"/Search and the small category labels),
loaded from Google Fonts in each page's `<head>`. To re-theme, change the tokens first; only a few
component rules (dark header, buttons, footer, strip) use colours directly.

### Dark mode

The footer has a light/dark toggle (left of Privacy / Sitemap). The dark theme (Figma "Final Page
Dark") is only a second set of the same colour variables: `:root[data-theme="dark"]` in
`assets/css/base.css` overrides the tokens, and components keep using them (cards use `--surface`,
primary text uses `--g900`, and so on). Never hard-code `#fff` for a card or `--navy` for text: use the
tokens, or the dark theme will miss it.

`assets/js/theme.js` (loaded in `<head>`, so there is no flash) sets `data-theme="dark"` on `<html>`
and remembers the choice in `localStorage`. The default is light. Dark-only values worth knowing:
the Greater Than Us strip is `--gtu-bg` (`#7A1411` in light, `#803A2A` in dark) and terracotta
accents become `#EE8264`.

### Anchor links (`page.html#section`)

The mobile copy of an id carries a `-m` suffix (`id="publications"` on desktop,
`id="publications-m"` on mobile) so ids stay unique. `site.js` scrolls to whichever copy is visible,
so links like `impact.html#publications` work from every page and on both layouts.

### JavaScript

`site.js` only runs the parts a page actually has (it checks for the element first).
Behaviour that needs state lives there; nothing else uses JS.

## Adding a page

1. Copy an existing page of the same kind.
2. Change `<title>`, the `page-...` class on `<body>`, and `data-nav`.
3. Edit the desktop content and the mobile content (keep the header/footer `data-include` placeholders).
4. Link to it from the header/footer in `partials.js` as needed.

## Notes

- The 8 research-centre pages are deliberately near-identical (only the text differs); the Antariksh
  STEMporium page is expected to diverge in layout.
- The Greater Than Us strip appears on the Community page only (desktop and mobile).
- `.page-*` overrides in `desktop.css` exist because a few pages historically used slightly different
  gaps/sizes for the same component. Normalising them would be a (small) visual change.
- The faculty profile name heading (`h1`) has no style rule of its own, so it renders at the
  browser's default heading size (32px) instead of the 52px used for page titles elsewhere.
- On the mobile Partner page, "Ways to Engage" shows only Academic Institutions and the contact form
  is a static mock-up.
- Inter is loaded from Google Fonts; self-host it if the site must work offline or without third
  parties.
