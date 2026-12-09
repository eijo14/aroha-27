# AROHA 2027

Website for AROHA 2027, the college cultural festival. SCMS School of Technology and Management presents it.

Live pages: home, about, events, event details, schedule, gallery, sponsors, venue and contact.

## Stack

- React 19 and Vite 8
- React Router 7 for the pages
- Motion for animation, Lenis for smooth scroll
- Lucide for icons
- Plain CSS with custom properties; no CSS framework

## Start

```bash
npm install
npm run dev
```

The dev server prints the local URL. It is `http://127.0.0.1:5173` by default.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the production files into `dist/` |
| `npm run preview` | Serve the built files locally |
| `npm run lint` | Run ESLint on the whole project |
| `npm run validate:data` | Check the data files for missing or broken facts |

## Page content

All facts about the event live in one file: `src/data/site.js`.

- `event.startDate`, `event.endDate`, `event.startTime` and `event.datesConfirmed` set the dates.
- `event.venue` sets the venue name, address, map link and travel notes.
- `event.registration.open` opens or closes registration.
- `institution` sets the presenting college, the credit label and the anniversary text.

Do not guess a date, a venue or an address. When the organisers have not confirmed a fact, leave the field `null` and the flag `false`. The site then shows "Dates to be announced" or "Venue to be announced" instead of a wrong fact.

Lists live in their own files:

| File | Holds |
| --- | --- |
| `src/data/events.js` | The event line-up |
| `src/data/eventCategories.js` | The filter categories |
| `src/data/schedule.js` | The running order |
| `src/data/gallery.js` | The gallery images |
| `src/data/sponsors.js` | The sponsor list |
| `src/data/attractions.js` | The attractions strip |
| `src/data/contact.js` | Contact details |
| `src/data/navigation.js` | The header and footer links |

`npm run validate:data` reads these files and reports anything that is out of shape. Run it before you publish.

## Institutional branding

The presenting college appears in four places:

1. The header seal group, next to the AROHA monogram.
2. A "Presented by" section on the about page.
3. One credit line in the footer.
4. One credit line at the foot of the mobile menu.

The seals are PNG files with a transparent background:

- `src/images/scms-seal.png` — the college seal. One file works on dark and light surfaces.
- `src/images/50th Anniversary.jpg-Photoroom.png` — the 50th-anniversary seal for light surfaces.
- `src/images/scms-50th-seal-light.png` — the reversed 50th-anniversary seal for dark surfaces.

The component that places them is `src/components/ui/InstitutionalSeals.jsx`. It sets every size. Do not resize the files by hand.

To hide the anniversary text and its seal, set `enabled: false` in `institution.anniversary` in `src/data/site.js`. To hide it automatically after a date, set `startYear` and `endYear`. Both are `null` until the college confirms the period, so the anniversary shows at every visit today.

## Structure

```text
src/
  components/
    events/     event tiles, filters, registration button
    gallery/    lightbox
    layout/     header, footer, shell, error boundary, smooth scroll
    sections/   home page sections
    ui/         small shared parts (button, badge, seals, marquee)
  data/         every fact and list on the site
  hooks/        countdown, media query, reduced motion, page metadata
  images/       seals and emblems
  lib/          data resolution and event helpers
  pages/        one file per route
  styles/       global styles, tokens, shader styles
scripts/        data validation
docs/           component notes
```

## Deploy

The repository is set up for Vercel :

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 22
- All routes fall back to `index.html`, so direct links work

Any static host works when you build the site and serve `dist/` with the same fallback.

## Before you publish

1. `npm run lint`
2. `npm run validate:data`
3. `npm run build`
4. Open the built site and check the home page, the event list and one event page on a phone and on a desktop.
