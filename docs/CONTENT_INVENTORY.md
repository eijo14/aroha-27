# CONTENT_INVENTORY — AROHA 2027

Audit date: 2026-12-01. Sources: repo `eijo14/aroha-27` @ `ebab4ab` (34 commits, clean tree, branch `main`); previous site `https://euphonious-kashata-48256b.netlify.app/` (fetched `/`, `/events`, `/gallery`, `/contact`).
Status labels: **Verified** · **Historical** · **Awaiting confirmation** · **Unavailable** · **Not applicable**.

## 1. Verification register

| Information | Existing source | Status | Edition | Required action |
|---|---|---|---|---|
| Festival date | 2026 site: "JANUARY 21, 2026". Repo: "TO BE ANNOUNCED" | Historical (2026) / 2027 Awaiting confirmation | 2026 | Owner supplies 2027 date(s). Never reuse Jan 21. |
| Festival venue | 2026 site: SCMS School of Technology and Management, Prathap Nagar, Muttom, Kochi. Repo Venue/Contact/Home use it with a "previous edition" note | Historical | 2026 | Owner confirms 2027 venue + areas/stages. |
| Event lineup | Project owner supplied the confirmed 16-event AROHA 2027 lineup (below) | Confirmed | 2027 | Keep `src/data/events.js` as the source of truth. |
| Event fees, prizes, sponsors and coordinators | Project owner, sponsor document and coordinator updates in project context | Confirmed where supplied | 2027 | Show supplied facts only; keep coordinator names, phones and rules editable; never invent a missing value. |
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

| id | Event name | Event type | Registration | Fee | Prizes |
|---|---|---|---|---|---|
| group-dance | Fusion Fiesta | Group Dance | Individual | ₹100 per individual | ₹15,000 / ₹10,000 |
| band | Echo Mosaic | Band | Team | ₹750 per team | ₹15,000 / ₹10,000 |
| theme-walk | Allure | Theme Walk | Individual | ₹100 per individual | ₹15,000 / ₹10,000 |
| 3s-football | Futbal Arte | 3's Football | Team | ₹500 per team | ₹15,000 / ₹10,000 |
| tech-hunt | Scan & Seek | Tech Hunt | Team | ₹400 per team | ₹6,000 / ₹4,000 |
| gaming-individual-event | Derby Verse | E-Football | Individual | ₹250 per individual | ₹4,000 / ₹2,000 |
| gaming-team-event | Valoria | Valorant | Team | ₹500 per team | ₹10,000 / ₹5,000 |
| imaginate | Imaginate | AI Prompting | Individual | ₹250 per individual | ₹6,000 / ₹4,000 |
| reel-rush | Kalei Cuts | Reel Rush | Team | ₹300 per team | ₹5,000 / ₹3,000 |
| best-manager | Vanguard | Best Manager | Individual | ₹750 per individual | ₹15,000 |
| marketing-game | Brandaleido | Marketing Team | Team | ₹500 per team | ₹15,000 / ₹10,000 |
| quiz | Pragya | Quiz | Team | ₹200 per team | ₹6,000 / ₹4,000 |
| mime | Enigma | Mime | Team | ₹500 per team | ₹15,000 / ₹10,000 |
| photography | Frameora | Photography | Individual | ₹250 per individual | ₹6,000 / ₹4,000 |
| treasure-hunt | Red Herring | Treasure Hunt | Team | ₹500 per team | ₹10,000 / ₹7,500 |
| observation-accuracy | Oculus | Observation Accuracy | Individual | ₹200 per individual | ₹5,000 / ₹3,000 |

`events.js` holds the line above and is the only place the names, event types, registration types, fees, prizes and sponsors live. The event name is `title`; the event type is `subtitle`; `registrationType` is `individual` or `team`; the fee string keeps its unit. Every prize is a record in `prizes`, and a sponsor is attached to the prize it funds. Each event holds one student coordinator and one faculty coordinator; a missing field is `null`, and an unconfirmed role is `null` too, so no empty coordinator card appears. All 16 events have confirmed coordinator names and phones. All 16 events have confirmed rules. Vanguard has a first prize only: no second prize and no invented sponsor. Old working names (Group Dance, Band, Theme Walk and so on) appear only as the event type, for example Fusion Fiesta (Group Dance).

Category assignments use the existing eight-category site taxonomy and are chosen to fit each event; they are not additional event facts. Derby Verse (E-Football) and Valoria (Valorant) are the two gaming events and stay separate from Futbal Arte (3's Football).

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
