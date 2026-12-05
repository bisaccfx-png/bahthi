# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS, and vanilla ES Modules (`student-mobile/`) backed by Supabase (`@supabase/supabase-js`), GSAP 3.15 (`gsap-vendor.js` + `motion.js`), PDF.js + PageFlip (`pdf-book.js`), and a lazy procedural Three.js hero model (`hero-3d-thesis.js`). Deployed as static pages (`bahthi-student.pages.dev`).

## Users

Iraqi undergraduate (Bachelor's / رابع بكالوريوس) university students preparing graduation research projects, mostly on mobile phones (390px–430px portrait), who want either a zero-risk free 6-page sample first or a complete graduation research paper prepared end-to-end.

## Product Purpose

Deliver two clear, unmistakable paths for every student:
1. **سوي 6 صفحات من بحثك مجاناً (`free_6pages`)**: Free researcher-prepared 6-page starter (university cover, Quranic verse, dedication, acknowledgement, tailored introduction, and proposed outline) delivered as Word + PDF, once per account.
2. **إعداد بحث كامل (`full` / `quick`)**: Complete 20–35 page graduation research written from scratch by academic specialists, with full protected PageFlip preview before payment, Iraqi local payments (ZainCash, QiCard, MasterCard, AsiaHawala), Word + PDF delivery, and free revisions until supervisor approval.
- Secondary growth loop: 20% IQD referral earnings (`اربح ويّانا`).

## Operating Context

- Primary language: Arabic (`lang="ar" dir="rtl"`), Iraqi Arabic conversational microcopy.
- Dual surface modes: full-width responsive landing page (`landing`) and focused mobile-first app shell (`max-width: 430px`) for authenticated student screens.
- Light and dark theme toggle (`data-theme="light" | "dark"`), persisted in `localStorage`.

## Capabilities and Constraints

- Protected preview must remain non-selectable, watermarked, hidden on print, and shielded on window blur.
- Live `service_offerings`, `pricing_packages`, and `payment_settings` loaded from Supabase (`vgxrafxnbvodklaujsbw`).
