# ACCESSIBILITY_AND_RESPONSIVENESS — AROHA 2027

## 1. Accessibility (target WCAG 2.2 AA)
| Area | Requirement | Check |
|---|---|---|
| Landmarks | Skip link → `<main id="main">`; exactly one `main`, `header`, `footer`; `nav` labelled "Main"/"Footer" | axe + DOM query |
| Headings | One `<h1>`/page; no skipped levels; headings reflect content not style | manual outline |
| Keyboard | All functionality via keyboard; logical tab order = DOM order; no traps except modal/menu with Esc | manual |
| Focus | Visible 3px amber outline (≥3:1 vs adjacent); focus not obscured by sticky header (`scroll-padding-top` ≥ header height) — WCAG 2.2 SC 2.4.11 | manual |
| Contrast | Text ≥ 4.5:1 (≥3:1 for ≥24px/19px bold); UI components/borders ≥ 3:1; tokens in DESIGN_SYSTEM §2 | computed + axe |
| Targets | Interactive ≥ 44×44 CSS px (target 48); WCAG 2.2 SC 2.5.8 minimum 24px | manual/devtools |
| Images | Meaningful `alt` from data; decorative `alt=""`; no text baked into images unless duplicated in alt | data validator |
| Links | Distinguishable not by colour alone; external links announced "opens in new tab"; link text meaningful ("View Fusion Fiesta", not "More") | manual |
| Motion | Reduced-motion honoured; no flashing > 3/s; no auto-playing media | manual |
| Forms | (future) visible labels, `aria-describedby` errors, no placeholder-only labels, autocomplete tokens | n/a v1 |
| Dialogs | Native `<dialog>`, labelled, Esc closes, focus restored | manual |
| Status | Filter result count and route changes announced politely (`aria-live`) | screen-reader pass (NVDA + VoiceOver) |
| Zoom/reflow | 320px width and 400% zoom without 2-D scroll; text resize 200% without loss | manual |
| Language | `<html lang="en">`; mixed-language names unmarked unless non-English phrases added | — |
| Text | No text < 12px; body ≥ 16px; line length ≤ 66ch | stylesheet audit |

## 2. Responsive system
Mobile-first. Breakpoints (min-width): 480, 768, 1024, 1280, 1680.

| Class | Width | Columns / gutter | Navigation |
|---|---|---|---|
| Small mobile | 320–479 | 4 / 20px | hamburger |
| Large mobile | 480–767 | 4 / 20px | hamburger |
| Tablet | 768–1023 | 8 / 32px | hamburger |
| Laptop | 1024–1279 | 12 / 48px | inline links |
| Desktop | 1280–1679 | 12 / 48px | inline links |
| Large desktop | ≥1680 | 12, content capped at 1360px | inline links |

### Component behaviour
| Component | <768 | 768–1023 | ≥1024 |
|---|---|---|---|
| `SiteHeader` | brand + college seals + toggle; full-screen menu | same | seals after the brand, inline nav + CTA |
| `HomeHero` | mark above wordmark; display 44–64px; CTA full-width | wordmark + mark side-by-side 8-col | 12-col asymmetric, display ≤144px |
| `FestivalIntro` | stacked | 2 cols | 5/7 split |
| `DateAnnouncement` | stacked, numerals ≥ 48px | single row | wide band |
| `AttractionsStrip` | vertical list | 3 columns hairline | 3 columns |
| `FeaturedEvents` | list rows, no preview | list + static image | list + hover preview |
| `AboutPreview` | stacked | 2 cols | 2 cols |
| `GalleryPreview` | 2-col grid | 3-col | asymmetric mosaic |
| `EventsPage` event cards | Native horizontal track; all-events loops, category filters end naturally | 2-column grid | 3–4-column grid |
| `EventDetailPage` | image → title → facts → related | 2 cols | 7/5 split, facts sticky |
| `EventsPage` event cards | Native touch momentum and snapping; only one copy is keyboard/AT-accessible; no page-level horizontal overflow | Grid links remain keyboard-accessible | Grid links remain keyboard-accessible |
| `SchedulePage` | day accordion-less stacked list; time above title | row layout | row layout, time column |
| `GalleryGrid` | 2 col | 3 col | 4 col mixed ratios |
| `SponsorsPage` | 2-up logos | 3-up | 4-up per tier |
| `VenuePage` | stacked | 2 cols | 2 cols |
| `ContactPage` | stacked list | 2 cols | 2 cols |
| `SiteFooter` | 1 col | 2 cols | 4 cols |

Rules: no horizontal page scroll at 320–1920 (wide tables/marquees scroll inside their container); images crop via explicit ratio + `object-position`; content order identical to reading order; no component simply scales down a desktop layout (each has its own mobile composition above); `100svh` for full-height heroes with `min-height` fallback.
