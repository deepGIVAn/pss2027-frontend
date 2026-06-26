# Next.js Performance Remediation Brief

**Project:** Next.js app (Docker on Hostinger VPS, behind Nginx reverse proxy → Cloudflare)
**Prepared for:** Development agent
**Goal:** Take the homepage from a Lighthouse Performance score of **50** to **90+**, with mobile LCP under 2.5 s.

---

## 0. How to use this document

Work the tasks **top to bottom**. They are ordered by impact, not by section. Each task has a priority label:

- **P0** — do first; likely responsible for most of the slowdown.
- **P1** — high impact, do this sprint.
- **P2** — polish; do once P0/P1 are verified.

Tick each box as you complete and **re-measure after every P0 task** (see §9). Do not batch all changes and measure once — you will not know which lever moved the needle.

---

## 1. The diagnosis (read this first)

A Lighthouse audit was run against the homepage. The headline conclusion overturns the original assumption that **images** were the bottleneck.

### Current scores

| Category | Score |
|---|---|
| Performance | **50** |
| Accessibility | 82 |
| Best Practices | 58 |
| SEO | 100 |
| Agentic Browsing | 1/2 |

### Core Web Vitals (mobile)

| Metric | Value | Target | Status |
|---|---|---|---|
| First Contentful Paint | 4.1 s | < 1.8 s | ❌ |
| **Largest Contentful Paint** | **10.5 s** | < 2.5 s | ❌ |
| Total Blocking Time | 390 ms | < 200 ms | ⚠️ |
| Speed Index | 8.0 s | < 3.4 s | ❌ |
| Cumulative Layout Shift | 0 | < 0.1 | ✅ |

### What the data actually says

- **This is a JavaScript problem, not an image problem.** "Improve image delivery" estimates only **17 KiB** of savings — negligible. The real weight is in JS: **353 KiB unused JavaScript**, **6.3 s of main-thread work**, **2.0 s of JS execution**, on a **2,890 KiB** total payload.
- **LCP of 10.5 s is a downstream effect.** The main thread is blocked executing/hydrating JS for ~6 s, so the browser cannot paint the largest element until that work clears. Fix the JS and LCP collapses with it.
- **CLS is already 0** — layout stability is perfect. Leave it alone.
- This profile (heavy JS, fine layout) is the classic signature of either a **dev build running in production**, an **over-large client bundle**, or **both**.

---

## 2. P0 — Verify you are serving a production build

> This is the most likely single cause of the numbers above. Confirm it before touching anything else.

- [ ] **Confirm the container runs `next start` (or the standalone server), NOT `next dev`.**
  `next dev` ships unminified code, disables optimisation, and is 5–10× slower. If the `CMD`/`ENTRYPOINT` runs `next dev`, or the app is started by a watcher/preview tool, that is the bug.
- [ ] Confirm `NODE_ENV=production` is set in the running container (`docker exec <container> printenv NODE_ENV`).
- [ ] Confirm the image was built with `next build` and that build output is what's being served.
- [ ] Re-run Lighthouse. If the score jumps significantly, this was the primary issue — continue with the remaining tasks to finish the job.

**Expected correct flow:**
```bash
next build         # produces optimised, minified output
next start         # serves the production build
# OR, with standalone output (preferred, see §5):
node server.js
```

---

## 3. P0/P1 — Application-level fixes (Next.js)

These address the unused-JS, execution-time, and main-thread findings directly.

### 3.1 Cut unused JavaScript (–353 KiB) — **P0**

- [ ] Add and run the bundle analyser to see what is actually shipping:
  ```bash
  npm i -D @next/bundle-analyzer
  ```
  ```js
  // next.config.js
  const withBundleAnalyzer = require('@next/bundle-analyzer')({ enabled: process.env.ANALYZE === 'true' });
  module.exports = withBundleAnalyzer({ /* ...existing config... */ });
  ```
  ```bash
  ANALYZE=true npm run build
  ```
- [ ] Identify and replace heavy dependencies. Common offenders:
  - `moment` → `date-fns` or `dayjs`
  - full `lodash` → `lodash-es` or per-method imports (`import debounce from 'lodash/debounce'`)
  - large icon packs → import only the icons used, never the barrel (`import { Menu } from 'lucide-react'`, not `import * as Icons`)
  - heavy animation/carousel libs → load dynamically (below)
- [ ] **Dynamically import anything not needed for first paint** with `next/dynamic`:
  ```jsx
  import dynamic from 'next/dynamic';
  const Testimonials = dynamic(() => import('@/components/Testimonials')); // below-the-fold
  const VideoModal   = dynamic(() => import('@/components/VideoModal'), { ssr: false }); // client-only, interaction-gated
  ```

### 3.2 Minimise client JS with the App Router — **P0**

If the app is on the **App Router**, components are Server Components by default and ship **zero** client JS. Misuse of `'use client'` is the most common cause of bloated bundles.

- [ ] Audit every `'use client'` directive. It must sit on the **smallest possible leaf** component (a button, a form, an interactive widget) — **never** at the top of a `layout.tsx` or `page.tsx`, which forces the entire subtree to the client.
- [ ] Move data fetching and static rendering into Server Components.
- [ ] Push interactivity down: a mostly-static page with one interactive nav should have one small client component, not a client-rendered page.

### 3.3 Eliminate render-blocking requests (–150 ms) — **P1**

- [ ] **Fonts:** use `next/font` to self-host and preload. Do not use a render-blocking `<link>` to Google Fonts.
  ```jsx
  import { Inter } from 'next/font/google';
  const inter = Inter({ subsets: ['latin'], display: 'swap' });
  ```
- [ ] **Third-party scripts** (analytics, chat, pixels): load via `next/script` with a deferred strategy.
  ```jsx
  import Script from 'next/script';
  <Script src="https://..." strategy="lazyOnload" />   // or "afterInteractive"
  ```
  Never put third-party tags as plain `<script>` in `<head>`.

### 3.4 Fix "Legacy JavaScript" (–24 KiB) — **P1**

- [ ] This audit means polyfills are being shipped to modern browsers. Check `browserslist` in `package.json` — if it's overly broad (e.g. targeting IE), tighten it:
  ```json
  "browserslist": ["chrome >= 90", "safari >= 15", "firefox >= 90", "edge >= 90"]
  ```
- [ ] Remove any manual `core-js`/`@babel/polyfill` imports. Next's SWC compiler handles targeting; manual polyfills usually double up.
- [ ] Ensure there is **no custom `.babelrc`** forcing legacy transforms (it disables SWC). Delete it unless deliberately required.

### 3.5 Reduce unused CSS (–24 KiB) — **P2**

- [ ] If using Tailwind, confirm `content` globs are correct so unused utilities are purged in production. Over-broad globs keep everything.
- [ ] Remove dead global CSS and unused component styles.

### 3.6 Reduce JS execution time & main-thread work (2.0 s / 6.3 s) — **P0**

These drop naturally once §3.1–§3.2 are done. Then:

- [ ] Defer non-critical work to idle time (`requestIdleCallback`) or after interaction.
- [ ] Memoise expensive renders (`React.memo`, `useMemo`, `useCallback`) only where profiling shows hot paths — do not sprinkle blindly.
- [ ] Virtualise any long lists (`@tanstack/react-virtual`).

### 3.7 Fix "Forced reflow" — **P2**

- [ ] Find JS that **reads** layout (`offsetHeight`, `getBoundingClientRect`, `scrollTop`) and **writes** to the DOM in the same loop — this thrashes layout. Batch all reads, then all writes. Prefer CSS `transform`/`opacity` for animation over animating layout properties.

### 3.8 Images — **P2 (low priority, but do it right)**

Images are *not* your bottleneck, but the `next/image` component gives correctness for free:

- [ ] Use `next/image` for all images: it auto-serves WebP/AVIF, lazy-loads off-screen images, and prevents layout shift.
- [ ] Add `priority` to the **LCP image only** (the hero) so it isn't lazy-loaded.
- [ ] Always set `width`/`height` (or `fill` + sized container) and a correct `sizes` attribute.
- [ ] **Install `sharp` in the production image** (`npm i sharp`) — `next/image` optimisation needs it, and it's easy to miss in a slim Docker build.

---

## 4. P1 — Caching ("Use efficient cache lifetimes", –38 KiB)

Hashed build assets under `/_next/static/*` are already served `immutable, max-age=31536000` by Next — leave those alone. The flagged assets are almost certainly files in **`/public`**, which Next serves with weak cache headers by default.

- [ ] Add long-lived caching for static public assets via `next.config.js` headers (adjust paths to your asset folders):
  ```js
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  }
  ```
  > Only mark assets `immutable` if their filenames change on update (fingerprinting). For files that keep the same name across deploys, use a shorter TTL (e.g. `max-age=86400`) or fingerprint them.
- [ ] Confirm Cloudflare is caching these at the edge: inspect the `cf-cache-status` response header — you want `HIT`, not `DYNAMIC`/`MISS`. Add a Cloudflare **Cache Rule** for static extensions if needed.

---

## 5. P0/P1 — Docker setup

A correct Docker build is what guarantees a small, production-grade runtime. Use **standalone output** + a **multi-stage build**.

- [ ] Enable standalone output:
  ```js
  // next.config.js
  module.exports = { output: 'standalone' /* , ...rest */ };
  ```
- [ ] Use a multi-stage Dockerfile:
  ```dockerfile
  # ---- deps ----
  FROM node:20-alpine AS deps
  WORKDIR /app
  COPY package.json package-lock.json ./
  RUN npm ci

  # ---- builder ----
  FROM node:20-alpine AS builder
  WORKDIR /app
  COPY --from=deps /app/node_modules ./node_modules
  COPY . .
  ENV NEXT_TELEMETRY_DISABLED=1
  RUN npm run build        # runs `next build`

  # ---- runner ----
  FROM node:20-alpine AS runner
  WORKDIR /app
  ENV NODE_ENV=production
  ENV NEXT_TELEMETRY_DISABLED=1
  RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

  # standalone output: minimal server + only required node_modules
  COPY --from=builder /app/public ./public
  COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
  COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

  USER nextjs
  EXPOSE 3012
  ENV PORT=3012 HOSTNAME=0.0.0.0
  CMD ["node", "server.js"]
  ```
- [ ] Add a `.dockerignore` (`node_modules`, `.next`, `.git`, `Dockerfile`, `*.md`, etc.) so build context stays small and layer caching works.
- [ ] Add a container `HEALTHCHECK` hitting a lightweight route.
- [ ] **Checklist:** image runs `node server.js` (not `next dev`), `NODE_ENV=production`, runs as non-root, listens on `3012`.

---

## 6. P1 — Nginx level

The current config proxies **everything** through to the app with no static optimisation, and the shown block is **port 80 only**. Priorities: confirm **HTTP/2 on 443**, add **Brotli/gzip for text**, and tune proxy buffering. Note: because Cloudflare proxies you, the visitor→Cloudflare connection is already HTTP/2/3 — origin HTTP/2 only helps cache-miss fetches, so this is correctness, not the main lever.

```nginx
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;                      # <-- ensure HTTP/2 is enabled on the SSL block
    server_name pss.com www.pss.com;

    client_max_body_size 1500M;

    # --- Compression (text only; images are already compressed) ---
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/javascript application/json
               application/xml image/svg+xml;
    # If the Brotli module is installed, prefer it for text assets:
    # brotli on;
    # brotli_types text/plain text/css application/javascript application/json image/svg+xml;

    # --- Long cache for Next's hashed static assets (safe: fingerprinted) ---
    location /_next/static/ {
        proxy_pass http://127.0.0.1:3012;
        proxy_set_header Host $host;
        proxy_cache_valid 200 365d;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # --- App proxy ---
    location / {
        proxy_pass http://127.0.0.1:3012;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        proxy_buffering on;        # buffer upstream responses
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    access_log /var/log/nginx/pss2027_access.log;
    error_log  /var/log/nginx/pss2027_error.log;
}

# Redirect HTTP → HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name pss.com www.pss.com;
    location /.well-known/acme-challenge/ { root /var/www/html; }
    location / { return 301 https://$host$request_uri; }
}
```

- [ ] Verify the SSL/443 block exists and has `http2 on;` (Certbot may have written a separate block — check `/etc/nginx/sites-enabled/`).
- [ ] `nginx -t` then `systemctl reload nginx` after changes.
- [ ] Do **not** rely on gzip for images — they're already compressed.

---

## 7. P1 — Accessibility fixes (score 82 → 95+)

All of these are development-level and quick:

- [ ] **Buttons without an accessible name:** every icon-only button needs `aria-label` (e.g. `<button aria-label="Open menu">`).
- [ ] **`user-scalable="no"` / `maximum-scale` in viewport:** remove it — it blocks pinch-zoom and fails WCAG. In the App Router set viewport correctly:
  ```js
  export const viewport = { width: 'device-width', initialScale: 1 }; // do NOT set userScalable:false or maximumScale
  ```
- [ ] **Touch targets too small:** ensure interactive targets are at least 24×24 CSS px (aim 44×44 on mobile) with adequate spacing — add padding, not just bigger icons.
- [ ] **Contrast ratio:** fix foreground/background colour pairs to ≥ 4.5:1 for body text (≥ 3:1 for large text). Use a contrast checker on flagged elements.

---

## 8. P2 — Best Practices (score 58 → 90+) & AI browsability

- [ ] **Deprecated APIs (1 warning):** open the Lighthouse audit / DevTools Issues panel to see which one (often the `unload` event or a deprecated storage API) and replace it.
- [ ] **Third-party cookies (3 found):** identify the sources (analytics/embeds). Defer or remove non-essential ones; prefer first-party/consent-gated analytics. Third-party cookies are being phased out industry-wide, so this is future-proofing too.
- [ ] **Missing source maps:** optional. If you want production debugging, set `productionBrowserSourceMaps: true` in `next.config.js` (small build cost). Low priority.
- [ ] **Agentic Browsing — "Accessibility tree is not well-formed":** improve semantic HTML (proper `<header>`/`<nav>`/`<main>`/`<footer>` landmarks, correct heading order, labelled controls). This both fixes the accessibility tree **and** makes the site cleaner for AI agents/crawlers — directly relevant to the site's AI-discoverability goals.

---

## 9. Acceptance criteria & re-testing

**Always test a production build, on a throttled mobile profile.** Do not measure `next dev`.

### Targets (mobile)

| Metric | Current | Target |
|---|---|---|
| Performance score | 50 | ≥ 90 |
| LCP | 10.5 s | < 2.5 s |
| FCP | 4.1 s | < 1.8 s |
| Total Blocking Time | 390 ms | < 200 ms |
| Speed Index | 8.0 s | < 3.4 s |
| Unused JS | 353 KiB | < 50 KiB |
| Total payload | 2,890 KiB | < 1,000 KiB |
| Accessibility | 82 | ≥ 95 |
| Best Practices | 58 | ≥ 90 |

### How to re-test

1. **Lighthouse** (Chrome DevTools → Lighthouse → Mobile) against the **production** URL.
2. **PageSpeed Insights** (`pagespeed.web.dev`) for both lab and real-user/field data.
3. **WebPageTest** on a throttled "4G" + mid-tier mobile device profile to mirror real iOS-class hardware.
4. Re-run `ANALYZE=true npm run build` to confirm the bundle shrank.

### Recommended order of work

1. §2 — confirm production build (**measure**)
2. §3.1 + §3.2 — cut and split client JS (**measure**)
3. §3.3 + §3.4 — render-blocking + legacy JS (**measure**)
4. §4 + §6 — caching + Nginx
5. §3.5–§3.8 — CSS, reflow, images
6. §7 + §8 — accessibility + best practices
7. Final full re-test against targets.

---

*End of brief.*
