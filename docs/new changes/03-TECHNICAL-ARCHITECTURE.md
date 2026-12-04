# MIXTAPE CLUB® — Technical Requirements Document (TRD) & System Architecture

**Version:** 1.0  
**Target Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS + Firebase + Razorpay + Resend  
**Hosting:** Cloudflare (Pages / Workers via `@opennextjs/cloudflare` with `nodejs_compat`) — custom domain & Resend DNS optional / deferred post-MVP  

---

## 1. Architecture Overview

MIXTAPE CLUB uses a **hybrid SSR/ISR frontend + serverless Firebase backend** architecture. Public pages are server-rendered or statically regenerated for sub-second First Contentful Paint and full SEO indexing. Sensitive operations have **strict single-owner execution boundaries** so business logic is never duplicated across Next.js and Firebase Cloud Functions:

| Operation Category | Designated Owner | Mechanism |
| :--- | :--- | :--- |
| **Public Form Intake & RSVPs** | **Next.js Route Handlers** | `/api/forms/*`, `/api/events/rsvp` via Firebase Admin SDK |
| **Admin Mutations & Revalidation** | **Next.js Route Handlers** | `/api/admin/*`, `/api/revalidate` (verified Firebase ID token + RBAC claim + Audit Log) |
| **Ticketing & Razorpay Webhook** *(Phase 3)* | **Next.js Route Handlers** | `/api/tickets/*`, `/api/webhooks/razorpay` (single authoritative payment handler) |
| **Transactional Emails** | **Resend SDK** | Invoked server-side directly from the owning Next.js Route Handler (or scheduled Function) |
| **Scheduled Cleanup & Cron Jobs** | **Firebase Cloud Functions (v2)** | Scheduled expiration of abandoned `pending` orders (`>15 min`), periodic digest/cleanup jobs |

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser / Mobile)                        │
│  Next.js 16 App Router (React 19, TypeScript, Tailwind CSS)             │
│  Motion: Framer Motion + selective GSAP | Icons: Lucide | Analytics: GA4│
└───────────────┬───────────────────────────────────┬─────────────────────┘
                │ Public SSR/ISR Reads              │ Authenticated / Signed APIs
                ▼                                   ▼
┌───────────────────────────────┐   ┌─────────────────────────────────────┐
│   Cloudflare + OpenNext Node  │   │   Firebase Platform                 │
│   - SSR / ISR Public Pages    │   │   - Firebase Auth (Admin / Staff)   │
│   - OG Image & Sitemap Gen    │   │   - Cloud Firestore (Primary DB)    │
│   - API Routes (Form intake,  │◄──┤   - Firebase Storage (Media/Posters)│
│     Order Init, Revalidation) │   │   - Cloud Functions (Scheduled CRON)│
└───────────────┬───────────────┘   └──────────────┬──────────────────────┘
                │                                  │
                ▼                                  ▼
┌───────────────────────────────┐   ┌─────────────────────────────────────┐
│   External Integrations       │   │   Transactional Services            │
│   - Razorpay (Checkout + WH)  │   │   - Resend (Emails + QR Tickets)    │
│   - Cloudflare Turnstile      │   │   - WhatsApp Cloud API / Deep Links │
│     (Form Bot Protection)     │   │   - Google Analytics 4              │
└───────────────────────────────┘   └─────────────────────────────────────┘
```

---

## 2. Technology Stack & Justification

| Layer | Technology | Role & Technical Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16 (App Router)** | Server Components, `generateMetadata`, ISR on-demand revalidation, API Route Handlers, image optimization. |
| **Language** | **TypeScript (strict mode)** | End-to-end type safety across Firestore DTOs, form schemas (Zod), and payment payloads. |
| **Styling** | **Tailwind CSS v4** | Zero-runtime CSS utilities mapped to the v2 "Liner Notes" `@theme` tokens (`ink #15191A`, `cream #FFF7EE`, `paper #F9E8D6`, `gold #F6C83B`, `lavender #9C99C4`, `indigo #635E94`). See Design Spec §11. |
| **Fonts** | **`next/font/google`** | `Big Shoulders`, `Big Shoulders Stencil`, `Instrument Sans`, `DM Mono` (Anton / Space Grotesk / Inter removed in v2). |
| **Animations** | **Framer Motion + CSS (GSAP optional)** | Framer Motion `useScroll` for the Tape Counter, string plucks, reel spins, the Flip wave morph and the six-string page wipe. GSAP is not required for v2; add it only if scroll choreography grows. |
| **Validation** | **Zod + React Hook Form** | Shared client/server schema validation for artist applications, Club Pass, partnerships, and admin forms. |
| **Icons** | **Lucide React** | Lightweight, tree-shakable stroke icons matching sharp editorial geometry. |
| **Auth** | **Firebase Authentication** | Email/Password + Google Sign-In for `/admin` and gate staff, backed by Custom Claims RBAC. |
| **Database** | **Cloud Firestore** | Real-time updates for gate check-in & ticket counts; flexible document schema for events, artists, and archive items. |
| **Media Storage** | **Firebase Storage** | Organized bucket paths for posters, gallery media, artist portraits, and generated QR/ephemera assets with CDN caching. |
| **Serverless Cron Jobs** | **Firebase Cloud Functions (v2)** | Scheduled cleanup of expired pending ticket reservations and async scheduled tasks only (not duplicating HTTP APIs). |
| **Payments** | **Razorpay** | Native Indian UPI, cards, wallets, netbanking; server-side order creation & HMAC-SHA256 webhook verification. |
| **Email** | **Resend** | High-deliverability transactional emails (Club Pass welcome, ticket QR delivery, artist app confirmation, admin alerts). |
| **Bot Protection** | **Cloudflare Turnstile** | Invisible/low-friction spam defense on public `/get-involved` forms without UX degradation. |
| **Hosting & Edge CDN** | **Cloudflare (Pages / Workers + `@opennextjs/cloudflare`)** | Global edge caching, preview deployments per PR, and `nodejs_compat` support for Next.js 16 SSR/ISR and `firebase-admin` API routes (recommended by Cloudflare over legacy Edge-only `next-on-pages`). |

---

## 3. Repository & Directory Structure

```text
mixtape-club/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── layout.tsx               # Public shell (AnnouncementStrip, Navbar, Footer)
│   │   │   ├── page.tsx                 # Homepage (two-sided tape: Side A / Flip / Side B)
│   │   │   ├── experiences/
│   │   │   │   ├── page.tsx             # Upcoming & Past events listing
│   │   │   │   └── [slug]/page.tsx      # Event detail, RSVP / Razorpay checkout, recap
│   │   │   ├── collective/page.tsx      # Brand story, vision, 4 pillars, core team
│   │   │   ├── artists/
│   │   │   │   ├── page.tsx             # Artist directory
│   │   │   │   └── [slug]/page.tsx      # Artist profile, media, past/upcoming events
│   │   │   ├── culture/page.tsx         # Mixtape Archive gallery + Behind the Sound stories
│   │   │   ├── culture/[slug]/page.tsx  # Behind the Sound editorial article detail
│   │   │   ├── get-involved/page.tsx    # Artist apps, Waitlist/Club Pass, Partnerships, Contact
│   │   │   ├── privacy-policy/page.tsx  # DPDPA-aligned Privacy Policy
│   │   │   ├── terms/page.tsx           # Terms & Conditions
│   │   │   ├── unsubscribe/page.tsx     # Email/WhatsApp opt-out handler
│   │   │   └── club-pass/page.tsx       # Phase 2 verified Club Pass viewer (token/email gated)
│   │   │
│   │   ├── admin/
│   │   │   ├── layout.tsx               # Protected admin shell + AuthGuard
│   │   │   ├── login/page.tsx           # Admin login
│   │   │   ├── page.tsx                 # KPI & Event Analytics overview
│   │   │   ├── events/page.tsx          # CRUD events, RSVP lists & ticket tiers
│   │   │   ├── artists/page.tsx         # CRUD artists & collective flags
│   │   │   ├── applications/page.tsx    # Review & promote artist applications
│   │   │   ├── community/page.tsx       # Waitlist / Club Pass members & export
│   │   │   ├── gallery/page.tsx         # Upload gallery media, rights metadata & stories
│   │   │   ├── partnerships/page.tsx    # Brand/venue enquiries CRM
│   │   │   ├── checkin/page.tsx         # Phase 3 Live QR Gate Scanner
│   │   │   └── settings/page.tsx        # Hero config, announcement strip, audit logs & roles
│   │   │
│   │   ├── api/
│   │   │   ├── health/route.ts
│   │   │   ├── revalidate/route.ts      # On-demand ISR cache invalidation from admin
│   │   │   ├── events/
│   │   │   │   └── rsvp/route.ts        # Free-event RSVP intake + dedupe + Resend email
│   │   │   ├── forms/
│   │   │   │   ├── artist-application/route.ts
│   │   │   │   ├── waitlist/route.ts    # Phase 1 Stay in the Mix waitlist
│   │   │   │   ├── club-pass/route.ts   # Phase 2 Club Pass & magic-link retrieval
│   │   │   │   ├── partnership/route.ts
│   │   │   │   └── unsubscribe/route.ts
│   │   │   ├── admin/                   # Server-side admin mutations + audit_logs writer
│   │   │   ├── tickets/
│   │   │   │   ├── create-order/route.ts
│   │   │   │   ├── verify-payment/route.ts
│   │   │   │   └── checkin/route.ts
│   │   │   └── webhooks/
│   │   │       └── razorpay/route.ts    # Single authoritative HMAC-verified payment webhook
│   │   │
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── globals.css
│   │   └── layout.tsx                   # Root fonts, GA4, MotionConfig, Metadata
│   │
│   ├── components/
│   │   ├── layout/                      # LeaderTape, TapeLabelNav, TapeCounter, TracklistMenu, JCardBackFooter, StringsTransition
│   │   ├── home/                        # PressPlay, NowPlaying, Tracklist, Moments, TheFlip, LinerNotes, Credits, RecordWithUs
│   │   ├── motifs/                      # SixStrings, SoundholeRing, LavenderWave, Reels, TrackRow (shared v2 motifs)
│   │   ├── experiences/                 # JCard, TapeShelf, EventFilters, TicketSelector, EventRecap, RewindingEmptyState
│   │   ├── artists/                     # ArtistCard, ArtistGrid, ArtistEmbeds
│   │   ├── culture/                     # MasonryGallery, LightboxModal, StoryCard
│   │   ├── forms/                       # ArtistAppForm, ClubPassForm, PartnershipForm, ContactForm
│   │   ├── admin/                       # AdminSidebar, DataTable, MediaUploader, QRScanner
│   │   └── ui/                          # Button, Badge, Modal, Input, Skeleton
│   │
│   ├── lib/
│   │   ├── analytics/gtag.ts            # GA4 event taxonomy helper
│   │   ├── data/seed.ts                 # Curated fallback data (Diwali Jam Night + artists + gallery)
│   │   ├── site-config.ts               # Brand, nav, pillar, and @mixtapeclub.live social config
│   │   ├── firebase/
│   │   │   ├── client.ts                # Firebase Web SDK singleton
│   │   │   ├── admin.ts                 # Firebase Admin SDK (server-only)
│   │   │   ├── firestore-public.ts      # Cached server queries for SSR/ISR
│   │   │   └── storage.ts               # Signed/direct upload helpers
│   │   ├── payments/razorpay.ts         # Order creation & signature verification
│   │   ├── email/resend.ts              # Transactional email templates
│   │   ├── security/
│   │   │   ├── turnstile.ts             # Cloudflare Turnstile verification
│   │   │   ├── rate-limit.ts            # IP/route rate limiting
│   │   │   └── qr-token.ts              # HMAC-SHA256 signed QR payload helpers
│   │   ├── validations/                 # Zod schemas shared between UI & API
│   │   └── utils.ts
│   │
│   └── types/                           # TypeScript domain interfaces
│
├── brand/logo/                          # Raw high-res source logos (Dark BG, Light BG, Transparent)
├── docs/                                # Product, Design, TRD, Flows, Plan, Backend & Security docs
├── reference/                           # Original concept notes & saved HTML reference
├── public/
│   ├── images/
│   │   ├── hero-concert.webp
│   │   ├── pillar-01.webp .. pillar-04.webp
│   │   ├── artist-01.webp .. artist-03.webp
│   │   └── diwali-jam/                  # Optimized real Diwali Jam Night photos & posters
│   └── logos/
│       ├── logo-mark-dark.webp          # Trimmed from brand/logo/Dark BG.png
│       ├── logo-lockup-dark.webp        # Trimmed from brand/logo/Dark BG (2).png
│       ├── logo-mark-light.webp         # Trimmed from brand/logo/Light BG.png
│       ├── logo-lockup-light.webp       # Trimmed from brand/logo/Light BG (2).png
│       └── logo-transparent.png         # Trimmed from brand/logo/Transparent.png
├── functions/                           # Optional Firebase Cloud Functions v2 (scheduled tasks, async triggers)
├── firestore.rules
├── firestore.indexes.json
├── storage.rules
└── next.config.ts
```

---

## 4. Technical Requirements & Architecture Decisions

### 4.1 Rendering & Caching Strategy (Next.js 16)
- **Public Read Pages (`/`, `/experiences`, `/artists`, `/culture`, `/collective`):**
  - Rendered as **Server Components** using `firebase-admin` on the server with Next.js `unstable_cache` / `revalidate = 300` (5 minutes) plus **on-demand `revalidateTag()` / `revalidatePath()`** triggered whenever an admin publishes or edits an Event, Artist, Gallery item, Story, or Site Setting.
  - Benefits: Zero Firebase client SDK overhead for anonymous visitors, zero exposed Firestore read queries on public initial load, instant TTFB, and complete HTML for SEO crawlers.
- **Interactive Client Islands:**
  - Lightbox gallery, filter tabs, mobile menu, Turnstile forms, Razorpay checkout modal, and `/admin/*` workspace are Client Components (`'use client'`).
- **Admin Routes (`/admin/*`):**
  - Force dynamic rendering (`export const dynamic = 'force-dynamic'`), `robots: { index: false, follow: false }`, authenticated via Firebase Auth ID token + session cookie or bearer token verified server-side on API calls.

### 4.2 Media Pipeline & Optimization
- **Next.js `<Image>`** configured with `formats: ['image/avif', 'image/webp']` and `remotePatterns` restricted exclusively to `firebasestorage.googleapis.com` and `storage.googleapis.com` for the project bucket.
- **Client-side Pre-Compression (Admin Upload):** Before uploading posters or gallery photos to Firebase Storage, the admin `MediaUploader` component generates optimized WebP variants (or validates max size <= 5 MB) and extracts dimensions (`width`, `height`, `aspectRatio`) so the masonry grid avoids Cumulative Layout Shift (CLS).
- **Video Handling:** Hero background video (`MP4`/`WebM`, muted, `playsInline`, `loop`) must include a WebP poster frame and automatically swap to the static poster image on `prefers-reduced-motion: reduce` or Save-Data (`navigator.connection?.saveData`).

### 4.3 Payment & Ticketing Architecture (Phase 3)
1. **Atomic Inventory Reservation (Single Source of Truth):**
   - `events/{id}/ticketTiers/{tierId}` (`capacity`, `soldCount`, `reservedCount`) is the authoritative inventory source; `events/{id}.totalCapacity` and `totalIssued` are derived aggregates updated strictly inside the same Firestore transaction so totals never drift.
   - When a user clicks Checkout, `/api/tickets/create-order` validates `publicationStatus === 'published'` and `bookingStatus === 'tickets_live'`, checks remaining tier capacity inside a Firestore transaction, reserves a temporary `pending` order (`expiresAt = now + 15 min`), and creates a Razorpay Order (`amount` computed server-side in paise—never trusted from client!).
   - A scheduled Firebase Cloud Function runs every 5 minutes to release expired `pending` reservations back to `reservedCount`.
2. **Dual Verification (Redirect + Webhook):**
   - Immediate UX feedback via `/api/tickets/verify-payment` checking `HMAC-SHA256(razorpay_order_id + "|" + razorpay_payment_id, RAZORPAY_KEY_SECRET)`.
   - Source-of-truth reconciliation via `/api/webhooks/razorpay` (`payment.captured` / `order.paid`) verifying `X-Razorpay-Signature` with raw request body, idempotently marking the order `paid`, moving `reservedCount -> soldCount` atomically, issuing signed QR tickets, and sending the Resend confirmation email.
3. **Live QR Verification (Requires Connectivity):**
   - Ticket QR encodes a compact signed token: `{ ticketId, eventId, tierId, sig }` where `sig = HMAC-SHA256(ticketId + ":" + eventId, QR_SIGNING_SECRET)`.
   - Gate scanner (`/admin/checkin`) verifies the cryptographic signature first and then requires an active internet connection to execute an atomic Firestore transaction confirming `tickets/{ticketId}.status === 'valid'` and setting `status = 'checked_in'`, `checkedInAt`, `checkedInBy`—guaranteeing zero duplicate entries across multiple gate scanners. *(Note: No offline check-in mode is assumed in Phase 3; gate staff require mobile data/Wi-Fi at entry.)*

### 4.4 Public Form Intake, RSVPs & Anti-Spam
- All public submissions (`ArtistApplication`, `Waitlist` / `ClubPass`, `Partnership`, `Contact`, and `EventRSVP`) **do not write directly from browser to Firestore**. Instead, they POST to `/api/forms/*` or `/api/events/rsvp`:
  1. Validate payload with Zod (including explicit `emailMarketingConsent` / `whatsappMarketingConsent` booleans and `policyVersion`).
  2. Verify Cloudflare Turnstile token server-side.
  3. Enforce IP rate limit (e.g., max 5 submissions / 10 min per IP).
  4. Write record via Firebase Admin SDK with server timestamps (`consentTimestamp`).
  5. Trigger Resend confirmation email to the user + optional alert to `mixtapeclub.events@gmail.com`.
  6. For Waitlist / Club Pass retrieval, return generic non-enumerable responses (`"Check your inbox if you're registered"`) to prevent email enumeration.

### 4.5 Email & WhatsApp Integrations
- **Resend:** Modular React Email templates (`ClubPassWelcomeEmail`, `TicketConfirmationEmail` with embedded QR PNG, `ArtistApplicationReceivedEmail`, `AdminNewEnquiryAlert`).
- **WhatsApp:**
  - *Phase 1–2:* Click-to-join official WhatsApp Community / Broadcast Channel link upon Club Pass signup + pre-filled `wa.me` booking/enquiry link.
  - *Phase 3:* Opt-in WhatsApp Cloud API (or Interakt/Gupshup webhook) template notifications for ticket delivery and 24-hour event reminders (only for members with `whatsappOptIn === true`).

### 4.6 SEO, Metadata & Analytics
- `src/app/sitemap.ts` dynamically queries published `events`, `artists`, and `stories` slugs from Firestore.
- `generateMetadata` on `/experiences/[slug]` and `/artists/[slug]` outputs dynamic titles, descriptions, canonical URLs, and Open Graph `1200x630` posters.
- JSON-LD `<script type="application/ld+json">` for `MusicEvent` on event pages and `Organization` on homepage.
- **Google Analytics 4 (`@next/third-parties/google`):** Custom event taxonomy:
  - `view_experience`, `begin_ticket_checkout`, `ticket_purchase_complete`
  - `club_pass_signup`, `artist_application_submit`, `partnership_enquiry_submit`
  - `gallery_lightbox_open`

---

## 5. Performance & Quality Benchmarks

| Metric | Target | Enforcement |
| :--- | :--- | :--- |
| **LCP (Largest Contentful Paint)** | `< 2.5s` on 4G mobile | Priority hero `<Image>`, preloaded `Big Shoulders` 900 & `Instrument Sans` 400 fonts, zero render-blocking scripts. |
| **CLS (Cumulative Layout Shift)** | `< 0.05` | Explicit aspect ratios on posters/cards and stored `width`/`height` on gallery items. |
| **INP (Interaction to Next Paint)** | `< 200ms` | Lightweight client hydration; heavy admin/QR scanner bundles code-split behind `/admin`. |
| **Lighthouse Score** | `>= 90` Performance, `>= 95` Accessibility & SEO | Automated Lighthouse CI checks on Cloudflare preview deployments. |
| **Error Budget & Uptime** | `99.9%` public availability | ISR stale-while-revalidate fallback; graceful empty states when queries return 0 docs. |
