# MIXTAPE CLUB — Backend Schema & Security Specification

**Version:** 1.0  
**Backend Stack:** Firebase Auth, Cloud Firestore, Firebase Storage, Next.js Route Handlers (Admin SDK), Scheduled Cloud Functions v2, Razorpay Webhooks  

---

## 1. Authentication & Role-Based Access Control (RBAC)

Public visitors browse SSR/ISR pages without creating an account. Authentication is used for **Admin**, **Editors**, and **Gate Scanners** (with optional Member Magic-Link auth in Phase 3/4 if personal ticket portals are added).

### 1.1 Custom Claims Roles (Stored in Firebase Auth ID Token)

| Role (`token.role`) | Access Scope |
| :--- | :--- |
| `admin` | Full access to all `/admin/*` modules, settings, team role assignment, exports, refunds, and check-in. |
| `editor` | Create/edit/publish `events`, `artists`, `gallery`, `stories`, `announcements`; review `applications`. Cannot manage `settings`, `members` exports, or financial/refund actions. |
| `scanner` | Access exclusively to `/admin/checkin` and `POST /api/tickets/checkin` for active event gate verification. |

> **Security Rule:** Custom claims (`role`) are **only** assignable via a server-side Admin SDK script or an `admin`-authenticated API route—never via client Firestore writes.

---

## 2. Cloud Firestore Data Model

### 2.1 Collection Summary

| Collection | Visibility | Primary Writers |
| :--- | :--- | :--- |
| `events` | Public (where `publicationStatus == 'published'`) | `admin`, `editor` (via `/api/admin/*`) |
| `events/{eventId}/ticketTiers` | Public (published parent event) | `admin` (config); Server transaction (inventory) |
| `artists` | Public (where `publicationStatus == 'published'`) | `admin`, `editor` |
| `gallery` | Public (where `published == true` and `rightsCleared == true`) | `admin`, `editor` |
| `stories` | Public (where `publicationStatus == 'published'`) | `admin`, `editor` |
| `announcements` | Public (where `active == true`) | `admin`, `editor` |
| `site_settings` | Public (`public` doc only) | `admin` |
| `rsvps` | **Private** (`admin`, `editor` read only) | Server API (`/api/events/rsvp`) |
| `applications` | **Private** (`admin`, `editor` only) | Server API (`/api/forms/artist-application`) |
| `members` | **Private** (`admin` only; token-verified lookup via server API) | Server API (`/api/forms/waitlist`, `/api/forms/club-pass`) |
| `partnerships` | **Private** (`admin` only) | Server API (`/api/forms/partnership`) |
| `orders` | **Private** (`admin` only) | Server API & Razorpay Webhook |
| `tickets` | **Private** (`admin`, `scanner` check-in API) | Server API & Razorpay Webhook |
| `audit_logs` | **Private** (`admin` read-only, immutable) | Next.js Admin APIs (`auditWriter`) |

---

### 2.2 Detailed Document Schemas (TypeScript / Firestore)

#### `events/{eventId}`
```ts
interface EventDoc {
  id: string;
  slug: string;                     // Unique URL slug e.g. "an-evening-unplugged-vol-2"
  title: string;
  tagline?: string;
  category: 'gig' | 'acoustic' | 'festival' | 'themed_night' | 'workshop';
  publicationStatus: 'draft' | 'published' | 'archived';
  bookingStatus: 'coming_soon' | 'rsvp_open' | 'tickets_live' | 'sold_out' | 'past';
  featuredOnHome: boolean;
  posterUrl: string;                // Firebase Storage WebP URL
  bannerUrl?: string;
  startDate: Timestamp;
  endDate?: Timestamp;
  doorsOpenTime?: string;           // e.g. "19:30 IST"
  venue: {
    name: string;
    address: string;
    city: string;
    mapUrl?: string;
  };
  description: string;              // Markdown / rich text
  lineupArtistIds: string[];        // Refs to artists/{artistId}
  externalTicketUrl?: string;       // Optional Phase 1 fallback link
  ticketingMode: 'none' | 'rsvp' | 'razorpay';
  // For RSVP mode: rsvpCapacity & rsvpCount are authoritative.
  // For Razorpay mode: ticketTiers are authoritative; derivedTotalCapacity & derivedTotalIssued
  // are read-only aggregates updated strictly inside server transactions.
  rsvpCapacity?: number;
  rsvpCount: number;
  derivedTotalCapacity?: number;
  derivedTotalIssued?: number;
  recap?: {
    aftermovieUrl?: string;
    playlistUrl?: string;
    summary?: string;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### `rsvps/{rsvpId}` *(Deterministic ID: `${eventId}_${sha256(normalizedEmail).slice(0,24)}`)*
```ts
interface RsvpDoc {
  id: string;
  eventId: string;
  rsvpCode: string;                 // High-entropy short code e.g. "RSVP-9F4K2M8P"
  name: string;
  email: string;                    // Lowercase trimmed
  phone?: string;
  guestCount: number;               // Usually 1 (server-capped)
  status: 'confirmed' | 'cancelled' | 'checked_in';
  emailMarketingConsent: boolean;
  whatsappMarketingConsent: boolean;
  consentTimestamp: Timestamp;
  policyVersion: string;            // e.g. "v1.0-2026-12"
  createdAt: Timestamp;
}
```

#### `events/{eventId}/ticketTiers/{tierId}` *(Phase 3 — Authoritative Ticketing Inventory)*
```ts
interface TicketTierDoc {
  id: string;
  name: string;                     // e.g. "Early Bird", "General", "Backstage Pass"
  description?: string;
  priceInPaise: number;             // Stored in integer paise (INR * 100), e.g. 49900 = ₹499
  capacity: number;                 // Authoritative tier capacity
  soldCount: number;                // Mutated ONLY inside Firestore Transaction on server
  reservedCount: number;            // Active pending checkouts (released after 15m TTL)
  maxPerOrder: number;              // e.g. 4
  salesStart?: Timestamp;
  salesEnd?: Timestamp;
  active: boolean;
}
```

#### `artists/{artistId}`
```ts
interface ArtistDoc {
  id: string;
  slug: string;
  name: string;
  genres: string[];                 // e.g. ["Indie Rock", "Electronic"]
  city: string;
  portraitUrl: string;
  bio: string;
  shortBio: string;                 // Max 140 chars for cards
  isOfficialMember: boolean;        // Guardrail: true ONLY if officially inducted
  isFeaturedSpotlight: boolean;
  socials: {
    instagram?: string;
    spotify?: string;
    youtube?: string;
    soundcloud?: string;
  };
  featuredTrackOrVideoUrl?: string;
  eventIds: string[];
  publicationStatus: 'draft' | 'published';
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### `applications/{applicationId}`
```ts
interface ArtistApplicationDoc {
  id: string;
  artistName: string;
  contactName: string;
  email: string;                    // Lowercase trimmed
  phone: string;                    // E.164 or 10-digit IN normalized
  city: string;
  genres: string[];
  bio: string;
  performanceLinks: string[];       // Validated HTTPS URLs (YouTube/IG/Spotify)
  pastExperience: string;
  mediaUsageConsent: boolean;       // Permission to review & feature submitted clips/info
  emailMarketingConsent: boolean;
  whatsappMarketingConsent: boolean;
  consentTimestamp: Timestamp;
  policyVersion: string;
  status: 'pending' | 'shortlisted' | 'approved' | 'rejected';
  reviewNotes?: string;
  reviewedBy?: string;              // Admin UID
  promotedArtistId?: string;        // Set if promoted to artists collection
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### `members/{memberId}` *(Phase 1 Waitlist → Phase 2 Club Pass)*
```ts
interface ClubMemberDoc {
  id: string;
  // Phase 2: High-entropy cryptographic token (minimum 128-bit hex/base32url), stored hashed
  // or paired with signed magic-link retrieval. Never sequential 4-digit IDs.
  passTokenHash?: string;
  name: string;
  email: string;                    // Indexed lowercase for dedupe (never exposed on public URLs)
  phone?: string;
  city: string;
  genrePreferences: string[];
  emailMarketingConsent: boolean;
  whatsappMarketingConsent: boolean;
  consentTimestamp: Timestamp;
  policyVersion: string;            // e.g. "v1.0-2026-12"
  unsubscribedAt?: Timestamp;
  source: 'waitlist_form' | 'club_pass_form' | 'event_rsvp' | 'ticket_purchase';
  status: 'active' | 'unsubscribed' | 'deletion_requested';
  createdAt: Timestamp;
}
```

#### `gallery/{mediaId}` & `stories/{storyId}` *(With Content Rights Metadata)*
```ts
interface GalleryMediaDoc {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  width: number;                    // Required to prevent CLS
  height: number;
  category: 'live' | 'crowd' | 'backstage' | 'portraits';
  caption?: string;
  photographerCredit?: string;
  // Content Rights Management
  rightsCleared: boolean;           // Must be true before publishing
  licenseScope: 'owned' | 'artist_permitted' | 'photographer_licensed';
  rightsNotes?: string;
  eventId?: string;
  eventTitle?: string;
  featuredOnHome: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: Timestamp;
}

interface StoryDoc {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'interview' | 'recap' | 'editorial';
  coverImageUrl: string;
  contentMarkdown: string;
  authorName: string;
  linkedEventId?: string;
  linkedArtistIds?: string[];
  publicationStatus: 'draft' | 'published';
  publishedAt?: Timestamp;
  createdAt: Timestamp;
}
```

#### `partnerships/{enquiryId}` & `announcements/{id}`
```ts
interface PartnershipEnquiryDoc {
  id: string;
  type: 'sponsor' | 'venue' | 'production' | 'creative_collab' | 'event_booking' | 'general';
  organizationName?: string;
  contactName: string;
  email: string;
  phone?: string;
  budgetOrScale?: string;
  message: string;
  privacyAccepted: boolean;
  consentTimestamp: Timestamp;
  policyVersion: string;
  status: 'new' | 'contacted' | 'in_discussion' | 'closed';
  internalNotes?: string;
  createdAt: Timestamp;
}

interface AnnouncementDoc {
  id: string;
  text: string;                     // e.g. "NEXT EXPERIENCE COMING SOON — STAY IN THE MIX"
  href?: string;
  active: boolean;
  priority: number;
  startsAt?: Timestamp;
  endsAt?: Timestamp;
}
```

#### `audit_logs/{logId}` *(Immutable Admin Audit Trail)*
```ts
interface AuditLogDoc {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorRole: 'admin' | 'editor' | 'scanner';
  action:
    | 'event.create' | 'event.publish' | 'event.archive'
    | 'artist.create' | 'artist.update' | 'application.promote'
    | 'gallery.publish' | 'gallery.rights_update'
    | 'member.export' | 'member.delete'
    | 'order.refund' | 'ticket.manual_checkin' | 'settings.update';
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAt: Timestamp;
}
```

#### `orders/{orderId}` & `tickets/{ticketId}` *(Phase 3)*
```ts
interface OrderDoc {
  id: string;
  eventId: string;
  tierId: string;
  quantity: number;
  unitPriceInPaise: number;
  totalAmountInPaise: number;
  currency: 'INR';
  buyer: {
    name: string;
    email: string;
    phone: string;
  };
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  status: 'pending' | 'paid' | 'failed' | 'expired' | 'refunded' | 'needs_refund';
  expiresAt: Timestamp;
  paidAt?: Timestamp;
  createdAt: Timestamp;
}

interface TicketDoc {
  id: string;
  ticketCode: string;               // Human-readable fallback e.g. "MTC-TKT-7F3A9C"
  orderId: string;
  eventId: string;
  tierId: string;
  tierName: string;
  attendeeName: string;
  attendeeEmail: string;
  qrSignature: string;              // HMAC-SHA256(id + ":" + eventId, QR_SIGNING_SECRET)
  status: 'valid' | 'checked_in' | 'cancelled' | 'refunded';
  checkedInAt?: Timestamp;
  checkedInBy?: string;             // Staff UID
  createdAt: Timestamp;
}
```

### 2.3 Required Composite Indexes (`firestore.indexes.json`)
- `events`: `(publicationStatus ASC, bookingStatus ASC, startDate ASC)`
- `events`: `(publicationStatus ASC, featuredOnHome ASC, startDate ASC)`
- `rsvps`: `(eventId ASC, createdAt DESC)`
- `artists`: `(publicationStatus ASC, isFeaturedSpotlight DESC, createdAt DESC)`
- `gallery`: `(published ASC, rightsCleared ASC, featuredOnHome DESC, sortOrder ASC)`
- `gallery`: `(published ASC, rightsCleared ASC, category ASC, createdAt DESC)`
- `tickets`: `(eventId ASC, status ASC)` and `(ticketCode ASC)`

---

## 3. Firebase Storage Layout

```text
gs://mixtape-club-prod.appspot.com/
├── public/
│   ├── site/hero/                 # Hero background images/videos
│   ├── events/{eventId}/          # Posters & banners
│   ├── artists/{artistId}/        # Portraits
│   ├── gallery/{mediaId}/         # Masonry photos & short clips
│   └── stories/{storyId}/         # Behind the Sound cover/inline images
└── private/
    └── tickets/{orderId}/         # Generated QR PNGs (optional; or inline CID in Resend)
```

---

## 4. Security Rules

### 4.1 Cloud Firestore Rules (`firestore.rules`)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isSignedIn() {
      return request.auth != null;
    }

    function role() {
      return isSignedIn() && request.auth.token.role != null
        ? request.auth.token.role
        : '';
    }

    function isAdmin() {
      return role() == 'admin';
    }

    function isEditorOrAdmin() {
      return role() in ['admin', 'editor'];
    }

    // PUBLIC CONTENT COLLECTIONS
    // Public can only read published/active docs; admin/editor writes go through
    // Next.js /api/admin/* (recommended) or authenticated console with role claims.
    match /events/{eventId} {
      allow read: if resource.data.publicationStatus == 'published' || isEditorOrAdmin();
      allow write: if isEditorOrAdmin();

      match /ticketTiers/{tierId} {
        allow read: if get(/databases/$(database)/documents/events/$(eventId)).data.publicationStatus == 'published' || isEditorOrAdmin();
        allow write: if isAdmin();
      }
    }

    match /artists/{artistId} {
      allow read: if resource.data.publicationStatus == 'published' || isEditorOrAdmin();
      allow write: if isEditorOrAdmin();
    }

    match /gallery/{mediaId} {
      allow read: if (resource.data.published == true && resource.data.rightsCleared == true) || isEditorOrAdmin();
      allow write: if isEditorOrAdmin();
    }

    match /stories/{storyId} {
      allow read: if resource.data.publicationStatus == 'published' || isEditorOrAdmin();
      allow write: if isEditorOrAdmin();
    }

    match /announcements/{docId} {
      allow read: if resource.data.active == true || isEditorOrAdmin();
      allow write: if isEditorOrAdmin();
    }

    match /site_settings/{docId} {
      allow read: if docId == 'public' || isAdmin();
      allow write: if isAdmin();
    }

    // PRIVATE / PII / FINANCIAL COLLECTIONS
    // Public clients have ZERO direct read or write access.
    // Public intake goes through /api/forms/* and /api/events/rsvp using Firebase Admin SDK.
    match /rsvps/{rsvpId} {
      allow read: if isEditorOrAdmin();
      allow write: if false; // Created/updated via server API only
    }

    match /applications/{appId} {
      allow read, update: if isEditorOrAdmin();
      allow create, delete: if false; // Created via server API only
    }

    match /members/{memberId} {
      allow read, update: if isAdmin();
      allow create, delete: if false; // Created via server API only
    }

    match /partnerships/{enquiryId} {
      allow read, update: if isAdmin();
      allow create, delete: if false; // Created via server API only
    }

    match /orders/{orderId} {
      allow read: if isAdmin();
      allow write: if false; // Server / Webhook only
    }

    match /tickets/{ticketId} {
      allow read: if isAdmin() || role() == 'scanner';
      allow write: if false; // Server / Check-in API only
    }

    match /audit_logs/{logId} {
      allow read: if isAdmin();
      allow write: if false;
    }

    // Default deny everything else
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 4.2 Firebase Storage Rules (`storage.rules`)

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isEditorOrAdmin() {
      return request.auth != null && request.auth.token.role in ['admin', 'editor'];
    }

    function isValidMedia() {
      return request.resource.size < 15 * 1024 * 1024
        && (
          request.resource.contentType.matches('image/(webp|avif|jpeg|png)')
          || request.resource.contentType.matches('video/(mp4|webm)')
        );
    }

    match /public/{allPaths=**} {
      allow read: if true;
      allow write: if isEditorOrAdmin() && isValidMedia();
    }

    match /private/{allPaths=**} {
      allow read, write: if false; // Admin SDK signed URLs only
    }
  }
}
```

---

## 5. Application & API Security Controls

### 5.1 Environment & Secrets Hygiene
All secrets reside exclusively in server environment variables (`.env.local` locally, Cloudflare Encrypted Secrets / Env Vars in production), never prefixed with `NEXT_PUBLIC_`:
- `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY`
- `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `TURNSTILE_SECRET_KEY`
- `QR_SIGNING_SECRET` (32+ byte random hex)
- `REVALIDATE_SECRET`

### 5.2 Endpoint Hardening Checklist
1. **Input Validation:** Every `POST` route parses JSON with strict `Zod` schemas, stripping unknown keys and enforcing max string lengths and safe URL protocols (`https://` only—reject `javascript:` URIs in artist/event links).
2. **Bot, Enumeration & Consent Controls:**
   - All `/api/forms/*` and `/api/events/rsvp` endpoints verify `cf-turnstile-response` against Cloudflare's `/siteverify` API before touching Firestore.
   - Apply sliding-window IP rate limiting (Upstash Redis, Cloudflare Rate Limiting, or in-memory fallback) — e.g., `5 req / 10 min` for forms/RSVPs, `10 req / min` for order creation.
   - Store separate `emailMarketingConsent` and `whatsappMarketingConsent` booleans with `consentTimestamp` and `policyVersion`; honor `/unsubscribe` immediately without requiring login.
   - Waitlist/Club Pass signup and retrieval endpoints always return generic, non-enumerable messages so attackers cannot probe whether an email is registered.
3. **Payment Integrity:**
   - Never trust price, total, or discount sent by the browser; always look up `priceInPaise` from `events/{eventId}/ticketTiers/{tierId}` on the server.
   - Verify Razorpay webhooks with constant-time comparison (`crypto.timingSafeEqual`) on raw request body bytes.
   - Enforce idempotency on `razorpayPaymentId` so duplicate webhook retries cannot issue duplicate tickets.
4. **Live QR Check-In Security:**
   - `POST /api/tickets/checkin` validates Firebase ID token + `role in ['admin', 'scanner']` and requires an active connection to Firestore.
   - Verifies `crypto.timingSafeEqual` on the HMAC `qrSignature` before querying Firestore, preventing arbitrary ID enumeration.
   - Executes state transition inside `db.runTransaction()` so two gate scanners scanning the same screenshot simultaneously cannot both admit the ticket.
5. **Security Headers (`next.config.ts`):**
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(self), microphone=(), geolocation=()` (`camera=(self)` enables `/admin/checkin` QR scanning while blocking third-party iframes)
   - Strict Content-Security-Policy (CSP) whitelisting Firebase, Razorpay Checkout (`checkout.razorpay.com`), Cloudflare Turnstile, Google Fonts, and GA4.
6. **Audit Logging:**
   - Admin promotions, role changes, refunds, and manual ticket overrides write immutable entries to `audit_logs` (`actorUid`, `action`, `targetPath`, `timestamp`).
