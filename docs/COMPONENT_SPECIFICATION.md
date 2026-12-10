# COMPONENT_SPECIFICATION — AROHA 2027

Process (mandatory): Research → Design proposal → Approval → Implement → Browser review → Refine → Approval. One component per task. Names below are canonical. "Src" = current repo state.

## 1. Inventory

### Global
| Component | Src | Purpose / responsibilities | Props | Data | States | Responsive | Interactions | A11y | Depends on |
|---|---|---|---|---|---|---|---|---|---|
| `AppShell` | `App.jsx` (nested `<main>` in pages = defect) | Skip link, header, single `<main id="main">`, footer, scroll reset, route focus | `children` | — | — | — | Route change → scroll top, focus `<h1>` | One `main` landmark; skip link first tab stop | `SiteHeader`, `SiteFooter` |
| `AnnouncementStrip` | none | One-line notice (e.g. "Date to be announced") | `text`, `href?`, `dismissible` | `site.js` | shown/dismissed (sessionStorage optional) | single line, truncates at 320px | Dismiss button | `role="region"` label; dismiss 44px | — |
| `SiteHeader` | `Navbar.jsx` | Monogram, presenting college seals, primary nav, CTA, mobile menu | — | `navigation.js` | default, scrolled (border), menu-open | ≥1024 inline; <1024 menu | Toggle, Esc closes, link closes | `nav` label, `aria-expanded`, focus trap in open menu, `aria-current` | `NavLink`, `Button` |
| `SiteFooter` | `Footer.jsx` | Nav, contact, disclaimers | — | `navigation.js`, `contact.js` | — | 4→2→1 columns | — | `footer` landmark, link labels | — |
| `PageHeader` | inline `.page-hero` repeated | Eyebrow + H1 + intro for inner pages | `eyebrow`, `title`, `intro` | — | — | type scales | — | single H1 | — |
| `NotFoundPage` | `NotFound.jsx` | Branded 404 + links | — | `navigation.js` | — | stack | — | focus H1 | `Button` |

### UI primitives
| Component | Purpose | Props | States |
|---|---|---|---|
| `Button` / `ButtonLink` | CTA (primary/secondary), internal `Link` or external `<a>` | `variant`, `href`/`to`, `external`, `icon` | default/hover/active/focus/disabled |
| `TextLink` | Inline/arrow link | `to`, `external` | hover/focus |
| `Badge` | Edition/status/category | `tone`, `children` | — |
| `Eyebrow` | Section label | `children` | — |
| `SectionHeading` | Eyebrow + H2 + optional aside | `eyebrow`, `title`, `aside` | — |
| `ResponsiveImage` | Image with ratio, alt, lazy, fallback tile | `src`, `alt`, `ratio`, `sizes`, `fallbackLabel` | loading, loaded, error |
| `Marquee` (optional, Phase 4 only if approved) | Looping text strip | `items`, `speed` | paused under reduced motion → static wrap |

### Home sections (Phase 4, in order)
| Component | Purpose | Layout archetype (desktop → mobile) | Data | Acceptance focus |
|---|---|---|---|---|
| `HomeHero` | Identity + one CTA; AROHA mark with "International UG Fest" under it | Full-bleed ink; display wordmark left-aligned over 12-col, kaleidoscope mark right → mark above wordmark | `site`, `festival` | H1 present; CTA "Explore events"; no horizontal overflow at 320px |
| `FestivalIntro` | One-paragraph pitch + KALEIDOSCOPE meaning | Asymmetric 5/7 text split on ink-900 → stacked | `festival.intro` | Copy approved |
| `DateAnnouncement` | Date or "To be announced"; countdown only if date confirmed | Single wide band, large numerals, amber → stacked | `festival.dates` | Never shows a date unless `confirmed` |
| `AttractionsStrip` | Midway/Stage/Food (if confirmed for 2027) | Horizontal numbered rows `.01–.03`, hairline dividers → vertical list | `attractions.js` | Each tagged Previous edition until confirmed |
| `FeaturedEvents` | 5–6 events as numbered list | Editorial list rows + one image preview on hover (desktop) → list only | `events.js` (`featured`) | Links to `/events/:id` |
| `AboutPreview` | Identity teaser | Paper-surface section, two columns → stacked | `festival` | Link to `/about` |
| `GalleryPreview` | 3–5 previous-edition images | Asymmetric mosaic → 2-col grid | `gallery.js` | Labelled Previous edition; hidden if none |
| `FinalCta` | Close | Full-bleed amber-on-ink band, one CTA | — | One primary action |

### Inner pages
| Component | Parts | Notes |
|---|---|---|
| `EventsPage` | `PageHeader`, `CategoryFilter`, responsive event cards, dynamic count, empty state | Confirmed 2027 lineup only |
| `EventDetailPage` | Event heading, optional supplied event facts, `RelatedEvents` (same category, max 3), back link | Omit unavailable fields |
| `SchedulePage` | `PageHeader`, `ScheduleDay` list (grouped by date; time, event, venue), empty state | no data → empty state |
| `GalleryPage` | `PageHeader`, `GalleryGrid`, `Lightbox` | |
| `AboutPage` | `PageHeader`, narrative sections, concept explainer | uses approved copy |
| `SponsorsPage` | `PageHeader`, one sponsor card per prize sponsor that has a logo, tier groups, empty state | no sponsor with a logo → empty state |
| `VenuePage` | `PageHeader`, address, map link (static link, no embed in v1), travel, accessibility | |
| `ContactPage` | `PageHeader`, `ContactList` (email, phone, socials), organiser block | no form |

### Data-driven
`EventTile`, `EventFacts`, `ScheduleDay`, `GalleryGrid`, `SponsorTier`, `ContactList`, `FeaturedEvents`, `AttractionsStrip` read from `src/data/*` only; event artwork is generated from event initials and category palette.

## 2. Per-component spec template (required at proposal stage)
Responsibilities · props · data · visual states · desktop/mobile layout · interactions · a11y · acceptance criteria (testable, from TESTING_AND_ACCEPTANCE) · mock/screenshot at 1440 and 390.

## 3. Specific specs (key components)

**SiteHeader** — Desktop: brand left, 7 links, CTA right, 72px. Mobile: brand + 48×48 toggle; menu is a full-screen dialog-like panel (`aria-modal` not used; implemented as disclosure with focus management: focus moves to first link on open, returns to toggle on close, Esc closes, body scroll locked). Scrolled state adds bottom border only. The two presenting college seals sit with the monogram at header scale as a separate group: the college logo as supplied (`scms-seal.png`) and the reversed 50th-anniversary seal (`scms-50th-seal-light.png`). Both files are transparent, so the seals sit straight on the dark bar with no backing plate, card, border or shadow. The college logo keeps its white gear face and black lettering; the anniversary seal uses reversed light-ink artwork with the gold medallion untouched and the green lifted in lightness. They stay in the header at every width rather than in the hero. A single hairline separates the monogram from the seal group; the seals keep their existing header scale so the event mark stays primary. `InstitutionalSeals` supplies both seals and reads the anniversary switch from `site.js`.

**InstitutionalSeals** — Reusable seal group (`InstitutionalSeal` for one seal). `variant="dark"` maps to the artwork for dark surfaces; `variant="light"` maps to the artwork for light surfaces, always chosen explicitly by the call site. The college supplied its logo as one transparent file with a white face, so both variants use `scms-seal.png`; only the anniversary seal has two separate files (`50th Anniversary.jpg-Photoroom.png` and `scms-50th-seal-light.png`). `size` selects a CSS height preset (`sm` header, `lg` About credit); width follows each file's own aspect ratio and the intrinsic `width`/`height` attributes prevent layout shift. The anniversary seal renders only while `institutionInfo.anniversary.active` is true, so disabling the anniversary in `src/data/site.js` removes its text and its seal together. Alt text is per seal and short (`SCMS institutional seal`, `SCMS 50th anniversary seal`) because the visible institution name sits next to the group; the full name is never repeated in both places. Used by `SiteHeader` (dark) and `AboutPage` (light). The footer and the second header menu credit the institution in text only — no third or fourth seal.
**ResponsiveImage** — Always sets `width`/`height` or ratio to prevent CLS; `loading="lazy"` except hero; `decoding="async"`; on error shows typographic tile with event initial and `alt` retained; no broken-image icon.
**Lightbox** — Native `<dialog>` modal; opens from gallery button; ←/→ navigate, Esc closes, focus returns to trigger; caption + credit; image preloads neighbours; swipe on touch; wraps `prefers-reduced-motion` (no transitions).
**EventFacts** — `<dl>` for registration type, fee, eligibility, team size and team limit (the category is the eyebrow and the caption); prize list with each prize amount and its sponsor; an "Event coordinators" block with the student coordinator first, then the faculty coordinator. Each coordinator shows the name, optional detail, a click-to-call phone link and a mail link. A role with no data is left out, and the whole block is left out when neither role is confirmed. `EventRules` renders the event's own introduction, then each section heading with its bullet points.
**CategoryFilter** — Button group (`aria-pressed`), "All" default, updates list without route change; URL `?category=` for shareability; empty-result state with "Clear filter".
**EventsPage event cards** — At mobile widths, use a native horizontal scroller with touch momentum and snapping. Only "All events" repeats the complete event list in three visual copies and recentres by one copy after scrolling; repeated copies are hidden from assistive technology and keyboard focus. A selected category renders only its matching events once and ends naturally at the last card. Changing the category returns the track to its beginning. Mouse drag is supported without taking over touch scrolling. At tablet and desktop widths, show the existing non-scrolling grid.

## 4. Existing-code issues to resolve per component
Duplicate `<main>` (all pages) → AppShell; undefined CSS vars; 2 "empty-state" patterns; `.hero` prism art and `.gradient-word` (palette violation); dead CSS (`.intro-section`, `.pillar-*`, `.home-cta`, `.cta-orbit`, `.pass-*` if pass removed); `Navbar.css`/`Footer.css` minified on one line; unused `hero.png`, `react.svg`, `vite.svg`; `<link rel="preload" as="font" />` with no href.
