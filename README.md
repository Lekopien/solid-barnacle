# INHZ Hand-Drawn Web Experience

This Angular 19 project recreates the INHZ sticky-note storyboard with standalone sections (hero, need, solution, impact, roadmap, etc.). All copy, CTA links, and resource metadata live in `src/app/content/site-content.ts`, so non-technical editors can adjust messaging without digging through templates.

---

## 1. Prerequisites & Initial Setup

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 20.x or 22.x | Matches current `.nvmrc` expectations; project built with 22.14.0 |
| npm | 10+ | Bundled with Node |
| Angular CLI | `npm install -g @angular/cli@19` (optional) | Local `npx ng` also works |
| Cloudflared | Latest | Used for secure dev sharing |

```bash
git clone <repo-url>
cd inhz-site
npm install
```

---

## 2. Local Development Workflow

1. **Start the Angular dev server**
   ```bash
   npm run start   # alias for ng serve
   # -> http://localhost:4200
   ```

2. **Expose via Cloudflare Tunnel (cloudflared)**
   ```bash
   cloudflared tunnel --url http://localhost:4200 \
     --hostname dev.inhz.example.com
   ```
   - First run prompts you to authenticate your Cloudflare account and select a zone.
   - Reuse persistent tunnels (`cloudflared tunnel create inhz-dev` + `cloudflared tunnel route dns ...`) for teams so the dev URL stays stable.
   - Use HTTPS-only mode. Angular’s hot reload works over the tunnel automatically.

3. **Recommended dev cadence**
   - Edit content in `src/app/content/site-content.ts` for textual updates.
   - Generate new visual sections/components with `ng g c sections/<name> --skip-tests` to keep the folder structure consistent.
   - Run `npm run lint` or `ng test` before pushing if CI enforces checks.

---

## 3. Production Builds

```bash
npm run build
# Outputs to dist/inhz-site
```

Artifacts are static HTML/CSS/JS that can be hosted on any CDN or static file server. Handwritten font files are loaded via Google Fonts; no additional assets are required unless you add images to `src/assets/`.

---

## 4. Hosting Playbooks

### 4.1 Cloudflare Pages (Primary)
1. Create a new Pages project and connect the repository.
2. Set build command to `npm run build` and output directory to `dist/inhz-site`.
3. Environment:
   - `NODE_VERSION=22`
   - Optionally `ANGULAR_CLI_ANALYTICS=false`.
4. On each push to the production branch, Cloudflare runs the build and deploys globally with automatic SSL. Configure custom domain in Pages → Custom Domains.
5. Set up Preview builds for feature branches to share with stakeholders.

### 4.2 Cloudflare Pages + Durable Origin (Hybrid)
If you later need server-side APIs, keep the static UI on Pages but proxy `/api/*` to Workers or an external server using Cloudflare Routes. No changes to this repo required.

### 4.3 Traditional Server / Container
1. Build locally or in CI (`npm run build`).
2. Copy `dist/inhz-site/` to your server/container (`/var/www/inhz`).
3. Example Nginx snippet:
   ```nginx
   server {
     listen 443 ssl;
     server_name inhz.org;
     root /var/www/inhz;
     index index.html;

     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```
4. Automate with GitHub Actions pushing artifacts to the server via SSH/rsync or to object storage (e.g., S3 + CloudFront) if Cloudflare Pages is ever unavailable.

---

## 5. Content & Design Maintenance

| Area | How to Update |
| --- | --- |
| Text, stats, CTA URLs | `src/app/content/site-content.ts` |
| Section layouts | Each `src/app/sections/<name>/**` standalone component |
| Sticky navigation | `src/app/sections/sticky-board` & `components/sticky-card` |
| Global styles / fonts | `src/styles.scss` |
| Routing / page shells | `src/app/pages/home` + `src/app/app.routes.ts` |
| Assets (SVG, images) | Add under `src/assets/` and reference with Angular asset paths |

Guidelines:
1. Keep the hand-drawn look by using the shared utility classes (`scribble-section`, `.hand-button`, `.pill`).
2. For new sticky cards, update the `stickyBoard` array in the content file so the board grid stays data-driven.
3. Use `ng g c sections/<name>` to scaffold new sections; they are tree-shakable standalone components.
4. Run `npm run build` locally after significant CSS changes to ensure there are no SSR/compile issues.

---

## 6. Cloudflare Tunnel Playbook (Dev Sharing)

1. Authenticate once: `cloudflared login`.
2. Create persistent tunnel:
   ```bash
   cloudflared tunnel create inhz-dev
   cloudflared tunnel route dns inhz-dev dev.inhz.example.com
   ```
3. Add a config file (`~/.cloudflared/config.yml`):
   ```yaml
   tunnel: inhz-dev
   credentials-file: /home/user/.cloudflared/inhz-dev.json

   ingress:
     - hostname: dev.inhz.example.com
       service: http://localhost:4200
     - service: http_status:404
   ```
4. Start tunnel while `ng serve` is running:
   ```bash
   cloudflared tunnel run inhz-dev
   ```
5. Share `https://dev.inhz.example.com` with clients; Cloudflare handles TLS + auth (you can enable Access policies for password/OAuth gating).

---

## 7. Operations & Maintenance

- **Backups**: Source of truth is Git. Enable branch protection + nightly repository backup if hosted privately.
- **Dependency updates**: Run `npx npm-check-updates` quarterly, then reinstall and test. Angular 19 → 20 upgrade will likely require CLI migration commands.
- **Accessibility**: Components already use semantic headings; continue to use `aria-label` on interactive doodles when adding new ones.
- **Monitoring**: If hosted on Cloudflare Pages, enable Web Analytics or add Plausible/GA snippet inside `src/index.html`.
- **Security**: No runtime secrets. If you integrate donation gateways, store API keys in Cloudflare Pages environment variables and read them via serverless functions, not in this frontend.

---

## 8. Release Checklist
1. `npm run lint` (if configured) and `npm run build` locally.
2. Verify major viewport sizes via `ng serve` + responsive dev tools.
3. Smoke-test interactive links (donate mailto, resource links, map iframe).
4. Merge to the production branch; confirm Cloudflare Pages build succeeded.
5. Invalidate any external CDN caches if you host elsewhere.

---

## 9. Support & Future Work
- **Training**: Provide INHZ staff with a quick walkthrough of `site-content.ts` for content tweaks.
- **Feature ideas**: add CMS integration (Sanity/Contentful) later; current architecture makes it easy to replace the static content object with an API call.
- **Contact**: Document who owns Cloudflare / tunnel credentials and keep recovery emails up to date.

## 10. SEO & Analytics Checklist

1. **Metadata source of truth**
   - All critical `<head>` tags live in `src/index.html`. Update the `<title>`, `meta description`, Open Graph, and Twitter tags there whenever messaging or the canonical domain changes (`<link rel="canonical">` currently points to `https://www.inhz.org/`).
   - The JSON-LD block declares the Organization schema with social links and contact email—keep those arrays current for better knowledge panel alignment.

2. **Social preview card**
   - `src/assets/social-card.svg` is the default share image (referenced by Open Graph/Twitter tags). Replace it with a designed image (1200×630) whenever the visual identity changes. Because `/assets` is bundled via `angular.json`, no extra config is needed—just overwrite the SVG/PNG.

3. **Sitemap / robots**
   - If you add routing beyond the single-page home, generate a sitemap (e.g., via a GitHub Action that writes `public/sitemap.xml`) and link it from `public/robots.txt`.

4. **Analytics hooks**
   - Cloudflare Pages has built-in privacy-friendly analytics. Alternatively, drop your tracking tag (Plausible, GA4, etc.) right before `</head>` in `src/index.html`.

5. **Testing before releases**
   - Validate metadata with `https://www.opengraph.xyz/` and `https://cards-dev.twitter.com/validator`.
   - Use `npx lighthouse https://preview-url` or Chrome DevTools Lighthouse to confirm SEO scores > 90 and to catch missing alt text in new sections.

---

## 11. Experience Layout & Interactive Widgets

- **Curtain + exit logo**: The welcome curtain (`experience-shell__curtain`) sets the tone. Update its copy/colors in `home.component.html/scss`. The top-right `.experience-logo` button doubles as the INNOHEZA mark and exit control; replace its inner `<span>` with an `<img>` to drop in the production logo.
- **Sticky board nav**: Slide 1 is a 4x2 grid of oversized sticky cards. Hover/focus animates the card; clicks emit `cardSelect` so the parent can jump to the right page. Resize or reorder cards via `sticky-board.component.scss` and the `stickyBoard` array in `site-content.ts`.
- **Book-style canvas**: Slide 2 is the “storybook.” Each `<article class="book__page" id="...">` wraps one or more Angular sections. Adjust the order/grouping directly in `home.component.html`. When you add new sticky cards, keep the `targetId` in sync with these page IDs for smooth flips.
- **Team jigsaw slider**: Puzzle cards live in `team.component.*`. Clicking a card opens the right-hand slider that covers roughly one-third of the viewport. Portrait placeholders reside in `src/assets/team/`; swap them with real headshots and update the `photo` paths in `site-content.ts`.
- **Roadmap journey**: `roadmap.component.*` renders the interactive path with animated pit-stops. Editing the `roadmap` array is all that’s needed to change labels, timelines, or copy.

This README serves as the dev handover reference. Update it whenever tooling or hosting choices change.
