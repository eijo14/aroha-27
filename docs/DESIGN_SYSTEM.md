# DESIGN_SYSTEM — AROHA 2027 / KALEIDOSCOPE

Token names here are canonical across all docs. CSS lives in `src/styles/tokens.css`; component styles live beside their component.

**Status:** updated for the violet/purple redesign. The earlier amber-led palette (`--amber #FFB22E`, `--mint #4FE3B0`, `--coral #FF7A6B`) is gone and must not reappear. The build now uses one hue family — violet through orchid — with `--accent` as the semantic lead.

## 1. Build state (verified)

- **Palette**: `src/styles/tokens.css` is the source of colour and components reference tokens. The remaining literals are the violet gradient stops in `FinalCta.css` and `AboutPreview.css`, the header glass tint, and the paper-surface remap in `layout.css`. No amber/mint/coral values remain in `src/`.
- **Fonts**: Cinzel, Poppins, Cormorant Garamond and Trajan Pro are self-hosted in `src/components/fonts` and declared in `src/components/typography.css` with `font-display: swap`.
- **Cascade**: `@layer tokens, base, layout, components, utilities`. Utilities beat components regardless of specificity — put component styling in `components`, not `utilities` (the eyebrow's four-colour bar lives in `Eyebrow.css` for this reason). No `!important` anywhere in `src/`.
- **CSP**: `style-src 'self'`. No inline `style` attributes; motion variables are set through classes (`reveal--d1`…`reveal--d6`).
- **Layout**: one container system (`.container` / `.container--wide`), not per-page widths.
- **Motion**: CSS keyframes, Lenis smooth scrolling driven by Motion's frame loop (`src/components/layout/SmoothScroll.jsx`), plus one `IntersectionObserver` component (`ui/Reveal.jsx`) for entrances. Loop and fallback: §7.1.
- **Theme colour**: `#08060F`.

## 2. Colour tokens

Contrast computed with the WCAG 2.x relative-luminance formula.

| Token | Value | Purpose | On `ink-950` / `ink-900` / `ink-800` |
|---|---|---|---|
| `--ink-950` | `#08060F` | Page background, hero, headers | — |
| `--ink-900` | `#0D0A18` | Alternate section background (date band) | — |
| `--ink-800` | `#16112A` | Raised surface, tile base, hover fill | — |
| `--line` | `rgba(224,214,255,.13)` | Dividers, grid veil, borders | decorative |
| `--line-strong` | `rgba(224,214,255,.32)` | Secondary-button border, menu toggle | decorative |
| `--paper` | `#F4F0FF` | Primary text, headings | 17.98 / 17.47 / 16.34 |
| `--muted` | `#B9B0D0` | Secondary text | 9.76 / 9.48 / 8.87 |
| `--faint` | `#9A91B3` | Captions, meta, edition labels | 6.78 / 6.59 / 6.16 |
| `--accent` | `#A78BFA` | Lead accent: links, focus ring, numerals, default tone, CTA gradient anchor | 7.40 / 7.19 / 6.72 |
| `--accent-hi` | `#C4B5FD` | Hover text, gradient highlight | 10.90 / 10.59 / 9.91 |
| `--purple` | `#C084FC` | Support tone: Music, Performance & Fashion | 7.62 / 7.40 / 6.92 |
| `--orchid` | `#E879F9` | Support tone: Dance, Digital Media & Photography | 8.18 / 7.95 / 7.44 |
| `--periwinkle` | `#818CF8` | Support tone: Technology & AI, Gaming & Sports | 6.75 / 6.56 / 6.13 |
| `--on-accent` | `#0B0716` | Text on accent/purple/orchid/periwinkle fills | on accent 7.31, orchid 8.08, periwinkle 6.67 |
| `--paper-surface` | `#EFEAFF` | The one light section per page | text 16.93 |
| `--glass` | `rgba(16,12,32,.72)` | Sticky-header backdrop tint | — |

Composed tokens (a single gradient may combine the violet family):

| Token | Value |
|---|---|
| `--gradient-accent` | `linear-gradient(112deg, #8B5CF6 0%, #A78BFA 46%, #E9D5FF 100%)` |
| `--gradient-spectrum` | `linear-gradient(90deg, #8B5CF6 0%, #A78BFA 28%, #C084FC 58%, #E879F9 82%, #818CF8 100%)` |
| `--glow-soft` | `0 0 2.5rem rgba(139,92,246,.28)` |
| `--glow-strong` | `0 0 3.5rem rgba(167,139,250,.45)` |

**Light-surface remap** (`.section--paper`). Every semantic alias is reassigned so components need no page-specific overrides:

| Alias | On paper | Detail contrast |
|---|---|---|
| `--text-1` | `#0B0716` | 16.93 on `#EFEAFF` |
| `--text-2` | `#4A445C` | 7.87 |
| `--text-3` | `#57506A` | 6.48 |
| `--accent` | `#6D28D9` | 6.05 |
| `--accent-hi` | `#5B21B6` | 7.65 |
| `--orchid` | `#A21CAF` | 5.38 |
| `--rule` | `rgba(11,7,22,.14)` | decorative |

**Tone classes.** `.tone-violet` → `--accent`, `.tone-purple`, `.tone-orchid`, `.tone-periwinkle`. A tone sets `--tone` and drives the event-tile gradient, initials and hover border. Category mapping: Dance orchid, Music violet, Performance & Fashion purple, Technology & AI periwinkle, Management & Marketing violet, Quiz & Adventure purple, Gaming & Sports periwinkle, Digital Media & Photography orchid.

**Colour rules**
- Violet is the only hue family. No warm accents, no green success colour, no red error colour: state is carried by text plus the violet family (orchid for emphasis, periwinkle for informational).
- Ink is ≥70% of any viewport. At most one `--paper-surface` section per page (home: AboutPreview).
- The shared shader and any remaining glow/blur are background decoration only: `aria-hidden`, `pointer-events:none`, always behind text.
- Gradient text is allowed only on display-scale type: hero wordmark, hero year, date-band value, AboutPreview wordmark, footer wordmark. Never on body copy, captions or buttons.
- `--gradient-spectrum` is the identity mark (header hairline, eyebrow bar, footer wordmark, category stack). Do not use it as a paragraph or card background.
- Body text ≥4.5:1, large text and UI boundaries ≥3:1. All tokens above pass on every ink step; the slowest is `--periwinkle` at 6.13:1 on `ink-800`.

## 3. Typography

Fonts: **Cinzel** for the AROHA wordmark; **Poppins** for body and UI; **Cormorant Garamond** for prominent headings; **Trajan Pro** for sparse secondary headings. Font files are local; no external font service is used.

| Token | Value | Effective range | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| `--fs-display` | `clamp(2.9rem, 1rem + 9.2vw, 10rem)` | 46px → 160px | 700 | 0.78 (hero) | `--tracking-display` −0.055em |
| `--fs-h1` | `clamp(2.25rem, 1.3rem + 4vw, 4.75rem)` | 36 → 76px | 600 | 0.98 | −0.045em |
| `--fs-h2` | `clamp(1.875rem, 1.25rem + 2.4vw, 3.25rem)` | 30 → 52px | 600 | 0.98–1.04 | −0.04em |
| `--fs-h3` | `clamp(1.25rem, 1.13rem + 0.6vw, 1.625rem)` | 20 → 26px | 500 | 1.04 | −0.015em |
| `--fs-body-lg` | `clamp(1.125rem, 1.05rem + 0.4vw, 1.25rem)` | 18 → 20px | 400 | 1.55 | 0 |
| `--fs-body` | `clamp(1rem, 0.96rem + 0.18vw, 1.0625rem)` | 16 → 17px | 400 | 1.6 | 0 |
| `--fs-caption` | `clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)` | 13 → 14px | 400 | 1.4–1.6 | 0.02em |
| `--fs-label` | `clamp(0.75rem, 0.73rem + 0.1vw, 0.8125rem)` | 12 → 13px | 700 | 1.2 | `--tracking-label` 0.16em, uppercase |

`--measure: 66ch`, `--measure-tight: 52ch`. The hero wordmark uses Cinzel; other base headings use Cormorant Garamond at weight 600, `line-height:1.04`, `text-wrap:balance`. Minimum rendered text is 12px (labels and legal only); body never below 16px. Display type appears once per page.

## 4. Layout

| Token / rule | Value |
|---|---|
| `--container` | 70rem / 1120px (text, cards, page sections) |
| `--container-wide` | 85rem / 1360px (hero, header, footer, final CTA) |
| `--gutter` | `clamp(1.25rem, 0.5rem + 2.5vw, 3rem)` → 20–48px |
| `--section-space` | `clamp(4.5rem, 2.5rem + 7.5vw, 10rem)` → 72–160px |
| `--header-h` | 4rem mobile, 4.5rem ≥1024 |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 72, 112, 160px (`--space-1`…`--space-10`) |
| Radii | `--radius-xs` 4, `--radius-sm` 8, `--radius-md` 16, `--radius-lg` 24, `--radius-xl` 32, `--radius-pill` 999 |
| Aspect ratios | event tile 4:5; gallery 3:2 lead + 4:5; OG 1200×630 |

Breakpoints actually used: **400** (events grid 2-up), **480** (hero meta 3-up, full-width buttons release), **768** (hero 2-col, 3-up grids, footer 2-col), **1024** (desktop nav, hero min-height, footer 4-col), **1200** (events 4-up). Grid: 1 column <400, 2 ≥400, 3 ≥768, 4 ≥1200. Page width never exceeds `--container-wide`; content stops growing above 1680px.

## 5. Components (visual standards)

- **Button primary**: squared (`--radius-xs`), `--gradient-accent` at 170% width, `--on-accent` label, 48px min height, 700 weight, uppercase `--fs-label` at 0.12em. Hover: gradient slides to 100%, border brightens to `--accent-hi`, element lifts 2px, icon nudges 4px. No glow shadow. Active: scale .985. Focus: 3px `--accent` outline, 3px offset. Disabled: 40% opacity + `aria-disabled`, no transform.
- **Button secondary**: 1px `--line-strong`, 4% accent wash, `blur(6px)` backdrop; hover border `--accent` and 12% wash.
- **Button ink**: `--ink-950` fill with `--paper` label, for use on light gradient surfaces (final CTA); focus outline `--ink-950`.
- **Text link**: underline 1px, offset 4px, accent decoration; hover thickens to 2px. External links add ↗ plus hidden “(opens in a new tab)” and `rel="noopener noreferrer"`.
- **Navigation**: full-width sticky glass — `rgba(8,6,15,.82)` rising to `.92` when scrolled, `backdrop-filter: blur(14px) saturate(140%)`, 64px (72px ≥1024). A 1px `--gradient-spectrum` hairline scales in from the left on scroll. Active link: 2px `--accent` underline + `aria-current="page"`. Link hover is a violet pill wash, not an underline. Mobile: 48px square toggle, 56px panel rows, full-screen panel at `--ink-950` with a violet radial.
- **Event tile**: 3:2 media on a flat `--ink-900` surface, `--radius-md`, 1px `--line`; typographic initials in a tone gradient when no image exists. Category in Trajan 11px uppercase above a Cormorant Garamond title with a transparent underline that colours in on hover. Hover: border `--tone` and a one-step surface lift to `--ink-800`; the photo scales 4%.
- **Badge**: ruled marginal label, 2px `currentColor` left rule, no radius, Trajan 12px uppercase at 0.14em. Filled variant uses `--tone` with `--on-accent`. Text always present, so colour never carries meaning alone.
- **Eyebrow**: uppercase `--fs-label`, 0.16em, preceded by the four-segment bar (11×3px: accent, purple, orchid, periwinkle). `tone="ink"` swaps the label and all four segments to `--ink-950` for light surfaces.
- **Section heading**: eyebrow, `--fs-h2` title capped at 20ch, optional aside (badge or text link) aligned to the baseline row; wraps instead of shrinking.
- **Status notice**: `--radius-md`, 1px rule, 2px periwinkle left border (orchid for “awaiting”), 6% accent wash. Never a modal.
- **Lightbox**: native `<dialog>`, `min(92vw, 72rem)`, `--radius-md`, 1px `--line` on `--ink-950`; backdrop `rgba(8,6,15,.96)`; 48×48 close and prev/next buttons at `--radius-sm`; media contained to 72vh; caption `--fs-caption` in `--text-2`, credit and counter in `--faint`.
- **Divider**: `.rule`, 1px `--rule`, no margin.
- **Filter**: `CategoryFilter` button group — 44px pills, `aria-pressed`, counts in tabular numerals; scrolls horizontally below 1024 and wraps above it. No custom listbox.
- **Form field (future)**: no form ships in v1. When one is added: `--ink-800` fill, 1px `--rule`, 48px high, label above, error text in `--orchid` with icon and `aria-describedby`.
- **Cards/panels**: 16px radius for notices, 24px for tiles, 32px reserved for large surfaces. No uniform bordered card repeated across adjacent sections.
- **Focus**: global `:focus-visible` 3px `--accent` outline at 3px offset, 4px radius; `--ink-950` outline inside `.section--paper`. Skip link is a violet pill revealed on focus.
- **States**: hover = colour, border or glow only (no layout shift); active = scale .985; loading = `--ink-800` skeleton; empty = headline + one sentence + next action.

## 6. Section composition rules

- Alternate `--ink-950` and `--ink-900`; at most one `--paper-surface` section per page.
- Each home section keeps a distinct archetype (see PRD §6); no two adjacent sections share one.
- Image-free by default: where no approved photograph exists, use typographic tiles (event initials + tone), never stock or placeholder photography, and never hotlink Drive.
- Brand mark: `KaleidoMark` uses `monochrome_emblem.svg` with a translucent violet glass tint and masked sheen. On hover it gets a small randomized tilt; it does not spin or bob vertically.
- Atmospheric layers: the shared DarkVeil shader and the facet artwork (`ui/KaleidoField.jsx`). Background only, clipped by the section's `overflow:hidden`; the field is a static inline SVG, so it costs one paint rather than a blurred loop. It appears in the hero, date band, featured plate, event media fallback and closing panel, never behind body copy at a strength that harms contrast.
- Marquee strips carry theme words and category names in the hero and above the footer; duplicated track is `aria-hidden`.

## 7. Motion tokens

`--dur-fast 160ms`, `--dur-base 280ms`, `--dur-slow 620ms`. Easings: `--ease-out cubic-bezier(.2,.7,.2,1)`, `--ease-out-expo cubic-bezier(.16,1,.3,1)`, `--ease-in-out cubic-bezier(.65,0,.35,1)`.

| Animation | Spec |
|---|---|
| Scroll reveal | 820ms opacity + 28px rise, stagger `--reveal-delay` 80ms steps (`reveal--d1`…`d6`), observer threshold 0 with `-10%` bottom margin, disconnects after firing |
| Page-in | `.site-main > *` 640ms rise, once per route |
| Shader | Slow full-page color-field animation, kept beneath page content |
| Marquee | 46s linear; `--slow` 64s, `--fast` 32s; translate −50% |
| Featured preview field | 150s linear rotation on the facet SVG, transform only; absent under reduced motion |
| Flicker | Step-end 900ms, one word under the hero display |
| Primary button | Gradient position 620ms expo; lift/scale 280ms |

Every CSS animation is disabled under `prefers-reduced-motion: reduce`; `Reveal` initialises settled when the query matches or `IntersectionObserver` is missing. Smooth scrolling keeps its Lenis instance mounted under that preference and only stops smoothing (§7.1), so nothing remounts and native scrolling takes over.

### 7.1 Smooth scrolling (Lenis + Motion)

`SmoothScroll` wraps the router in `ReactLenis root`, so there is one Lenis instance for the window and no extra DOM element.

| Piece | Detail |
|---|---|
| Frame loop | `autoRaf: false` — Lenis starts no loop of its own. `frame.setup(update, true)` registers `lenis.raf(timestamp)` in Motion's `setup` step, which runs before Motion reads scroll values for the frame; `cancelFrame(update)` removes it on unmount. One loop, no competing listeners. |
| Reduced motion | The same instance stays mounted with `smoothWheel: false` and no frame callback: wheels and touch are never intercepted, no smoothing is applied, and the page is not remounted when the preference flips. The Lenis API (`stop`/`start`, `reset`) still works for the menu and route changes. |
| Routes and hashes | No CSS `scroll-behavior`; Lenis owns the target. A route change resets through `scrollTo(0, { immediate: true })`; a hash target jumps natively with `scrollIntoView()` (so `scroll-padding-top` clears the sticky header) and then `reset()` re-syncs Lenis. The header pauses Lenis while the mobile menu is open, and the panel carries `data-lenis-prevent` so it scrolls itself. |

Lenis sets `html.lenis` and keeps `scroll-behavior: auto`; do not re-add a CSS smooth-scroll rule — the two fight and every jump becomes an animation.

## 8. Do-not list

- No amber, coral, mint or any warm accent; no second hue family.
- No gradient text on headings below display scale, on body copy, or on buttons.
- No more than one light paper section per page.
- No unlabelled glow behind body text; keep the shared shader beneath text with sufficient contrast.
- No identical bordered card repeated across consecutive sections.
- No stock or placeholder photography, no Drive hotlinks.
- No motion without a reduced-motion fallback; no scroll-jacking or parallax on content.
- No `!important`, no inline `style` attributes, no new colour literals outside `tokens.css`.
- No copying ULTRA RED assets, copy, layout geometry or imagery.

## 9. ULTRA RED reference (limits stated)

Fetched text/structure only; no colour, type or spacing values were measured from the live site, so none are asserted here.

**Observed (verifiable from page structure):** skip link + dismissible announcement strip above nav; nav with two dropdown groups and a link/button pair; single-sentence hero with one CTA over video; duplicated logo strip implying a looping marquee; numbered problem/section headings (“17,000 alerts per week”); duplicated stats strip; five numbered features (`.01`–`.05`); quote wall; three dated articles; partner logo loop; closing CTA over looping video; multi-column footer with a design credit.

**Adopted (structure and motion only):** announcement strip above a full-width sticky nav; one idea and one primary CTA in the hero; marquee strips for proof and rhythm (hero ticker, footer ticker); numbered editorial sequences (attractions `01`–`03`, event rows); oversized display type with gradient fill; subtle shared shader atmosphere; giant footer wordmark; single closing CTA on a light gradient panel.

**Not adopted:** the red/enterprise tone, copy structure, robot/cloud imagery, logo walls, testimonials, dropdown mega-nav, video backgrounds, any asset or exact layout geometry. Our palette, type, spacing and components are the violet system above.

**Open:** responsive/animation behaviour of the reference was never measured in a browser. Update this section only with measured values if that review happens.
