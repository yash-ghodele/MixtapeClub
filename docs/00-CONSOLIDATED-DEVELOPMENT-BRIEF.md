# MIXTAPE CLUB — Consolidated Development Brief (Source of Truth)

**Version:** 1.0 (Post-Review Hardened Specification)  
**Proposed Domain:** `mixtapeclub.in` *(pending purchase & DNS verification)*  
**Brand Mark:** `MIXTAPE CLUB` or `MIXTAPE CLUB™` *(reserve `®` until trademark registration is confirmed)*  

---

## 1. Mission & Non-Negotiable Principles

Build the digital home of **MIXTAPE CLUB**—an independent live music collective, experience brand, and culture hub—with an **Underground Editorial × Dark Immersive** aesthetic.

1. **Homepage Excellence First:** Real photography from actual MIXTAPE CLUB events, oversized condensed typography, sharp mobile UX, and controlled motion matter more at launch than premature backend features.
2. **Scoped MVP Discipline:** Launch a polished Public Website MVP first; defer Razorpay ticketing, live QR scanning, full Club Pass member cards, and merch to Phases 2–4.
3. **Single-Owner Architecture:** Every backend mutation has one designated owner (Next.js Route Handlers for HTTP APIs/webhooks; Firebase Cloud Functions v2 strictly for scheduled background cleanup).

---

## 2. Locked Creative & Brand Spec

- **UI Surface Palette (70/20/10 Rule):**
  - Background: `#111111` (Almost Black) / `#171717` (Deep Charcoal)
  - Cards & Inputs: `#292929` | Hairlines: `#2E2E2E`
  - Primary Text: `#F1EEE7` (Warm White) | Secondary: `#777777`
  - Primary Accent: `#F15B36` (Mixtape Orange — CTAs, active indicators, hover accents; use `#111111` dark ink on `#F15B36` button fills)
  - Optional Secondary Accent: `#D6EF69` (Acid Lime — sparse interactive highlights)
- **Official Logo Assets (`brand/logo/` → export trimmed `< 30 KB` to `public/logos/`):**
  - Cassette + guitar soundhole emblem palette (`#15191A`, `#FFF7EE`, `#9C99C4`, `#635E94`, `#F6C83B`, `#1F2937`) stays authentic—never recolor the emblem to `#F15B36`.
  - Use `Dark BG.png` / `Dark BG (2).png` (with `#FFF7EE` outer keyline) on dark UI; `Light BG (2).png` on light emails/print; `Transparent.png` for `icon.png` & `apple-icon.png`.
- **Typography (`next/font/google`):**
  - Hero/Display: `Anton` | Headings: `Space Grotesk` | Body: `Inter` | Labels/Metadata: `DM Mono`
- **Motion & Accessibility:**
  - `<MotionConfig reducedMotion="user">`; hero video muted + `playsInline` + WebP poster fallback when `prefers-reduced-motion: reduce`; marquee pauses on hover and stops on reduced motion; WCAG 2.2 AA target.

---

## 3. What We Build First (Phase 1 MVP) vs. Defer

### Build in Phase 1 MVP *(Target: 12–17 Days, tightly scoped)*
1. **9-Section Homepage (`/`):** Announcement Strip + Sticky Nav, Full-bleed Hero, Marquee, Four Pillars, Upcoming Experiences (with `SOMETHING IS LOADING...` + **Stay in the Mix Waitlist** fallback), About the Collective, Artist Spotlight (`isOfficialMember` guardrail enforced), Culture Gallery Masonry + Keyboard Lightbox, Community CTA + Footer.
2. **Public Pages:**
   - `/experiences` & `/experiences/[slug]` (upcoming + past archive + **Free Event RSVP** via `POST /api/events/rsvp` or optional external ticket URL)
   - `/collective`
   - `/artists` & `/artists/[slug]`
   - `/culture` (Mixtape Archive with `rightsCleared` enforcement & photographer credits)
   - `/get-involved` (Artist Application, **Stay in the Mix Waitlist**, Brand/Venue Partnerships, Contact)
   - `/privacy-policy`, `/terms`, `/unsubscribe` (separate unchecked-by-default Email & WhatsApp marketing opt-ins, `consentTimestamp`, `policyVersion`)
3. **Protected Admin CMS (`/admin`):**
   - Firebase Auth + Custom Claims RBAC (`admin`, `editor`)
   - Overview & Event RSVP Analytics (`/admin`)
   - Events CRUD + RSVP attendee list & CSV export (`/admin/events`)
   - Artists CRUD (`/admin/artists`), Applications review (`/admin/applications`), Gallery + Rights metadata (`/admin/gallery`), Partnerships (`/admin/partnerships`), Settings & immutable `audit_logs` (`/admin/settings`)
   - On-demand ISR revalidation (`/api/revalidate`)
4. **Hardening & Launch:** Cloudflare Turnstile, IP rate limiting, Resend confirmation emails, dynamic `sitemap.xml` / `robots.txt` / OG / JSON-LD, GA4, Lighthouse 90+.

### Explicitly Deferred to Phases 2–4
- **Phase 2:** **The Club Pass** (high-entropy pass tokens + email-verified `/club-pass` retrieval, zero PII on public URLs), one-click Artist Promotion, **Behind the Sound** editorial stories (`/culture/[slug]`).
- **Phase 3:** `ticketTiers` sub-collections, Razorpay checkout + single-owner `/api/webhooks/razorpay`, HMAC-signed QR tickets, **Live QR Gate Scanner** (`/admin/checkin`, active connectivity required), scheduled Cloud Function releasing expired `pending` reservations, opt-in WhatsApp Cloud API reminders.
- **Phase 4:** Multi-city filters, Brand Partnership media kit portal, Merch drops, Audio/Session Vault.

---

## 4. Critical Architecture & Schema Guardrails (Must Follow)

1. **Unified Event Status Fields (Everywhere in Code & Rules):**
   - `publicationStatus`: `'draft' | 'published' | 'archived'`
   - `bookingStatus`: `'coming_soon' | 'rsvp_open' | 'tickets_live' | 'sold_out' | 'past'`
2. **Authoritative Capacity Counters:**
   - Free RSVP mode: `events/{id}.rsvpCapacity` and `rsvpCount` are authoritative; `rsvps` uses deterministic key `${eventId}_${sha256(email).slice(0,24)}` to block duplicate RSVPs.
   - Phase 3 Tiered Ticketing: `ticketTiers/{tierId}` (`capacity`, `soldCount`, `reservedCount`) is authoritative; `events/{id}.derivedTotalCapacity` and `derivedTotalIssued` update strictly inside the same Firestore transaction.
3. **Zero Client Writes to Sensitive Collections:**
   - Public browsers never write directly to `rsvps`, `applications`, `members`, `partnerships`, `orders`, `tickets`, or `audit_logs`. All public intake routes through Next.js `/api/*` with Zod + Turnstile + rate limiting + Firebase Admin SDK.
4. **Non-Enumerable Community Flows:**
   - Waitlist / Club Pass signup and retrieval endpoints always return generic confirmation messages and send private links via email—never confirming or denying email existence in HTTP responses.

---

## 5. Complete Documentation Index

| File | Purpose |
| :--- | :--- |
| [00-CONSOLIDATED-DEVELOPMENT-BRIEF.md](file:///d:/Mixtape%20Club/Website/docs/00-CONSOLIDATED-DEVELOPMENT-BRIEF.md) | Single developer-ready source of truth (this document) |
| [01-PRD.md](file:///d:/Mixtape%20Club/Website/docs/01-PRD.md) | Product vision, personas, KPIs, and functional requirements |
| [02-DESIGN-SPEC.md](file:///d:/Mixtape%20Club/Website/docs/02-DESIGN-SPEC.md) | Palette, typography, components, motion, and official logo guidelines |
| [03-TECHNICAL-ARCHITECTURE.md](file:///d:/Mixtape%20Club/Website/docs/03-TECHNICAL-ARCHITECTURE.md) | Next.js 16 + Firebase + Resend + Razorpay architecture & ownership boundaries |
| [04-APP-FLOW.md](file:///d:/Mixtape%20Club/Website/docs/04-APP-FLOW.md) | Route inventory, user journeys, admin flows, and edge-case matrix |
| [05-PHASE-IMPLEMENTATION-PLAN.md](file:///d:/Mixtape%20Club/Website/docs/05-PHASE-IMPLEMENTATION-PLAN.md) | Phase 1–4 rollout and Sprint 1–4 MVP execution plan |
| [06-BACKEND-SCHEMA-AND-SECURITY.md](file:///d:/Mixtape%20Club/Website/docs/06-BACKEND-SCHEMA-AND-SECURITY.md) | Firestore schemas, composite indexes, Storage layout, security rules & hardening |
| [07-TESTING-AND-QA-PLAN.md](file:///d:/Mixtape%20Club/Website/docs/07-TESTING-AND-QA-PLAN.md) | Test strategy, Phase 1–3 acceptance criteria, and Lighthouse/WCAG targets |
| [08-DEPLOYMENT-AND-OPERATIONS.md](file:///d:/Mixtape%20Club/Website/docs/08-DEPLOYMENT-AND-OPERATIONS.md) | Environments, env vars, DNS/Resend/Firebase setup, backups, DPDPA & incident runbooks |
