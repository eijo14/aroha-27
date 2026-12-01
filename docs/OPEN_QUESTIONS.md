# OPEN_QUESTIONS — AROHA 2027

Priority: **B** = blocks build of a component, **C** = needed before launch, **N** = nice to have.

## Content (owner)
| # | Question | Pri | Blocks |
|---|---|---|---|
| Q1 | AROHA 2027 date(s)? | B | `DateAnnouncement`, `/schedule`, SEO, countdown |
| Q2 | 2027 venue, stages/areas, address, map pin? | B | `/venue`, footer, schema |
| Q3 | Final event lineup, categories, per-event rules/eligibility/team size/prizes/contacts? | B | `/events`, `/events/:id` |
| Q4 | Registration method (external form, offline, none)? Links? | C | Event CTA |
| Q5 | Is the Drive brochure the 2027 brochure? | C | Hero CTA |
| Q6 | Which 2026 images may be reused (logo, 15 event images, gallery photos)? Credits? | B | Events, Gallery, OG image |
| Q7 | 2027 logo files and brand marks? | B | Navbar, favicon, OG |
| Q8 | Sponsor list, tiers, logos, usage permission? Is a sponsorship enquiry email available? | C | `/sponsors` |
| Q9 | Contact email/phone/Instagram/Discord: still valid for 2027? Instagram handle? | C | Contact, footer |
| Q10 | Is the "Grand Carnival / Carnival Pass / Neon Midway / Under the Big Top / Food Court" framing kept in 2027, or replaced by KALEIDOSCOPE-only identity? | B | Attractions, pass section |
| Q11 | Approved KALEIDOSCOPE tagline and festival description text? | B | Hero, About |
| Q12 | Official college/organiser name and any required logos/disclaimers? | C | Footer |
| Q13 | Is there a public ticket/entry policy (free/paid)? | N | FAQ |

## Product decisions (owner)
| # | Decision | Recommendation |
|---|---|---|
| D1 | Palette: repo is purple/pink/cyan gradient ("Dark Prismatic"); brief says ink + amber + violet + mint + coral | Adopt brief. Replace tokens (DESIGN_SYSTEM §2). Needs sign-off since it removes the current look. |
| D2 | Fonts: repo uses Inter; brief says Space Grotesk + DM Sans | Adopt brief; self-host. |
| D3 | Remove fixed 1126px `#root` frame with side borders? | Yes — conflicts with full-bleed sections. |
| D4 | Contact form? | No. mailto/tel links only until a backend exists. |
| D5 | Events filter/search? | Category filter only if ≥ 12 events (15 now). Search: no. |
| D6 | Countdown timer? | Only once Q1 answered. |
| D7 | Hosting images: Drive hotlinks vs repo assets | Repo assets (`public/images`). |
| D8 | Add `docs/` to Git as the first commit? | Owner decides when to commit. |

## Technical
| # | Item |
|---|---|
| T1 | Netlify site name/domain for canonical + sitemap URLs. |
| T2 | Analytics: none assumed. Confirm none wanted. |
| T3 | Whether lint should be made stricter (a11y plugin) — requires installing a dependency; owner approval needed. |

## Research limits
- ULTRA RED visual details (type, spacing, colour, motion) could not be measured; confirm via browser review in Phase 2 before treating them as constraints.
