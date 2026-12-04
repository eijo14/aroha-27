# TESTING_AND_ACCEPTANCE — AROHA 2027

All criteria are pass/fail. IDs referenced from DEVELOPMENT_ROADMAP.

## 1. Global acceptance (every task)
| ID | Criterion | Method |
|---|---|---|
| G1 | `npm run lint` exits 0 | CLI |
| G2 | `npm run build` exits 0; JS ≤ 120 kB gzip initial, CSS ≤ 25 kB gzip | CLI output |
| G3 | No console errors/warnings on the affected route at 1440, 768, 390 | Browser devtools |
| G4 | `document.documentElement.scrollWidth <= innerWidth` at 320, 390, 768, 1024, 1440, 1920 | devtools script |
| G5 | axe-core (browser extension/`npx @axe-core/cli`) reports 0 serious/critical on affected route | axe |
| G6 | Keyboard-only pass: all controls reachable, focus visible | manual |
| G7 | Reduced motion on: no transform/entrance animation | devtools emulation |
| G8 | No unconfirmed content shown as current (each historical item has `Previous edition` badge or notice) | content review vs CONTENT_INVENTORY |
| G9 | Screenshots at 1440 and 390 attached to the approval request | — |
| G10 | Owner approval recorded before the next task starts | — |

## 2. Page criteria
| Page | Criteria |
|---|---|
| `/` | One `<h1>`; sections in specified order; primary CTA → `/events`; date shows "To be announced" unless `festival.dates.confirmed`; no section layout repeated adjacently; LCP element ≤ 2.5s on throttled mobile |
| `/events` | Circular carousel shows the filtered 2027 events from `EVENTS`; pointer and keyboard activation open `/events/<id>`; no previous-edition or 2026 lineup messaging; every category filter updates the count; small filters do not duplicate cards; phone swipe works without page-level horizontal overflow |
| `/events/:id` | Known id renders title and category plus only supplied event facts; unknown id renders `NotFoundPage`; related events ≤3, same category, excluding self; back link works |
| `/schedule` | With `[]` shows empty state; with fixture data groups by date ascending, time ascending; no entry rendered without date+time+venue |
| `/gallery` | Every image has alt; lightbox opens/closes with Esc and returns focus; missing image shows fallback; images labelled previous edition |
| `/about` | Contains KALEIDOSCOPE explanation from approved copy; no invented history/dates |
| `/sponsors` | `[]` shows empty state + partnership contact; with fixtures groups by tier; every logo has alt and `rel` on links |
| `/venue` | Shows address + `Previous edition` notice until `venue.confirmed`; map link opens in new tab with `rel="noopener noreferrer"` |
| `/contact` | email `mailto:`, phone `tel:`, socials open new tab; no `<form>` present; text states nothing is sent from the site |
| `*` | Returns branded 404 content with ≥3 working links; status handled by Netlify rewrite (SPA) |

## 3. Component criteria (samples; each proposal lists its own)
| Component | Criteria |
|---|---|
| `SiteHeader` | At <1024 toggle is 48×48, `aria-expanded` correct; Esc closes; focus returns; `/events/x` keeps Events active; ≥1024 shows 7 links + CTA on one row at 1024px without wrapping |
| `HomeHero` | H1 text = "AROHA 2027"; theme text "KALEIDOSCOPE" present; no gradient text; CTA contrast ≥ 7:1; height ≥ 560px at 390×844 |
| `DateAnnouncement` | Renders "To be announced" when unconfirmed; unit test via data fixture flips to date |
| `FeaturedEvents` | 5–6 rows, each ≥ 56px tall, link text includes event title |
| `ResponsiveImage` | width/height or ratio set (CLS 0 contribution); fallback tile on 404 image |
| `EventsPage` event cards | At 390px, "All events" loops in both directions without gaps or blank space while native touch momentum and snapping remain active; a category filter shows only its matching events once and stops at the last card; changing filters resets to the first card; card and registration links retain the correct event; mouse drag and keyboard access work; desktop remains a non-scrolling grid |
| `Lightbox` | ←/→ move; Esc closes; focus trap native; swipe works on touch emulation |
| `EventFacts` | 6 `<dt>` present always |

## 4. Navigation, SEO, content
- Nav: every `NAV_LINK` resolves (no 404); footer links = subset of nav.
- SEO: each route has unique `<title>` ≤ 60 and description ≤ 155 (checked by script against rendered DOM in preview); canonical present; OG tags present in `index.html`; `robots.txt` and `sitemap.xml` reachable; sitemap lists every route + event slug.
- Content accuracy: every field in CONTENT_INVENTORY register with status ≠ Verified is labelled in UI; no date, venue, sponsor, or schedule value appears that is not in data files.
- Data validator (`scripts/validate-data.mjs`) exits 0.

## 5. Test matrix
| Dimension | Desktop | Tablet | Mobile |
|---|---|---|---|
| Viewports | 1440×900, 1920×1080 | 820×1180 (portrait), 1180×820 | 390×844, 320×568 |
| Browsers | Chrome, Firefox, Safari | Safari iOS/iPadOS, Chrome Android | Safari iOS, Chrome Android |
| Input | mouse + keyboard | touch | touch |
| Checks | G1–G10, hover states, lightbox keys | touch targets, menu | menu, scroll, overflow, tap targets |
| A11y | NVDA+Firefox/Chrome | VoiceOver iPadOS | VoiceOver iOS, TalkBack |
Minimum for phase gate: Chrome desktop + Chrome mobile emulation + one real phone. Full matrix before launch.

## 6. Deployment checks (Phase 8)
Deploy Preview loads; direct visit to `/events/group-dance` returns the app (not 404); `/nonexistent` shows branded 404; `sitemap.xml`, `robots.txt`, favicon load 200; response headers present; Lighthouse mobile targets (TECHNICAL_ARCHITECTURE §10) met on 3 routes; no mixed-content errors.

## 7. Link & image checks
`scripts/check-links.mjs` (Node fetch, no dependency): internal routes 200 in preview; external links HEAD/GET status recorded (Instagram/Discord may block bots → manual). Image check: every `src` in data resolves to a file in `public/` and ≤ size budget.
