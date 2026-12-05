# Design System — منصة بحثي (Student & Researcher Suite)

> Adapted from `awesome-design-md` (`apple/DESIGN.md`) for Arabic (`dir="rtl"`) academic workflows across both Student Mobile (`Persuade` + `Operate`) and Researcher Desktop (`Operate`).

## 1. Visual Theme & Atmosphere

Apple-inspired editorial clarity tailored for Iraqi undergraduate graduation research (`dir="rtl"`). High-contrast surfaces pair deep academic dark gallery panels (`#0B0F1A` / `#101524`) with crisp neutral parchment (`#F5F5F7`) and pure white elevated surfaces (`#FFFFFF`). A single Action Blue (`#0071E3` / `#0066CC` light, `#2997FF` dark) drives primary actions and active selection, while Emerald (`#008F6B` / `#00A87E` light, `#34D399` dark) designates verified delivery, confirmed payments, and the flagship free 6-page trial.

- **Student Surface (`student-mobile/`):** Persuade + focused mobile shell where UI chrome recedes so **سوي 6 صفحات من بحثك مجاناً** and **إعداد بحث كامل** lead every viewport.
- **Researcher Workbench (`researcher-desktop/`):** Operate-mode desktop precision. Familiarity, scannable density, fixed typography steps, accessible contrast, and fast 150–200ms state transitions replace decorative choreography.

## 2. Color Palette & Roles

| Role | Light Token | Dark Token | Usage |
|---|---|---|---|
| Canvas Parchment | `#F5F5F7` (`--bg`) | `#0B0E14` (`--bg`) | Page ground & app shell canvas |
| Elevated Surface | `#FFFFFF` (`--surface` / `--card-bg`) | `#141821` (`--surface` / `--card-bg`) | Cards, tables, forms, modals, sidebar |
| Muted Surface | `#EFEFF4` (`--surface-muted` / `--surface-pill`) | `#1B202C` (`--surface-muted` / `--surface-pill`) | Segmented controls, counters, filter pills |
| Soft Surface | `#F9F9FB` (`--surface-soft`) | `#171C26` (`--surface-soft`) | Dropzones, summary wells, QA checklist items |
| Primary Ink | `#1D1D1F` (`--ink`) | `#F5F5F7` (`--ink`) | Display headings, primary body, table titles |
| Secondary Ink | `#515158` (`--ink-2`) | `#C8D0DC` (`--ink-2`) | Descriptions, nav items, labels (≥4.5:1) |
| Muted Ink | `#63636A` (`--ink-3` / `--muted`) | `#94A3B8` (`--ink-3` / `--muted`) | Metadata, table headers, helper captions (≥4.5:1) |
| Hairline Border | `#E5E5EA` / `#D2D2D7` | `rgba(255,255,255,0.10)` / `0.18` | Crisp 1px structure separators |
| Action Blue | `#0071E3` / `#0066CC` | `#2997FF` | Primary CTAs, active nav, focus rings |
| Emerald Semantic | `#008F6B` / `#006B4F` | `#34D399` / `#6EE7B7` | Free 6-page service, confirmed receipts, live sync |
| Gallery Dark Panel | `#0B0F1A`–`#101524` | `#0B0F1A`–`#101524` | Landing hero, Researcher Auth 3D showcase, QR/Delivery panels |
| Alert Red | `#D70015` / `#BD2636` | `#FF6978` | Rejection states, urgent priority, destructive confirm |
| Amber Pending | `#92400E` / `#B45309` | `#FBBF24` | Pending receipts, high priority, warnings |
| Protected Paper | `#FFFFFF` / `#1D1D1F` | `#FFFFFF` / `#1D1D1F` | Watermarked student thesis preview (locked light paper) |

## 3. Typography Rules

- **UI Family:** `'IBM Plex Sans Arabic', 'IBM Plex Sans', 'Segoe UI', sans-serif`
- **Monospace Family:** `'IBM Plex Mono', 'IBM Plex Sans Arabic', ui-monospace, monospace` (strictly for order codes, referral codes, phone numbers, dates; wrapped in `<bdi dir="ltr" translate="no">`)
- **Student Scale:**
  - Landing Display (`h1`): `clamp(30px, 5vw, 52px)`, weight `700`, `line-height: 1.2`, `text-wrap: balance`
  - App Title (`.h1`): `23px–27px`, weight `800`
- **Researcher Operate Scale (Fixed Steps):**
  - Page Title (`.h1`): `24px`, weight `700`, `line-height: 1.25`, `text-wrap: balance`
  - Section Heading (`.h2`): `17px–18px`, weight `700`, `line-height: 1.3`
  - Card / Row Title: `14px`, weight `700`
  - Body / Table Cell: `13.5px–14px`, weight `400`, `line-height: 1.55`
  - Secondary / Metadata (`.sub`): `12.5px`, weight `400`, `line-height: 1.5`
  - Functional floor: **≥11px** everywhere (`11.5px–12px` for badges, table headers, pills)
- **Numerals:** `font-variant-numeric: tabular-nums` on all IQD prices, page counts, sidebar badges, and table metrics.

## 4. Component Stylings

- **Buttons (`.btn`):** Crisp Apple radii (`10px` utility / `999px` pill), `min-height: 36px` desktop utility (`44px` primary/touch CTAs), explicit transitions (`background-color, border-color, color, opacity, transform`), `transform: scale(0.97)` active press micro-interaction, visible `:focus-visible` ring (`2px solid var(--blue)`, `outline-offset: 2px`).
- **Cards & Tables (`.card`, `.orders-card`):** Pure white (`#FFFFFF` light / `#141821` dark) on parchment ground (`#F5F5F7` light / `#0B0E14` dark) with 1px hairline border (`--border`), neutral low-elevation shadow (`0 1px 3px rgba(0,0,0,0.04)`), `content-visibility: auto` on table rows.
- **Procedural 3D Models (`img2threejs` code-only craft):**
  - Student hero (`student-mobile/hero-3d-thesis.js`): Bound thesis volume + 6-page sample fan + mortarboard + swinging gold tassel.
  - Researcher workbench (`researcher-desktop/workbench-3d.js`): Bound academic thesis + 6-page free sample folio + turned fountain pen + brass/emerald verification stamp, with interactive pointer drag, click-to-inspect & Explode/Assemble view toggle, `prefers-reduced-motion` single-frame fallback, and full GPU disposal.
- **Browser Surfaces:** Custom `::selection`, `caret-color`, styled thin scrollbars, explicit `color-scheme`, dynamic `<meta name="theme-color">`, `overscroll-behavior: contain` on modals, explicit `<select>` dark-mode surface colors, `touch-action: manipulation`.

## 5. Layout Principles

- **Student Platform:** Centered fluid landing (`max-width: 1120px`) + mobile-first authenticated shell (`max-width: 430px`).
- **Researcher Platform:**
  - **Auth Gate:** 2-column Apple gallery split (`max-width: 980px`): dark academic 3D workbench showcase + crisp RTL sign-in/activation form card. Collapses cleanly below `920px`.
  - **Authenticated Workbench:** `280px` sticky RTL right sidebar + `56px` sticky frosted topbar (`backdrop-filter: saturate(180%) blur(14px)`) + `max-width: 1240px` fluid workspace canvas. Collapses structurally on tablet/mobile (`<= 860px`).

## 6. Do's and Don'ts

- **Do:** Keep all interactive controls semantic (`<button>`, `<a>`, `<label>`), accessible (`aria-label`, skip link, keyboard modal handling), and URL-synced (`?screen=&folder=&order=`).
- **Do:** Use in-app accessible confirmation dialogs instead of native `window.confirm()` for destructive or financial actions.
- **Don't:** Use decorative blurred background orbs, infinite sheen loops, eyebrow kickers above headings, gradient text, one-sided accent bars on rounded boxes, colored glow shadows, or `transition: all`.
