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

### 2.1 Public Experience & Design Fidelity
- [ ] All 9 homepage sections render cleanly with zero layout shift (`CLS < 0.05`) across `375px`, `768px`, `1280px`, and `1440px` viewports.
- [ ] Logo assets use `Dark BG.png` / `Dark BG (2).png` (with `#FFF7EE` outer keyline) on dark surfaces (`#111111`–`#292929`) and `Light BG (2).png` on light email/print templates.
- [ ] `MIXTAPE CLUB®` branding, `@mixtapeclub.live`, and `mixtapeclub.events@gmail.com` are used consistently across nav, hero, footer, and legal pages.
- [ ] Hero background video (if enabled) is `muted`, `playsInline`, has a WebP poster, and swaps to the static poster when `prefers-reduced-motion: reduce` is active.
- [ ] Brand marquee pauses on hover and stops cleanly under `prefers-reduced-motion: reduce`.
- [ ] Artist Spotlight & Directory never label an artist as an official collective member unless `isOfficialMember === true`.
- [ ] Empty upcoming-events state displays `SOMETHING IS LOADING...` + **Stay in the Mix** waitlist CTA (no broken Club Pass links or empty grids).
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
