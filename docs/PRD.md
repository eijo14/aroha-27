# AROHA 2027 — Product Requirements Document

Status: Draft v1 for owner approval · Date: 2026-12-01 · Repo: `eijo14/aroha-27` @ `ebab4ab` · Theme: KALEIDOSCOPE
Companion docs: DESIGN_SYSTEM, INFORMATION_ARCHITECTURE, COMPONENT_SPECIFICATION, CONTENT_INVENTORY, TECHNICAL_ARCHITECTURE, INTERACTION_SPECIFICATION, ACCESSIBILITY_AND_RESPONSIVENESS, TESTING_AND_ACCEPTANCE, DEVELOPMENT_ROADMAP, OPEN_QUESTIONS. If documents conflict, this PRD wins; then the doc owning the topic.

## 1. Purpose
A distinctive, responsive, frontend-only website for the AROHA 2027 college cultural festival (SCMS School of Technology and Management context per prior edition) that conveys the KALEIDOSCOPE identity, lists events and attractions, and gives accurate festival information. Accuracy outranks completeness: nothing unconfirmed is presented as current.

## 2. Goals / non-goals
Goals: (G1) communicate identity in first viewport; (G2) let participants find an event and its details in ≤ 3 interactions; (G3) show date/venue/contact clearly once confirmed; (G4) label all historical content; (G5) WCAG 2.2 AA; (G6) lightweight (TECHNICAL_ARCHITECTURE §10).
Non-goals (v1): backend, database, auth, admin, payments, registration processing, working contact form, analytics, new framework, Tailwind.

## 3. Audiences
See INFORMATION_ARCHITECTURE §3 (goals, key info, actions, difficulties for 7 audiences).

## 4. Current state (verified)
Repo: React 19 + Vite 8 + Router 7 + lucide; 10 routes; lint and build pass. Content: 16 confirmed AROHA 2027 events, no schedule, 1 gallery image, no sponsors, and contact details pending confirmation. Gaps: palette/fonts differ from brief; no deployment config; no SEO assets; accessibility and structure defects (TECHNICAL_ARCHITECTURE §2). Full register in CONTENT_INVENTORY.

## 5. Product decisions (pending owner sign-off where noted)
1. Adopt palette and fonts from the brief; retire purple/pink/cyan gradient (D1, D2).
2. Frontend-only; contact = `mailto`/`tel`/social links.
3. Historical content stays visibly distinguished from confirmed 2027 content; unavailable event fields are omitted.
4. Events: confirmed 16-event lineup, grouped into eight display categories with category filtering; no search.
5. No countdown until date confirmed.
6. Self-host images and fonts; no Drive hotlinks.
7. Development strictly per component with approval gates.

## 6. Experience requirements
Home sequence: `AnnouncementStrip` → `SiteHeader` → `HomeHero` → `FestivalIntro` → `DateAnnouncement` → `AttractionsStrip` → `FeaturedEvents` → `AboutPreview` → `GalleryPreview` → `FinalCta` → `SiteFooter`. Each section has a distinct composition (COMPONENT_SPECIFICATION §1). Inner pages per INFORMATION_ARCHITECTURE §1. Visual rules: DESIGN_SYSTEM. Interactions/motion: INTERACTION_SPECIFICATION. Responsive/a11y: ACCESSIBILITY_AND_RESPONSIVENESS.

## 7. Functional requirements (summary)
FR1 all routes in IA render with shared shell; FR2 confirmed 2027 events list from data, detail by `:id`, unknown id → 404 page; FR3 schedule/sponsors/gallery have empty states and render data when added; FR4 navigation state correct incl. nested event route; FR5 event facts render only when present in data; FR6 branded 404; FR7 external links safe; FR8 per-route title/meta.

## 8. Non-functional requirements
Performance, SEO, security, deployment: TECHNICAL_ARCHITECTURE §10–13. Accessibility: WCAG 2.2 AA. Browser support: last 2 versions of Chrome, Edge, Firefox, Safari (iOS 16+).

## 9. Success metrics
All TESTING G1–G10 pass per task; Lighthouse mobile targets met; zero unconfirmed claims (G8); owner approval at every gate.

## 10. Dependencies & risks
Missing dates, venue, per-event details and other launch information (OPEN_QUESTIONS) remain risks; unavailable event facts are omitted. Image rights for historical media are unknown (Q6). ULTRA RED visual details unverified (DESIGN_SYSTEM §9). SPA meta not visible to non-JS crawlers (TECHNICAL_ARCHITECTURE §11).

## 11. Process
Research → Design proposal → Approval → Implementation → Browser review → Refinement → Approval, one component at a time; order in DEVELOPMENT_ROADMAP. No implementation until the owner approves this PRD.

## 12. Release criteria
All roadmap Phase 8 tasks complete; open questions Q1–Q3, Q4–Q11 resolved or UI labelled; production deploy verified (TESTING §6).
