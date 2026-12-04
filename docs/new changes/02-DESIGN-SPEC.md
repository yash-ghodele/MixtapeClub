# MIXTAPE CLUB® — Design System & UI/UX Specification

**Version:** 2.0 — "Liner Notes"  
**Supersedes:** v1.0 "Underground Editorial × Dark Immersive"  
**Wordmark:** `MIXTAPE CLUB®`  
**Reference design:** Canvas artboard `v2 — Liner Notes homepage`

---

> 🔶 **Review update (5 Dec 2026):** v2 is live on `mixtapeclub.pages.dev`. Items marked 🔶 in this spec were changed after that review. The fix list is in [05-PHASE-IMPLEMENTATION-PLAN.md](./05-PHASE-IMPLEMENTATION-PLAN.md) → Sprint 5.1.

## 0. Why v2 — Audit of v1

v1 was competent but generic. Its parts are the standard template for a dark agency or portfolio site, so nothing in it could belong only to MIXTAPE CLUB.

| v1 choice | Problem | v2 fix |
| :--- | :--- | :--- |
| `#111111` + one orange accent (`#F15B36`) | The most common dark-site formula. The orange also **clashes with the logo** (lavender, cream, gold), so v1 had to sideline the logo with "never recolor the emblem". | Take the whole palette **from the logo**. The emblem becomes the system's source, not something kept apart from it. |
| Anton + Space Grotesk + Inter + DM Mono | Four families. Space Grotesk and Inter are the default AI/SaaS pair, and Anton is the default "gig poster" condensed. | Three families: **Big Shoulders** (display), with its **Stencil** cut to match the stencil wordmark, plus **Instrument Sans** (body) and **DM Mono** (labels). |
| `01 / WHAT WE DO` eyebrows, 4-card pillar grid, infinite marquee, numbered sections | Each one is a template signature. The marquee in particular reads as "Framer template". | Replace them with **cassette mechanics**: Side A / Side B, track numbers, tracklists, J-cards, liner notes. |
| 9 stacked sections, all the same weight | No story arc; just scroll. | Homepage is **a tape with two sides**, with a "flip" moment in the middle. |
| Fade-up on everything | Motion has no meaning. | Motion borrows tape behaviour: reels spin, the playhead scrubs, strings pluck. |
| Five taglines competing (PRD §1.1) | Diluted voice. | One line per surface (§9). |

> **Logo note:** the emblem artwork has **six** strings, not five as v1 described. v2 uses six everywhere so the motif matches the mark.

---

## 1. Concept: The Website Is a Cassette

Every page uses the vocabulary of a cassette, the object in the logo:

- **Side A — the music:** what's happening, what we do, what it looked like.
- **Side B — the people:** who we are, who plays, how to join.
- **Leader tape:** the announcement strip before the music starts.
- **Tracklist:** any ordered list (pillars, lineup, run of night, mobile nav).
- **J-card:** the folded paper insert, used for events.
- **Liner notes / credits:** about and artists.
- **Rec:** anything that converts (record with us).

This is a structural rule, not decoration: section labels, component names and microcopy all come from it, which is why the site reads as one object.

### 1.1 The Ownable Kit — six signature motifs

| # | Motif | Source in logo | Where it's used | Never |
| :--- | :--- | :--- | :--- | :--- |
| M1 | **The Six Strings**: six 2px cream vertical lines | Guitar strings over the tape window | Hero (extending from the emblem), page-transition wipe, loader | As random background decoration or on cream surfaces |
| M2 | **The Soundhole Ring**: a 2–3px gold ring | Gold ring in the centre | Focus ring, active nav, scroll playhead, "COLLECTIVE" badge, play button | As a filled circle or in any colour but gold |
| M3 | **The Lavender Wave**: an indigo + lavender layered curve | Tape-window waves | The **single** Side A → Side B flip on each page; Club Pass window | More than once per page |
| M4 | **The J-Card**: spine + front + flap | Cassette insert | Event card, event detail, ticket/RSVP confirmation | For non-event content |
| M5 | **The Tracklist**: `A1`–`B3` numbers + dotted leader + value | Tape label | Pillars, lineup/schedule, mobile menu, credits | Without the number column |
| M6 | **Reels**: two rings joined by a tape line | Cassette reels | Record With Us cards, empty/loading states, media player | As generic icons |

**Density rule:** at most **three motifs per viewport**. If a screen shows the strings, the ring and the wave together, it is already full.

---

## 2. Color System

### 2.1 Tokens (all from the emblem, plus one legacy signal)

| Token | CSS Variable | Hex | Role |
| :--- | :--- | :--- | :--- |
| **Ink** | `--ink` | `#15191A` | Primary canvas (logo shell; blue-black, not neutral `#111`) |
| **Tape** | `--tape` | `#1C2124` | Elevated surface, leader strip, sticky nav |
| **Shell** | `--shell` | `#272D30` | Cards, inputs, media placeholders |
| **Hairline** | `--hairline` | `#343B3F` | Dividers and borders on Ink |
| **Cream** | `--cream` | `#FFF7EE` | Primary text on dark; light paper (footer, J-card flap) |
| **Paper** | `--paper` | `#F9E8D6` | J-card / liner-notes section surface |
| **Lavender** | `--lavender` | `#9C99C4` | Track numbers on Ink, Side B surface, secondary accent |
| **Indigo** | `--indigo` | `#635E94` | J-card front, portrait duotone, wave back layer (surface only) |
| **Gold** | `--gold` | `#F6C83B` | Primary CTA fill, Soundhole Ring, playhead |
| **Gold Press** | `--gold-press` | `#EFC136` | CTA pressed / hover |
| **Rec** | `--rec` | `#F15B36` | **Live dot only** (`● REC`). A small nod to v1, never a fill or text colour. |
| **Muted on Ink** | `--muted-ink` | `#A3A9AD` | Metadata and captions on dark (7.4:1) |
| **Muted on Paper** | `--muted-paper` | `#5E564E` | Metadata and captions on Paper/Cream (6:1) |
| **Error** | `--error` | `#EF4444` | Validation |
| **Success** | `--success` | `#22C55E` | Confirmations, check-in ADMIT |

**Retired from v1:** `#111111`, `#171717`, `#292929`, `#2E2E2E`, `#777777`, `#F15B36` as an accent, and Acid Lime `#D6EF69`. Lime has no place in the logo palette. Its "limited drop" job moves to Gold on Ink.

### 2.2 Surface Rhythm (replaces the v1 70/20/10 rule)

The page alternates **Ink** and **paper** bands, like the outside and inside of a tape case:

`Ink (hero) → Paper (Now Playing) → Ink (Tracklist + Moments) → Wave → Lavender (Side B) → Paper (Liner Notes + Credits) → Ink (Record With Us) → Cream (Footer)`

- Never put two paper-family bands (Paper/Cream) next to each other.
- Gold covers **≤ 5%** of any viewport.
- Lavender as a full-bleed surface appears **once per page** (the Side B band).

### 2.3 Approved Text / Surface Pairs (WCAG 2.2 AA)

| Text → / Surface ↓ | Ink | Shell | Paper / Cream | Lavender | Indigo | Gold |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Cream `#FFF7EE` | ✅ 16:1 | ✅ | — | ❌ | ✅ 5.5:1 | ❌ |
| Ink `#15191A` | — | ❌ | ✅ 15:1 | ✅ 6.6:1 | ❌ | ✅ 11:1 |
| Gold `#F6C83B` | ✅ 11:1 | ✅ | ❌ | ❌ | ✅ large text only | — |
| Lavender `#9C99C4` | ✅ 6.6:1 | ✅ | ❌ | — | ❌ | ❌ |

Forbidden: gold text on paper, lavender text on paper, indigo text anywhere.

---

## 3. Typography

| Role | Family | Weights | Tracking / Leading | Scale (Desktop → Mobile) |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero** | `Big Shoulders` | 900 | `-0.01em` / `0.84` uppercase | `clamp(76px, 10.5vw, 176px)` |
| **Statement** (flip, footer mantra, wordmark, J-card spine) | `Big Shoulders Stencil` | 900 | `0.02em` / `0.82–0.84` uppercase | `clamp(56px, 12vw, 200px)` |
| **Section headings** | `Big Shoulders` | 900 | `0` / `0.9` uppercase | `clamp(48px, 6vw, 88px)` |
| **Track titles / card titles** | `Big Shoulders` | 800 | `0` / `1.0` uppercase | `32–56px` |
| **Body** | `Instrument Sans` | 400, 500, 600 | `0` / `1.6` | `17–19px` → `16px` |
| **Labels, track numbers, buttons, metadata** | `DM Mono` | 400, 500 | `0.06–0.12em` uppercase | `11–14px` |

- **Stencil is rationed:** at most **two** stencil blocks per page (e.g. the Side B flip and the footer mantra) plus the wordmark. Stencil everywhere stops being special.
- **Track numbers** (`A1`, `B2`) always use DM Mono in Lavender on dark and Indigo on paper, and sit top-aligned beside display text.
- **Measure:** body max `52ch`.
- **Hindi/Marathi:** when Devanagari copy is added, pair it with `Tiro Devanagari Marathi` (headings) / `Noto Sans Devanagari` (body). Never fake-bold.

```ts
// src/app/layout.tsx
import { Big_Shoulders, Big_Shoulders_Stencil, Instrument_Sans, DM_Mono } from 'next/font/google';
const display = Big_Shoulders({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-display' });
const stencil = Big_Shoulders_Stencil({ subsets: ['latin'], weight: ['900'], variable: '--font-stencil' });
const body    = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });
const mono    = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });
```
> Check the exact `next/font` export names against your installed Next.js version. Google merged the Big Shoulders families recently, and older exports may be named `Big_Shoulders_Display` / `Big_Shoulders_Stencil_Display`.

---

## 4. Layout, Grid & Shape

| Property | Desktop (`≥1280`) | Tablet (`768–1279`) | Mobile (`<768`) |
| :--- | :--- | :--- | :--- |
| Container | `1360px` max, `24px` gutters | `92vw` | `100%`, `20px` gutters |
| Grid | 12 col / 24px | 8 col / 20px | 4 col / 16px |
| Section padding | `112–120px` | `96px` | `72px` |

**Shape language (from the cassette):**
- Buttons and badges: `4px` / `2px` radius. Sharp, like tape labels.
- Cards: `10px` radius (cassette shell corners).
- Media: `6px` radius.
- Rings and reels: perfect circles only.
- **No pills.** v1 already banned pill-heavy UI; v2 keeps that.

---

## 5. Components (mapped to existing v1 files for a re-skin)

| v1 component | v2 name | Spec |
| :--- | :--- | :--- |
| `AnnouncementStrip` | **Leader Tape** | `Tape` bg, `1px Hairline` bottom, DM Mono 12px. Right: Gold text link `Cue it up →`. 🔶 **Text follows the featured event's `bookingStatus`:** `rsvp_open` / `tickets_live` → `● REC — {title} · {date} · RSVP OPEN` (or `TICKETS LIVE`); `coming_soon` → `CUED UP — {title} · {date}`; no upcoming event → `NEXT EXPERIENCE COMING SOON — STAY IN THE MIX` (no dot). A CMS `announcement.text` overrides only when set. The strip must never contradict the Now Playing card. |
| `Navbar` | **Tape Label Nav** | Emblem (`logo-mark-dark`, 44–52px) + stencil `MIXTAPE CLUB®` wordmark. Links in DM Mono with a Lavender track prefix: `A1 Experiences`, `B1 Collective`, `B2 Artists`, `A4 Culture`. CTA: Gold `JOIN THE CLUB`. **Below the nav: the Tape Counter**, a 2px hairline track `000 ─●─ 090` whose Gold fill + ring playhead shows scroll progress. On scroll the nav compacts to 60px with `rgba(21,25,26,.88)` + `backdrop-filter: blur(12px)`. Active route = Soundhole Ring dot before the label. |
| `MobileMenu` | **Tracklist Menu** | Full-screen Ink. Routes as tracklist rows (`A1 EXPERIENCES ……… ↗`) in Big Shoulders 48px. Bottom: Gold CTA + socials in mono. Focus trap; Esc closes. |
| `Hero` | **Press Play** | Left: mono kicker `SIDE A · LIVE MUSIC & CULTURE COLLECTIVE · CHH. SAMBHAJINAGAR`. Headline as a **3-track list**: `A1 PLAY IT. / A2 SING IT. / A3 FEEL IT.` (last line Gold). Body: `Your soundtrack. Our playground.` CTAs: Gold `EXPLORE EXPERIENCES ↗` + Cream outline `FLIP TO SIDE B ↓`. Right: emblem at 380–500px, rotated −3°, with the **Six Strings (M1)** running from it to the top and bottom of the hero (CSS lines at `39.65 / 43.75 / 47.85 / 51.86 / 56.05 / 60.06 %` of the emblem width, measured from the artwork). Footer bar: `EST. OCT 2026 // FIRST PRESSING: DIWALI JAM NIGHT`. **Photo variant:** a full-bleed live photo in ink→indigo duotone (`mix-blend-mode: luminosity` over Indigo) with the strings overlaid. Video follows the same treatment. |
| `Marquee` | **Removed** | Its job ("this is a music brand") is done by the Leader Tape and the Tape Counter. If an event is live, a one-line mono ticker may sit inside the Leader Tape, and only there. |
| `Pillars` | **Tracklist (A3 — What we do)** | 🔶 Each track has its **own** descriptor; never reuse the hero motto (A4 Community → `Fans, stories and the archive`). Four `<a>` rows: Lavender `A1` · Big Shoulders 56px title · dotted leader · Muted descriptor · Gold `↗`. Hover: row background `Tape`, the leader becomes a solid Gold line drawing left→right (300ms), the arrow shifts `+4,-4`. |
| `EventCard` | **J-Card** | Three panels: **Spine** (76px Ink, title in vertical Stencil Gold) · **Front** (Indigo, status badge, 4:5 poster, Big Shoulders title) · **Flap** (Cream: Date/Doors/Venue/Entry grid, run-of-night tracklist with times, CTAs). Mobile: spine stays left of the front; the flap wraps below. Hover (desktop): the flap lifts `translateY(-4px)` and the reels icon spins once. |
| `UpcomingEvents` | **Now Playing (A2)** | One featured J-Card plus a link to the archive. With 2+ events: featured J-Card + a compact list of spines (vertical stencil titles side by side, like tapes on a shelf; hover pulls one out `translateY(-12px)`). |
| Empty state | **The Tape Is Rewinding** | Replaces `SOMETHING IS LOADING...`. Shows Reels (M6) spinning backwards (reduced motion: static), the headline `THE TAPE IS REWINDING.`, the line `Next night is being recorded. Get first word.` and an inline Stay in the Mix form. |
| `About` | **Liner Notes (B1)** | Paper surface. Left: headline `WE'RE HERE FOR THE MUSIC. WE STAY FOR THE PEOPLE.` Right: one paragraph + a **credits list** (`Recorded in`, `First pressing`, `Founded by`, `Featuring`) in a mono label / Instrument value table with Ink hairlines. |
| `ArtistSpotlight` / `ArtistCard` | **Credits (B2)** | 🔶 **Required on the homepage** (missing on the live site). If zero artists are published, the section renders nothing, but the `B2 Artists` nav link stays. 4:5 portrait in **ink/indigo duotone**, which unifies phone photos of mixed quality. Name in Big Shoulders 32px; role line in mono `VOCALS, GUITAR · INDIE`. **`COLLECTIVE` badge** (Ink chip + Gold Soundhole Ring) renders **only when `isOfficialMember === true`**. Hover: the duotone fades to full colour (400ms). |
| `Gallery` / `LightboxModal` | **The Moments (A4) / Mixtape Archive** | Masonry, dense flow, 12px gaps, `6px` radius. Captions are tape labels: `JAM CIRCLE ········ 01 / 24`. Photos keep natural colour (unlike portraits). Lightbox: Ink 95%; counter as a tape counter `07 / 24`; ←/→/Esc; swipe; `VIEW THIS EXPERIENCE ↗`. |
| (new) | **The Flip** | Lavender Wave (M3) SVG, then a Lavender band with Stencil `FLIP THE TAPE.` and a mono Side B index. Marks Side A → Side B. Once per page. |
| `CommunityCTA` | **Record With Us (B3)** | Four **cassette cards**: Cream label strip (`REC 01 · ARTISTS`), Reels window (M6), Big Shoulders title, one line, Gold mono CTA. Paths: Play with us → artist app · Stay in the mix → waitlist · Partner with us → partnership · Book us → booking. Whole card is one `<a>`. Hover: the reels spin 1 turn. |
| `Footer` | **J-Card Back** | Cream surface. Stencil mantra `MADE OF MUSIC. BUILT ON MEMORIES.` 🔶 (lives **inside** the footer as its headline; appears once per page, never as a separate closing line above it) Four credit columns: **Side A**, **Side B**, **Follow**, **Fine print** (Privacy/Terms/Unsubscribe). Base line: `logo-mark-light` + `MIXTAPE CLUB® · CHH. SAMBHAJINAGAR · © 2026` + `End of Side B — rewind ↑`. |
| (Phase 2) `ClubPass` | **The Club Pass Cassette** | A physical-looking cassette card: Ink shell with 4 Cream corner screws, Lavender Wave window, Gold ring holding the member's initial, label strip with name + city + `MEMBER SINCE`. **Never print the pass token** (see security spec). |

### 5.1 Buttons

| Variant | Spec |
| :--- | :--- |
| **Primary** | Gold fill, Ink text, DM Mono 14px 500 uppercase `0.06em`, `4px` radius, 52px tall. Hover: `--gold-press` + a **ring offset** `box-shadow: 0 0 0 3px var(--ink), 0 0 0 5px var(--gold)`. |
| **Primary on paper** | Ink fill, Gold text. |
| **Secondary** | `1px` Cream (dark) / Ink (paper) border, transparent. Hover: fills with border colour, text inverts. |
| **Text link** | DM Mono uppercase + `→` / `↗`. Underline appears on hover. |
| **Play** | 56px circle, 3px Gold ring, Cream ▶. Used for video/audio only. |

### 5.2 Status Badges (`bookingStatus` → tape vocabulary)

| `bookingStatus` | Label | Style |
| :--- | :--- | :--- |
| `coming_soon` | `CUED UP` | Shell bg, Cream text |
| `rsvp_open` | `● REC · RSVP OPEN` | Gold bg, Ink text + Ink dot |
| `tickets_live` | `● REC · TICKETS LIVE` | Gold bg, Ink text + Ink dot |
| `sold_out` | `FULL TAPE · SOLD OUT` | Cream outline |
| `past` | `REWIND · RECAP` | Lavender bg, Ink text |

Always include the plain-language words (RSVP open, sold out). The tape term is flavour, not a replacement.

### 5.3 Forms

- Inputs: Shell bg, `1px Hairline` border, Cream text, 16px (prevents iOS zoom), 52px tall, `4px` radius.
- Labels: DM Mono 12px uppercase above the field. Never placeholder-only.
- **Focus: the Soundhole Ring.** `outline: 2px solid var(--gold); outline-offset: 3px` on every focusable element sitewide.
- Checkboxes (consent): 20px square, `2px` Cream border, Gold check on Ink. Email and WhatsApp consent stay **separate and unchecked by default**.
- Errors: `#EF4444` text below the field + `aria-describedby`.
- Success: the confirmation renders as a **mini J-Card** (`YOU'RE ON THE TAPE.` + RSVP code in mono).

---

## 6. Motion — Tape Physics

Motion should feel like a machine: linear and mechanical, never bouncy.

| Element | Trigger | Behaviour | Duration / Ease |
| :--- | :--- | :--- | :--- |
| **Tape Counter** | Scroll | Gold fill + ring track page progress | Scroll-linked, no easing |
| **Hero headline** | Load | Tracks "load" one by one: each line clips up from a 0-height mask, A1→A2→A3, 90ms stagger | 500ms `cubic-bezier(.2,.7,.1,1)` |
| **Six Strings** | Hover on hero CTA / load | Strings "pluck": a 1–2px horizontal sine wobble, staggered 40ms per string | 350ms, then settle |
| **Reels** | Hover on Record card / J-card; empty state | Rotate 360° linearly. Empty state rotates backwards continuously. | 1.2s linear |
| **Tracklist row** | Hover | Dotted leader → solid Gold line, drawn left→right | 300ms `ease-out` |
| **The Flip** | Enter viewport | The wave path morphs from flat to curved | 700ms `ease-in-out`, once |
| **Page transition** | Route change | Six Strings wipe: six vertical cream bars sweep across, then the new page fades in | 320ms total |
| **Media** | Hover | Duotone → colour (artists); `scale(1.03)` (gallery) | 400ms |

**Reduced motion (`prefers-reduced-motion: reduce`):** the Tape Counter stays static and hidden, there are no plucks, spins or morphs, page transitions become a 150ms opacity fade, and the hero video swaps to its poster. Wrap everything in `<MotionConfig reducedMotion="user">`.

---

## 7. Imagery

- **Live photography is unchanged from v1:** direct flash, grain, motion blur, candid crowd. No stock, no AI imagery.
- **Duotone system:** artist portraits and the hero photo variant use an Ink→Indigo duotone. This makes photos from different phones and lighting look like one series, which matters while the archive is young.
- **Gallery photos stay in natural colour.** Memories should look real.
- **Poster template:** 4:5. The Indigo front panel of the J-Card is the default background when no poster is uploaded (title set in Big Shoulders over Indigo, which is a valid poster on its own).
- Asset specs (formats, sizes, weights) are unchanged from v1 §7.

---

## 8. Logo Usage

v1 §2B rules stand (file variants, minimum sizes, trimming/compression). v2 adds:

- **The emblem is now a hero object**, shown at ≥ 380px in the hero with the Six Strings extension. This lockup ("emblem + strings") is the brand's signature visual.
- **Navbar:** `logo-mark-dark` 44–52px + stencil wordmark (live text, not an image).
- **Footer (Cream surface):** `logo-mark-light`.
- **Never place the emblem on Lavender or Indigo**: its own tape window would disappear into the surface.
- The UI palette now *comes from* the emblem, so the v1 rule "don't recolor the emblem to orange" is simply true by default.

---

## 9. Voice & Copy System

One job per line. No tagline stacking.

| Surface | Line |
| :--- | :--- |
| Hero headline | `PLAY IT. SING IT. FEEL IT.` (from the community motto) |
| Hero support | `Your soundtrack. Our playground.` |
| About headline | `WE'RE HERE FOR THE MUSIC. WE STAY FOR THE PEOPLE.` |
| Community CTA | `THE CLUB IS ALWAYS OPEN.` |
| Footer mantra | `MADE OF MUSIC. BUILT ON MEMORIES.` |
| Empty state | `THE TAPE IS REWINDING.` |
| RSVP success | `YOU'RE ON THE TAPE.` |

**Retired:** `WE DON'T JUST PLAY MUSIC. WE CREATE MOMENTS.` (too generic to own) and `NOT JUST A SHOW. A WHOLE CULTURE.` (keep it for social and press, not the UI).

**Microcopy vocabulary:** Cue it up (preview) · Rec (open/live) · Rewind (past/archive) · Flip (go to Side B) · Liner notes (about) · Credits (artists) · Tracklist (schedule/lineup). Every route name stays plain English (`/experiences`, `/artists`) for SEO and clarity.

---

## 10. Page Blueprints

| Route | Structure |
| :--- | :--- |
| `/` | Leader Tape · Nav + Tape Counter · **Side A:** A1 Press Play · A2 Now Playing · A3 Tracklist · A4 The Moments · **The Flip** · **Side B:** B1 Liner Notes · B2 Credits · B3 Record With Us · J-Card Back |
| `/experiences` | Tab bar as tape sides: `SIDE A · UPCOMING` / `SIDE B · REWIND (PAST)`. Upcoming = J-Cards. Past = a **tape shelf** of spines (vertical stencil titles), each opening its recap. Category filter chips in mono. |
| `/experiences/[slug]` | **The unfolded J-Card:** spine as a sticky left rail (desktop) holding title + status + RSVP CTA; front = poster + headline; flap = Date/Venue/Entry, lineup tracklist linked to artists, run-of-night, house rules, map. `past` → Rewind mode: recap paragraph, aftermovie (Play button), Moments grid. |
| `/collective` | Long-form Liner Notes: manifesto, the four tracks (pillars), team as credits, timeline as a tracklist of pressings (`VOL. 01 — DIWALI JAM NIGHT · OCT 2026`). |
| `/artists` | Credits grid with genre chips + `COLLECTIVE / FEATURED GUEST` filter. CTA band: `Play with us →`. |
| `/artists/[slug]` | Duotone portrait (colour on hover), name in Big Shoulders 120px, role line, bio, embeds (Play button), tracklist of events they played. |
| `/culture` | Mixtape Archive: filter `ALL · LIVE · CROWD · BACKSTAGE · PORTRAITS` as mono tabs; masonry; Lightbox. Phase 2 Behind the Sound stories as liner-note articles. |
| `/get-involved` | Four Record cards as tabs (`REC 01–04`). The selected card's reels spin; the form below sits on Shell. |
| `/club-pass` (P2) | The Club Pass Cassette, centred on Ink, with "Add to wallet / Download" actions. |
| Legal pages | Paper surface, Instrument Sans 17px, mono section numbers. Plain, readable, no motifs. |
| `/admin/*` | **Tokens only, no motifs.** Ink/Shell/Cream/Gold with Instrument Sans + DM Mono. A tool, not a show. |

---

## 11. Implementation Tokens (Tailwind v4)

```css
/* src/app/globals.css */
@theme {
  --color-ink: #15191A;
  --color-tape: #1C2124;
  --color-shell: #272D30;
  --color-hairline: #343B3F;
  --color-cream: #FFF7EE;
  --color-paper: #F9E8D6;
  --color-lavender: #9C99C4;
  --color-indigo: #635E94;
  --color-gold: #F6C83B;
  --color-gold-press: #EFC136;
  --color-rec: #F15B36;
  --color-muted-ink: #A3A9AD;
  --color-muted-paper: #5E564E;

  --font-display: var(--font-display), Impact, sans-serif;
  --font-stencil: var(--font-stencil), Impact, sans-serif;
  --font-body: var(--font-body), system-ui, sans-serif;
  --font-mono: var(--font-mono), ui-monospace, monospace;

  --radius-label: 2px;
  --radius-button: 4px;
  --radius-media: 6px;
  --radius-shell: 10px;

  --ease-tape: cubic-bezier(.2,.7,.1,1);
}

:focus-visible { outline: 2px solid var(--color-gold); outline-offset: 3px; }
```

---

## 12. Accessibility (carried forward + v2 additions)

- WCAG 2.2 AA; only the approved pairs in §2.3.
- Vertical spine text (`writing-mode`) is **decorative duplication**. The real title also appears horizontally in the J-Card front (screen readers get one title; the spine gets `aria-hidden="true"`).
- Track numbers (`A1`) are `aria-hidden`. Links carry plain names.
- Six Strings, reels, wave and tape counter are all `aria-hidden="true"`.
- Touch targets ≥ 44px; the Tape Label Nav collapses to the Tracklist Menu below 768px.
