# MIXTAPE CLUB® — Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** December 2, 2026  
**Location & Brand:** Chhatrapati Sambhajinagar, Maharashtra · `@mixtapeclub.live` · `mixtapeclub.events@gmail.com` · Founder: Yash Ghodele  
**Brand Mark:** `MIXTAPE CLUB®`  
**Status:** Phase 1 MVP Implemented & Verified

---

## 1. Executive Summary

### 1.1 Product Vision
**MIXTAPE CLUB®** is an independent music, live experience, and culture collective based in **Chhatrapati Sambhajinagar, Maharashtra** (launched October 2026 by **Yash Ghodele**). Its web platform is designed not as a conventional band portfolio or corporate event-management site, but as **the digital home of a music movement**—combining the editorial edge of an underground music magazine, the visual energy of gig posters, and the operational utility of a community RSVP, artist-submission, and ticketing platform.

> **Hero Statement (UI):** *"PLAY IT. SING IT. FEEL IT."* (from the community motto)  
> **Primary Tagline:** *"Your soundtrack. Our playground."*  
> **About Line:** *"We're here for the music. We stay for the people."*  
> **Footer Mantra:** *"MADE OF MUSIC. BUILT ON MEMORIES."*  
> **Off-site positioning (social/press only):** *"NOT JUST A SHOW. A WHOLE CULTURE."*  
> *Retired from UI in v2:* "WE DON'T JUST PLAY MUSIC. WE CREATE MOMENTS." One line per surface; see Design Spec §9.

### 1.1.1 Experience Concept (v2)
The website is designed as **a cassette**: the homepage has **Side A — the music** and **Side B — the people**, events are presented as **J-cards**, lists as **tracklists**, the about page as **liner notes** and artists as **credits**. The visual system is taken directly from the cassette-and-guitar emblem. See [02-DESIGN-SPEC.md](./02-DESIGN-SPEC.md).

### 1.2 Long-Term Strategic Identity (4-in-1 Collective)
Per the finalized brand direction, MIXTAPE CLUB® integrates four interconnected pillars into one platform:
1. **Live Experiences:** Gigs, concerts, acoustic evenings, themed nights, and festivals.
2. **Artist Collective:** A creative home for musicians, singers, bands, and emerging performers to showcase work and collaborate.
3. **Creative & Entertainment:** Event production, venue partnerships, brand sponsorships, and creative projects.
4. **Community & Culture:** Music fans, behind-the-scenes stories, event archives, and a participatory community.

---

## 2. Target Audience & User Personas

| Persona | Profile | Primary Goals on `mixtapeclub.in` | Key Conversion Action |
| :--- | :--- | :--- | :--- |
| **1. Music Enthusiast / Attendee** | Young adults (18–32), indie/live-music fans looking for authentic underground & acoustic gatherings. | Discover upcoming gigs, feel the vibe via past photos/videos, RSVP/buy tickets, join event updates. | Submit Free Event RSVP / Purchase Ticket; Join Launch Waitlist (Phase 1) / Claim Club Pass (Phase 2) |
| **2. Emerging Artist / Performer** | Independent musicians, bands, DJs, and producers seeking stage time and collaboration. | See past artist lineups, understand the collective ethos, apply to perform or collaborate. | Submit **Artist Application** |
| **3. Brand / Venue / Production Partner** | Venues, audio/lighting vendors, indie brands, and sponsors wanting cultural alignment. | Assess MIXTAPE CLUB's credibility, crowd energy, and audience reach; initiate partnership talks. | Submit **Partnership / Booking Enquiry** |
| **4. Collective Admin / Core Team** | MIXTAPE CLUB organizers managing events, artist intake, media uploads, and gate check-in. | Publish events/announcements without code, vet artists, manage gallery assets, verify QR tickets. | Manage operations via `/admin` |

---

## 3. Product Goals & Success Metrics

### 3.1 Business & Product Objectives
- **Drive Event Attendance:** Make `/experiences` and the Homepage Upcoming Experiences section the primary conversion engine.
- **Build an Owned Audience:** Capture community members via **The Club Pass** and newsletter/WhatsApp opt-ins so event launches do not rely solely on social algorithms.
- **Scale Artist & Partner Inbound:** Replace ad-hoc DMs with structured intake workflows for musicians, venues, and sponsors.
- **Establish Authentic Social Proof:** Leverage real event photography, recaps, and artist spotlights so visitors immediately see an active, real-world collective.

### 3.2 Key Performance Indicators (KPIs)
- **Event Conversion Rate:** % of `/experiences/[slug]` visitors completing registration or ticket purchase.
- **Community Growth:** Total verified Club Pass members + WhatsApp/email subscribers.
- **Artist & Partner Funnel:** Monthly qualified artist applications and brand/venue enquiries reviewed in `/admin`.
- **Technical Quality Targets:**
  - Lighthouse Performance Score: **90+**
  - Accessibility Compliance: **WCAG 2.2 AA**
  - Mobile Responsiveness: **100% feature parity** across mobile, tablet, and desktop.

---

## 4. Functional Requirements

### 4.1 Public Website Modules (Information Architecture)

#### FR-1: Homepage (`/`) — Two-Sided Tape (v2)
**Chrome**
1. **Leader Tape (announcement strip):** 🔶 Text is driven by the featured event's `bookingStatus` (e.g. `● REC — WINTER UNPLUGGED · 20 DEC · RSVP OPEN`). It falls back to `NEXT EXPERIENCE COMING SOON — STAY IN THE MIX` only when no event is upcoming, and a CMS announcement overrides only when set. `Cue it up →` link.
2. **Tape Label Nav:** Emblem + stencil `MIXTAPE CLUB®` wordmark (🔶 ® required), 4 links with track prefixes (`A1 Experiences`, `B1 Collective`, 🔶 `B2 Artists` (missing on the live site), `A4 Culture`), Gold `JOIN THE CLUB` CTA, and a **Tape Counter** scroll-progress bar.

**Side A — The Music**
3. **A1 Press Play (hero):** Emblem with six extended strings (or a duotone CMS photo/video variant), headline `A1 PLAY IT. / A2 SING IT. / A3 FEEL IT.`, support line `Your soundtrack. Our playground.`, CTAs `EXPLORE EXPERIENCES ↗` and `FLIP TO SIDE B ↓`, bottom metadata `EST. OCT 2026 // FIRST PRESSING: DIWALI JAM NIGHT`.
4. **A2 Now Playing:** Featured upcoming event as a **J-Card** (spine · poster front · tracklist flap with date, doors, venue, entry, run-of-night, RSVP CTA). With more events: a "tape shelf" of spines. **Empty state:** `THE TAPE IS REWINDING.` + inline **Stay in the Mix Waitlist** (Phase 1) / Club Pass CTA (Phase 2).
5. **A3 Tracklist — What We Do:** The four pillars (`Live Experiences`, `Artist Collective`, `Creative Culture`, `Community`) as clickable tracklist rows linking to their routes.
6. **A4 The Moments:** Masonry gallery (photos + short muted clips) with tape-label captions, Lightbox + keyboard/swipe navigation, photographer/rights attribution.

**The Flip** — Lavender Wave transition + `FLIP THE TAPE.` band.

**Side B — The People**
7. **B1 Liner Notes:** `WE'RE HERE FOR THE MUSIC. WE STAY FOR THE PEOPLE.` + origin paragraph + credits list (Recorded in, First pressing, Founded by, Featuring) + `Read the full liner notes →`.
8. **B2 Credits — Artist Spotlight:** Duotone 4:5 portraits, name, role/genre, link to profile; `MEET ALL ARTISTS →`. *Constraint: the `COLLECTIVE` badge renders only when `isOfficialMember = true`.*
9. **B3 Record With Us:** `THE CLUB IS ALWAYS OPEN` with four cassette cards: `Play with us` (artist app), `Stay in the mix` (waitlist), `Partner with us` (sponsor/venue/collab), `Book us` (event booking).

**Footer — J-Card Back:** `MADE OF MUSIC. BUILT ON MEMORIES.` + Side A / Side B / Follow (`Instagram`, `YouTube`, `Email`) / Fine print (`Privacy Policy`, `Terms`, `Unsubscribe`).

*Removed in v2:* the infinite brand marquee and the 4-card pillar grid (replaced by the Leader Tape, Tape Counter and Tracklist).

#### FR-2: Experiences (`/experiences` & `/experiences/[slug]`)
- **Listing Page (`/experiences`):** Tape-side tabs **`SIDE A · UPCOMING`** (J-Cards) and **`SIDE B · REWIND`** (past events as a shelf of tape spines), plus category filters (Acoustic, Gig, Festival, Themed Night).
- **Event Detail Page (`/experiences/[slug]`)**, laid out as an **unfolded J-Card** (sticky spine rail with title, status and CTA; poster front; tracklist flap):
  - Full event poster, date, time, venue map/address, age/entry rules, lineup (linked to `/artists/[slug]` where applicable), schedule/set times, ticket tiers, and explicit status model (`publicationStatus`: `draft | published | archived`; `bookingStatus`: `coming_soon | rsvp_open | tickets_live | sold_out | past`).
  - **Phase 1–2 (Free Events):** Native RSVP form (`/api/events/rsvp`) with duplicate-registration prevention, capacity check, and Resend confirmation email (or external registration URL fallback).
  - **Phase 3 (Paid Events):** Native ticket tier selection, Razorpay checkout, confirmation email (Resend), and downloadable/emailed signed **QR Code Ticket**.
  - **Past Event View (`bookingStatus === 'past'`):** Transitions automatically into a recap page featuring embedded Mixtape Archive photos, playlists, and aftermovie clips.

#### FR-3: The Collective (`/collective`)
- Origin story, brand ethos, 4-pillar breakdown, core team/organizers, production capabilities, and milestone timeline.

#### FR-4: Artists (`/artists` & `/artists/[slug]`)
- **Directory (`/artists`):** Grid of featured performers filterable by genre and collective affiliation (`Official Collective` vs. `Featured Guest`).
- **Artist Profile (`/artists/[slug]`):** High-res portrait, biography, genres, social/streaming links (Spotify, Instagram, YouTube), embedded performance video/audio, and linked past/upcoming MIXTAPE CLUB events.
- **CTA:** Direct prompt for visiting musicians to apply via `/get-involved?tab=artist`.

#### FR-5: The Culture (`/culture`)
- **The Mixtape Archive:** Event-tagged masonry photo & video archive with category filtering (`Live`, `Crowd`, `Backstage`, `Portraits`) and accessible Lightbox viewer.
- **Behind the Sound:** Editorial articles, artist interviews, and event recaps rendered via structured rich text / MDX-style blocks stored in Firestore.

#### FR-6: Get Involved (`/get-involved`)
Unified conversion hub (four **Record cards** `REC 01–04` acting as tabs) organized into four dedicated, validated workflows (each requiring explicit privacy/consent checkboxes with separate Email and WhatsApp marketing opt-ins):
1. **Artist Application Form:** Name/stage name, email, phone/WhatsApp, city, genre(s), bio, demo/performance video links (YouTube/Instagram/SoundCloud/Spotify), past live experience, and explicit media/promo usage permission confirmation.
2. **Community Updates Waitlist (Phase 1) → The Club Pass (Phase 2):**
   - *Phase 1 (MVP):* Lightweight **Stay in the Mix Waitlist** (name, email, city, optional WhatsApp opt-in) with immediate email confirmation.
   - *Phase 2:* Upgrades into **The Club Pass**—issuing a high-entropy, non-enumerable digital Pass ID + email-verified pass retrieval.
3. **Brand, Venue & Production Partnerships:** Organization name, contact person, partnership type (`Sponsor`, `Venue`, `Production`, `Creative Collaboration`, `Event Booking`), budget/scale range, message.
4. **General Contact:** Direct inquiry form for press, general questions, and bookings.

#### FR-7: Legal, Privacy & Consent (`/privacy-policy`, `/terms`, `/unsubscribe`)
- Publicly linked **Privacy Policy** and **Terms & Conditions** pages with version tracking (`policyVersion`).
- Separate unchecked-by-default checkboxes for **Email updates** and **WhatsApp updates**, storing `consentTimestamp` and `policyVersion`.
- Self-service **Unsubscribe** (`/unsubscribe`) and **Data Deletion / Export** contact mechanism aligned with applicable Indian data protection requirements (DPDPA).

---

### 4.2 Distinctive Brand Features
1. **The Club Pass *(Phase 2)*:** Rendered as a cassette-shaped member card (Ink shell, Lavender Wave window, Gold ring with initial; the token is never printed). Digital community identity granting verified members high-entropy pass access, early-bird event alerts, and priority RSVP/ticket drops (seeded by Phase 1's **Stay in the Mix Waitlist**).
2. **The Mixtape Archive:** Chronological, searchable record of every past MIXTAPE CLUB event—posters, lineups, rights-cleared photo sets, playlists, and attendee memories.
3. **Behind the Sound *(Phase 2)*:** Editorial storytelling hub (artist Q&As, gig recaps, sound-check stories) keeping audience engagement active between live events.

---

### 4.3 Admin Dashboard (`/admin`)
Protected back-office for MIXTAPE CLUB administrators and authorized gate staff:
- **Overview & Event Analytics (`/admin`):** KPI summary (total RSVPs/registrations, upcoming event capacity vs. check-ins, pending artist applications, recent partnership leads).
- **Events Manager (`/admin/events`):** Create, edit, draft/publish/archive (`publicationStatus`), set `bookingStatus`, manage RSVP attendee lists & CSV exports, set Phase 3 ticket tiers/capacity, and feature on homepage.
- **Artists Manager (`/admin/artists`):** Create/edit artist profiles, toggle `isOfficialMember` and `isFeaturedSpotlight`, link to events.
- **Applications Inbox (`/admin/applications`):** Review musician submissions (`pending`, `shortlisted`, `approved`, `rejected`), add internal review notes, and one-click promote an approved applicant to a draft Artist profile.
- **Community & Waitlist / Club Pass (`/admin/community`):** View waitlist/Club Pass members, filter by city/genre/consent flags, export opted-in subscriber lists.
- **Culture, Gallery & Content Rights (`/admin/gallery`):** Bulk upload WebP/AVIF photos and MP4/WebM clips, tag by event/category, record photographer credits & usage rights permissions (`rightsCleared`), and manage **Behind the Sound** editorial posts.
- **Partnerships & Inquiries (`/admin/partnerships`):** Track brand/venue/booking leads through statuses (`new`, `contacted`, `in_discussion`, `closed`).
- **Ticketing & Live Gate Check-In (`/admin/checkin`, Phase 3):** Camera-based QR scanner + manual lookup to validate tickets live against Firestore and mark `checkedIn = true` atomically.
- **Audit Logs & Settings (`/admin/settings`):** View immutable admin activity `audit_logs`, update active hero media/headline, homepage announcement strip, social links, and team access roles.

---

## 5. Non-Functional Requirements

| Category | Requirement |
| :--- | :--- |
| **Performance** | Next.js App Router with ISR/SSR caching for public pages; `next/image` WebP/AVIF optimization; lazy-loaded below-the-fold media; Lighthouse 90+. |
| **Accessibility** | WCAG 2.2 AA compliance; full keyboard navigation (especially gallery lightbox & mobile drawer); visible focus rings; strict `prefers-reduced-motion` support; no autoplay audio. |
| **SEO & Social** | Per-route dynamic `generateMetadata`, Open Graph event/artist cards, JSON-LD `MusicEvent` & `Organization` structured data, dynamic `sitemap.xml` and `robots.txt`. |
| **Security & Privacy** | Strict Firestore & Storage Security Rules; Firebase Auth Custom Claims (`admin`, `editor`, `scanner`); server-verified Razorpay webhook signatures; Turnstile + rate limiting; high-entropy pass tokens; explicit Email/WhatsApp consent timestamps & DPDPA deletion flow; immutable admin audit logs. |
| **Observability** | Google Analytics 4 event tracking (`view_event`, `begin_checkout`, `purchase`, `submit_artist_app`, `join_club_pass`) and structured server function logging. |

---

## 6. Out of Scope (Initial Launch / Phase 1)
To ensure rapid, high-craft delivery without over-engineering day one:
- Full native e-commerce merchandise store & shipping logistics (deferred to Phase 4).
- Multi-city tenant sub-portals (deferred to Phase 4).
- Public user-to-user social feed or comments (community interaction happens via curated events, Club Pass, and social channels).
- Complex split-payouts to artists via Razorpay Route (handled offline initially; Phase 3 handles direct ticket collection).
