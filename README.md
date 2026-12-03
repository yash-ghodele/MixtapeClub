# MIXTAPE CLUB®

> **Your soundtrack. Our playground.**  
> *"A community built around music. Play it. Sing it. Feel it."*

Digital home of **MIXTAPE CLUB®** — an independent live music collective, open-mic/jam community, and culture brand based in **Chhatrapati Sambhajinagar, Maharashtra** (launched October 2026 by **Yash Ghodele**).

* **Instagram:** [@mixtapeclub.live](https://instagram.com/mixtapeclub.live)
* **Contact:** `mixtapeclub.events@gmail.com`

---

## Tech Stack

* **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React
* **Backend & Auth:** Firebase Authentication (RBAC Custom Claims: `admin`, `editor`, `scanner`), Cloud Firestore, Firebase Storage
* **Validation & Security:** Zod, Cloudflare Turnstile, IP rate limiting, immutable Firestore `audit_logs`, HTTP security headers
* **Email & Analytics:** Resend (transactional RSVP, waitlist, artist, and partnership emails), Google Analytics 4 (`GA4`)

---

## Repository Structure

```text
├── brand/logo/                   # Official 2000×2000 source brand marks
├── docs/                         # Complete product, design, architecture & ops specs
│   ├── 00-CONSOLIDATED-DEVELOPMENT-BRIEF.md
│   ├── 01-PRD.md
│   ├── 02-DESIGN-SPEC.md
│   ├── 03-TECHNICAL-ARCHITECTURE.md
│   ├── 04-APP-FLOW.md
│   ├── 05-PHASE-IMPLEMENTATION-PLAN.md
│   ├── 06-BACKEND-SCHEMA-AND-SECURITY.md
│   ├── 07-TESTING-AND-QA-PLAN.md
│   └── 08-DEPLOYMENT-AND-OPERATIONS.md
├── public/
│   ├── logos/                    # Trimmed WebP/PNG brand logos (< 35 KB)
│   └── images/
│       └── diwali-jam/           # Optimized WebP photography & official posters
├── scripts/
│   └── set-admin-claim.mjs       # Assigns Firebase Auth RBAC custom claims
├── src/
│   ├── app/(public)/             # Public routes (Home, Experiences, Collective, Artists, Culture, Get Involved, Legal)
│   ├── app/admin/                # Protected Admin CMS (/admin/*)
│   └── app/api/                  # Next.js Route Handlers (RSVP, Forms, Revalidate, Admin CRUD)
├── firestore.rules               # Cloud Firestore security rules
├── firestore.indexes.json        # Required composite indexes
└── storage.rules                 # Firebase Storage upload & read rules
```

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. All public pages render out of the box using curated seed content (`src/lib/data/seed.ts`, including real Diwali Jamming Night assets) when Firebase Admin credentials are not yet populated in `.env.local`, and switch seamlessly to live Cloud Firestore once configured.

### Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Firebase & Admin Setup

1. Create a Firebase project and enable **Authentication** (Email/Password + Google), **Cloud Firestore**, and **Storage**.
2. Populate `.env.local` (or Cloudflare Pages / Workers Environment Variables & Secrets) using `.env.example`.
3. For Next.js 16 SSR + Node.js API routes (`firebase-admin`, `crypto`, `resend`) on Cloudflare, deploy using the **OpenNext Cloudflare adapter (`@opennextjs/cloudflare`)** with the `nodejs_compat` compatibility flag (Cloudflare's recommended path for Next.js 16 over legacy Edge-only `@cloudflare/next-on-pages`).
4. Deploy Firebase security rules and indexes:
   ```bash
   firebase deploy --only firestore,storage
   ```
5. Assign your admin role using the bootstrap script:
   ```bash
   node scripts/set-admin-claim.mjs your-email@example.com admin
   ```
6. Sign in at `/admin/login`.

---

## Documentation Index

| Document | Scope |
| :--- | :--- |
| [00-CONSOLIDATED-DEVELOPMENT-BRIEF.md](./docs/00-CONSOLIDATED-DEVELOPMENT-BRIEF.md) | Single source of truth for design, architecture, and MVP boundaries |
| [01-PRD.md](./docs/01-PRD.md) | Product requirements, personas, KPIs, and functional specifications |
| [02-DESIGN-SPEC.md](./docs/02-DESIGN-SPEC.md) | Underground Editorial design tokens, typography, motion, and logo rules |
| [03-TECHNICAL-ARCHITECTURE.md](./docs/03-TECHNICAL-ARCHITECTURE.md) | System architecture, Next.js 16 + Firebase boundaries, and integrations |
| [04-APP-FLOW.md](./docs/04-APP-FLOW.md) | Route map, user journeys, admin workflows, and edge cases |
| [05-PHASE-IMPLEMENTATION-PLAN.md](./docs/05-PHASE-IMPLEMENTATION-PLAN.md) | Phase 1–4 roadmap and Sprint 1–4 execution checklist |
| [06-BACKEND-SCHEMA-AND-SECURITY.md](./docs/06-BACKEND-SCHEMA-AND-SECURITY.md) | Firestore schemas, composite indexes, security rules, and hardening |
| [07-TESTING-AND-QA-PLAN.md](./docs/07-TESTING-AND-QA-PLAN.md) | QA strategy, acceptance criteria, and Lighthouse/WCAG targets |
| [08-DEPLOYMENT-AND-OPERATIONS.md](./docs/08-DEPLOYMENT-AND-OPERATIONS.md) | Environments, secrets, backups, DPDPA ops, and incident response |
