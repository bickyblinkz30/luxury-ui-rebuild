# Playwright Visual & Interaction Analysis
## Site: socar-petroleum.az — 2026-06-11

---

## Viewport & Dimensions

- **Viewport:** 1200 × 786 px
- **Total page height:** 3820 px
- **Hero height:** 786 px (exactly 1 viewport unit)

---

## Section Inventory (top → bottom)

| # | Section Class    | Bg Color                 | Height   | Padding          |
|---|------------------|--------------------------|----------|------------------|
| 1 | `.navbar`        | `rgba(0,0,0,0.7)`        | 181px    | 0                |
| 2 | `.slider`        | `rgb(38,40,43)`          | 786px    | 0                |
| 3 | `.intro`         | transparent (body bg)    | 760px    | 0                |
| 4 | `.benefits`      | transparent              | 352px    | 50px 0           |
| 5 | `.facilities2`   | transparent              | 403px    | 80px 0           |
| 6 | `.get-consultation` | `rgb(48,48,49)`       | 463px    | 140px 0 / mb 140 |
| 7 | `.recent-posts`  | transparent              | 653px    | 120px 0 70px 0   |
| 8 | `footer.footer`  | `rgb(38,40,43)`          | 263px    | 70px 0 30px 0    |

---

## Navigation Pattern

- **Position:** `absolute`, overlaid on hero slider
- **Z-index:** 3
- **Background:** `rgba(0,0,0,0.7)` — semi-transparent dark
- **Structure:** 2-row (utility bar + main nav)
  - Top row: phone + email + customer portal CTA
  - Bottom row: logo + dropdown nav items

---

## Slider / Hero

- **Library:** Swiper.js (`swiper-container-horizontal`)
- **Slides:** 4 slides with full-bleed images (1200×786)
- **Transition:** `translate3d` transform on `.swiper-wrapper`
- **Pagination:** fraction style (1 / 4)
- **Controls:** `.button-prev`, `.button-next`
- **Content:** H1 + H2 overlaid on image with text inside `.inner-elements`

---

## About / Intro Section

- **Layout:** 2-column Bootstrap grid (`col-lg-6`)
- **Left:** `<figure>` with `.pattern-bg` + Stellar parallax
- **Right:** H4 label + H4 title + H4 body text + CTA link
- **Animation:** WOW.js `fadeInUp`

---

## Stats Bar (.benefits)

- **Columns:** 5 equal-width Bootstrap `.col`
- **Each item:** `<figure>` with icon image (70×70) + H6 label + animated number
- **Counter:** Odometer.js (`.odometer-inside` → `.odometer-digit`)
- **Entrance:** WOW.js `fadeInUp` with staggered delays (0s, 0.1s, 0.2s...)

---

## Services Grid (.facilities2)

- **Columns:** 3 × `col-lg-4 col-md-6`
- **Each card:** icon image (80×80) + H4 title + p description
- **Link:** `<figcaption>` contains the linked heading
- **Animation:** WOW.js `fadeInUp`

---

## Fuel Cards Section (.get-consultation)

- **Background:** `rgb(48,48,49)` — slightly lighter dark
- **Padding:** `140px 0 0 0` (top heavy)
- **Margin:** `0 0 140px 0` (large bottom gap)
- **Content:** H1 title + H4 subtitle + H4 portal CTA
- **Layout:** `col-lg-6 col-md-8` (left-aligned content box)

---

## News Section (.recent-posts)

- **Padding:** `120px 0 70px 0`
- **Header:** H1 with `<span>` tag inside
- **Cards:** `.bloqsekil` + `.post-box` — image + date + H6 title
- **Layout:** 3-column Bootstrap grid

---

## Footer

- **Background:** `rgb(38,40,43)` — same as primary dark
- **Padding:** `70px 0 30px 0`
- **Columns:** 2 (`col-lg-6`)
  - Left: logo image + copyright text
  - Right: `.contact-box` — H5 phone + email link

---

## Typography in Context

| Element | Computed Size | Weight | Context |
|---------|---------------|--------|---------|
| H1      | 36px          | 900    | Page hero, section titles |
| H2      | 32px          | 300    | Subtitles (light weight contrast) |
| H3      | 28px          | 600    | Card headings |
| H4      | 16px          | 600    | Labels, stats, CTA text |
| H5      | 19px          | 500    | Contact info |
| H6      | 14px          | 600    | News card titles |
| p / body| 13px          | 600    | Dense description text |
| a / nav | 14px          | 400    | Navigation links |

---

## Interaction Patterns Observed

1. **Navbar:** becomes sticky/changes opacity on scroll (inferred from structure)
2. **Dropdown menus:** appear on hover with list items
3. **Slider:** auto-advances, manual prev/next, fraction counter updates
4. **Stats:** animate from 0 to target value on scroll entry (Odometer.js)
5. **Entrance animations:** WOW.js triggers `fadeInUp` as sections enter viewport
6. **News cards:** hover state (image zoom likely via CSS transition)
7. **Mobile:** hamburger menu triggers `.side-navigation` overlay

---

## Key UX Patterns to Replicate

- **Immersive hero:** Full viewport, dark overlay on images, text bottom-left
- **Transparent sticky nav:** Dark translucent, becomes solid on scroll
- **Counter animation:** Numbers count up from 0 on first scroll into view
- **Staggered entrance:** Cards and sections fade+slide up with delays
- **Dark-on-dark contrast:** Very subtle section separation (#26282B vs #303031)
- **Uppercase tracking:** All nav, labels, tags use uppercase + letter-spacing
