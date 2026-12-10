# INFORMATION_ARCHITECTURE — AROHA 2027

## 1. Sitemap & routes (verified in `src/App.jsx`)
| Route | Component | Exists | Notes |
|---|---|---|---|
| `/` | `HomePage` | Yes (partial) | |
| `/events` | `EventsPage` | Yes | 15 historical events |
| `/events/:id` | `EventDetailPage` | Yes (minimal) | unknown id → in-page "not found" (should use shared `NotFoundPage`) |
| `/schedule` | `SchedulePage` | Yes (empty state) | |
| `/gallery` | `GalleryPage` | Yes (1 image) | |
| `/about` | `AboutPage` | Yes (authored copy) | |
| `/sponsors` | `SponsorsPage` | Yes (empty state) | |
| `/venue` | `VenuePage` | Yes (historical) | |
| `/contact` | `ContactPage` | Yes | no form |
| `*` | `NotFoundPage` | Yes | |

Current component names in repo (`Home`, `Events`…) are renamed in specs with a `Page` suffix; renaming happens during the corresponding component task.

## 2. Navigation
Primary (order): Events · Schedule · Gallery · Sponsors · Venue · About · Contact; logo = Home. One persistent CTA: **Explore events** → `/events` (replaces "Explore ↗"). Footer: all routes + contact + Instagram (once confirmed) + "Previous-edition information" note. Data in `src/data/navigation.js` (single source for navbar, footer, sitemap).
Active state: `NavLink`; `/events/:id` keeps "Events" active (current code uses exact match — defect).
Mobile (<1024): hamburger → full-screen menu; links 56px tall; CTA at bottom.

## 3. Content hierarchy per audience
| Audience | Goals | Key info | Actions | Difficulties |
|---|---|---|---|---|
| Participants | Find & join events | Confirmed 2027 events, rules, eligibility, team size, registration, dates | Open event → register | Per-event details and registration information not yet supplied |
| Attending students | Know when/where | Date, schedule, attractions, venue | Add to calendar (future), view schedule | Date TBA |
| Visitors/audience | Plan visit | Venue, travel, entry policy, contact | Open map, call/email | Venue unconfirmed for 2027 |
| Sponsors/partners | Evaluate partnership | Audience, past edition, contact | Email enquiry | No sponsor deck/info |
| Faculty/organisers | Review accuracy, share | About, contact, brochure | Download brochure | Historical content must be clearly labelled |
| Venue seekers | Directions | Address, map, accessibility | Open maps link | Only 2026 info |
| Prospective participants (first-timers) | Understand what AROHA is | About, gallery, attractions | Browse | Little 2027 content yet |

## 4. Page-level content rules
- Every historical item carries a `Previous edition` badge until `confirmed: true` in data.
- Unconfirmed fields render "Awaiting official information", never blank or invented.
- Each page: one `<h1>`, breadcrumb-free (flat site), "Back to events" on detail pages only.

## 5. URL & naming conventions
Lowercase kebab-case slugs from confirmed 2027 event titles (for example, `group-dance`). Event detail pages use `/events/:id`; preserve these current slugs when updating event presentation.
