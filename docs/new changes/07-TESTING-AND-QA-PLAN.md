# MIXTAPE CLUB — Testing & Quality Assurance Plan

**Version:** 1.0  
**Scope:** Functional Acceptance Criteria, Security Rules Testing, Performance, Accessibility & Pre-Launch Checklists  

---

## 1. Testing Strategy Overview

| Test Layer | Tools | Scope | When Executed |
| :--- | :--- | :--- | :--- |
| **Static Checks & Types** | `tsc --noEmit`, ESLint | TypeScript strictness, React hooks, Next.js Image/Link lint rules | Every PR & pre-commit |
| **Unit Tests** | Vitest | Zod form/RSVP schemas, HMAC QR signing/verification, slug/date formatters, price math (paise) | Every PR |
| **Security Rules Tests** | Firebase Emulator Suite (`@firebase/rules-unit-testing`) | Verify public users cannot read PII (`rsvps`, `applications`, `members`, `orders`, `tickets`, `audit_logs`) or unpublished/uncleared gallery docs; verify RBAC roles (`admin`, `editor`, `scanner`) | Before rule deploys & CI |
| **API Integration Tests** | Vitest / Supertest against Firebase Emulator | `/api/events/rsvp` duplicate prevention & capacity cap; `/api/forms/*` Turnstile + rate limit; Phase 3 `/api/webhooks/razorpay` HMAC & idempotency | Every PR touching `api/` |
| **End-to-End (E2E) Flows** | Playwright | Homepage load, mobile drawer, Lightbox keyboard nav, RSVP submission, Admin login & event publish → ISR revalidation | Before release |
| **Performance & Accessibility** | Lighthouse CI, axe-core | Core Web Vitals, `prefers-reduced-motion`, WCAG 2.2 AA contrast & keyboard traps | Pre-launch & major UI PRs |

---

## 2. Phase 1 MVP Acceptance Criteria

### 2.1 Public Experience & Design Fidelity (UI v2 "Liner Notes")
- [ ] Homepage renders Leader Tape → Nav → Side A (A1–A4) → The Flip → Side B (B1–B3) → J-Card Back footer with zero layout shift (`CLS < 0.05`) across `375px`, `768px`, `1280px`, and `1440px` viewports.
- [ ] Only v2 tokens appear in shipped CSS: no `#111111`, `#292929`, `#777777`, `#D6EF69`, and `#F15B36` only on the Rec dot (grep check in CI).
- [ ] Only Big Shoulders, Big Shoulders Stencil, Instrument Sans and DM Mono are loaded; at most two Stencil statement blocks per page.
- [ ] Surface rhythm: no two Paper/Cream bands are adjacent; the Lavender Wave/Flip appears at most once per page.
- [ ] Hero Six Strings align with the emblem's strings at 1440, 1280, 768 and 375px (visual regression snapshot).
- [ ] Logo: `logo-mark-dark` on Ink, `logo-mark-light` on Cream/Paper, never on Lavender/Indigo; `Light BG (2).png` on light email/print templates.
- [ ] `MIXTAPE CLUB®` branding, `@mixtapeclub.live`, and `mixtapeclub.events@gmail.com` are used consistently across nav, hero, footer, and legal pages.
- [ ] Hero background video (if enabled) is `muted`, `playsInline`, has a WebP poster, and swaps to the static poster when `prefers-reduced-motion: reduce` is active.
- [ ] Under `prefers-reduced-motion: reduce`: no Tape Counter animation, string plucks, reel spins or wave morph; page transitions are opacity-only.
- [ ] Every focusable element shows the Gold Soundhole focus ring (`outline 2px #F6C83B, offset 3px`).
- [ ] J-Card spine text is `aria-hidden`; the event title is announced once. Track numbers (`A1`) are `aria-hidden`.
- [ ] `bookingStatus` badges show the tape label **and** the plain-language status (e.g. `● REC · RSVP OPEN`).
- [ ] Artist Spotlight & Directory never show the `COLLECTIVE` badge unless `isOfficialMember === true`.
- [ ] 🔶 Homepage includes the **B2 Credits** section (or hides it cleanly when zero artists are published), and the nav includes **B2 Artists**.
- [ ] 🔶 Leader Tape text matches the featured event's `bookingStatus` and never contradicts the Now Playing card.
- [ ] 🔶 `MIXTAPE CLUB®` (with ®) appears in the nav wordmark and the footer copyright.
- [ ] 🔶 No tagline is repeated on the page (hero motto appears once; footer mantra appears once, inside the footer).
- [ ] 🔶 Tape Counter (`000` / `090`) is `aria-hidden="true"`.
- [ ] Empty upcoming-events state displays `THE TAPE IS REWINDING.` + **Stay in the Mix** waitlist form (no broken Club Pass links or empty grids); events without posters fall back to the Indigo J-Card front.
- [ ] Gallery items render only when `published === true && rightsCleared === true`, and Lightbox supports `Esc`, `←`, `→`, focus return, and mobile swipe.

### 2.2 Forms, RSVPs, Privacy & Anti-Spam
- [ ] All forms (`Artist Application`, `Stay in the Mix Waitlist`, `Partnership`, `Contact`, `Free Event RSVP`) enforce Zod validation and Cloudflare Turnstile verification server-side.
- [ ] Email and WhatsApp marketing consent checkboxes are separate and unchecked by default; submissions store `consentTimestamp` and `policyVersion`.
- [ ] Duplicate RSVP to the same `eventId` + normalized `email` returns existing confirmation without consuming a second seat.
- [ ] RSVP submission respects `event.rsvpCapacity` atomically and automatically prevents overbooking.
- [ ] Waitlist signup returns a generic non-enumerable response (does not leak whether an email already exists).
- [ ] `/privacy-policy`, `/terms`, and `/unsubscribe` routes are live, accessible from the footer, and `/unsubscribe` updates consent flags without requiring login.

### 2.3 Admin CMS & Security
- [ ] Unauthenticated requests to `/admin/*` redirect to `/admin/login`; `/api/admin/*` rejects missing/insufficient role claims with `401` or `403`.
- [ ] Admin can create, edit, publish, and archive an event (`publicationStatus`, `bookingStatus`), export RSVPs as CSV, and trigger instant ISR updates via `/api/revalidate`.
- [ ] Every admin mutation (`event.publish`, `application.promote`, `gallery.rights_update`, `member.export`, `settings.update`) writes an immutable record to `audit_logs`.

---

## 3. Phase 3 Ticketing & Check-In Acceptance Criteria

- [ ] Server-side order creation computes `totalAmountInPaise` strictly from `events/{id}/ticketTiers/{tierId}` (client price tampering fails/is ignored).
- [ ] Razorpay webhook verifies `X-Razorpay-Signature` on raw bytes using `crypto.timingSafeEqual` and handles duplicate webhook deliveries idempotently.
- [ ] Expired `pending` reservations (`>15 min`) are released by the scheduled Cloud Function so abandoned carts do not lock capacity.
- [ ] Two concurrent gate scanner calls (`POST /api/tickets/checkin`) on the same QR code result in exactly one `ADMIT` and one `ALREADY SCANNED` response inside the Firestore transaction.
- [ ] Gate check-in UI clearly indicates connectivity requirement (`Live Check-In`) and alerts staff if offline.

---

## 4. Quantitative Launch Targets

| Metric | Target | Verification Method |
| :--- | :--- | :--- |
| **Lighthouse Performance (Mobile)** | `>= 90` | Chrome DevTools / Lighthouse CI on production URL |
| **Lighthouse Accessibility** | `>= 95` (WCAG 2.2 AA) | Lighthouse + axe-core + manual keyboard sweep |
| **Lighthouse SEO** | `>= 95` | Unique metadata, OG tags, `sitemap.xml`, `robots.txt`, JSON-LD |
| **Largest Contentful Paint (LCP)** | `< 2.5s` (4G throttling) | WebPageTest / Lighthouse |
| **Cumulative Layout Shift (CLS)** | `< 0.05` | Lighthouse |
