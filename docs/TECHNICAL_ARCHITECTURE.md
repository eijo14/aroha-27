# TECHNICAL_ARCHITECTURE — AROHA 2027

## 1. Verified stack (package.json @ `ebab4ab`)
React ^19.3.1, react-dom ^19.3.1, react-router-dom ^7.18.7, lucide-react ^1.84.0, lenis ^1.3.30 (smooth scrolling), motion ^15.0.1 (frame loop, no animation components); Vite ^8.4.0, @vitejs/plugin-react ^6.3.0, ESLint ^10.15 (+ react-hooks, react-refresh). JavaScript, plain CSS, `BrowserRouter`. Scripts: `dev`, `build`, `lint`, `preview`. Audit run 2026-12-01 in a clean clone: `npm ci` ok, `npm run lint` 0 errors, `npm run build` ok (JS 290.43 kB / 91.41 kB gzip, CSS 22.53 kB / 5.81 kB gzip), `npm audit --omit=dev`: 0 vulnerabilities. Smooth scrolling was added after that audit with `lenis` and `motion` only (DESIGN_SYSTEM §7.1); no further dependencies are proposed.

## 2. Repository audit
| Area | Finding |
|---|---|
| Working | 10 routes render; data files for events/schedule/gallery/nav; lint & build pass; empty states for schedule/sponsors |
| Incomplete | Event detail has no fields beyond description; venue has no map/travel; no images for events; no sponsors/attractions data files; README is Vite boilerplate |
| Design debt | Palette/typography mismatch with brief (DESIGN_SYSTEM §1); fixed 1126px `#root`; repeated gradient text and bordered cards |
| Code debt | Nested `<main>`; undefined CSS variables; dead CSS in `Home.css`; attractions and contact copy hardcoded in `Home.jsx`/`Contact.jsx`/`Footer`; minified one-line CSS files; unused assets |
| Router | No scroll restoration, no focus management, no per-route title/meta, no code splitting; event not-found handled inline |
| Deployment | No `netlify.toml` or `public/_redirects` → deep links 404 on Netlify; no robots.txt/sitemap/OG image/canonical; `index.html` has an invalid `preload` link |
| A11y | Mobile menu has no Esc/focus handling; active link uses exact path match; many text sizes 9–11px; low-contrast greys (#777187 on #080711 = 4.29:1 computed, below AA 4.5:1 for small text; used at 9–11px) |
| Performance | No fonts loaded; gallery depends on Google Drive thumbnail hotlink; no image pipeline |
| Git | `main` only, clean tree, 34 commits, many repeated commit messages |

## 3. Folder structure (target)
```
public/  fonts/ images/{events,gallery,brand,og}/ favicon.svg _redirects robots.txt sitemap.xml
src/
  main.jsx  App.jsx  routes.jsx
  styles/ tokens.css base.css layout.css utilities.css
  components/ layout/ ui/ sections/ (each component: Name.jsx + Name.css)
  pages/ (one folder per page: Page.jsx + Page.css)
  data/ site.js navigation.js events.js eventCategories.js schedule.js gallery.js sponsors.js attractions.js contact.js venue.js
  hooks/ useDocumentMeta.js useReducedMotion.js
docs/
```
Moves happen per component task, not in one refactor.

## 4. Routing
Keep `BrowserRouter` (data router not required). Routes lazy-loaded via `React.lazy` for non-home pages (justified: JS 290 kB baseline). `AppShell` wraps `<Outlet/>`. `ScrollAndFocus` effect: on pathname change scroll to top (unless hash), focus the page `<h1>` (`tabIndex=-1`), set `document.title` via `useDocumentMeta`. Unknown `:id` → render `NotFoundPage`.

## 5. Data architecture
Plain ES modules export arrays/objects. Historical collections may retain `confirmed` and `edition`; the event collection contains only the confirmed AROHA 2027 lineup. Components never contain event facts absent from data. Validation: `scripts/validate-data.mjs` checks event count, unique ids, valid category ids, existing image files and related constraints.

## 6. Data models
**Event** (`events.js`)
| Field | Type | Req | Example | Validation | Source | Confirmed |
|---|---|---|---|---|---|---|
| id | string | Y | `group-dance` | kebab-case, unique | 2027 event title | Confirmed |
| title | string | Y | `Fusion Fiesta` | ≤ 40 chars | Project owner | Confirmed |
| categoryId | string | Y | `dance` | exists in categories | repo mapping | Assigned |
| subtitle | string | N | `Group Dance` (the event type) | — | Project owner | Confirmed |
| description | string | N | — | ≤ 140 if set | — | Unavailable |
| image | `{src, alt, credit?}` | N | — | file exists | — | Unavailable |
| registrationType | `'individual'\|'team'` | Y | `individual` | one of the two values | Project owner | Confirmed |
| fee | string | Y | `₹100 per individual` | ends with `per individual` for an individual event, `per team` for a team event | Project owner | Confirmed |
| prizes | `{place, amount, sponsor?}[]` | Y | `[{place:'first', amount:15000, sponsor:{name:'Safari Cars'}}]` | places are `first`/`second`, whole positive amounts, second ≤ first, sponsor needs a name | Sponsor document | Confirmed where supplied |
| prizes[].sponsor | `{name, logo?:{src,alt}, url?}` | N | — | logo file exists; https URL | Sponsor document | Confirmed where supplied |
| studentCoordinator | `{name, detail, phone, email}` or null | Y | `{name:'Hira', phone:'7994662507', email:'Kshira65@gmail.com'}` | one record; at least one of name/phone/email unless null; phone is 7–15 digits; valid email | Project owner | Confirmed for all 16 events |
| facultyCoordinator | `{name, detail, phone, email}` or null | Y | `{name:'Aiswarya', phone:'9744864866', email:null}` | one record; at least one of name/phone/email unless null; phone is 7–15 digits; valid email | Committee data | Confirmed for all 16 events |
| rules | `{introduction, sections:[{heading, items[]}]}` | Y | `{introduction:'Please read…', sections:[{heading:'Team and Participation', items:['Rule one']}]}` | independent object per event; non-empty introduction, section headings and items | Committee data | Confirmed for all 16 events |
| teamLimit | string | N | `Maximum 5 teams` | display string; counts teams, not members | Poster | Confirmed |
| teamSize | `{min,max}` | N | — | min ≤ max | — | Not supplied |
| eligibility | string | N | — | — | — | Not supplied |
| registrationUrl | string\|null | Y | `null` | https URL or null | — | Not supplied |
| featured | boolean | N | true | ≤ 6 true | repo | — |

`organisingDepartment` was removed from the event model and from every event display.

**EventCategory**: `id` (kebab), `label`, `tone` (`amber\|violet\|mint\|coral`), `order`. Eight existing display categories group the confirmed 2027 event titles; categories are presentation groupings, not additional official event facts.
**ScheduleEntry**: `id`, `eventId` (ref), `date` (ISO `YYYY-MM-DD`), `start` (`HH:mm`), `end?`, `venueId`, `stage?`, `confirmed`. Required: all except `end`, `stage`. Currently `[]`.
**GalleryImage**: `id`, `src`, `alt` (required), `caption?`, `credit?`, `edition`, `width`, `height`. Required: id, src, alt, edition, width, height.
**Sponsor**: `id`, `name`, `tier`, `logo{src,alt}`, `url?` (https), `confirmed`. Currently none in the tier list. The sponsors page also lists every sponsor named on an event prize, read from `events.js` by `getPrizeSponsors()`, so a prize sponsor has one record. A prize sponsor appears on the sponsors page only after `logo.src` is set.
**Attraction**: `id`, `name`, `description`, `edition`, `confirmed`. 3 historical.
**Contact** (`contact.js`): `email`, `phone`, `socials[{platform,url,handle}]`, `organiser?`, `confirmed`, `edition`.
**Venue** (`venue.js`): `name`, `address`, `mapUrl`, `travel[]`, `accessibility[]`, `edition`, `confirmed`.
**Navigation**: `{label, to, primary:boolean, footer:boolean}`.
**Festival** (`site.js`): `name`, `theme`, `tagline`, `dates{start,end,confirmed}`, `intro`, `siteUrl`.

## 7. CSS architecture
Plain CSS, token-first (`tokens.css`), one CSS file per component imported by that component, BEM-light class names prefixed by component (`.site-header__link`). No global element overrides beyond `base.css`. Mobile-first `min-width` queries only. No `!important`. Logical properties where convenient. `@layer base, layout, components, utilities` for predictable specificity (supported by target browsers: evergreen).

## 8. Assets
Images → WebP (AVIF optional) at 480/960/1600w with `srcset`/`sizes`; brand/logo → SVG; max 150 KB per above-fold image, 80 KB others; no Drive/third-party hotlinks; filenames kebab-case; each image has alt in data. Fonts self-hosted (≈ 2 weights display, 3 body, Latin subset).

## 9. Error & loading
`ErrorBoundary` at route level with branded fallback; `Suspense` fallback = skeleton block (no spinner); image error → typographic tile; external-link failure is not handled (links only).

## 10. Performance strategy & targets
LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (p75 targets); Lighthouse (mobile, throttled) Performance ≥ 90, A11y ≥ 95, SEO ≥ 95, Best Practices ≥ 95 on `/`, `/events`, `/events/:id`. Initial JS ≤ 120 kB gzip, CSS ≤ 25 kB gzip. Measured with `lighthouse` CLI via `npx` against `vite preview` (no dependency added) and Chrome DevTools. Lazy-load below-fold images; preload 2 fonts; hero image `fetchpriority="high"`. Hashed assets get immutable caching via `_headers`.

## 11. SEO
Per-route `title` (≤ 60), `description` (≤ 155), canonical, OG (`og:title/description/image/url/type`), Twitter `summary_large_image`, `theme-color`, favicon SVG + PNG 180. SPA caveat: client-set meta isn't visible to crawlers that don't run JS; static `index.html` carries site-level OG tags; per-route prerender is an open option (not in v1). `robots.txt` allow all + sitemap URL (needs T1 domain); `sitemap.xml` lists 9 static routes + event slugs (generated by `scripts/generate-sitemap.mjs`). JSON-LD `Event` only after date/venue confirmed. No invented social handles.

## 12. Security & privacy
No secrets/tokens in repo (`.env*` ignored, none required); external links `target="_blank" rel="noopener noreferrer"`; no analytics/cookies in v1; contact via `mailto:`/`tel:` only; no personal data collected; third-party assets avoided (self-host fonts/images; Google Maps = outbound link, not iframe, until needed); `Content-Security-Policy` and `X-Content-Type-Options`, `Referrer-Policy` via Netlify `_headers` (CSP allow-list `'self'` only after confirming no third-party embeds).

## 13. Deployment (Netlify) — none performed
`netlify.toml`: `[build] command="npm run build" publish="dist"`; `[[redirects]] from="/*" to="/index.html" status=200`; Node version pinned via `.nvmrc`. GitHub-connected site; branch deploys + Deploy Previews on PRs; production = `main`. Env vars: none. Verification: preview URL passes route/deep-link checks (TESTING_AND_ACCEPTANCE §6). Rollback: Netlify "Publish deploy" on prior deploy, or `git revert`. Status: not deployed by this task.
