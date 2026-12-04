# MIXTAPE CLUB — Application Flow Document

**Version:** 1.0  
**Scope:** Public Website Navigation, Conversion Journeys, RSVP & Ticketing Flows, Legal/Consent, & Admin Operational Workflows  

---

## 1. Site Map & Route Inventory

### 1.1 Public Routes
| Route | Page | Primary Purpose |
| :--- | :--- | :--- |
| `/` | Home | Two-sided tape homepage (Side A: music · Side B: people) & primary conversion funnel |
| `/experiences` | Experiences Hub | Filterable list of Upcoming Experiences and Past Archive |
| `/experiences/[slug]` | Experience Detail | Event info, lineup, RSVP / Ticket Checkout, or Past Event Recap |
| `/collective` | The Collective | Story, philosophy, 4 pillars, team, and production capabilities |
| `/artists` | Artists Directory | Featured musicians, bands, and official collective members |
| `/artists/[slug]` | Artist Profile | Bio, portrait, embeds, social links, and associated events |
| `/culture` | The Culture | **Mixtape Archive** (photo/video masonry) + **Behind the Sound** (editorial stories in Phase 2) |
| `/culture/[slug]` | Story / Recap Detail | Full article, interview, or event recap with inline media *(Phase 2)* |
| `/get-involved` | Get Involved Hub | Tabbed flows: Artist Application, Waitlist (P1) / Club Pass (P2), Partnerships, Contact |
| `/club-pass` | Verified Club Pass | Token/email-verified Club Pass card view *(Phase 2 — zero PII on public URLs)* |
| `/privacy-policy` | Privacy Policy | Data collection, consent, rights & DPDPA contact |
| `/terms` | Terms & Conditions | Event attendance, ticketing & submission terms |
| `/unsubscribe` | Opt-Out Center | Self-service Email / WhatsApp marketing opt-out |

### 1.2 Protected Admin Routes
| Route | Module | Required Role |
| :--- | :--- | :--- |
| `/admin/login` | Staff Sign-In | Public (redirects if authed) |
| `/admin` | Overview & Analytics | `admin`, `editor` |
| `/admin/events` | Events, RSVPs & Tiers | `admin`, `editor` |
| `/admin/artists` | Artist Profiles | `admin`, `editor` |
| `/admin/applications` | Artist Submissions | `admin`, `editor` |
| `/admin/community` | Waitlist / Club Pass CRM | `admin` |
| `/admin/gallery` | Media, Rights & Stories | `admin`, `editor` |
| `/admin/partnerships` | Brand / Venue Enquiries | `admin` |
| `/admin/checkin` | Live QR Gate Scanner *(P3)* | `admin`, `scanner` |
| `/admin/settings` | Site Config, Audit Logs & Roles | `admin` |

---

## 2. Primary User Flows

### Flow 1: First-Time Visitor → Event Discovery → Registration / Ticket Purchase

```mermaid
flowchart TD
    A["Visitor lands on / (Home, Side A)"] --> B["A1 Press Play hero + Leader Tape"]
    B --> C{"Published Upcoming Events?"}
    C -- Yes --> D["A2 Now Playing: clicks J-Card or 'Explore Experiences'"]
    C -- No --> E["Sees 'The Tape Is Rewinding' + Stay in the Mix form"]
    E --> F["Submits Email/WhatsApp Opt-In -> Flow 3"]
    D --> G["Lands on /experiences or /experiences/[slug]"]
    G --> H{"event.bookingStatus?"}
    H -- "coming_soon" --> E2["Shows Event Preview + Notify Me Waitlist"]
    H -- "rsvp_open (Free Event)" --> I["Submits RSVP Form (Name, Email, Phone + Consent)"]
    I --> I2["POST /api/events/rsvp (Turnstile + Dedupe + Capacity Check)"]
    I2 --> J["Sees mini J-Card 'You're on the tape.' + RSVP Code; Resend email"]
    H -- "tickets_live (Paid - Phase 3)" --> K["Selects Ticket Tier & Quantity"]
    K --> L["Enters Attendee Details & Clicks Pay"]
    L --> M["POST /api/tickets/create-order -> Razorpay Modal"]
    M --> N{"Payment Succeeded?"}
    N -- No / Dismissed --> O["Order Remains Pending -> Auto-released after 15m"]
    N -- Yes --> P["Signature Verified + Webhook Confirms Order"]
    P --> Q["Success Screen with Downloadable QR Ticket + Resend Email"]
    H -- "sold_out" --> S["Displays Sold Out + Waitlist CTA"]
    H -- "past" --> R["Rewind mode: Recap, Tracklist (setlist) & Moments"]
```

---

### Flow 2: Emerging Artist → Application → Admin Review → Live Profile

```mermaid
flowchart TD
    A["Artist explores /artists or clicks 'Join as an artist'"] --> B["Lands on /get-involved?tab=artist"]
    B --> C["Fills Artist Application Form (Stage Name, Genre, Links, Bio, Video URL)"]
    C --> D["Turnstile Bot Check + Zod Validation"]
    D --> E["POST /api/forms/artist-application"]
    E --> F["Stored in Firestore: applications (status: 'pending')"]
    F --> G["Resend sends 'Application Received' email to Artist"]
    F --> H["Admin views submission in /admin/applications"]
    H --> I{"Admin Decision"}
    I -- Shortlist / Hold --> J["Status -> 'shortlisted' + internal notes"]
    I -- Reject --> K["Status -> 'rejected'"]
    I -- Approve --> L["Status -> 'approved' + 'Promote to Artist Profile' action"]
    L --> M["Creates draft/published doc in Firestore: artists"]
    M --> N["Artist appears on /artists & eligible for Event Lineups"]
```

---

### Flow 3: Fan → Stay in the Mix Waitlist (Phase 1) / The Club Pass (Phase 2)

```mermaid
flowchart TD
    A["User clicks 'Join the Club' (nav) or REC 02 'Stay in the Mix' card"] --> B["Opens /get-involved?tab=updates (P1) or ?tab=club-pass (P2)"]
    B --> C["Enters Name, Email, City, Genre Preferences + Separate Email/WhatsApp Consents"]
    C --> D["Turnstile Check -> POST /api/forms/waitlist (P1) or /api/forms/club-pass (P2)"]
    D --> E{"Email already registered?"}
    E -- Yes --> F["Returns generic confirmation + emails private magic-link (no PII / existence leak)"]
    E -- No --> G["Saves consentTimestamp + policyVersion; P2 generates high-entropy passToken"]
    G --> H["Resend dispatches Confirmation / Pass Link + Unsubscribe URL"]
    H --> I["UI shows Confirmation + Optional Official WhatsApp Community Link"]
```

---

### Flow 4: Brand / Venue / Event Booking → Partnership Pipeline

```mermaid
flowchart TD
    A["Partner clicks 'Partner with us' or 'Book us for an event'"] --> B["Lands on /get-involved?tab=partner"]
    B --> C["Selects Enquiry Type: Sponsor | Venue | Production | Creative Collab | Booking"]
    C --> D["Submits Org Details, Timeline, Budget/Scale & Brief"]
    D --> E["POST /api/forms/partnership"]
    E --> F["Saved to Firestore: partnerships (status: 'new')"]
    F --> G["Admin notified via Resend -> Manages pipeline in /admin/partnerships"]
```

---

### Flow 5: Culture & Mixtape Archive Browsing

```mermaid
flowchart TD
    A["Visitor opens /culture (or Gallery preview on Home)"] --> B["Filters by: All | Live | Crowd | Backstage | Behind the Sound"]
    B --> C{"Selects Item Type"}
    C -- Photo / Video --> D["Opens Accessible Lightbox Modal"]
    D --> E["Keyboard Nav (Esc, Left, Right) or Swipe; View Linked Event CTA"]
    C -- Editorial Story --> F["Navigates to /culture/[slug]"]
    F --> G["Reads Interview / Recap with Embedded Photos & Playlist Links"]
```

---

## 3. Admin & Gate Staff Operational Flows

### Flow 6: Admin Event Publishing & On-Demand Cache Revalidation
1. Admin authenticates at `/admin/login` (Firebase Auth). Middleware/Guard verifies custom claim `role in ['admin', 'editor']`.
2. Admin navigates to `/admin/events` → Clicks **New Experience**.
3. Uploads 4:5 poster to Firebase Storage (`public/events/{eventId}/poster.webp`), enters slug, title, category, venue, date/time, artist lineup references, `bookingStatus`, and RSVP capacity (or Phase 3 ticket tiers).
4. Sets `publicationStatus: 'published'` and `featuredOnHome: true` via `/api/admin/events` (which also writes an immutable entry to `audit_logs`).
5. API triggers Next.js `revalidatePath` / `revalidateTag` on `/`, `/experiences`, and `/experiences/[slug]` so changes appear live in seconds.

### Flow 7: Live Gate Entry QR Check-In (Phase 3)
1. Gate volunteer signs into `/admin/checkin` with `scanner` or `admin` role (active Wi-Fi/mobile connectivity required).
2. Selects the active event from the dropdown.
3. Scans attendee's QR code via device camera (or searches by Ticket Code / Email / Phone).
4. Client sends signed QR payload to `POST /api/tickets/checkin`:
   - Verifies staff auth claim (`admin` or `scanner`).
   - Verifies HMAC signature & `eventId` match.
   - Runs live Firestore transaction on `tickets/{ticketId}`:
     - If `status === 'valid'` → sets `status = 'checked_in'`, `checkedInAt`, `checkedInBy` → returns **GREEN: ADMIT (Tier Name)**.
     - If `status === 'checked_in'` → returns **AMBER/RED: ALREADY SCANNED at [timestamp]**.
     - If invalid/refunded/wrong event → returns **RED: INVALID TICKET**.

---

## 4. Edge-Case & Resilience Matrix

| Scenario | System Behavior |
| :--- | :--- |
| **No upcoming events published** | Homepage A2 & `/experiences` Side A render the `THE TAPE IS REWINDING.` state (reels spinning backwards; static under reduced motion) + Stay in the Mix waitlist signup instead of an empty grid. The Leader Tape hides its Rec dot. |
| **Event has no poster uploaded** | J-Card front falls back to the Indigo panel with the title in Big Shoulders. No broken image, no grey box. |
| **Duplicate free-event RSVP attempt** | Server checks deterministic `rsvps/{eventId}_{emailHash}` key and gently returns existing confirmation without creating a duplicate attendee seat. |
| **User closes browser mid-Razorpay payment** | Razorpay `payment.captured` webhook reconciles the order asynchronously and emails the QR ticket to the buyer's email even if the browser closed before redirect. |
| **Overselling last ticket (race condition)** | Firestore transaction on order reservation + webhook confirmation ensures `soldCount + reservedCount <= capacity`; if a race still captures payment after sellout, webhook flags order `needs_refund` and alerts admin for manual/auto refund. |
| **User has `prefers-reduced-motion: reduce`** | Hero auto-switches from video loop to static WebP poster; Tape Counter, string plucks, reel spins and wave morph are disabled; page wipe becomes a 150ms opacity fade. |
| **Unauthorized user hits `/admin/*`** | Redirects immediately to `/admin/login`; all `/admin` API endpoints reject requests lacking valid Firebase ID token + required custom claim (`401`/`403`). |
