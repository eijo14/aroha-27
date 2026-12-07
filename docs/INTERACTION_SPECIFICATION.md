# INTERACTION_SPECIFICATION — AROHA 2027

## 1. Motion principles
- Motion explains state change or directs attention; it is never ambient decoration.
- Durations: micro 120ms, standard 220ms, entrance 480ms max. Easing: `--ease-out` for entrances/hover, `--ease-in-out` for panels. No bounce/spring.
- Animate only `transform` and `opacity` (plus `background-color`/`color` on hover).
- **Reduced motion** (`prefers-reduced-motion: reduce`): remove all transforms and entrance animations; keep instant colour/underline changes; marquee becomes static wrapped list; smooth scrolling off (§4); lightbox has no transition.
- **Animated**: header border on scroll, menu panel open/close, button arrow nudge, event-row hover, section entrance (single fade-up 12px, once, ≤ 5 elements per page), lightbox open, hero mark rotation (one-time on load, ≤ 1.2s, static after).
- **Static**: body text, forms, schedule rows, sponsor logos, footer and 404 copy.
- No scroll-jacking, no parallax, no autoplay video, no cursor effects. Entrance animations use `IntersectionObserver` and must not hide content if JS fails (content visible by default; animation class added by JS). Smooth scrolling is the only continuous motion and uses Lenis on Motion's frame loop (§4).

## 2. Interaction table
| ID | Interaction | Trigger | Response | Visual feedback | Keyboard | Mobile | Fallback |
|---|---|---|---|---|---|---|---|
| I1 | Nav link | click/tap/Enter | Route change; scroll top; focus H1 | Active underline (amber), `aria-current` | Tab/Enter | 56px targets | JS off: normal anchors |
| I2 | Mobile menu | tap toggle | Panel opens, body scroll locked, focus to first link | Toggle icon swaps; panel slides 220ms | Enter/Space toggles; Esc closes and returns focus; Tab loops within panel | Full-screen | If JS fails menu is hidden; header still shows brand — links also in footer |
| I3 | Header scroll | scroll >8px | 1px bottom border appears | Border fade 120ms | — | same | — |
| I4 | Primary CTA | hover/focus/press | Arrow shifts 4px; fill lightens | 120ms | Enter/Space | Press scale .98 | — |
| I5 | Event navigation | click row/tile | `/events/:id` | Row title underline on hover/focus | Enter on link | Whole tile is the link (≥48px) | Unknown id → 404 |
| I6 | Event row preview (home, desktop) | hover/focus | Image preview swaps | Crossfade 220ms | Focus triggers same | Disabled (no hover) | No image → typographic tile |
| I7 | Category filter | click/tap | List filters in place; URL `?category=` | Selected button `aria-pressed`, result count announced via `aria-live="polite"` | Arrow-free; Tab + Enter/Space | Horizontal scroll chips, 44px | No match → empty state with "Clear filter" |
| I8 | Gallery lightbox | click image | `<dialog>` opens at selected image | Fade 220ms | Esc close; ←/→ navigate; focus trapped (native) and restored to trigger | Swipe left/right; tap close 48px | Image error → caption + "Image unavailable" |
| I9 | External link | click | Opens new tab | ↗ icon + visually-hidden "(opens in a new tab)" | Enter | — | — |
| I10 | Copy/Contact links | click | `mailto:`/`tel:` handed to OS | none | Enter | Native dialer | If unsupported the plain text is still visible |
| I11 | Route loading | lazy chunk | Skeleton block; no layout jump | none animated under reduced motion | — | — | ErrorBoundary retry link |
| I12 | Announcement dismiss | click | Strip collapses | height 220ms | Enter/Space | 44px button | Remembered for session only |
| I13 | Countdown (only if date confirmed) | timer 1s | Updates numerals | no animation | `aria-live="off"`; static text summary for SR | — | After date: replaced by "AROHA is live" text |
| I14 | Focus visibility | Tab | 3px amber outline, 3px offset | — | all interactive | — | Never `outline:none` without replacement |

## 3. States
Loading: skeleton `--ink-800`. Empty: headline, one sentence, one next action. Error: coral text + icon + retry/back link. Hover/active never change layout.

## 4. Smooth scrolling (Lenis + Motion) and its fallback

`src/components/layout/SmoothScroll.jsx` renders `ReactLenis root` around the router.

| Concern | Behaviour |
|---|---|
| One loop | Lenis runs with `autoRaf: false`; `frame.setup(update, true)` from `motion/react` calls `lenis.raf(timestamp)` in Motion's `setup` step (before Motion measures scroll) and `cancelFrame(update)` on cleanup. No second rAF loop, no scroll listener of Lenis's own. |
| Wheel and touch | Smoothing is wheel-only (`smoothWheel`); touch scrolling stays native. Pure horizontal wheel gestures are ignored so nested scrollers are not hijacked. |
| Reduced motion | The instance stays mounted with `smoothWheel: false` and no frame callback: no remount of the app (page, filters and scroll position survive a preference change), no `preventDefault` on wheel or touch, and `stop`/`start`/`reset` keep working for the menu and routes. |
| Route change | `RouteEffects` resets through `lenis.scrollTo(0, { immediate: true })` so Lenis's internal target moves with the page; focus then goes to the new `h1` with `preventScroll: true`. Re-runs caused only by a new Lenis instance or a preference change leave the reader where they are. |
| In-page hash | `scrollIntoView()` performs the jump (honouring `scroll-padding-top` for the sticky header), then `lenis.reset()` re-syncs Lenis so it does not animate toward a target measured before the jump. |
| Mobile menu | Opening locks the body and calls `lenis.stop()`; closing calls `lenis.start()`. The panel is `data-lenis-prevent`, so its own overflow scrolls instead of the page, and focus moves with `preventScroll: true` (the header is sticky, so this avoids a jump to its static position). |
