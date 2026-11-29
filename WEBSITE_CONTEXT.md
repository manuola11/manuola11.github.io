# WEBSITE_CONTEXT.md

> **Purpose of this document.** A self-contained reference describing Logan Manuola's personal
> portfolio website, so an AI assistant (e.g. a Claude Project in the browser) can understand the
> site in full **without access to the repository** — to brainstorm improvements, make design
> decisions, and write detailed implementation prompts for Claude Code. It documents the
> architecture, content, design system, assets, deployment, known limitations, and workflow.
> Regenerated from a fresh read of every file; reflects the repo state as of late November 2026.

---

## 1. Website Purpose & Professional Positioning

A single-person **data analytics / business intelligence portfolio** for **Logan Manuola**, an
entry-level data analyst with a background in economics (Rowan University), positioned to land a
**full-time Data Analyst role** (open to Remote, Hybrid, or On-Site).

- **Headline:** "Data Analytics & Business Intelligence."
- **Core pitch:** Transforms raw data into dashboards and analytical studies using SQL (PostgreSQL),
  Power BI, Excel, and Python.
- **Tone:** Professional, concise, evidence-driven — leans on four concrete projects.
- **Domain interest:** Strong baseball / MLB analytics focus alongside general BI, plus a real
  production data-platform project built at his current job.
- **Audience:** Hiring managers, recruiters, and technical reviewers.

Intentionally **lightweight and static** — no build step, no framework, no backend — so it deploys
cleanly on GitHub Pages and is easy to hand-edit.

---

## 2. Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | Hand-written **HTML5** | 5 static `.html` files, no templating |
| Styling | Single **vanilla CSS** file (`styles.css`) | CSS custom properties, Flexbox, Grid, no preprocessor |
| Scripting | One **vanilla JS** file (`script.js`) | ~80 lines; no dependencies |
| Fonts | **Google Fonts — Inter** (400–800) | Loaded on every page |
| Icons | **Inline SVG** | No icon library; all icons hand-coded |
| Diagram | **Inline SVG** (architecture diagram on the SPM page) | Theme-aware via CSS classes |
| Theme | **Dark/light toggle** | CSS custom properties + `localStorage` + inline anti-FOUC script |
| Hosting | **GitHub Pages** | User site repo `manuola11.github.io`, served from `main` |
| Custom domain | `loganmanuola.com` (via `CNAME`) | |
| Version control | **Git / GitHub** | Repo: `github.com/manuola11/manuola11.github.io` |

**No dependencies to install.** No `package.json`, bundler, or framework. The only external runtime
dependency is the Google Fonts CDN. Pure static site — open the HTML and it works.

---

## 3. Repository Structure

```
Github Pages Portfolio/
├── index.html                  # Landing page (body.home)
├── styles.css                  # ALL styles (base + .home + .project + site-wide additions)
├── script.js                   # Year, scroll-reveal, theme toggle, skill filter
├── CNAME                        # Custom domain: loganmanuola.com
├── README.md                   # Human-facing repo readme (NOTE: slightly out of date — see §12)
├── WEBSITE_CONTEXT.md          # This file
├── .gitignore                  # Ignores scratch_imgs/
├── .gitattributes              # LF normalization
├── projects/
│   ├── spm-database.html       # Internal data platform (NEWEST; has KPI panel + SVG diagram)
│   ├── greenscapes.html        # Power BI dashboards project
│   ├── baseball-woba.html      # Humidity/wOBA regression study
│   └── mlb-pitching.html       # MLB Pitch Analytics Platform (in progress)
├── assets/
│   ├── images/
│   │   ├── Client-Concentration-Dashboard.png        (~173 KB)
│   │   ├── Crew-Productivity-Dashboard.png           (~147 KB)  ← homepage featured preview
│   │   ├── Service-Line-Optimization-Dashboard.png   (~190 KB)
│   │   └── woba-figure1-scatter.png                  (~58 KB)
│   ├── files/
│   │   ├── Logan-Manuola-Resume.pdf                  (~159 KB)
│   │   ├── ballpark-conditions-analysis.xlsx         (~88 KB)
│   │   └── greenscapes.pbix                          (~88 KB)
│   └── pdfs/
│       └── ballpark-conditions-analysis.pdf          (~344 KB)
└── scratch_imgs/               # Git-ignored local working dir (empty)
```

**Note:** the SPM Database page has **no image asset** — its visual is a hand-coded inline SVG
architecture diagram embedded directly in the HTML.

**File responsibilities at a glance:**
- **`index.html`** — the entire homepage. Uses `<body class="home">`.
- **`styles.css`** — every style on the site (four layers; see §6.1).
- **`script.js`** — progressive-enhancement helpers: footer year, scroll-reveal, theme toggle,
  skill filter. Loaded on all five pages.
- **`projects/*.html`** — four standalone detail pages. Each uses `<body class="project">`.

---

## 4. Pages, Sections & Navigation

### 4.1 Pages (5 total)
1. **`index.html`** — Homepage.
2. **`projects/spm-database.html`** — SPM Database internal data platform.
3. **`projects/greenscapes.html`** — Power BI dashboards.
4. **`projects/baseball-woba.html`** — Humidity & wOBA regression study.
5. **`projects/mlb-pitching.html`** — MLB Pitch Analytics Platform (in progress).

### 4.2 Shared header / nav (all pages)
Every page has a sticky, glassmorphic header containing: the "Logan Manuola" brand, nav links, and a
**theme-toggle button** (`#themeToggle`). On the homepage the links are Projects / Skills / About /
Contact (same-page anchors); on project pages they are Projects / Contact (pointing back to the
homepage anchors) plus a separate "← Home" back link in the page body. There is **no mobile
hamburger** — links wrap on small screens.

### 4.3 Homepage sections (in order)
1. **Hero** — status pill, gradient `<h1>`, lede, skill badges (SQL, PostgreSQL, Power BI, Excel,
   Python, DAX), two CTA buttons, and a 3-card KPI panel: **4 Projects · 3 Dashboards · 6+ Tools**.
2. **Featured project** (`#projects`) — large Greenscapes card with a dashboard preview image.
3. **Other projects** — a **skill filter bar** + a **3-up grid** of cards: SPM Database (lead
   position), baseball-woba, mlb-pitching.
4. **Skills** (`#skills`) — "Core Competencies," 5 skill cards (Data Analysis, Databases,
   Visualization, AI Tools, Additional Tools) of pills.
5. **About** (`#about`) — two-paragraph bio card.
6. **Let's Connect** (`#contact`) — contact cards (Email, LinkedIn, GitHub, Resume) + aside
   (Location, Availability).
7. **Footer** — "LM" logo, repeated nav, dynamic copyright year.

### 4.4 Project-page structure
Each project page: shared header (brand + Projects + Contact + theme toggle), a "← Home" back link,
`<h1>`, a `.project-meta` subtitle, then page-specific content. No direct nav between project pages
— users return to the homepage.

---

## 5. Current Website Content (verbatim key copy)

### Hero
- **Status pill:** "Open to data analyst opportunities"
- **H1:** "Data Analytics & Business Intelligence"
- **Lede:** "I use SQL (PostgreSQL), Power BI, Excel and Python to transform raw data into dashboards
  and analytical studies that drive actionable insights."
- **Badges:** SQL · PostgreSQL · Power BI · Excel · Python · DAX
- **KPIs:** 4 Projects · 3 Dashboards · 6+ Tools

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

### Contact details (canonical — do NOT flag these as inconsistencies; they were resolved)
- **Email:** `loganmanuola@gmail.com` (mailto link) — this is the canonical address.
- **LinkedIn:** `https://www.linkedin.com/in/loganmanuola/`
- **GitHub:** `https://github.com/manuola11`
- **Resume:** `assets/files/Logan-Manuola-Resume.pdf` (download)
- **Location:** South Jersey / Philadelphia Area
- **Availability:** "Open to Full-Time Data Analyst opportunities (Remote, Hybrid or On-Site)"
- **Canonical live URL:** `https://loganmanuola.com` (matches the `CNAME`; README advertises this).

---

## 6. Design System

A **dark-by-default, modern "developer-portfolio" aesthetic** with a mint/emerald accent, subtle
glassmorphism, rounded cards, soft shadows, and gentle hover lifts — now with a **light theme**
available via a header toggle.

### 6.1 Structure of `styles.css` (FOUR layers — important)
1. **Base / global + project-page baseline** (~lines 1–348, unprefixed). Applies everywhere:
   `:root` palette, header/nav, generic `.project-card`, `.project-page` layout, tables, callouts,
   figures, equations, contact links.
2. **Homepage redesign** (~lines 350–885), scoped under **`.home`**. Hero, featured card, project
   grid, skills, about, connect, footer, reveals.
3. **Project-pages redesign** (~lines 887–992), scoped under **`.project`**. Brings project pages up
   to the homepage visual language (Inter font, `--radius:16px`, glass header, gradient `h1`, accent
   links, soft shadows + hover lift on images, scroll-reveal). **This unification means project pages
   now match the homepage** — the old divergence is resolved.
4. **Site-wide additions** (~lines 994–1169). Theme toggle, light theme (`[data-theme="light"]`),
   project-page KPI panel, homepage skill filter, project-card tag pills, and the SPM architecture
   diagram styles.

`index.html` sets `<body class="home">`; the four project pages set `<body class="project">`. Rules
scoped to one class never collide with the other.

### 6.2 Color palette (dark — the `:root` default)
```css
:root {
  --bg: #0f1216;        --bg-elev: #171b21;   --border: #262b33;
  --text: #e6e8eb;      --text-dim: #9aa3af;
  --accent: #6ee7b7;    --accent-dim: #34d399; --link: #93c5fd;
  --radius: 10px;       --max-w: 960px;
}
```

### 6.3 Light theme (NEW)
Activated by setting `data-theme="light"` on the `<html>` element. It overrides the core tokens plus
a handful of elements that assume a dark background:
```css
[data-theme="light"] {
  --bg: #f6f8fa;  --bg-elev: #ffffff;  --border: #e2e6eb;
  --text: #1a1f26;  --text-dim: #566070;
  --accent: #0d9488;  --accent-dim: #0f766e;  --link: #2563eb;
}
/* targeted fixes: glass header tint, white-rgba pill/badge/kpi backgrounds -> rgba(0,0,0,.03),
   the white->gray gradient headings -> dark gradient, and the featured/connect/about panel
   gradients -> light gradients. */
```
The `.project` architecture diagram and most accent-tinted surfaces are theme-aware automatically
because they reference the CSS variables. The light theme is a **targeted override set, not an
exhaustive re-theme** (see §12).

### 6.4 Typography
- **Inter** (Google Fonts) is loaded and applied on **all five pages** (homepage via `.home`,
  project pages via `.project`); fallback is the system stack.
- **Hero H1** (`.home .hero h1`): `clamp(2.3rem, 5.2vw, 3.5rem)`, weight 800, white→gray gradient
  text fill (`-webkit-background-clip: text`).
- **Project H1** (`.project .project-page h1`): same gradient treatment, `clamp(1.7rem, 4vw, 2.3rem)`.
- **Section titles:** `clamp(1.5rem, 3vw, 2.05rem)`, weight 700. **Eyebrows:** uppercase, 0.74rem,
  accent. **Body line-height:** 1.55 global; About 1.7.

### 6.5 Spacing, radius, elevation
- **Content width:** base `--max-w: 960px`; homepage overrides `main`/`.nav`/`.footer-inner` to
  **1160px**. Project pages stay at 960px (`.project-page`).
- **Radii:** base `--radius` 10px; `.project` bumps it to **16px**; buttons 12px; cards 14–18px;
  featured/connect/about panels 20–22px; pills/badges/chips 999px.
- **Shadows:** soft, large-radius, low-opacity black (e.g. `0 18px 44px rgba(0,0,0,.35)` card hover).
- **Hover pattern:** cards/images translate up 1–5px, border → accent, shadow deepens. Buttons lift.

### 6.6 Signature decorative elements
- **Background decor** (`.home .bg-decor` and `.project .bg-decor`): a fixed full-viewport layer
  (`z-index:-1`) with two radial mint/emerald glows plus a faint 52×52px grid masked to fade below
  the top. Requires a `<div class="bg-decor" aria-hidden="true">` as the first child of `<body>` on
  every page.
- **Glass header:** translucent background + `backdrop-filter: blur(12px)`.
- **Primary button:** mint→emerald gradient, dark text, colored glow.

---

## 7. Responsive Design & Mobile Behavior

Mobile-first; layouts expand at `min-width` breakpoints. Key breakpoints:

| Breakpoint | Effect |
|---|---|
| `min-width: 900px` | Hero → 2-col; featured → 2-col; Let's Connect → 2-col |
| `max-width: 899px` | Hero KPI panel → 3-across row |
| `min-width: 640px` → `960px` | **"Other projects" grid: 1 → 2 → 3 columns** (`.project-grid.three`) |
| `min-width: 640px` / `980px` | Skill cards flow 2-up then 3-up |
| `max-width: 560px` | **SPM project KPI panel (`.project .kpi-row`) → single column** |
| `max-width: 480px` | Connect contact cards → single column |
| `max-width: 680px` | Footer stacks and centers |

- Fluid type via `clamp()`; images `width:100%; height:auto`.
- Data tables scroll horizontally (`.table-wrap { overflow-x:auto }`, `.data-table { min-width:560px }`).
- **The SPM architecture SVG** scales down as a single unit (`width:100%`, `viewBox 0 0 940 480`) —
  it has **no horizontal-scroll wrapper**, so on narrow phones the text shrinks with it (see §12).

---

## 8. Functionality & Interactive Elements

All interactivity is CSS- or small-JS-driven. No state management, routing, or data fetching.
`script.js` runs on every page (loaded before `</body>`; project pages reference `../script.js`).

### 8.1 `script.js` — four behaviors
1. **Footer year** — injects `new Date().getFullYear()` into `#year`.
2. **Scroll reveal** — elements with `.reveal` start hidden (`opacity:0; translateY(26px)`) and
   animate in via `IntersectionObserver`; respects `prefers-reduced-motion` (falls back to showing
   all). Used on both the homepage and project pages (CSS defined under both `.home .reveal` and
   `.project .reveal`).
3. **Theme toggle** (see §8.2).
4. **Skill filter** (see §8.3).

### 8.2 Dark/light theme toggle
- **Markup:** a `<button class="theme-toggle" id="themeToggle">` in every page's nav, containing a
  sun SVG (`.icon-sun`) and a moon SVG (`.icon-moon`). CSS shows the sun in dark mode and the moon in
  light mode.
- **Anti-FOUC inline script** in every page's `<head>` (before the stylesheet) applies the saved
  theme before first paint:
  ```html
  <script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
  ```
- **Toggle logic** (`script.js`) flips `data-theme` between `"light"` and `"dark"` on
  `document.documentElement`, persists the choice in `localStorage` under the key **`theme`**, and
  keeps the button's `aria-pressed` in sync:
  ```js
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncPressed();
  });
  ```
- **Persistence:** the choice survives reloads and carries across pages (shared `localStorage`).
  Default on first visit (no stored value) is **dark**; it does **not** currently read
  `prefers-color-scheme`.

### 8.3 Homepage skill filter
- **Markup:** a `.filter-bar#filterBar` of `.filter-chip` buttons above the project grid
  (`#projectGrid`). Chips: **All · Python · SQL · Automation · Baseball Analytics**.
- Each project card carries a `data-tags` attribute (comma-separated) plus visible `.card-tags`
  pills (the pills are `aria-hidden`; the buttons carry the semantics).
- **Logic:** clicking a chip toggles `.is-active`/`aria-pressed` on the chips and adds/removes
  `.is-hidden` (`display:none`) on cards whose `data-tags` don't include the selected tag (`"all"`
  shows everything):
  ```js
  const show = filter === "all" || tags.includes(filter);
  card.classList.toggle("is-hidden", !show);
  ```
- **Scope:** the filter only operates on the three cards in `#projectGrid`. The **featured
  Greenscapes card is outside the grid and is not filterable** — which is why there is no "Power BI"
  chip (Greenscapes is the only Power BI project, and filtering it isn't wired up). Filter state is
  not persisted and resets to "All" on reload. There is no empty-state message (all current chips
  match at least one card).

### 8.4 Other interactions
- Hover transitions (CSS) on buttons, cards, nav links, connect cards, images.
- Downloads via native `download` links (Resume PDF, `.pbix`, `.xlsx`, analysis PDF).
- Smooth anchor scrolling relies on browser default (no `scroll-behavior` set).

---

## 9. Project Writeups & How They're Presented

The portfolio presents **four projects**: one featured (Greenscapes) + three in the filterable grid,
led by SPM Database.

### 9.1 SPM Database — Internal Data Platform (NEWEST; `projects/spm-database.html`)
- **Positioning:** an internal data platform built **from scratch at Sports Paradise** (the employer
  is now named — this was confirmed by Logan) to replace a manual, spreadsheet-based claims and
  inventory-tracking process. Stack shown: Python · Streamlit · Power Automate.
- **A transparency callout** states it's an internal production tool and that **customer names and
  exact dollar figures are intentionally omitted or rounded** to respect proprietary data.
- **Project KPI panel** (`.kpi-row`, project-scoped, mirrors the homepage KPI style): **3h**
  automated refresh cadence · **4+** departments using it daily · **6** live data sources unified.
- **Sections:** Overview, The Problem (manual spreadsheets, email threads, and a legacy FileMaker Pro
  system called *Price-it* with no API), Architecture & Data Pipeline (the core — an inline SVG
  diagram + per-source explanation), Built With, Impact, What's Next.
- **The six live data sources** (named, confirmed by Logan): **Price-it** (legacy FileMaker Pro
  inventory, no API), **Outlook email scanning** (the work-orders folder + the `invoices@` mailbox),
  **QuickBooks** (accounting data), **Chipply** (item-level order data across thousands of stores),
  **Monday.com** (work-order board), and a **Sports Inc** vendor CSV (claims data, imported on a
  schedule via Power Automate). All unified into one dataset that **auto-refreshes every 3 hours**.
- **Built With:** Python (ingestion/parsing/unification), Streamlit (the app layer), Power Automate
  (scheduled CSV import); plus a dev-branch workflow (test on localhost → commit to a dev branch →
  deploy to `main`).
- **Impact:** used daily across billing/purchasing/warehouse/management; **caught a vendor
  overbilling error worth "over $9,000"** (this single rounded figure is the only dollar amount on
  the page, and is intentionally approved for use); tracks dollars recovered over time; deployed for
  remote network access so non-technical staff can use it without local setup.
- **What's Next:** actively learning **dbt** (to formalize the transformation layer as sources grow)
  and **Terraform** (to codify the currently hand-configured hosting).
- **What's deliberately generalized/omitted:** customer/client names and exact dollar figures beyond
  the rounded "over $9,000." The vendor/tool product names above (Price-it, QuickBooks, Chipply,
  Monday.com, Sports Inc, Outlook) ARE named, with Logan's confirmation.

### 9.2 Greenscapes — End-to-End Power BI Project (FEATURED; `projects/greenscapes.html`)
- Power BI · SQL · DAX · 3 dashboards (52 job IDs) for a landscaping company (Logan's brother's
  business — full permission, so **real names and figures are used here**, unlike SPM).
- A callout explains there's no live embed (school-tenant "Publish to web" disabled); dashboards
  shown as screenshots + the downloadable `.pbix`.
- Three dashboards + takeaways: **Service-Line Optimization**, **Crew Productivity**, **Client
  Concentration** (top 5 clients = 52.8% of revenue; one client "Villaris" ≈ 24%; repeat vs one-time
  clients $7K vs $1.5K). Homepage featured card previews the Crew Productivity image.

### 9.3 Does Humidity Affect Offensive Performance in MLB? (`projects/baseball-woba.html`)
- Excel · OLS regression over all 30 MLB teams, 2021–2024, testing whether ballpark humidity affects
  home wOBA. The richest, most academic page.
- Top links: full analysis **PDF** (`assets/pdfs/ballpark-conditions-analysis.pdf`) and **Excel
  workbook** (`assets/files/ballpark-conditions-analysis.xlsx`).
- Sections: Question, Data (variables + sources), Methodology (rendered regression equation),
  Results (Figure 1 scatterplot `woba-figure1-scatter.png` + three HTML data tables with standard
  errors and significance stars), Findings. **Headline finding:** humidity is not statistically
  significant once temperature and controls are added; robust across all five specifications.

### 9.4 MLB Pitch Analytics Platform (IN PROGRESS; `projects/mlb-pitching.html`)
- In progress · Python · React · Statcast. A Statcast pitch-analytics platform (whiff rates, two-pitch
  sequences, matchup edges); an equal two-person collaboration. Status banner + callout linking the
  GitHub repo `https://github.com/N-Rossi/Python-MLB-Whiff_Percentage`.
- Page lists stack as Python, SQL, React, Vite, DuckDB, Git/GitHub; sections Overview, Objective, Key
  Questions, Built With, Development Status (Completed vs In Progress). Text-only, no image. **This
  page's content and stack were intentionally left unchanged across recent edits.**

---

## 10. The SPM Architecture Diagram (inline SVG)

Built as an **inline SVG** (not an image file) so it stays crisp at any size and inherits the site's
theme. Lives inside `<figure class="arch-wrap reveal">` on the SPM page.

- **Layout:** three columns — six source boxes on the left → a central "Python + Streamlit / Unified
  dataset / Auto-refresh every 3h" pipeline box → a "Departments" consumer box (Billing · Purchasing
  · Warehouse · Management · Remote network access). Arrows converge from the six sources into the
  pipeline, then one arrow out to the departments. `viewBox="0 0 940 480"`.
- **Six source boxes:** Price-it (legacy FileMaker · no API), Outlook email scan (work-orders +
  invoices@), QuickBooks (accounting data), Chipply (item-level order data), Monday.com (work-order
  board), Sports Inc CSV (vendor claims data).
- **Theme-aware styling:** all fills/strokes/text reference CSS variables via classes (defined in the
  site-wide section of `styles.css`), so the diagram recolors in light mode automatically:
  ```css
  .arch-diagram .arch-box      { fill: var(--bg-elev); stroke: var(--border); }
  .arch-diagram .arch-box-accent { fill: rgba(110,231,183,0.08); stroke: var(--accent); }
  .arch-diagram .arch-label    { fill: var(--text); font: 600 14px Inter, sans-serif; }
  .arch-diagram .arch-sub      { fill: var(--text-dim); font: 12px Inter, sans-serif; }
  .arch-diagram .arch-arrow    { stroke: var(--accent); fill: none; }
  .arch-diagram .arch-arrowhead{ fill: var(--accent); }  /* used by a <marker> arrowhead */
  ```
- Arrowheads use an SVG `<marker id="arch-arrow">`. The SVG has `role="img"` + a descriptive
  `aria-label`, and the `<figure>` has a `<figcaption>`.
- **To edit the diagram:** change the `<rect>`/`<text>` pairs (coordinates are hand-tuned on a 66px
  vertical step for the source column) inside the SVG in `projects/spm-database.html`; restyle via the
  `.arch-*` classes in `styles.css`.

---

## 11. Assets, GitHub & Deployment

### 11.1 Assets
| File | Type | Size | Used by |
|---|---|---|---|
| `assets/images/Crew-Productivity-Dashboard.png` | PNG | ~147 KB | Homepage featured preview + Greenscapes |
| `assets/images/Service-Line-Optimization-Dashboard.png` | PNG | ~190 KB | Greenscapes |
| `assets/images/Client-Concentration-Dashboard.png` | PNG | ~173 KB | Greenscapes |
| `assets/images/woba-figure1-scatter.png` | PNG | ~58 KB | baseball-woba (Figure 1) |
| `assets/files/Logan-Manuola-Resume.pdf` | PDF | ~159 KB | Homepage resume download |
| `assets/files/greenscapes.pbix` | Power BI | ~88 KB | Greenscapes download |
| `assets/files/ballpark-conditions-analysis.xlsx` | Excel | ~88 KB | baseball-woba download |
| `assets/pdfs/ballpark-conditions-analysis.pdf` | PDF | ~344 KB | baseball-woba "read full analysis" |

- Images use `loading="lazy"` + descriptive `alt`. The SPM page adds no image (SVG only).
- Still **no favicon**, no OpenGraph/Twitter tags, no sitemap.

### 11.2 GitHub & deployment
- **Repo:** `https://github.com/manuola11/manuola11.github.io` (user site). Because of the repo name,
  GitHub Pages serves the **root of `main`** automatically — no Actions workflow, no Jekyll config.
- **Custom domain:** `CNAME` = `loganmanuola.com`; the site is served there (DNS permitting).
- **Deploy model:** **push to `main` = deploy** (live in ~1–2 min). No staging.
- **Cache-busting:** the stylesheet link is versioned with a query string. **All five pages currently
  link `styles.css?v=5`** (`index.html` → `styles.css?v=5`; project pages → `../styles.css?v=5`).
  Bump this number on every CSS change so browsers refetch.

---

## 12. Known Limitations, Inconsistencies & Technical Debt

Re-assessed from scratch. **Resolved since earlier passes:** the project-page vs homepage design
divergence (project pages now use Inter + the `.project` redesign), the domain mismatch (README now
advertises `loganmanuola.com`), the email inconsistency (site uses the canonical `gmail.com`, no
`icloud` anywhere), and the unversioned project-page stylesheets (all now `?v=5`). Current items:

1. **SPM architecture diagram is hard to read on phones.** The SVG (`viewBox` 940×480) scales down
   as one unit with `width:100%` and no horizontal-scroll wrapper, so on a ~360px screen the 12–14px
   labels render at roughly half that — legible on desktop/tablet, cramped on small phones. Options:
   wrap in an `overflow-x:auto` container with a `min-width`, enlarge text, or switch to a vertical
   stacked layout under a breakpoint.
2. **Light theme is a targeted override set, not an exhaustive re-theme.** Core tokens and the most
   obvious dark-assuming elements are handled, but shadows remain tuned for dark (dark-rgba box
   shadows read softer/weaker on light), and some panel gradients were only partially re-pointed.
   Worth a visual QA pass in light mode across all five pages, especially project pages (tables,
   callouts, the bg-decor glows).
3. **First-visit theme ignores OS preference.** With no stored value the site always starts dark; it
   doesn't read `prefers-color-scheme`. A one-line enhancement in the anti-FOUC script could honor it.
4. **Filter doesn't cover the featured project.** The skill filter only affects the 3-card grid;
   Greenscapes (featured, above the grid) is excluded, which is why there's no "Power BI" chip.
   A user clicking a tag might expect all projects to filter. No empty-state message exists either
   (safe only because every current chip matches ≥1 grid card). Filter state isn't persisted.
5. **Reintroduced dead CSS.** `.home .project-grid.two` is now unused (the grid switched to
   `.three`). Minor, but it's dead.
6. **README.md is out of date.** It still lists only three projects (no SPM Database) and describes
   the MLB pitching stack as "Python/FastAPI/DuckDB + React," which drifts from the project page's
   "Python/SQL/React/Vite/DuckDB" (no FastAPI). The repo-layout block also omits the new page. The
   README is not user-facing on the live site, but it's stale.
7. **Per-page duplication / no includes.** The header/nav (including the full theme-toggle button
   markup), the anti-FOUC inline script, and the footer are copy-pasted into every HTML file. A
   change to any of them must be made in all five files. There is no partial/template system.
8. **Hardcoded KPI numbers.** "4 Projects / 3 Dashboards / 6+ Tools" on the homepage are manual;
   "6+ Tools" arguably undercounts now that Streamlit, Power Automate, dbt, and Terraform appear.
9. **SEO/metadata still thin.** No favicon, OG/Twitter cards, or sitemap. Only `index.html` and
   `spm-database.html` have `<meta name="description">`; greenscapes/baseball-woba/mlb-pitching have
   none.
10. **No mobile nav pattern.** Nav links just wrap; fine at the current link count but limits growth.
11. **No automated testing/linting/a11y audit.** Accessibility is decent by hand (ARIA labels, alt
    text, reduced-motion, `aria-pressed` on toggle/chips) but unverified.

---

## 13. Previewing, Testing & Deploying Changes

### Local preview
Static site — any of these work:
- Open `index.html` directly in a browser (relative links resolve).
- **Recommended:** run a static server from the repo root (`python -m http.server 8000` → visit
  `http://localhost:8000`, or VS Code **Live Server**) so download links and paths behave as on the
  server.

### Testing checklist (manual)
- Responsive widths ~360px, 768px, 900px, 1200px — pay special attention to the **SPM diagram** at
  phone width and the **3-up project grid** collapsing.
- **Toggle light/dark** and click through all five pages; confirm the choice persists across reloads
  and navigation, and that both themes read well (light mode is the newer, less-proven surface).
- **Skill filter:** click each chip; confirm cards show/hide and the active chip styles correctly.
- Verify all downloads (Resume, `.pbix`, `.xlsx`, analysis PDF).
- Confirm scroll-reveal fires and `prefers-reduced-motion` disables animations.

### Deploying
1. Commit on `main`. 2. `git push origin main`. 3. Pages rebuilds automatically (<~2 min). 4.
**Bump `styles.css?v=N` on all five pages whenever CSS changes** (currently `v=5` → next `v=6`), then
hard-refresh to verify.

---

## 14. Reusable Patterns & Where Things Live (for writing Claude Code prompts)

| I want to change… | Edit this |
|---|---|
| Any homepage section | `index.html` |
| Homepage look & feel | `styles.css` rules under `.home …` (~350–885) |
| A project page's content | the matching `projects/*.html` |
| Project-page look & feel (tables, callouts, figures, back link, KPI panel) | `styles.css` base (~1–348) + `.project …` (~887–992) + project-page KPI/diagram in the site-wide block (~994–1169) |
| Site color palette / radii (affects everything) | `styles.css` `:root` (~1–12) |
| Light theme | `styles.css` `[data-theme="light"] …` (~1027–1062) |
| Theme toggle behavior | `script.js` (theme IIFE) + the anti-FOUC `<script>` in each page `<head>` |
| Skill filter behavior / chips | `script.js` (filter IIFE) + `.filter-bar`/`.filter-chip` CSS + `data-tags` on cards in `index.html` |
| Footer year / scroll-reveal | `script.js` |
| The SPM architecture diagram | the inline `<svg>` in `projects/spm-database.html` + `.arch-*` CSS |
| Custom domain | `CNAME` |

**Reusable building blocks (class names):**
- Buttons/pills: `.btn`, `.btn-primary`, `.btn-ghost`, `.badge`, `.pill`, `.tag`, `.eyebrow`,
  `.status-pill`, `.filter-chip`, `.theme-toggle`
- Cards/panels: `.project-card` (+ `.card-tags`, `.card-icon`, `.card-link`), `.featured`,
  `.skill-card`, `.connect-card`, `.kpi-card` (+ `.kpi-row` on project pages, `.hero-kpis` on home),
  `.about-card`, `.callout`, `.status-banner`
- Project-page content: `.project-page`, `.dashboard-shot`, `.figure`, `.equation`, `.table-wrap`,
  `.data-table` (+ `.se`, `.indicator`), `.takeaway`, `.table-note`, `.back`, `.project-meta`,
  `.arch-wrap` / `.arch-diagram`
- Layout: `.section`, `.section-head`, `.section-title`, `.project-grid.three` (+ `#projectGrid`),
  `.filter-bar` (+ `#filterBar`), `.skills-grid`, `.connect`, `.connect-grid`, `.connect-aside`
- Animation hook: add `class="reveal"` to any homepage **or** project-page element to fade/slide it
  in on scroll (CSS exists under both `.home .reveal` and `.project .reveal`).

**When writing an implementation prompt for Claude Code, remember:**
- State whether a change targets the **homepage** (`.home` scope) or **project pages** (`.project`
  scope) — they're styled separately, though both now use Inter and share the design language.
- Any new page must include: the anti-FOUC `<head>` script, the Inter font links, `styles.css?vN`,
  `<body class="home|project">`, the `<div class="bg-decor">`, the nav theme-toggle button, and
  `<script src="…/script.js">`.
- After CSS changes, **bump `styles.css?v=N` on all five pages**.
- Keep anything proprietary off the SPM page: no customer/client names, no exact dollar figures
  beyond the approved rounded "over $9,000."
- Deploying = commit + push to `main`; there's no build step.

---

*End of WEBSITE_CONTEXT.md — regenerated from a full re-read of the repository; reflects state as of
late November 2026.*
