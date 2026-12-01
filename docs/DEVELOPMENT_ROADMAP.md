# DEVELOPMENT_ROADMAP — AROHA 2027

Rule: one component per task; each task ends with browser review + owner approval (TESTING G9–G10). Complexity: S/M/L. Priority: P0 (blocks) / P1 / P2. Acceptance IDs refer to TESTING_AND_ACCEPTANCE.

## Phase 1 — Research & product definition (this task)
| Task | Objective | Deliverables | Deps | Accept | Pri | Cx | Risks |
|---|---|---|---|---|---|---|---|
| 1.1 | Audit + PRD set | 11 docs | — | Owner approves docs; OPEN_QUESTIONS triaged | P0 | M | Missing 2027 content |
| 1.2 | Answer blocking questions | Q1–Q3, Q6, Q7, Q10, Q11 answered | 1.1 | Answers recorded | P0 | S (owner) | Delays |

## Phase 2 — Design system validation
| Task | Objective | Deliverables | Deps | Accept | Pri | Cx | Risks |
|---|---|---|---|---|---|---|---|
| 2.1 | ULTRA RED measured review | Section 9 of DESIGN_SYSTEM updated with measured values | 1.1 | Values from browser at 3 widths | P1 | S | Site changes |
| 2.2 | Tokens + fonts | `tokens.css`, `base.css`, self-hosted fonts, remove `#root` frame, fix undefined vars | 1.2(D1,D2) | G1–G4; contrast table verified | P0 | M | Breaks existing pages visually — do with page smoke test |
| 2.3 | `Button`, `TextLink`, `Badge`, `Eyebrow` | primitives | 2.2 | Focus/hover states per DESIGN_SYSTEM §5; G5–G7 | P0 | S | — |
| 2.4 | `ResponsiveImage` + asset pipeline | component, image conventions, data validator | 2.2 | Fallback + CLS tests | P0 | M | Image rights (Q6) |

## Phase 3 — Shared layout & navigation
| Task | Deliverables | Deps | Accept | Pri | Cx | Risks |
|---|---|---|---|---|---|---|
| 3.1 `AppShell` (+ skip link, single `main`, scroll/focus, meta hook) | | 2.2 | one `main`; focus H1 on route change | P0 | M | Remove per-page `<main>` touches all pages (one mechanical change, owner-approved) |
| 3.2 `SiteHeader` | | 3.1, 2.3 | Component criteria | P0 | M | Menu a11y |
| 3.3 `SiteFooter` | | 3.1 | links = nav subset | P1 | S | Unconfirmed contact data |
| 3.4 `AnnouncementStrip` | | 2.3 | dismiss works | P2 | S | — |
| 3.5 `NotFoundPage` + `StatusNotice` | | 3.1 | 404 criteria | P1 | S | — |

## Phase 4 — Homepage (one section per task, in order)
| Task | Component | Deps | Pri | Cx | Risks |
|---|---|---|---|---|---|
| 4.1 | `HomeHero` | 3.2, Q7, Q11 | P0 | L | Brand mark design |
| 4.2 | `FestivalIntro` | 4.1 | P1 | S | Copy approval |
| 4.3 | `DateAnnouncement` | Q1 | P0 | S | Date unknown → TBA state only |
| 4.4 | `AttractionsStrip` | Q10 | P1 | M | Attractions may not exist in 2027 |
| 4.5 | `FeaturedEvents` | 2.4, Q3 | P0 | M | Images |
| 4.6 | `AboutPreview` | 4.2 | P2 | S | — |
| 4.7 | `GalleryPreview` | 2.4, Q6 | P2 | M | No approved photos → hidden |
| 4.8 | `FinalCta` | 4.5 | P1 | S | — |
Acceptance for each: `/` page criteria for that section + G1–G10.

## Phase 5 — Inner pages (one per task)
| Task | Page | Deps | Pri | Cx |
|---|---|---|---|---|
| 5.1 | `EventsPage` (+`EventTile`, `CategoryFilter`) | 2.4 | P0 | M |
| 5.2 | `EventDetailPage` (+`EventFacts`, `RelatedEvents`) | 5.1 | P0 | M |
| 5.3 | `ContactPage` | 3.3 | P1 | S |
| 5.4 | `VenuePage` | Q2 | P1 | S |
| 5.5 | `AboutPage` | Q11 | P1 | M |
| 5.6 | `SchedulePage` (+`ScheduleDay`) | Q1 | P1 | M |
| 5.7 | `GalleryPage` (+`GalleryGrid`, `Lightbox`) | 2.4, Q6 | P1 | L |
| 5.8 | `SponsorsPage` | Q8 | P2 | S |
Risks: data absent → empty states only; Lightbox a11y.

## Phase 6 — Functional & accessibility refinement
6.1 Full keyboard/screen-reader pass (G5–G7 on all routes) · 6.2 Reduced-motion audit · 6.3 Contrast/touch-target sweep · 6.4 Content-label audit vs CONTENT_INVENTORY. P0, M each.

## Phase 7 — Performance & SEO
7.1 Image optimisation + srcset · 7.2 Route code-splitting · 7.3 Fonts preload/subset · 7.4 Meta/OG/canonical/sitemap/robots (needs T1) · 7.5 Lighthouse run on 3 routes. P1, M.

## Phase 8 — Final testing & deployment
8.1 `netlify.toml`, `_redirects`, `_headers`, `.nvmrc` · 8.2 Deploy Preview verification (TESTING §6) · 8.3 Full test matrix · 8.4 Content freeze check (every Awaiting item resolved or labelled) · 8.5 Production deploy + rollback rehearsal. P0.

## Recommended first implementation task
**2.2 Tokens + fonts** (after owner answers D1/D2), preceded by 1.2 answers. It unblocks every component and fixes the undefined-variable defects. If the owner prefers visible progress first: **3.1 AppShell** (small, fixes the duplicate `<main>` landmark).
