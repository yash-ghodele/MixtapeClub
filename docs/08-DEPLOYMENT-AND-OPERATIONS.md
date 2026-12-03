# MIXTAPE CLUB® — Deployment, Environments & Operations Runbook

**Version:** 1.0  
**Target Hosting:** Cloudflare Pages (`output: "export"` static site in `out/` + Cloudflare Pages Functions in `functions/api/`) + Firebase (Auth, Firestore, Storage)  
**Domain Note:** Custom domain optional / deferred for Phase 1; Cloudflare `*.pages.dev` / `*.workers.dev` URL works out of the box via `NEXT_PUBLIC_SITE_URL`.  
**Adapter Note:** Public pages compile to static HTML via Next.js `output: "export"` into `out/`, while public runtime intake endpoints (`/api/health`, `/api/events/rsvp`, `/api/forms/*`) run as zero-dependency Cloudflare Pages Functions in `functions/api/`.  

---

## 1. Environment Topology

| Environment | Branch | URL | Firebase Project | Razorpay Mode |
| :--- | :--- | :--- | :--- | :--- |
| **Local** | `feature/*` | `http://localhost:3000` | `mixtape-club-dev` (or Emulator Suite) | Test Keys |
| **Staging / Preview** | PR / `staging` | `*.pages.dev` / `*.workers.dev` (protected or `noindex`) | `mixtape-club-staging` | Test Keys |
| **Production** | `main` | Cloudflare URL (or custom domain) | `mixtape-club-prod` | Live Keys *(Phase 3)* |

---

## 2. Environment Variables Matrix

### 2.1 Public Client Variables (`NEXT_PUBLIC_*`)
| Variable | Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (e.g. `https://mixtapeclub.in`) |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web SDK config (Auth sign-in for `/admin`) |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile widget public key |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay public key ID *(Phase 3)* |

### 2.2 Server-Only Secrets (Cloudflare Encrypted Secrets / Env Vars — NEVER `NEXT_PUBLIC_`)
| Variable | Purpose |
| :--- | :--- |
| `FIREBASE_ADMIN_PROJECT_ID` | Firebase Admin SDK project ID |
| `FIREBASE_ADMIN_CLIENT_EMAIL` | Service account email |
| `FIREBASE_ADMIN_PRIVATE_KEY` | Service account private key (escaped `\n`) |
| `TURNSTILE_SECRET_KEY` | Server-side bot token verification |
| `RESEND_API_KEY` | Transactional email API key |
| `EMAIL_FROM_ADDRESS` | Verified sender (or `onboarding@resend.dev` in test; e.g. `MIXTAPE CLUB <mixtapeclub.events@gmail.com>`) |
| `REVALIDATE_SECRET` | Internal cache invalidation secret |
| `POLICY_VERSION` | Current consent policy version string (e.g. `v1.0-2026-12`) |
| `RAZORPAY_KEY_SECRET` | Order signing & redirect verification *(Phase 3)* |
| `RAZORPAY_WEBHOOK_SECRET` | Webhook `X-Razorpay-Signature` verification *(Phase 3)* |
| `QR_SIGNING_SECRET` | 32+ byte hex secret for ticket HMAC signatures *(Phase 3)* |

---

## 3. Provisioning & First-Time Setup Steps

1. **Domain & Email (Optional):** Deploy on your Cloudflare project URL directly (or bind a custom domain + Resend SPF/DKIM/DMARC records later if/when purchased).
2. **Firebase Setup:**
   - Enable Email/Password and Google providers in Firebase Auth.
   - Deploy `firestore.rules`, `firestore.indexes.json`, and `storage.rules` via Firebase CLI (`firebase deploy --only firestore,storage`).
   - Run one-time Admin SDK bootstrap script (`node scripts/set-admin-claim.mjs <email> admin`) to assign `{ role: "admin" }` to the founder's Firebase UID.
3. **Cloudflare Turnstile:** Register `localhost` + your Cloudflare preview/production domain(s) and store keys in Cloudflare Secrets / Env Vars.
4. **Cloudflare Pages Deployment:**
   - Connect `yash-ghodele/MixtapeClub` in the Cloudflare Dashboard (**Workers & Pages -> Create -> Pages -> Import an existing Git repository**, branch `main`).
   - Set **Build command** to `npm run build` and **Build output directory** to `out` (leave Deploy command empty — Cloudflare Pages automatically publishes `out/` and compiles `functions/`).
   - Configure environment variables per environment (`Preview` vs `Production`) and enforce `noindex` headers on Preview deployments.
5. **Phase 3 Scheduled Cleanup (Firebase Cloud Functions v2):** Upgrade Firebase to Blaze plan and deploy scheduled function `releaseExpiredPendingOrders` (every 5 minutes).

---

## 4. Monitoring, Logging & Alerting

| Signal | Tool | Alert / Action |
| :--- | :--- | :--- |
| **Uptime & Health** | `/api/health` + BetterStack / UptimeRobot (`1-min` check) | Alert on non-200 response or >3s latency |
| **Runtime & API Errors** | Cloudflare Logs / Observability + Sentry (recommended) | Alert on unhandled `500`s in `/api/events/rsvp`, `/api/forms/*`, `/api/webhooks/razorpay` |
| **Payment Reconciliation** | `orders` status `needs_refund` + Razorpay Dashboard | Immediate Resend alert to `mixtapeclub.events@gmail.com` if a captured payment hits sellout |
| **Admin Activity** | Firestore `audit_logs` | Immutable trail viewable by `admin` in `/admin/settings` |
| **Product Conversions** | Google Analytics 4 | Track `view_experience`, `submit_rsvp`, `waitlist_signup`, `artist_app_submit`, `ticket_purchase_complete` |

---

## 5. Backups, Recovery & Privacy Operations

### 5.1 Firestore Scheduled Backups
- Configure **Google Cloud Firestore Managed Exports** (daily export to a dedicated GCS backup bucket with 30-day retention) once production user/event data goes live.
- Never run destructive bulk mutations without first taking an on-demand Firestore export.

### 5.2 Data Deletion & Unsubscribe Runbook (DPDPA Readiness)
1. **Marketing Opt-Out:** Automated immediately via `/unsubscribe` link in every email (`List-Unsubscribe` header + Firestore update setting `emailMarketingConsent = false` / `whatsappMarketingConsent = false`, `unsubscribedAt = now`).
2. **Account / Personal Data Deletion Request:**
   - User submits deletion request to the Privacy contact listed on `/privacy-policy`.
   - Admin verifies requestor email ownership, anonymizes/deletes PII from `members`, `applications`, `rsvps` (retaining only legally required anonymized financial invoice records for Phase 3 paid orders where applicable), and logs `member.delete` in `audit_logs`.

### 5.3 Incident Response (Event-Day Runbook)
- **Hero / Content Mistake Live:** Fix in `/admin` and click Save (triggers `/api/revalidate`); if deployment issue, use Cloudflare Dashboard **Rollback** to the last known healthy version.
- **Gate Check-In Slowness / Issue (Phase 3):** Fall back to `/admin/checkin` manual attendee lookup by `ticketCode` / email, or exported verified attendee CSV downloaded 1 hour prior to doors opening as an emergency gate sheet.
