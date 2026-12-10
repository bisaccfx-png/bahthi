# Design System — منصة بحثي (Student Platform)

> Adapted from `awesome-design-md` (`apple/DESIGN.md`) for Arabic (`dir="rtl"`) mobile-first academic workflows.

## 1. Visual Theme & Atmosphere

Apple-inspired editorial clarity tailored for Iraqi undergraduate graduation research (`dir="rtl"`). High-contrast gallery surfaces alternate between deep academic dark canvases (`#0A0D16` / `#10131F`) and crisp neutral parchment (`#F5F5F7` / `#FFFFFF`), with a single Action Blue (`#0071E3` / `#0066CC`) for primary full-research actions and Emerald (`#00A87E` / `#00C896`) for the flagship free 6-page trial and verified delivery states. UI chrome recedes so the student's two primary decisions—**سوي 6 صفحات من بحثك مجاناً** and **إعداد بحث كامل**—lead every viewport without distraction.

## 2. Color Palette & Roles

| Role | Light Token | Dark Token | Usage |
|---|---|---|---|
| Canvas Parchment | `#F5F5F7` (`--bg`) | `#0B0E14` (`--bg`) | App shell & landing ground |
| Elevated Surface | `#FFFFFF` (`--surface`) | `#141821` (`--surface`) | Cards, forms, modals |
| Muted Surface | `#EFEFF4` (`--surface-muted`) | `#1B202C` (`--surface-muted`) | Segmented controls, secondary wells |
| Soft Surface | `#F9F9FB` (`--surface-soft`) | `#171C26` (`--surface-soft`) | Dropzones, summary callouts |
| Primary Ink | `#1D1D1F` (`--ink`) | `#F5F5F7` (`--ink`) | Display headings, primary body |
| Secondary Ink | `#515158` (`--ink-2`) | `#C8D0DC` (`--ink-2`) | Descriptions, subtitles (≥4.5:1) |
| Muted Ink | `#63636A` (`--ink-3`) | `#94A3B8` (`--ink-3`) | Metadata, inactive tab labels (≥4.5:1) |
| Hairline Border | `#E5E5EA` / `#D2D2D7` | `rgba(255,255,255,0.10)` / `0.18` | Crisp 1px structure separators |
| Action Blue | `#0071E3` / `#0066CC` | `#2997FF` (`--blue-ink`) | Full-research CTAs, active tabs, focus rings |
| Free Trial Emerald | `#00A87E` / `#006B4F` | `#00C896` / `#6EE7B7` | Free 6-page trial CTAs, unlocked states, IQD highlights |
| Gallery Dark Hero | `#0B0F1A`–`#101524` | `#0B0F1A`–`#101524` | Landing hero & footer ground |
| Alert Red | `#D92638` (`--red`) | `#F87171` (`--red-ink`) | Notification dots, rejection states |
| Amber Pending | `#92400E` (`--amber-ink`) | `#FCD34D` (`--amber-ink`) | Pending receipt review |
| Protected Paper | `#FFFFFF` / `#1D1D1F` | `#FFFFFF` / `#1D1D1F` | Watermarked thesis preview (locked light paper) |

## 3. Typography Rules

- **UI Family:** `'IBM Plex Sans Arabic', 'IBM Plex Sans', 'Segoe UI', sans-serif`
- **Monospace Family:** `'IBM Plex Mono', 'IBM Plex Sans Arabic', ui-monospace, monospace` (strictly for order codes, referral codes, phone numbers, dates; always wrapped in `<bdi>` / `direction: ltr`)
- **Scale:**
  - Landing Display (`h1`): `clamp(30px, 5vw, 52px)`, weight `700`, `line-height: 1.2`, `text-wrap: balance`
  - Screen Title (`.h1`): `23px–27px`, weight `800`, `line-height: 1.24`
  - Section Heading (`.h2`): `21px` (app) / `clamp(23px, 3vw, 34px)` (landing), weight `800`
  - Card Title (`.h3`): `16px–18px`, weight `700`
  - Body: `14px`, `line-height: 1.62`
  - Secondary (`.sub`): `13.5px`, `line-height: 1.65`
  - Functional floor: **≥11px** everywhere
- **Numerals:** `font-variant-numeric: tabular-nums` on all IQD prices, page counts, and counters.

## 4. Component Stylings

- **Primary service actions:** Keep both offers visible in the hero. Use Emerald for **سوي 6 صفحات من بحثك مجاناً** and Action Blue for **اطلب إعداد بحث كامل**. The public sample, process, packages, and FAQ follow.
- **Buttons (`.btn`, `.pill-btn`):** `min-height: 44px`, explicit transitions (`background-color, border-color, color, opacity, transform`), visible `:focus-visible` ring (`2px solid var(--blue)`).
- **Procedural 3D Hero Showcase (`hero-3d-thesis.js`):** Code-only Three.js procedural graduation thesis volume + beveled mortarboard + swinging gold tassel (`ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry`, `CanvasTexture` paper/linen bump maps), pointer-interactive with `prefers-reduced-motion` single-frame fallback.
- **Browser Surfaces:** Custom `::selection`, styled scrollbars, explicit `color-scheme`, dynamic `<meta name="theme-color">`, `overscroll-behavior: contain` on modals, `touch-action: manipulation`.

## 5. Layout Principles

- Landing page: fluid centered container (`max-width: 1120px`, `--landing-edge`), 2-column hero (copy + dual CTAs on the right in RTL, procedural 3D academic showcase on the left). The sample presents the cover, introduction, and outline in three desktop columns that stack on mobile.
- Authenticated shell: `max-width: 430px` centered on desktop, full-bleed on phones (`<=460px`), safe-area bottom inset clearing the fixed bottom tab bar.

## Workflow feedback

- **Student files:** File pickers remain keyboard-focusable with a visible outline on the upload area. Show the selected filename next to the control and announce receipt upload and submission as separate states.
- **Review and export:** Show price and delivery date before the student submits. Keep the Word and PDF export controls disabled while one export is running, then restore both controls on completion or failure.
- **Researcher queue:** Show delivery dates with text labels for today and overdue. The deadline filter groups open orders due within three Baghdad calendar days or earlier, ordered by date. Keep the receipt review shortcut alongside the deadline filter.

## 6. Do's and Don'ts

- **Do:** Keep the customer's path focused on **سوي 6 صفحات من بحثك مجاناً** and **إعداد بحث كامل** across Landing and Home.
- **Do:** Use semantic `<button>` and `<a>` elements with explicit `width`/`height` on all `<img>` tags and `aria-label` on icon-only buttons.
- **Don't:** Use decorative blurred background orbs, infinite sheen loops, eyebrow kickers above headings, gradient text, or `transition: all`.
