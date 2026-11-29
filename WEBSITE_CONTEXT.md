# WEBSITE_CONTEXT.md

> **Purpose of this document.** This is a self-contained reference describing Logan Manuola's
> personal portfolio website. It exists so that an AI assistant (e.g. a Claude Project in the
> browser) can understand the site in full **without access to the repository**, in order to help
> brainstorm improvements, make design decisions, and write detailed implementation prompts for
> Claude Code. It documents the architecture, content, design system, assets, deployment, known
> limitations, and workflow as of November 2026.

---

## 1. Website Purpose & Professional Positioning

A single-person **data analytics / business intelligence portfolio** for **Logan Manuola**, an
entry-level data analyst with a background in economics (Rowan University). The site is positioned
to help him land a **full-time Data Analyst role** (open to Remote, Hybrid, or On-Site).

- **Headline positioning:** "Data Analytics & Business Intelligence."
- **Core pitch:** Transforms raw data into dashboards and analytical studies using SQL (PostgreSQL),
  Power BI, Excel, and Python.
- **Tone:** Professional, concise, evidence-driven. Leans on three concrete projects rather than
  generic claims.
- **Domain of interest:** Strong baseball / MLB analytics focus alongside general business
  intelligence.
- **Target audience:** Hiring managers, recruiters, and technical reviewers.

The site is intentionally **lightweight and static** — no build step, no framework, no backend.
This is deliberate so it deploys cleanly on GitHub Pages and is easy to edit by hand.

---

## 2. Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | Hand-written **HTML5** | 4 static `.html` files, no templating |
| Styling | Single **vanilla CSS** file (`styles.css`) | CSS custom properties, Flexbox, CSS Grid, no preprocessor |
| Scripting | One small **vanilla JS** file (`script.js`) | ~24 lines; no dependencies |
| Fonts | **Google Fonts — Inter** (weights 400–800) | Loaded via `<link>` on the homepage only |
| Icons | **Inline SVG** | No icon library; all icons are hand-coded `<svg>` paths |
| Hosting | **GitHub Pages** | User site repo `manuola11.github.io`, served from `main` |
| Custom domain | `loganmanuola.com` (via `CNAME`) | See inconsistency note in §12 |
| Version control | **Git / GitHub** | Repo: `github.com/manuola11/manuola11.github.io` |

**There are NO dependencies to install.** No `package.json`, no `node_modules`, no bundler, no
framework. The only external runtime dependency is the Google Fonts CDN. This is a pure static
site — open the HTML in a browser and it works.

---

## 3. Repository Structure

```
Github Pages Portfolio/
├── index.html                  # Landing page (the main, redesigned page)
├── styles.css                  # ALL site styles (global + project pages + homepage redesign)
├── script.js                   # Footer year + scroll-reveal IntersectionObserver
├── CNAME                        # Custom domain: loganmanuola.com
├── README.md                   # Human-facing repo readme
├── .gitignore                  # Ignores scratch_imgs/
├── .gitattributes              # LF normalization
├── projects/
│   ├── greenscapes.html        # Power BI project page
│   ├── baseball-woba.html      # Humidity/wOBA regression study page
│   └── mlb-pitching.html       # MLB Pitch Analytics Platform (in progress)
├── assets/
│   ├── images/
│   │   ├── Client-Concentration-Dashboard.png        (~173 KB)
│   │   ├── Crew-Productivity-Dashboard.png           (~147 KB)  ← used as featured preview
│   │   ├── Service-Line-Optimization-Dashboard.png   (~190 KB)
│   │   └── woba-figure1-scatter.png                  (~58 KB)
│   ├── files/
│   │   ├── Logan-Manuola-Resume.pdf                  (~159 KB)
│   │   ├── ballpark-conditions-analysis.xlsx         (~88 KB)
│   │   └── greenscapes.pbix                          (~88 KB)  ← downloadable Power BI source
│   └── pdfs/
│       └── ballpark-conditions-analysis.pdf          (~344 KB)
└── scratch_imgs/               # Git-ignored working directory (empty / local only)
```

**File responsibilities at a glance:**
- **`index.html`** — the entire homepage (hero, featured project, other projects, skills, about,
  contact, footer). Uses `<body class="home">`.
- **`styles.css`** — every style on the site. The file is split into two halves (see §6).
- **`script.js`** — tiny progressive-enhancement helpers only.
- **`projects/*.html`** — three standalone detail pages. They do **not** use `class="home"`, so they
  render with the older/simpler "project page" styles.

---

## 4. Pages, Sections & Navigation

### 4.1 Pages
1. **`index.html`** — Homepage.
2. **`projects/greenscapes.html`** — Power BI dashboards project.
3. **`projects/baseball-woba.html`** — Humidity & wOBA regression study.
4. **`projects/mlb-pitching.html`** — MLB Pitch Analytics Platform (in progress).

### 4.2 Homepage sections (in order)
1. **Header / nav** — sticky, glassmorphic. Brand "Logan Manuola" + links: Projects, Skills, About,
   Contact (all same-page anchors).
2. **Hero** — status pill ("Open to data analyst opportunities"), gradient `<h1>`, lede paragraph,
   skill badges (SQL, PostgreSQL, Power BI, Excel, Python, DAX), two CTA buttons (View projects /
   Get in touch), and a 3-card KPI panel (3 Projects · 3 Dashboards · 6+ Tools).
3. **Featured project** (`#projects`) — large card linking to Greenscapes, with a dashboard preview
   image.
4. **Other projects** — a 2-up grid of cards: baseball-woba and mlb-pitching.
5. **Skills** (`#skills`) — "Core Competencies," 5 skill cards (Data Analysis, Databases,
   Visualization, AI Tools, Additional Tools), each a set of pills.
6. **About** (`#about`) — two-paragraph bio card.
7. **Let's Connect** (`#contact`) — contact cards (Email, LinkedIn, GitHub, Resume download) plus an
   aside with Location and Availability.
8. **Footer** — "LM" logo, repeated nav, dynamic copyright year.

### 4.3 Project-page navigation
Each project page has a simplified header (brand + "Projects" + "Contact" links back to the homepage
anchors) and a "← Home" back link with a house SVG icon. There is **no direct nav between project
pages** — users return to the homepage to reach another project.

---

## 5. Current Website Content (verbatim key copy)

### Hero
- **Status pill:** "Open to data analyst opportunities"
- **H1:** "Data Analytics & Business Intelligence"
- **Lede:** "I use SQL (PostgreSQL), Power BI, Excel and Python to transform raw data into dashboards
  and analytical studies that drive actionable insights."
- **Badges:** SQL · PostgreSQL · Power BI · Excel · Python · DAX
- **KPIs:** 3 Projects · 3 Dashboards · 6+ Tools

### About (full text)
> I'm a data analyst with a passion for transforming raw data into meaningful insights. With a
> background in economics from Rowan University, I combine statistical analysis, SQL, Power BI,
> Excel, and Python to build end-to-end analytics projects that solve practical business problems
> and explore questions in sports analytics.
>
> My portfolio includes business intelligence dashboards built from PostgreSQL databases, as well as
> independent MLB research using regression analysis and pitch-level data. Whether I'm analyzing
> company performance or baseball trends, I enjoy using data to uncover patterns and communicate
> insights that support better decisions.

### Contact details
- **Email:** `loganmanuola@gmail.com` (mailto link)
- **LinkedIn:** `https://www.linkedin.com/in/loganmanuola/`
- **GitHub:** `https://github.com/manuola11`
- **Resume:** `assets/files/Logan-Manuola-Resume.pdf` (download)
- **Location:** South Jersey / Philadelphia Area
- **Availability:** "Open to Full-Time Data Analyst opportunities (Remote, Hybrid or On-Site)"

> Note: Logan's email appears in multiple places. The homepage contact card uses
> `loganmanuola@gmail.com`. His account/profile email on record is `loganmanuola@icloud.com`. Confirm
> which address should be canonical before changing it.

---

## 6. Design System

The visual language is a **dark, modern, "developer-portfolio" aesthetic**: near-black background,
mint/emerald green accent, subtle glassmorphism, rounded cards, soft shadows, and gentle hover
lifts.

### 6.1 Important structural fact about `styles.css`
The stylesheet is **two layers in one file**:

1. **Global + project-page styles** (top of file, ~lines 1–368). These apply everywhere, including
   the three project pages. Includes the base `:root` palette, header/nav, generic `.project-card`,
   `.project-page` layout, tables, callouts, figures, equations, etc.
2. **Homepage redesign** (bottom of file, ~lines 370–913), **scoped entirely under `.home`**. A
   banner comment explains: *"HOMEPAGE REDESIGN (scoped to body.home — project pages above are
   untouched; color palette in :root is unchanged)."* Because `index.html` sets `<body class="home">`
   and the project pages do not, the two layers never collide.

**Implication for edits:** To restyle the homepage, edit `.home …` rules. To restyle a project page,
edit the un-prefixed rules. Changing a shared value (like a `:root` variable) affects both.

### 6.2 Color palette (CSS custom properties, `:root`)
```css
:root {
  --bg: #0f1216;        /* page background (near-black) */
  --bg-elev: #171b21;   /* elevated surfaces / cards */
  --border: #262b33;    /* hairline borders */
  --text: #e6e8eb;      /* primary text */
  --text-dim: #9aa3af;  /* secondary / muted text */
  --accent: #6ee7b7;    /* mint green — primary accent */
  --accent-dim: #34d399;/* emerald — accent hover / gradient end */
  --link: #93c5fd;      /* light blue links (project pages) */
  --radius: 10px;       /* base corner radius */
  --max-w: 960px;       /* base content max-width */
}
```
- **Accent usage:** eyebrows, section titles on project pages, KPI numbers, icons, links, hover
  borders, primary button gradient.
- The homepage uses **larger radii** than the base `--radius` (cards use 14–22px directly).
- `--link` (blue) is only meaningfully visible on project pages; the homepage recolors most links to
  accent/text.

### 6.3 Typography
- **Homepage:** `"Inter"` (Google Fonts), fallback to system UI stack. Weights 400/500/600/700/800.
- **Project pages:** system font stack only (`-apple-system, Segoe UI, Roboto, …`) — Inter is **not**
  loaded on project pages.
- **Hero H1:** `clamp(2.3rem, 5.2vw, 3.5rem)`, weight 800, letter-spacing −0.02em, with a
  white→gray gradient text fill:
  ```css
  background: linear-gradient(180deg, #ffffff, #b7c0cb);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  ```
- **Section titles (homepage):** `clamp(1.5rem, 3vw, 2.05rem)`, weight 700.
- **Eyebrows:** uppercase, 0.74rem, letter-spacing 0.14em, accent color.
- **Body line-height:** 1.55 global; About card uses 1.7.

### 6.4 Spacing, radius, elevation
- **Content width:** base `--max-w: 960px`; **homepage overrides to `max-width: 1160px`** for `main`,
  `.nav`, and `.footer-inner`.
- **Section rhythm:** homepage sections use `margin: 5rem 0`; base is `3rem 0`.
- **Radii:** buttons 12px; cards/skill cards 16–18px; featured/connect/about panels 20–22px; pills &
  badges 999px (fully round).
- **Shadows:** soft, large-radius, low-opacity black (e.g. `0 18px 44px rgba(0,0,0,.35)` on card
  hover; `0 26px 64px rgba(0,0,0,.45)` on the featured card).
- **Hover pattern:** cards translate up 1–5px, border shifts to accent, shadow deepens. Buttons lift
  2px.

### 6.5 Signature decorative elements
- **Background decor** (`.home .bg-decor`, a fixed full-viewport layer, `z-index:-1`): two radial
  mint/emerald glows plus a faint 52×52px grid masked to fade out below the top.
  ```css
  .home .bg-decor {
    position: fixed; inset: 0; z-index: -1; pointer-events: none;
    background:
      radial-gradient(55% 45% at 82% -8%, rgba(110,231,183,0.10), transparent 70%),
      radial-gradient(40% 40% at -5% 8%, rgba(52,211,153,0.06), transparent 70%);
  }
  .home .bg-decor::before { /* faded grid lines, radial-masked */ }
  ```
- **Glass header:** `rgba(15,18,22,0.72)` + `backdrop-filter: blur(12px)`.
- **Primary button:** mint→emerald vertical gradient with a dark green text color (`#08110d`) and a
  colored glow shadow.
- **Featured card** has a decorative radial glow (`::before`) bleeding from the top-right corner.

---

## 7. Responsive Design & Mobile Behavior

Mobile-first; layouts collapse to single column and expand at breakpoints via `min-width` media
queries. Key breakpoints:

| Breakpoint | Effect |
|---|---|
| `min-width: 900px` | Hero becomes 2-column (`1.4fr 0.6fr`); featured card 2-column; "Let's Connect" 2-column (`1.7fr 1fr`); connect aside gets a left border/padding |
| `max-width: 899px` | Hero KPI panel switches to a 3-across row; connect info blocks get a top divider |
| `min-width: 760px` | "Other projects" grid becomes 2 columns |
| `min-width: 640px` / `980px` | Skill cards flow to 2-up, then 3-up (flexbox `flex-basis` math) |
| `max-width: 680px` | Footer stacks and centers |
| `max-width: 480px` | Connect contact cards stack to a single column |
| `min-width: 720px` | (Base/project styles) generic `.project-grid` and `.skill-list` go 2-column |

- Fluid type via `clamp()` for all large headings.
- Images are `width:100%; height:auto` inside their containers.
- Data tables on the baseball page scroll horizontally (`.table-wrap { overflow-x:auto }`,
  `.data-table { min-width:560px }`).
- The nav does **not** have a hamburger/mobile menu — the four nav links simply remain inline and
  wrap/compress on small screens (a potential improvement area; see §12).

---

## 8. Functionality & Interactive Elements

All interactivity is CSS- or tiny-JS-driven. There is no state management, routing, or data
fetching.

**`script.js` (complete behavior):**
```js
// 1. Inject current year into footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2. Scroll-reveal: fade/slide elements with .reveal into view
const revealEls = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (revealEls.length && "IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible")); // fallback: show all
}
```

- **Scroll reveal:** elements with `class="reveal"` start at `opacity:0; translateY(26px)` and
  animate to visible when scrolled into view. Respects `prefers-reduced-motion` (CSS media query also
  disables hover transforms when motion is reduced). Only the **homepage** uses `.reveal`.
- **Dynamic year** in the footer copyright.
- **Hover transitions** on buttons, cards, nav links, connect cards (CSS only).
- **Smooth anchor scrolling** relies on browser default (no `scroll-behavior` is currently set — a
  possible enhancement).
- **Downloads:** Resume PDF, Greenscapes `.pbix`, and the wOBA `.xlsx`/PDF use native `download` /
  `target="_blank"` links. The project pages themselves are **static** — no JS runs on them.

---

## 9. Featured Portfolio Projects & How They're Presented

### 9.1 Greenscapes — End-to-End Power BI Project (the FEATURED project)
- **File:** `projects/greenscapes.html`
- **Stack shown:** Power BI · SQL · DAX · 3 dashboards (52 job IDs)
- **Premise:** Operational data imported from **PostgreSQL** into Power BI; DAX measures; three
  interactive dashboards for a landscaping company.
- **Presentation:** A prominent **callout** explains there's no live embed because Logan's Microsoft
  account is a **school tenant with "Publish to web" disabled**. Dashboards are shown as **full-width
  screenshots** and the **original `.pbix`** is downloadable.
- **Three dashboards + stated takeaways:**
  1. **Service-Line Optimization** — margin vs. volume by service line. *Takeaway:* keep mulching for
     steady work; push marketing toward higher-margin Stone Work & Hauling.
  2. **Crew Productivity** — crew size/supervision vs. profitability. *Takeaway:* bigger crews don't
     reliably improve results; smaller crews had stronger profit per labor hour.
  3. **Client Concentration** — revenue distribution/dependency risk. *Takeaway:* top 5 clients =
     52.8% of revenue; one client (Villaris) ≈ 24%; repeat clients generate far more ($7K vs $1.5K).
- **Images:** `Service-Line-Optimization-Dashboard.png`, `Crew-Productivity-Dashboard.png`,
  `Client-Concentration-Dashboard.png`. The homepage featured card previews the **Crew Productivity**
  image.

### 9.2 Does Humidity Affect Offensive Performance in MLB?
- **File:** `projects/baseball-woba.html`
- **Stack shown:** Excel · Baseball analytics · OLS regression
- **Premise:** A panel study of all 30 MLB teams, 2021–2024, testing whether average ballpark
  **humidity** affects home **wOBA** once controls are added.
- **Presentation:** The richest, most "academic" page. Contains:
  - Two download/read links at top: **full analysis PDF** (`assets/pdfs/ballpark-conditions-analysis.pdf`)
    and **Excel workbook** (`assets/files/ballpark-conditions-analysis.xlsx`).
  - Sections: Question, Data (with model variables + sources), Methodology (with a rendered
    regression equation), Results (Figure 1 scatterplot + three HTML data tables), Findings.
  - Uses custom table styling (`.data-table`, standard errors in `<span class="se">`, significance
    stars, an `.equation` block).
- **Headline finding:** Humidity is **not** a statistically significant predictor of wOBA once
  temperature and other controls are included; robust across all five specifications.
- **Image:** `woba-figure1-scatter.png` (Figure 1 scatterplot).

### 9.3 MLB Pitch Analytics Platform (IN PROGRESS)
- **File:** `projects/mlb-pitching.html`
- **Stack shown:** In progress · Python · React · Statcast data (page lists Python, SQL, React, Vite,
  DuckDB, Git/GitHub).
- **Premise:** A Statcast pitch-level analytics platform surfacing whiff rates, two-pitch sequences,
  and pitcher–batter matchup edges. Described as an **equal, two-person collaboration**.
- **Presentation:** A **status banner** ("in active development") and a callout linking to the
  GitHub repo: `https://github.com/N-Rossi/Python-MLB-Whiff_Percentage`. No live demo URL yet.
  Sections: Overview, Project Objective, Key Questions, Built With (languages/frontend/database/data/
  development), Development Status (Completed vs In Progress checklists).
- **No image** — this page is text-only.

> **Content inconsistency to be aware of:** The `README.md` describes this project's stack as
> "Python/FastAPI/DuckDB + React," while the project page lists "Python, SQL, React, Vite, DuckDB"
> (no FastAPI). Reconcile if the stack is edited.

---

## 10. Images, Documents & Assets

| File | Type | Size | Used by |
|---|---|---|---|
| `assets/images/Crew-Productivity-Dashboard.png` | PNG | ~147 KB | Homepage featured preview + Greenscapes page |
| `assets/images/Service-Line-Optimization-Dashboard.png` | PNG | ~190 KB | Greenscapes page |
| `assets/images/Client-Concentration-Dashboard.png` | PNG | ~173 KB | Greenscapes page |
| `assets/images/woba-figure1-scatter.png` | PNG | ~58 KB | baseball-woba page (Figure 1) |
| `assets/files/Logan-Manuola-Resume.pdf` | PDF | ~159 KB | Homepage resume download |
| `assets/files/greenscapes.pbix` | Power BI file | ~88 KB | Greenscapes download |
| `assets/files/ballpark-conditions-analysis.xlsx` | Excel | ~88 KB | baseball-woba download |
| `assets/pdfs/ballpark-conditions-analysis.pdf` | PDF | ~344 KB | baseball-woba "read full analysis" |

- All images use `loading="lazy"` and descriptive `alt` text.
- There is **no favicon**, no social/OpenGraph image, and no `og:`/Twitter meta tags (improvement
  area).
- Empty `.gitkeep` files preserve the `assets/*` directories.
- `scratch_imgs/` is a git-ignored local working folder (not deployed).

---

## 11. GitHub Repository & Deployment Configuration

- **Repository:** `https://github.com/manuola11/manuola11.github.io`
- **Hosting:** **GitHub Pages**, user/organization site. Because the repo is named
  `manuola11.github.io`, Pages serves the **root of the `main` branch** at
  `https://manuola11.github.io` automatically. There is **no GitHub Actions workflow** and **no Jekyll
  config** — Pages serves the static files directly. (Note: no `.nojekyll` file exists; it isn't
  strictly needed here since no files start with `_`.)
- **Custom domain:** `CNAME` contains `loganmanuola.com`, so Pages serves the site at that domain
  (DNS permitting).
- **Deploy model:** **push to `main` = deploy.** Any commit pushed to `main` goes live within a
  minute or two. There is no staging environment.
- **Cache-busting:** `index.html` links the stylesheet as `styles.css?v=2` to force browsers to pick
  up CSS changes. The project pages link plain `styles.css` (no version query).

---

## 12. Known Limitations, Inconsistencies & Technical Debt

1. **Domain mismatch.** `CNAME` = `loganmanuola.com`, but `README.md` advertises the live site as
   `https://manuola11.github.io`. Both may resolve, but the canonical URL should be made consistent.
2. **Two divergent visual systems.** The homepage got a full redesign (`.home`-scoped, Inter font,
   large radii, glows, reveals). The **three project pages were left on the older, plainer base
   styles** (system font, smaller radii, no animations, blue links). They look noticeably less
   polished than the homepage. Unifying them is the single biggest design-debt item.
3. **Inconsistent cache-busting.** Homepage uses `styles.css?v=2`; project pages use unversioned
   `styles.css`. CSS edits can appear "stuck" on project pages due to browser caching. Manual
   `?v=N` bumps are brittle.
4. **Dead / unused CSS.** `.skill-list` rules and the `.home .contact-card` block exist but the
   current homepage markup uses `.skills-grid`/`.skill-card` and the `.connect` layout instead — the
   `.contact-card` styles are not referenced by `index.html`.
5. **Font not loaded on project pages.** Inter is only linked in `index.html`; project pages fall
   back to system fonts, another source of visual divergence.
6. **No mobile nav pattern.** The header nav links just wrap; there's no hamburger menu. Fine now
   (4 links) but limits future nav growth.
7. **Email inconsistency.** `loganmanuola@gmail.com` on the site vs. `loganmanuola@icloud.com` on
   record (see §5).
8. **Stack description drift** between `README.md` and the MLB pitching page (FastAPI vs. not; see
   §9.3).
9. **No SEO/social metadata.** Missing favicon, OpenGraph/Twitter cards, `robots`/`sitemap`,
   structured data. Only a basic `<meta name="description">` on the homepage (project pages have
   none).
10. **No automated testing, linting, or accessibility audit.** Accessibility is decent by hand (ARIA
    labels, alt text, reduced-motion support) but unverified.
11. **Hardcoded KPI numbers** ("3 Projects," "6+ Tools") must be updated manually when content
    changes.
12. **Absolute, single-source content.** Every page duplicates the header/footer markup; there is no
    partial/include system, so nav or footer changes must be made in all four HTML files.

---

## 13. Previewing, Testing & Deploying Changes

### Local preview
Because the site is fully static, any of these work:
- **Simplest:** open `index.html` directly in a browser (double-click). Relative links to
  `projects/*` and `assets/*` resolve correctly.
- **Recommended (matches server path behavior):** run a local static server from the repo root, e.g.
  - `python -m http.server 8000` → visit `http://localhost:8000`
  - or VS Code **Live Server** extension.
  A server is preferable for testing download links and absolute-style paths.

### Testing checklist (manual)
- Verify responsive behavior at ~375px, 768px, 900px, and 1200px widths.
- Confirm all download links work (Resume, `.pbix`, `.xlsx`, both PDFs).
- Check scroll-reveal animations fire and that `prefers-reduced-motion` disables them.
- Confirm hover states on cards/buttons.
- After CSS edits affecting the homepage, **bump the `?v=` query** on the `styles.css` link in
  `index.html` so changes aren't cached. Consider adding/bumping a `?v=` on project pages too.

### Deploying
1. Commit changes on `main`.
2. `git push origin main`.
3. GitHub Pages rebuilds and serves automatically (usually < 2 minutes). No build command, no CI.
4. Hard-refresh (Ctrl/Cmd+Shift+R) to bypass cache when verifying.

> There is no staging branch — pushing to `main` publishes live. For risky changes, work on a
> feature branch and open a PR, or preview locally first.

---

## 14. Reusable Patterns & Where Things Live (quick index for writing Claude Code prompts)

| I want to change… | Edit this |
|---|---|
| Any homepage section (hero, projects, skills, about, contact, footer) | `index.html` |
| Homepage look & feel (colors used as accents, cards, hero, glows, reveals) | `styles.css`, rules under `.home …` (~lines 370–913) |
| Site color palette / radii (affects everything) | `styles.css` `:root` block (~lines 1–12) |
| A project's content | the matching `projects/*.html` |
| Project-page look & feel (tables, callouts, figures, back link) | `styles.css` **un-prefixed** rules (~lines 1–368) |
| Footer year / scroll-reveal behavior | `script.js` |
| Add/replace a dashboard screenshot or figure | `assets/images/` + reference in the relevant HTML |
| Resume / downloadable source files | `assets/files/` and `assets/pdfs/` |
| Custom domain | `CNAME` |

**Common reusable building blocks (class names):**
- Buttons: `.btn`, `.btn-primary`, `.btn-ghost`
- Pills/tags: `.badge`, `.pill`, `.tag`, `.eyebrow`, `.status-pill`
- Cards: `.project-card`, `.featured`, `.skill-card`, `.connect-card`, `.kpi-card`, `.about-card`,
  `.callout` (project pages), `.status-banner` (project pages)
- Project-page content: `.project-page`, `.dashboard-shot`, `.figure`, `.equation`, `.table-wrap`,
  `.data-table` (+ `.se` for standard errors, `.indicator` rows), `.takeaway`, `.table-note`,
  `.back`, `.project-meta`
- Layout containers: `.section`, `.section-head`, `.section-title`, `.project-grid.two`,
  `.skills-grid`, `.connect`, `.connect-grid`, `.connect-aside`
- Animation hook: add `class="reveal"` to any homepage element to make it fade/slide in on scroll.

**When writing an implementation prompt for Claude Code, remember:**
- Specify whether a change targets the **homepage** (`.home`-scoped) or **project pages** (base
  styles) — they are styled separately.
- If you add CSS that should appear on project pages, note that they use the **system font**, not
  Inter, and link `styles.css` without a cache-busting query.
- After homepage CSS changes, instruct it to **bump `styles.css?v=N`** in `index.html`.
- Deploying = commit + push to `main`; there's no build step.

---

*End of WEBSITE_CONTEXT.md — generated as a standalone reference; it reflects the repository state as
of late November 2026.*
