# MIXTAPE CLUB® — Phase Implementation Plan & Sprint Roadmap

**Version:** 1.0  
**Hosting & Contact:** Cloudflare (Pages / Workers via `@opennextjs/cloudflare`) · `@mixtapeclub.live` · `mixtapeclub.events@gmail.com`  
**Strategy:** Ship an exceptional Public Website MVP first, then layer Club Pass, ticketing, and brand expansion incrementally without over-building day one.  

---

## 1. Strategic Rollout Overview

Rather than building ticketing, QR scanning, and full community accounts before day one, MIXTAPE CLUB ships in **four structured product phases**, starting with a **tightly scoped Public Website MVP** targeted at **12–17 days** for a single full-stack developer (assuming curated photography and copy are ready).

| Phase | Milestone Name | Core Objective | Target Outcome |
| :--- | :--- | :--- | :--- |
| **Phase 1** | **Public Website MVP & Core CMS** *(Target: 12–17 Days)* | Establish unmistakable underground editorial identity, showcase authentic event photography, and launch core public site + CMS. | Site live with 9-section Home, Experiences (+ Free RSVP / external links), Collective, Artists, Culture/Gallery, Get Involved (Waitlist + Artist Apps + Partnerships), Legal pages & basic Admin. |
| **Phase 2** | **Community & Editorial Platform** | Upgrade Phase 1 waitlist into an owned community identity and editorial publishing engine. | **The Club Pass** (high-entropy token + email-verified lookup), **Artist Promotion Workflow**, **Behind the Sound**, **Mixtape Archive** filtering, Resend digests. |
| **Phase 3** | **Live Entertainment & Ticketing** | Enable direct online ticket sales via Razorpay without marketplace per-ticket commissions (standard gateway, hosting, DB & email costs apply). | **Ticket Tiers**, **Razorpay Checkout & Webhooks**, **Live QR Tickets & Gate Scanner**, Event Analytics, opt-in WhatsApp updates. |
| **Phase 4** | **Brand & Ecosystem Expansion** | Scale beyond single-city gigs into a full music & lifestyle brand. | Artist collab showcases, Brand Partnership Portal, Merch Drops, Multi-city event filtering. |

---

## 2. Phase 1 Detailed Build Plan (Tightly Scoped MVP Target: 12–17 Days)

*Scope boundary: Defer native Razorpay ticketing, live QR gate scanning, advanced Club Pass cards, merchandise, and multi-city portals until Phases 2–4. Timeline is a target for a tightly scoped MVP assuming brand photos/copy are ready.*

### Sprint 1 — Visual Foundation & Shell *(Completed & Verified)*
**Goal:** Establish design system, routing, typography, and above-the-fold impact.
- [x] Initialize Next.js 16 (App Router) + TypeScript + Tailwind CSS + ESLint.
- [x] Trim & optimize the 5 official brand logo files from `brand/logo/` into `public/logos/` (WebP/PNG) and generate `src/app/icon.png` + `apple-icon.png` from `Transparent.png`.
- [x] Configure Google Fonts (`Anton`, `Space Grotesk`, `Inter`, `DM Mono`) via `next/font/google` and map MIXTAPE CLUB® color tokens (`#111111`, `#171717`, `#292929`, `#F15B36`, `#F1EEE7`, `#D6EF69`).
- [x] Build `AnnouncementStrip`, sticky `Navbar` (scroll compacting), `MobileMenu` fullscreen drawer, and minimal `Footer`.
- [x] Build Homepage Sections 1–4:
  - `Hero` (full-bleed concert photography + dark gradient + staggered headline + dual CTAs + reduced-motion fallback).
  - `Marquee` (accessible continuous ticker).
  - `Pillars` (4 clickable editorial cards with atmospheric photography).

### Sprint 2 — Homepage Narrative & Core Public Pages *(Completed & Verified)*
**Goal:** Complete all 9 homepage sections and core multi-page navigation with real Diwali Jam Night assets and typed CMS/seed adapters.
- [x] Build Homepage Sections 5–9:
  - `UpcomingEvents` + `EventCard` (plus graceful `SOMETHING IS LOADING...` empty state).
  - `About` (two-column editorial story with real Diwali Jam Night jam-circle photography).
  - `ArtistSpotlight` + `ArtistCard` (respecting `isOfficialMember` badge constraint).
  - `Gallery` masonry preview + accessible keyboard & touch-swipe `LightboxModal`.
  - `CommunityCTA` with direct action paths.
- [x] Build secondary public pages with clean typed Firestore/seed adapters:
  - `/experiences` & `/experiences/[slug]` (with `RsvpForm` & real Diwali Jam Night recap)
  - `/collective`
  - `/artists` & `/artists/[slug]`
  - `/culture` (Mixtape Archive gallery with real Diwali Jam Night photos)
  - `/get-involved` (Artist Application, Stay in the Mix Waitlist, Partnerships, Contact — with separate Email/WhatsApp consents)
  - `/privacy-policy`, `/terms`, and `/unsubscribe`

### Sprint 3 — Firebase Backend, Forms & Core Admin CMS *(Completed & Verified)*
**Goal:** Replace static seed data with live Firestore/Storage adapters and protect `/admin`.
- [x] Configure Firebase (`client.ts`, `admin.ts`, `firestore-public.ts`) and `.env.example` + `scripts/set-admin-claim.mjs`.
- [x] Author `firestore.rules`, `storage.rules`, and `firestore.indexes.json`.
- [x] Implement `/api/events/rsvp` (free-event RSVP + dedupe + capacity check + Resend email) and `/api/forms/*` (`artist-application`, `waitlist`, `partnership`, `unsubscribe`) with Zod + Cloudflare Turnstile + IP rate limiting + Resend confirmation emails.
- [x] Build `/admin/login` and RBAC `AuthGuard` (`admin` / `editor` custom claims) + `/api/admin/*` routes writing `audit_logs`.
- [x] Build Admin modules:
  - `/admin` (Overview stats & RSVP analytics)
  - `/admin/events` (Create/edit/publish events, poster upload, RSVP attendee list & CSV export)
  - `/admin/artists` (Manage profiles & spotlight flags)
  - `/admin/applications` (Review submissions & one-click promote to draft artist)
  - `/admin/gallery` (Upload photos + photographer credit & usage-rights metadata)
  - `/admin/settings` (Hero media, announcement strip, partnerships CRM & audit logs viewer)
- [x] Wire `/api/revalidate` for instant ISR updates after admin saves.

### Sprint 4 — QA, Optimization & Launch *(Completed in Code · Ready for Env Provisioning)*
**Goal:** Production hardening, SEO, analytics, and Cloudflare deployment readiness.
- [x] Performance & media optimization: WebP assets (`public/logos/`, `public/images/`, `public/images/diwali-jam/`), `next/image` AVIF/WebP config, `0` ESLint/TypeScript/build errors.
- [x] Accessibility hardening: Skip-to-main-content link, Lightbox keyboard + touch-swipe nav, Mobile Menu focus/Escape handling, `prefers-reduced-motion` verification.
- [x] SEO setup: `metadataBase`, `generateMetadata`, Open Graph images, JSON-LD (`Organization`, `MusicEvent`), dynamic `sitemap.xml`, `robots.txt`.
- [x] Configure Google Analytics 4 (`GA4`) conversion events (`GoogleAnalytics.tsx` + `gtag.ts`).
- [ ] Add `@opennextjs/cloudflare` + `wrangler.jsonc` (`nodejs_compat`), provision `.env.local` / Cloudflare Secrets (Firebase, Resend, Turnstile, GA4), deploy `firestore.rules` & `storage.rules`, and run live smoke checks from [07-TESTING-AND-QA-PLAN.md](./07-TESTING-AND-QA-PLAN.md).

---

## 3. Phase 2 — Community & Editorial Platform (Post-Launch: Weeks 3–4)

| Workstream | Deliverables |
| :--- | :--- |
| **The Club Pass** | Upgrade Phase 1 waitlist into high-entropy Club Pass tokens (`passToken` / `passHash`), email-verified retrieval (`/club-pass`), zero PII on public URLs, Resend pass links with unsubscribe controls. |
| **Artist Promotion Workflow** | One-click `"Promote to Draft Artist"` inside `/admin/applications`; genre filtering & search on `/artists`. |
| **The Mixtape Archive** | Event-linked photo/video filtering on `/culture`, automatic transition of past events (`bookingStatus: 'past'`) on `/experiences/[slug]` into full event recaps. |
| **Behind the Sound** | Editorial CMS editor in `/admin/gallery` (or `/admin/stories`) + `/culture/[slug]` long-form article & interview reader with embedded playlists. |
| **Admin Community CRM** | `/admin/community` member directory, city/genre/consent filters, CSV export, and `/admin/partnerships` lead status tracking. |

---

## 4. Phase 3 — Entertainment & Ticketing Platform (Weeks 5–8)

| Workstream | Deliverables |
| :--- | :--- |
| **Ticket Tiers & Inventory** | Sub-collection `events/{id}/ticketTiers` (Early Bird, General, VIP, Group) as single source of truth; derived event totals; Firebase Cloud Function scheduled job releasing expired `pending` reservations. |
| **Razorpay Integration** | Single-owner Next.js API routes: `/api/tickets/create-order`, Razorpay Checkout modal, `/api/tickets/verify-payment`, and authoritative `/api/webhooks/razorpay` (standard gateway, hosting, DB & email costs apply). |
| **QR Ticket Issuance** | HMAC-signed QR payloads generated upon payment capture; stored in `tickets` collection; delivered via Resend email and viewable post-checkout. |
| **Live Gate Check-In App** | Mobile-friendly `/admin/checkin` camera QR scanner + manual attendee search + atomic live Firestore duplicate-scan prevention (`scanner` role; active connectivity required). |
| **Event Analytics & WhatsApp** | Real-time revenue, tier sell-through, attendance %, and check-in velocity charts in `/admin`; opt-in WhatsApp Cloud API event reminders. |

---

## 5. Phase 4 — Brand & Ecosystem Expansion (Quarter 2+)

| Workstream | Deliverables |
| :--- | :--- |
| **Multi-City Support** | City selector/filter across `/experiences`, `/artists`, and Club Pass segmentation (`Mumbai`, `Pune`, `Bengaluru`, `Delhi`, etc.). |
| **Brand Partnership Portal** | Dedicated sponsor deck/case-study metrics view and downloadable media kit on `/get-involved`. |
| **Merchandise Drops** | Limited-run capsule drops (acid-lime `#D6EF69` highlighted campaigns) leveraging existing Razorpay order pipeline. |
| **Audio / Session Vault** | Embedded live session audio/video exclusives unlocked for verified Club Pass holders. |

---

## 6. Dependencies & Pre-Build Checklist

Before starting Sprint 1, lock these three items:
1. **Domain & Email (Optional / Deferred):** Custom domain purchase and Resend custom DNS setup are deferred for Phase 1; deploy directly on Cloudflare (`*.pages.dev` / `*.workers.dev`) with Resend default onboarding sender or optional verified domain later.
2. **Legal & Brand Mark:** Use `MIXTAPE CLUB®` consistently across UI/copy; maintain Privacy Policy & Terms aligned with applicable Indian data protection requirements (DPDPA).
3. **Real Media Kit:** Real Diwali Jamming Night assets (`public/images/diwali-jam/`) are integrated; add future event photos anytime via `/admin/gallery`.
4. **Accounts Provisioned:** Firebase project, Cloudflare account (Pages/Workers + Turnstile), Resend API key *(Razorpay + Firebase Blaze plan can wait until Phase 3)*.
