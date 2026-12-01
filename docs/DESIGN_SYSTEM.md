# DESIGN_SYSTEM — AROHA 2027 / KALEIDOSCOPE

Token names here are canonical across all docs. CSS lives in `src/styles/tokens.css` (see TECHNICAL_ARCHITECTURE).

## 1. Repo baseline (audited)
- Palette in `src/index.css`: `--bg #080711`, `--purple #a78bfa`, `--pink #f472b6`, `--cyan #67e8f9`, gradient purple→pink→cyan. Also ~40 hardcoded hex values in page CSS. No amber/mint/coral.
- Fonts: `Inter` in `:root`. **Space Grotesk and DM Sans are not installed or loaded.** `typography.css` references undefined `--sans`, `--heading`, `--text-h`.
- `#root` fixed `width:1126px` with side borders; pages use a separate 1160px container → inconsistent.
- Uniform rounded translucent cards on most pages; glow/blur used as decoration (hero, prism art).

## 2. Colour tokens
Contrast computed with WCAG 2.x relative luminance.

| Token | HEX | Purpose | On `ink-950` / `ink-900` / `ink-800` |
|---|---|---|---|
| `--ink-950` | `#0A0910` | Page background, hero | — |
| `--ink-900` | `#121019` | Alternate section background | — |
| `--ink-800` | `#1B1825` | Raised surface, form fields, modal | — |
| `--line` | `rgba(246,239,228,.14)` | Dividers, borders | decorative |
| `--paper` | `#F6EFE4` | Primary text, headings | 17.35 / 16.51 / 15.27 |
| `--muted` | `#A8A2B3` | Secondary text | 8.01 / 7.62 / 7.05 |
| `--faint` | `#8A8496` | Captions, meta (≥14px only) | 5.49 / 5.23 / 4.84 |
| `--amber` | `#FFB22E` | Lead accent: primary CTA fill, key numerals, focus ring | 11.01 / 10.47 / 9.68 |
| `--violet` | `#9A80FF` | Support: category tags (Music, Performance), links in prose | 6.52 / 6.20 / 5.74 |
| `--mint` | `#4FE3B0` | Support: success, "confirmed" badges, Tech/Gaming tags | 12.22 / 11.62 / 10.75 |
| `--coral` | `#FF7A6B` | Support: errors, "awaiting" badge emphasis, Dance/Fashion tags | 7.79 / 7.40 / 6.85 |
| `--on-accent` | `#0A0910` | Text on amber/mint/coral/violet fills | on amber 11.01, mint 12.22, coral 7.79, violet 6.52 |
| `--paper-surface` | `#F6EFE4` | One light "paper" section per page max (contrast break) | text `ink-950` 17.35 |

Rules: ink is ≥ 70% of any viewport; one lead accent (amber) per section; at most two supporting accents per section; accents never share a gradient. A single gradient is allowed: the KALEIDOSCOPE hero mark (4-colour hard-stop segments, not blended). No `box-shadow` glows, no `backdrop-filter` except the sticky navbar. Text contrast target ≥ 4.5:1 (body), ≥ 3:1 (≥24px or UI boundaries).

## 3. Typography
Fonts: **Space Grotesk** (display/headings, 500/700) and **DM Sans** (body/UI, 400/500/700). Self-host WOFF2 subset (Latin) in `public/fonts`, `font-display: swap`, preload the 2 above-the-fold files. Fallbacks: `system-ui, "Segoe UI", sans-serif`.

| Token | Mobile (<640) | Desktop (≥1024) | Weight | Line height | Tracking | Max width |
|---|---|---|---|---|---|---|
| `--fs-display` | clamp 44–64px | clamp 88–144px | 700 | 0.92 | -0.04em | 12ch per line |
| `--fs-h1` | 36px | 64px | 700 | 1.02 | -0.03em | 16ch |
| `--fs-h2` | 28px | 44px | 700 | 1.08 | -0.02em | 20ch |
| `--fs-h3` | 20px | 26px | 500 | 1.2 | -0.01em | 28ch |
| `--fs-body-lg` | 18px | 20px | 400 | 1.55 | 0 | 62ch |
| `--fs-body` | 16px | 17px | 400 | 1.6 | 0 | 66ch |
| `--fs-caption` | 13px | 14px | 500 | 1.4 | 0.02em | 48ch |
| `--fs-label` (eyebrow) | 12px | 13px | 700 | 1.2 | 0.14em, uppercase | — |

Scale between 640–1024 via `clamp()`. Minimum text size 12px (labels only); body never < 16px. Display text is used once per page.

## 4. Layout
| Token | Value |
|---|---|
| `--container` | 1120px (text + cards) |
| `--container-wide` | 1360px (hero, editorial grids) |
| `full-bleed` | 100% width, content re-contained inside |
| Grid | 4 cols <768, 8 cols 768–1199, 12 cols ≥1200; gap 16/24/24px |
| `--gutter` | 20px <640, 32px 640–1023, 48px ≥1024 |
| `--space-section` | 72px <768, 112px 768–1279, 160px ≥1280 |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 72, 112, 160 |
| Aspect ratios | event image 4:5 (card) / 16:9 (detail hero); gallery 3:2, 4:5, 1:1 mix; sponsor logo box 3:2; OG 1200×630 |

Breakpoints (min-width): `sm 480`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1680`. Device classes: small mobile 320–479, large mobile 480–767, tablet 768–1023, laptop 1024–1279, desktop 1280–1679, large desktop ≥1680 (content stops growing at `--container-wide`).

## 5. Components (visual standards)
- **Button primary**: amber fill, `--on-accent` text, 48px min height, 0 radius-to-8px, 700 label, uppercase 13px tracked. Hover: fill → `#FFC35C`, arrow nudges 4px. Active: scale .98. Focus: 3px `--amber` outline, 3px offset on dark; on amber surfaces use `--ink-950` outline. Disabled: 40% opacity + `aria-disabled`.
- **Button secondary**: 1px `--paper` border, transparent; hover fills 8% paper.
- **Text link**: underline 1px offset 4px; hover thickens to 2px; external links show ↗ icon + `rel="noopener noreferrer"`.
- **Navigation**: full-width, 72px (mobile 64px), ink-950 at 92% opacity; active link = amber 2px underline + `aria-current="page"`.
- **Event row / card**: NOT a rounded card by default. Home featured = editorial list rows (number, title, category, arrow) with divider lines. `/events` = 4:5 image tiles with title below, no border/background. Radius ≤ 8px where used.
- **Image container**: fixed aspect ratio, `object-fit: cover`, `--ink-800` placeholder, 0–8px radius.
- **Badge**: 12px caps; `Previous edition` (violet outline), `Awaiting confirmation` (coral outline), `Confirmed` (mint fill). Never rely on colour alone: text always present.
- **Divider**: 1px `--line`.
- **Form field** (future): `--ink-800`, 1px `--line`, 48px high, label above, error text coral + icon + `aria-describedby`.
- **Modal / lightbox**: ink-950 at 96% overlay, centered media, close button top-right 48×48.
- **Dropdown/filter**: native `<select>` or button group; no custom listbox in v1.
- **States**: hover (colour/underline only, no layout shift), active (scale .98), focus-visible (3px amber), loading (skeleton `--ink-800` block, no shimmer under reduced motion), empty (headline + one sentence + next action), error (coral text + retry link).

## 6. Section composition rules
- Alternate `ink-950` / `ink-900`; at most one `paper-surface` section per page.
- Each home section uses a different layout archetype (see PRD §6); no two adjacent sections share one.
- Imagery: cropped intentionally (face/subject-centred crops via `object-position`); no stock placeholder photos. Where images are unavailable, use typographic tiles (event initial + category colour), not fake photos.
- Brand motif: a 4-segment "kaleidoscope" mark (amber, violet, mint, coral) rotated in 90° steps; used sparingly (hero, 404, loading).

## 7. Motion tokens
`--dur-fast 120ms`, `--dur-base 220ms`, `--dur-slow 480ms`; easing `--ease-out cubic-bezier(.2,.7,.2,1)`, `--ease-in-out cubic-bezier(.65,0,.35,1)`. Full rules in INTERACTION_SPECIFICATION.

## 8. Do-not list
No purple-everywhere sections; no glow/blur blobs; no gradient text on headings; no identical bordered cards across consecutive sections; no copying ULTRA RED assets, copy, layouts, or colours.

## 9. ULTRA RED analysis (limits stated)
Fetched text/structure only. **Observed (verifiable from page structure):** skip link + dismissible announcement strip above nav; nav with two dropdown groups and a text link + button pair on the right; hero = one short H1, one supporting sentence, one CTA over a video background; trust strip of logos duplicated in markup (implies looping marquee); problem section as three headings each leading with a number ("17,000 alerts per week", "97%…"); a stats strip, also duplicated (marquee); five numbered features (".01"–".05") each with its own animated SVG; testimonial section ("Wall of Proof") with logo + quote + name/role; blog list of 3 dated items; partner logo loop; closing CTA over looping video; multi-column footer, with a "Design: GRIFLAN" credit.
**Not verifiable here:** typefaces, sizes, grid, colours, whitespace, scroll/animation behaviour, responsive behaviour.
**Principles to translate:** (1) one idea per hero, one CTA; (2) numbers/claims as headlines; (3) numbered editorial sequence (`.01`–`.05` → events, attractions); (4) marquee strips for proof (→ event names, past-edition highlights, sponsors later); (5) media-backed final CTA; (6) strict section rhythm with a single closing CTA.
**Do not copy:** red/enterprise-security tone, copy structure, robot/cloud imagery, logo wall, testimonials, layout geometry, any asset.
**Action:** Phase 2 includes a browser review of ultrared.ai at 1440/768/390px to record actual type scale and spacing; update this section only with measured values.
