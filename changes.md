# INHZ Site – Change Log

## 2025-11-26

### Project Bootstrap & Architecture
- Initialized Angular 19 workspace (`ng new inhz-site --style=scss --routing=true`).
- Generated shared sticky-note card component plus dedicated sections (hero, need, solution, impact, story, how-it-works, trust, team, roadmap, updates, join, resources, footer) using `ng g c ...` for clean separation.
- Centralized all textual/content data inside `src/app/content/site-content.ts` so editors can maintain copy, CTA targets, resources, and socials without touching templates.

### UI Implementation
- Recreated the hand-drawn sticky-note aesthetic from the provided PDF: custom SCSS tokens (`src/styles.scss`), scribble borders, taped sticky cards, tilted update stacks, donation IV illustration, etc.
- Hero, sticky board, and every subsequent section consume the data object and render responsive layouts with standalone Angular components.

### Routing Structure
- Root `AppComponent` now only renders a router outlet.
- Added `pages/home` component that orchestrates all sections and wired it as the default route in `app.routes.ts` (with wildcard redirect), ensuring the SPA loads the custom UI instead of the Angular starter screen.

### Documentation & Handover
- Replaced the default README with a detailed operations guide: setup requirements, dev workflow, Cloudflared tunnel instructions, hosting playbooks (Cloudflare Pages + traditional server), maintenance tasks, release checklist, and SEO guidance.
- Added a dedicated SEO/analytics checklist describing how to update meta tags, share cards, sitemaps, and validation steps.

### SEO & Social Optimization
- Enhanced `src/index.html` with descriptive `<title>`, meta description, canonical URL, robots + theme settings, Open Graph/Twitter tags, and Organization JSON-LD schema.
- Created `src/assets/social-card.svg` to serve as the default sharing image and updated Angular build assets to ship the `/assets` directory.

### Verification
- `npm run build` succeeds after each major milestone, confirming production bundles emit to `dist/inhz-site`.

## 2025-11-26 (Evening Refresh)

### Brand & Hero Adjustments
- Renamed all hero/logo references to **INNOHEZA** (site content, meta tags, social card) per updated branding guidance.

### Slider-Based Experience
- Converted `HomeComponent` into a two-slide horizontal experience with a start curtain. Slide 1 is now a 4x2 sticky-note board with hover previews, while Slide 2 flips through book-style pages with scroll snapping.
- Added an INNOHEZA logo/exit button plus helper methods (`startExperience`, `exitExperience`, `handleStickySelect`) so visitors can jump in/out of the story smoothly.

### Team Jigsaw Slider
- Rebuilt the Team section with jigsaw-style buttons. Clicking a member opens a sliding detail panel with bio, placeholder portrait, and social links. Added SVG placeholders under `src/assets/team/`.

### Interactive Roadmap
- Redesigned the roadmap into an interactive journey with animated pit-stops, progress indicator, and descriptive detail card driven by the content array.

### Styling & Motion
- Added global scroll snapping/animations, slider hints, medical-inspired gradients (`--med-blue`), and additional transitions while honoring `prefers-reduced-motion`. Sticky cards now pop on hover and the curtains/book pages animate in.

### Documentation
- Expanded the README (Section 11) to explain the slider layout, team overlay maintenance, roadmap editing, and asset locations.

### Verification
- `npm run build` to ensure the new layout, assets, and animations compile cleanly.

---

This log captures the current baseline for future releases. Append new entries with date-stamped sections describing the scope of work, rationale, and testing status.
 

