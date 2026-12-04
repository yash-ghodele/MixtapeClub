# MIXTAPE CLUB® — Consolidated Development Brief (Source of Truth)

**Version:** 1.0  
**Location & Identity:** Chhatrapati Sambhajinagar, Maharashtra · `@mixtapeclub.live` · `mixtapeclub.events@gmail.com` · Founder: Yash Ghodele  
**Hosting:** Cloudflare (Pages / Workers via `@opennextjs/cloudflare` with `nodejs_compat`) — custom domain & Resend DNS optional / deferred post-MVP  
**Brand Mark:** `MIXTAPE CLUB®`  

---

## 1. Mission & Non-Negotiable Principles

Build the digital home of **MIXTAPE CLUB**—an independent live music collective, experience brand, and culture hub—with an **Underground Editorial × Dark Immersive** aesthetic.

1. **Homepage Excellence First:** Real photography from actual MIXTAPE CLUB events, oversized condensed typography, sharp mobile UX, and controlled motion matter more at launch than premature backend features.
2. **Scoped MVP Discipline:** Launch a polished Public Website MVP first; defer Razorpay ticketing, live QR scanning, full Club Pass member cards, and merch to Phases 2–4.
3. **Single-Owner Architecture:** Every backend mutation has one designated owner (Next.js Route Handlers for HTTP APIs/webhooks; Firebase Cloud Functions v2 strictly for scheduled background cleanup).

---

## 2. Locked Creative & Brand Spec — v2.0 "Liner Notes"

> Full spec: [02-DESIGN-SPEC.md](./02-DESIGN-SPEC.md). v2 replaces the v1 "dark + orange" system, which read as a generic template.

- **Concept:** The website is a cassette. The homepage has **Side A (the music)** and **Side B (the people)**, joined by a "Flip" moment. Section labels, components and microcopy use tape vocabulary: leader tape, tracklist, J-card, liner notes, credits, rec, rewind.
- **Six signature motifs (from the emblem):** Six Strings · Soundhole Ring · Lavender Wave · J-Card · Tracklist · Reels. Max three per viewport.
- **Palette (taken from the logo):**
  - Surfaces: Ink `#15191A` · Tape `#1C2124` · Shell `#272D30` · Hairline `#343B3F`
  - Paper surfaces: Cream `#FFF7EE` · Paper `#F9E8D6` (alternate with Ink bands; never two paper bands adjacent)
  - Accents: Gold `#F6C83B` (primary CTA, focus ring, playhead; ≤5% of viewport) · Lavender `#9C99C4` · Indigo `#635E94` (surface only)
  - Rec `#F15B36`: live dot only. **Retired:** `#111111`, `#292929`, `#777777`, orange as an accent, Acid Lime `#D6EF69`.
- **Official Logo Assets (`brand/logo/` → export trimmed `< 30 KB` to `public/logos/`):**
  - The UI palette now derives from the emblem (`#15191A`, `#FFF7EE`, `#9C99C4`, `#635E94`, `#F6C83B`). The emblem is a **hero object** (≥380px) with its six strings extended as CSS lines.
  - Use `logo-mark-dark` on Ink; `logo-mark-light` on Cream/Paper (footer, emails, print); never on Lavender/Indigo; `Transparent.png` for `icon.png` & `apple-icon.png`.
- **Typography (`next/font/google`, 3 families):**
  - Display: `Big Shoulders` 800/900 | Statements & wordmark: `Big Shoulders Stencil` 900 (max two blocks per page) | Body: `Instrument Sans` | Labels/track numbers/buttons: `DM Mono`
  - **Retired:** Anton, Space Grotesk, Inter.
- **Motion & Accessibility:**
  - "Tape physics": scroll-linked Tape Counter, string plucks, reel spins, six-string page wipe. No bounce.
  - `<MotionConfig reducedMotion="user">`; hero video muted + `playsInline` + WebP poster under reduced motion; **the marquee is removed**; Gold focus ring sitewide; WCAG 2.2 AA.

---

## 3. What We Build First (Phase 1 MVP) vs. Defer

### Build in Phase 1 MVP *(Target: 12–17 Days, tightly scoped)*
1. **Two-Sided Homepage (`/`):** Leader Tape + Tape Label Nav (with scroll Tape Counter) · **Side A:** A1 Press Play (hero), A2 Now Playing (J-Card event, or `THE TAPE IS REWINDING.` + **Stay in the Mix Waitlist** fallback), A3 Tracklist (four pillars), A4 The Moments (gallery + keyboard Lightbox) · **The Flip** · **Side B:** B1 Liner Notes (about), B2 Credits (artists; `isOfficialMember` guardrail enforced), B3 Record With Us (community CTA) · J-Card Back footer. *(UI v2 re-skin delivered in Sprint 5.)*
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
| [00-CONSOLIDATED-DEVELOPMENT-BRIEF.md](./00-CONSOLIDATED-DEVELOPMENT-BRIEF.md) | Single developer-ready source of truth (this document) |
| [01-PRD.md](./01-PRD.md) | Product vision, personas, KPIs, and functional requirements |
| [02-DESIGN-SPEC.md](./02-DESIGN-SPEC.md) | **v2 "Liner Notes"** — cassette concept, logo-derived palette, typography, components, motion, page blueprints |
| [03-TECHNICAL-ARCHITECTURE.md](./03-TECHNICAL-ARCHITECTURE.md) | Next.js 16 + Firebase + Resend + Razorpay architecture & ownership boundaries |
| [04-APP-FLOW.md](./04-APP-FLOW.md) | Route inventory, user journeys, admin flows, and edge-case matrix |
| [05-PHASE-IMPLEMENTATION-PLAN.md](./05-PHASE-IMPLEMENTATION-PLAN.md) | Phase 1–4 rollout and Sprint 1–4 MVP execution plan |
| [06-BACKEND-SCHEMA-AND-SECURITY.md](./06-BACKEND-SCHEMA-AND-SECURITY.md) | Firestore schemas, composite indexes, Storage layout, security rules & hardening |
| [07-TESTING-AND-QA-PLAN.md](./07-TESTING-AND-QA-PLAN.md) | Test strategy, Phase 1–3 acceptance criteria, and Lighthouse/WCAG targets |
| [08-DEPLOYMENT-AND-OPERATIONS.md](./08-DEPLOYMENT-AND-OPERATIONS.md) | Environments, env vars, Cloudflare/Firebase setup, backups, DPDPA & incident runbooks |
