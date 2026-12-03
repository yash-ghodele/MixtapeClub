# MIXTAPE CLUB — Design System & UI/UX Specification

**Version:** 1.0  
**Creative Direction:** Underground Editorial × Dark Immersive Experience  
**Wordmark:** `MIXTAPE CLUB` / `MIXTAPE CLUB™` *(use `®` only after formal trademark registration)*  

---

## 1. Brand & Aesthetic Philosophy

MIXTAPE CLUB® blends **underground gig-poster typography** with **contemporary dark editorial polish**. It must never look like a corporate event agency, a generic wedding planner, or a template band site.

### Five Guiding Design Principles
1. **Typography is Architecture:** Oversized condensed headlines carry structural weight—often bleeding near container edges or framing photography.
2. **Photography Carries Emotion:** Prioritize authentic live-event photography (direct flash, natural film grain, motion blur, dark stage lighting, candid crowd frames) over sterile stock or AI imagery.
3. **Surgical Accent Usage:** Mixtape Orange (`#F15B36`) is a high-voltage signal color (~10% of viewport), never a washed-out background flood.
4. **Intentional, Controlled Motion:** Animations reinforce editorial pacing (staggered reveals, smooth parallax, tactile hover transitions) rather than gimmicky bounce effects.
5. **Every Section Converts:** Every scroll stop guides visitors toward an experience, artist, community pass, or collaboration.

### Surface Ratio Rule
- **70%** Dark surfaces (`#111111`, `#171717`, `#292929`)
- **20%** Photography & video media
- **10%** Brand accents (`#F15B36`, `#F1EEE7`, and sparse `#D6EF69`)

---

## 2. Color System & Design Tokens

### 2.1 Core UI Palette

| Token Name | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Almost Black** | `--bg-primary` | `#111111` | Primary page canvas |
| **Deep Charcoal** | `--bg-elevated` | `#171717` | Alternating sections, sticky nav backdrop |
| **Charcoal Surface** | `--bg-card` | `#292929` | Cards, form inputs, drawers, modals |
| **Hairline Border** | `--border-subtle` | `#2E2E2E` | Editorial grid dividers, card borders |
| **Warm Editorial White** | `--text-primary` | `#F1EEE7` | Primary headings, body text, high-contrast labels |
| **Muted Grey** | `--text-secondary` | `#777777` | Metadata, captions, disabled states, placeholders |
| **Mixtape Orange** | `--accent-orange` | `#F15B36` | Primary CTAs, active indicators, marquee dots, hover accents |
| **Acid Lime (Optional)** | `--accent-lime` | `#D6EF69` | Sparse interactive highlights, "LIVE / NEW" badges, limited drops |
| **Semantic Error** | `--status-error` | `#EF4444` | Form validation errors |
| **Semantic Success** | `--status-success` | `#22C55E` | Confirmed registrations, verified QR check-ins |

### 2.2 Official Logo Brand Palette (Derived from `brand/logo/`)
The official emblem—a **cassette tape merged with an acoustic guitar soundhole and five strings**—carries its own secondary nostalgia palette:
- **Logo Ink:** `#15191A` (cassette shell)
- **Logo Warm Cream:** `#FFF7EE` / `#F9E8D6` (outer dark-mode keyline, bottom plate, stencil wordmark)
- **Logo Lavender / Indigo Wave:** `#9C99C4` / `#635E94` (tape window gradient waves)
- **Logo Soundhole Gold:** `#F6C83B` / `#EFC136` (center acoustic ring highlight)
- **Light-Surface Wordmark:** `#1F2937` (stencil `"Mixtape Club"` text for light backgrounds)

*Guideline:* Do not recolor the logo emblem to `#F15B36`; let the cassette emblem keep its authentic `#FFF7EE` + `#9C99C4` + `#F6C83B` identity against `#111111` surfaces, while `#F15B36` drives UI interactions and CTAs.

---

## 2B. Logo Asset Usage & Identity Guidelines

Source assets live in `brand/logo/` (all `2000x2000` 32-bit ARGB PNGs):

| Source File | Visual Variant | Where to Use |
| :--- | :--- | :--- |
| `Dark BG.png` | Emblem only with `#FFF7EE` outer keyline | Compact sticky Navbar mark, Footer icon, Club Pass dark card, mobile header (`#111111` / `#171717` surfaces) |
| `Dark BG (2).png` | Full lockup (emblem + `#FFF7EE` stencil `"Mixtape Club"` wordmark) | Hero/About brand stamp, Footer lockup, Splash/loading states, Dark Open Graph social cards |
| `Light BG.png` | Emblem only (no outer cream border) | Light-surface print passes, bright poster overlays, badges |
| `Light BG (2).png` | Full lockup (emblem + `#1F2937` stencil `"Mixtape Club"` wordmark) | Resend transactional email headers (light email clients), printable QR tickets, Press/Partner PDF kit |
| `Transparent.png` | Clean transparent emblem mark | Browser `favicon.ico` / `icon.png`, `apple-touch-icon`, watermarks, subtle background seal |

### Clearspace, Sizing & Web Optimization Rules
- **Minimum Size:** Never render the emblem smaller than `32px` wide (UI icon) or the full lockup smaller than `110px` wide (to preserve the 5 guitar strings and stencil `"Mixtape Club"` legibility).
- **Dark-Mode Legibility:** Always use `Dark BG.png` or `Dark BG (2).png` (which include the `#FFF7EE` outer keyline) on `#111111`–`#292929` surfaces so the `#15191A` cassette shell never blends into the dark canvas.
- **Navbar Pairing:** On desktop sticky navigation, pair the trimmed `Dark BG.png` cassette mark (`36px–40px`) beside the crisp typographic `MIXTAPE CLUB` wordmark (or use the trimmed `Dark BG (2).png` lockup), keeping `aspect-ratio` locked and zero distortion.
- **Web Export Requirement:** The raw `2000x2000` PNGs (`~1 MB` each) have wide padding and must be **trimmed & compressed** into `public/logos/` (`WebP`/`PNG` at `<= 30 KB` for UI marks, plus `32x32` / `180x180` / `512x512` icon sizes) before production deployment.

### 2.3 Contrast & Accessibility Rules
- `#F1EEE7` on `#111111` provides >15:1 contrast (passes WCAG AAA).
- `#F15B36` text on `#111111` passes WCAG AA for large/bold text (`>= 18px` bold or `>= 24px`); for small body badges/buttons using `#F15B36` fill, use `#111111` dark ink text on the orange fill (`#111111` on `#F15B36` gives stronger legibility than white on orange).
- `#777777` on `#111111` should be reserved for decorative/secondary metadata or bumped to `#9A9A9A` where strict AA normal-text contrast (`4.5:1`) is required.

---

## 3. Typography System

Loaded via `next/font/google` for zero layout shift (CLS = 0):

| Role | Font Family | Weights | Tracking / Leading | Typical Scale (Desktop → Mobile) |
| :--- | :--- | :--- | :--- | :--- |
| **Hero & Display** | `Anton` (fallback: `Bebas Neue`) | `400` / `700` | Tracking `-0.02em`, Leading `0.92–0.98`, Uppercase | `88px–120px` → `64px–80px` (Tablet) → `44px–60px` (Mobile) |
| **Section Headings** | `Space Grotesk` | `600`, `700` | Tracking `-0.02em`, Leading `1.05–1.15` | `36px–56px` → `28px–36px` |
| **Body Copy** | `Inter` | `400`, `500` | Tracking `0`, Leading `1.6` | `16px–18px` → `15px–16px` |
| **Labels, Tags, Dates** | `DM Mono` | `400`, `500` | Tracking `0.08em`, Uppercase | `11px–13px` |

### Editorial Type Pairing Pattern
- **Eyebrow Label (`DM Mono`):** `02 / THE EXPERIENCE` in `#F15B36` or `#777777`
- **Headline (`Anton` or `Space Grotesk`):** `THE NEXT TRACK IS YOURS.` in `#F1EEE7`
- **Supporting Paragraph (`Inter`):** Max line width `62ch` for comfortable reading.

---

## 4. Layout, Grid & Spacing

| Property | Desktop (`>= 1280px`) | Tablet (`768px–1279px`) | Mobile (`< 768px`) |
| :--- | :--- | :--- | :--- |
| **Max Container Width** | `1440px` (`90vw` fluid inner width) | `92vw` | `100%` with `20px` side gutters |
| **Column Grid** | `12 columns`, `24px` gutter | `8 columns`, `20px` gutter | `4 columns`, `16px` gutter |
| **Section Vertical Spacing** | `120px–160px` | `96px–120px` | `72px–96px` |
| **Border Radius** | `2px–8px` (sharp editorial corners; avoid pill-heavy SaaS bloat) | `2px–8px` | `2px–6px` |

---

## 5. Component Specifications

### 5.1 Announcement Strip & Header Navigation
- **Announcement Strip:** Full-width `36px` bar above nav (`#F15B36` bg with `#111111` bold `DM Mono` text, or `#171717` with `#F15B36` border/arrow). Only rendered when CMS `announcement.active === true`.
- **Desktop Nav (`72px` height, compacts to `60px` on scroll):**
  - Background: transparent over hero → `rgba(17, 17, 17, 0.85)` with `backdrop-filter: blur(12px)` and `1px solid #292929` bottom border on scroll.
  - Left: Trimmed `Dark BG.png` cassette-guitar mark (`36px–40px`) paired with `MIXTAPE CLUB` typographic wordmark (or `Dark BG (2).png` lockup).
  - Center: `Experiences`, `Collective`, `Artists`, `Culture` (`DM Mono` or `Space Grotesk` uppercase, orange dot/underline on active route).
  - Right: `JOIN THE CLUB` primary rectangular CTA (`2px–4px` radius).
- **Mobile Nav:** Wordmark left, Menu toggle right; opens a full-screen `#111111` overlay with oversized stacked `Anton` route links (`01 HOME`, `02 EXPERIENCES`, etc.), social links, and `JOIN THE CLUB` CTA.

### 5.2 Hero Section (`85–95vh`)
- **Background Layer:** Full-bleed CMS photo (`object-cover`) or muted auto-loop `<video playsInline muted loop poster="...">` with dark radial/linear vignette (`linear-gradient(to top, #111111 8%, rgba(17,17,17,0.45) 55%, rgba(17,17,17,0.65) 100%)`) for guaranteed text legibility.
- **Content Layer:** Left-aligned editorial stack:
  - Mono tag: `INDEPENDENT MUSIC & CULTURE COLLECTIVE`
  - Hero Display (`Anton`): `WE DON'T JUST PLAY MUSIC. WE CREATE MOMENTS.`
  - Supporting copy (`Inter`): `Where artists meet audiences, music becomes culture, and every gathering becomes a memory.`
  - Dual CTAs: Primary solid `#F15B36` (`EXPLORE EXPERIENCES ↗`) + Secondary ghost `#F1EEE7` border (`DISCOVER THE COLLECTIVE ↓`).
- **Editorial Accents:** Vertical rotated mono label on the right edge (`YOUR SOUNDTRACK. OUR PLAYGROUND.`) and bottom-bar metadata (`EST. INDIA // LIVE EXPERIENCES`).

### 5.3 Marquee Strip
- Full-bleed horizontal band bounded by `1px solid #292929` top/bottom hairlines.
- Repeating phrase: `MUSIC • PEOPLE • EXPERIENCES • CULTURE •` with `#F15B36` separator dots.
- Smooth CSS/Framer GPU-accelerated infinite translate; pauses on hover and disables automatically under `@media (prefers-reduced-motion: reduce)`.

### 5.4 Four Pillars Grid
- Desktop: 4 equal columns (`1fr 1fr 1fr 1fr`); Tablet: 2x2; Mobile: 1 column stacked.
- Each card: `1px solid #292929`, index tag (`01 /`), bold `Space Grotesk` title, concise 1-line descriptor, and bottom-right `↗` icon.
- Hover: Background shifts `#171717` → `#292929`, `2px` `#F15B36` bottom border reveal, arrow translates `(+4px, -4px)`. Entire card is an accessible `<Link>`.

### 5.5 Event Card (`EventCard.tsx`)
- Poster frame (`3:4` or `4:5` vertical concert poster aspect ratio) with `overflow-hidden` subtle `1.04x` image scale on hover.
- Top-left status badge in `DM Mono`:
  - `TICKETS LIVE` (`#F15B36` bg, `#111111` ink)
  - `LIMITED` (`#D6EF69` bg, `#111111` ink)
  - `COMING SOON` / `SOLD OUT` / `PAST ARCHIVE` (`#292929` bg, `#F1EEE7` ink)
- Metadata stack: Category tag (`LIVE MUSIC · ACOUSTIC`), `Space Grotesk` title, Date & Venue in `DM Mono`, performing artists line, and full-width bottom action (`EXPLORE EVENT ↗` or `GET TICKETS ↗`).
- **Empty State:** When `upcomingEvents.length === 0`, display an intentional editorial card: `SOMETHING IS LOADING...` with an inline **Stay in the Mix Waitlist** (Phase 1) / Club Pass notify input (Phase 2).

### 5.6 Artist Card (`ArtistCard.tsx`)
- Portrait (`1:1` or `4:5`) with subtle film-grain/duotone hover lift.
- Displays Artist Name, Primary Genre(s) (`DM Mono` tag), 1-line bio snippet, and optional `COLLECTIVE` badge *only* when `isOfficialMember === true`.

### 5.7 Gallery Masonry & Lightbox
- Desktop/Tablet: CSS multi-column or responsive masonry grid (`3–4` cols desktop, `2` cols mobile) mixing landscape, portrait, and square frames with `8px–12px` gaps.
- Subtle bottom caption reveal on hover (Event Name + Photographer credit).
- **Lightbox Modal:** Fullscreen `#111111/95` backdrop, `Esc` to close, `←` / `→` keyboard arrows + swipe gestures on mobile, image caption & linked event button (`VIEW THIS EXPERIENCE ↗`).

### 5.8 Buttons & Forms
- **Primary Button:** `#F15B36` fill, `#111111` bold `DM Mono` uppercase text, `2px` radius, hover darkens/shifts to `#F1EEE7` with `#111111` text or subtle translate.
- **Secondary Button:** `1px solid #F1EEE7` (or `#777777`), transparent fill, `#F1EEE7` text, hover fills `#F1EEE7` with `#111111` text.
- **Form Inputs:** `#171717` / `#292929` background, `1px solid #3A3A3A` border, `16px` font size (prevents iOS zoom on focus), `#F15B36` focus ring, crisp inline validation messages.

---

## 6. Motion & Interaction Rules

| Element | Trigger | Animation Behavior | Library |
| :--- | :--- | :--- | :--- |
| **Hero Headline** | Initial load | Staggered masked vertical slide (`y: 24 -> 0`, `opacity: 0 -> 1`, `0.5s` ease-out) | Framer Motion |
| **Hero Media** | Scroll | Subtle vertical parallax / slow `1.0 -> 1.06` scale scrub | Framer Motion / GSAP |
| **Marquee** | Continuous | Linear horizontal loop (`30s` duration); stops if reduced motion enabled | CSS Keyframes |
| **Cards (Pillar/Event/Artist)** | Viewport entry & Hover | Subtle fade-up on scroll (`once: true`); image scale + arrow shift on hover | Framer Motion |
| **Page Transitions** | Route change | Clean `150ms` opacity fade | Next.js / Framer Motion |
| **Mobile Menu** | Click | Fullscreen clip-path / opacity reveal with focus trap | Framer Motion |

**Hard Accessibility Rule:** Wrap motion providers in `<MotionConfig reducedMotion="user">` and ensure all GSAP ScrollTriggers check `window.matchMedia('(prefers-reduced-motion: reduce)')`.

---

## 7. Media & Asset Guidelines

| Asset Type | Format | Target Dimensions / Aspect | Optimization Rule |
| :--- | :--- | :--- | :--- |
| **Hero Photo** | WebP / AVIF | `1920x1080` (`16:9` / `16:10`) | `< 350 KB`, priority preloaded |
| **Hero Video** | MP4 (H.264) + WebM | `1280x720` or `1920x1080`, `8–12s` loop | `< 4 MB`, `muted`, `playsInline`, static WebP poster required |
| **Event Posters** | WebP | `1080x1350` (`4:5`) | `< 200 KB` |
| **Artist Portraits** | WebP | `900x1125` (`4:5`) or `1000x1000` | `< 150 KB`, focal point centered on face |
| **Gallery Photos** | WebP / AVIF | Preserved aspect (max `1800px` long edge) | Lazy-loaded, blur placeholder |
| **Brand Logo & Lockups** | Trimmed WebP / PNG (`public/logos/`) | `512px` / `2x` UI | Exported from `Mixtape Club logo/` (`Dark BG`, `Light BG`, `Transparent`), `< 30 KB` |
| **Favicon & App Icons** | ICO / PNG (`Transparent.png`) | `32x32`, `180x180`, `512x512` | Placed in `src/app/icon.png` & `apple-icon.png` |
| **UI Icons** | Inline SVG (`lucide-react`) | Vector | Crisp at all DPRs |
