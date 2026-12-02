# CONTENT_INVENTORY — AROHA 2027

Audit date: 2026-12-01. Sources: repo `eijo14/aroha-27` @ `ebab4ab` (34 commits, clean tree, branch `main`); previous site `https://euphonious-kashata-48256b.netlify.app/` (fetched `/`, `/events`, `/gallery`, `/contact`).
Status labels: **Verified** · **Historical** · **Awaiting confirmation** · **Unavailable** · **Not applicable**.

## 1. Verification register

| Information | Existing source | Status | Edition | Required action |
|---|---|---|---|---|
| Festival date | 2026 site: "JANUARY 21, 2026". Repo: "TO BE ANNOUNCED" | Historical (2026) / 2027 Awaiting confirmation | 2026 | Owner supplies 2027 date(s). Never reuse Jan 21. |
| Festival venue | 2026 site: SCMS School of Technology and Management, Prathap Nagar, Muttom, Kochi. Repo Venue/Contact/Home use it with a "previous edition" note | Historical | 2026 | Owner confirms 2027 venue + areas/stages. |
| Event lineup | Project owner supplied the confirmed 16-event AROHA 2027 lineup (below) | Confirmed | 2027 | Keep `src/data/events.js` as the source of truth. |
| Event departments, fees, prizes and supplied coordinators | Committee listing and supplied coordinator updates in project context | Confirmed where supplied | 2027 | Show supplied facts only; omit unavailable rules, eligibility, team-size details and registration links. |
| Schedule | None. `schedule.js` = `[]` | Unavailable | — | Owner supplies after planning. |
| Sponsors | 2026 nav "Sponsors" links to `#`; no content | Unavailable | — | Owner supplies names, tiers, logos, links, usage permission. |
| Email `aroha@scmsgroup.org` | 2026 `/` and `/contact` | Historical (appears current-organisation address) | 2026 | Owner confirms still monitored for 2027. |
| Phone `+91 9072702398` | 2026 `/` and `/contact` | Historical | 2026 | Owner confirms number and whose it is. |
| Instagram `instagram.com/aroha_2k26/` | 2026 `/contact` | Historical (2026 account) | 2026 | Owner confirms whether 2027 uses it or a new handle. |
| Discord `discord.gg/WTA3xUtHwT` | 2026 `/contact` | Awaiting confirmation (invite may expire) | 2026 | Owner confirms invite is valid and intended for 2027. |
| Brochure | Drive link `…/file/d/1j2VPlR7Fvd2dPiph8XWNa4-BMPfuu10U/view` on 2026 hero; repo Home links it | Historical (labelled "View Brochure" on a 2026 page) | 2026 (presumed) | Owner confirms whether this is the 2027 brochure. Not verified: file content was not opened. |
| Gallery images | 2026 `/gallery`: heading only, no images in fetched HTML (likely JS-loaded). Repo has 1 Drive thumbnail (id `1QIRddk0…`) which the 2026 site uses as its logo/header image on `/events` and `/gallery` | Historical / Unverified | 2026 | Owner supplies approved photos, credits, permission. The one existing image is probably a logo, not a photo — confirm. |
| Logo | Drive thumbnail id `1wfu_GkSh…` on 2026 home | Historical | 2026 | Owner supplies 2027 logo files (SVG/PNG). |
| Event images | Images appeared on the previous `/events` site but are not stored in the repo | Historical | 2026 | Do not reuse for the 2027 lineup without approval. Do not hotlink Drive. |
| Theme "KALEIDOSCOPE — every shade of you" | Repo Home/About. Not on 2026 site | Awaiting confirmation (source = project owner brief) | 2027 | Owner confirms tagline wording. |
| "The Grand Carnival at SCMS" framing, Carnival Pass | 2026 site title/hero | Historical | 2026 | Owner decides whether 2027 keeps carnival framing alongside KALEIDOSCOPE. |
| Attractions: Neon Midway, Under the Big Top, Food Court | 2026 home | Historical | 2026 | Owner confirms which exist in 2027. |
| Countdown | 2026 home (00 Days… → Jan 21, 2026) | Not applicable until date confirmed | — | Build only after date confirmed. |
| Map embed | 2026 `/contact` Google Maps embed, SCMS School of Technology and Management (SSTM), coords ≈ 10.0674, 76.3246 | Historical | 2026 | Reuse only after venue confirmed. |
| Travel / accessibility info | None | Unavailable | — | Owner supplies. |
| Organising team / faculty names | None | Unavailable | — | Owner supplies if wanted. |
| College affiliation text | Profile context only (SCMS School of Technology and Management) | Awaiting confirmation | — | Owner confirms official name for footer/about. |

## 2. Confirmed AROHA 2027 event list (16)

| id | Official title | Display category |
|---|---|---|---|
| group-dance | Group Dance | Dance |
| band | Band | Music |
| theme-walk | Theme Walk | Performance & Fashion |
| 3s-football | 3's Football | Gaming & Sports |
| tech-hunt | Tech Hunt | Technology & AI |
| gaming-individual-event | Gaming – Individual Event | Gaming & Sports |
| gaming-team-event | Gaming – Team Event (Soccer Bash/PES) | Gaming & Sports |
| imaginate | Imaginate | Technology & AI |
| reel-rush | Reel Rush | Digital Media & Photography |
| best-manager | Best Manager | Management & Marketing |
| marketing-game | Marketing Game | Management & Marketing |
| quiz | Quiz | Quiz & Adventure |
| mime | Mime | Performance & Fashion |
| photography | Photography | Digital Media & Photography |
| treasure-hunt | Treasure Hunt | Quiz & Adventure |
| observation-accuracy | Observation Accuracy | Quiz & Adventure |

Category assignments use the existing eight-category site taxonomy and are chosen to fit each event; they are not additional event facts. Gaming – Team Event is the Soccer Bash/PES event and remains separate from 3's Football.

## 3. Repo copy that is not sourced from the 2026 site

| Copy | Location | Issue |
|---|---|---|
| "Welcome all to AROHA 2027! …" | Home hero | Adapted from the 2026 greeting by swapping the year. Needs owner approval. |
| "Many colours. One celebration." / "A canvas for every kind of talent." | Footer, pass art | Authored copy; not confirmed. |
| About-page text, Discover/Create/Belong | About | Authored copy; marked as such. |
| "KOCHI · INDIA", "SCMS CAMPUS" on pass | Home | Historical venue stated without "previous edition" label in the pass graphic. |

## 4. Not accessible / not verified
- Previous-site event detail pages (the "View Details" target) were not retrievable; no per-event facts were migrated.
- Gallery contents on the 2026 site (likely client-rendered).
- Drive-hosted assets were not downloaded; reuse rights unknown.
- ULTRA RED: only text/structure fetched; no rendering, computed styles or motion observed (see DESIGN_SYSTEM §9).
