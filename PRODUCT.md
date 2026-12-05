# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Two static HTML, CSS, and vanilla ES Module web applications sharing one Supabase backend (`vgxrafxnbvodklaujsbw`, Realtime + Auth + Storage + PostgreSQL RLS):
1. **Student Platform (`student-mobile/` → `bahthi-student.pages.dev`)**: Static HTML/CSS/ESM, GSAP 3.15 (`gsap-vendor.js` + `motion.js`), PDF.js + PageFlip (`pdf-book.js`), and a lazy procedural Three.js hero model (`hero-3d-thesis.js`).
2. **Researcher Platform (`researcher-desktop/` → `bahthi-researcher.pages.dev`)**: Desktop-first Arabic RTL workbench with compiled React 19 + Kokonut UI productivity tools (`tools/researcher-kokonut/` → `researcher-tools.js` + `researcher-tools.css`), DOCX-to-PDF preview generator (`word-preview.js`), and a lazy procedural Three.js interactive workbench showcase (`workbench-3d.js`).

## Users

1. **Students (`student-mobile/`)**: Iraqi undergraduate (Bachelor's / رابع بكالوريوس) university students preparing graduation research projects, mostly on mobile phones (390px–430px portrait), seeking either a free 6-page sample first or a full graduation research paper.
2. **Academic Researchers & Operations Staff (`researcher-desktop/`)**: Iraqi academic researchers and platform coordinators working on desktop/laptop screens (1024px–1440px+) who triage orders, maintain internal QA checklists & priorities, upload dual Word + PDF deliverables, verify local payment receipts & QR settings, process 20% referral payouts, resolve revisions, and manage live student service offerings & pricing packages.

## Product Purpose

Deliver a reliable end-to-end academic research pipeline across both surfaces:
1. **سوي 6 صفحات من بحثك مجاناً (`free_6pages`)**: Free researcher-prepared 6-page starter (university cover, Quranic verse, dedication, acknowledgement, tailored introduction, and proposed outline) delivered as Word + PDF, once per account.
2. **إعداد بحث كامل (`full` / `quick`)**: Complete 20–45 page graduation research written from scratch by academic specialists, with full protected PageFlip preview before payment, Iraqi local payments (ZainCash, QiCard, MasterCard, AsiaHawala), Word + PDF delivery, and free revisions until supervisor approval.
3. **Researcher Workbench (`researcher-desktop/`)**: Operate-mode command center covering Orders triage & soft trash, Order Detail with private staff QA checklist/priority/notes (`researcher_order_meta`) + dual Word/PDF upload, Payment receipts & QR management, 20% Partner referral payouts, Follow-ups/Revisions, and Live Catalog management (`service_offerings` & `pricing_packages`).

## Operating Context

- Primary language: Arabic (`lang="ar" dir="rtl"`), Iraqi Arabic conversational microcopy.
- Dual surface modes:
  - Student landing (`Persuade`) + authenticated mobile shell (`max-width: 430px`, `Operate`).
  - Researcher Auth Gate (`Persuade` / gallery showcase) + authenticated desktop workbench (`280px` sticky RTL sidebar + fluid main canvas, `Operate`).
- Light and dark theme toggle (`data-theme="light" | "dark"`), persisted in `localStorage`.

## Capabilities and Constraints

- Protected student preview must remain non-selectable, watermarked, hidden on print, and shielded on window blur.
- Researcher-only metadata (`researcher_order_meta`, `researcher_order_trash`) must remain strictly inaccessible to student accounts via Postgres RLS (`private.is_staff()`).
- Live `service_offerings`, `pricing_packages`, `payment_settings`, `research_orders`, `payment_receipts`, `followups_and_revisions`, and `researcher_order_meta` synchronize in real time via Supabase (`vgxrafxnbvodklaujsbw`).
