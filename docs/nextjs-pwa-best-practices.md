# Next.js PWA Setup — Best Practices Guide

A practical, production-ready guide to making your Next.js application a fully compliant Progressive Web App (PWA).

---

## 1. Choose the Right Approach

### Option A: `@serwist/next` (Recommended for App Router)
Serwist is the actively maintained successor to `next-pwa` and works cleanly with the App Router.

```bash
npm install @serwist/next serwist
```

### Option B: `next-pwa` (Pages Router / legacy projects)
```bash
npm install next-pwa
```

### Option C: Manual service worker (maximum control)
Next.js 14+ supports a manual approach documented officially — you write your own `sw.js` and register it yourself. Best when you want minimal dependencies and full control over caching.

**Recommendation:** Use Serwist for most projects. Use the manual approach if your offline needs are simple (e.g. just installability + push notifications).

---

## 2. Create the Web App Manifest

With the App Router, use the built-in metadata file convention — create `app/manifest.ts`:

```ts
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Your App Name',
    short_name: 'YourApp',
    description: 'A description of your application',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a1f44',
    theme_color: '#0a1f44',
    orientation: 'portrait',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512-maskable.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
```

**Best practices:**
- Always include both **192x192** and **512x512** icons — these are the minimum for installability.
- Include a **maskable** icon variant so Android adaptive icons don't get cropped badly. Test at [maskable.app](https://maskable.app).
- Set `display: 'standalone'` for an app-like experience (no browser chrome).
- `start_url: '/'` should point to a page that works offline or loads fast.
- Keep `short_name` under 12 characters — it appears under the home screen icon.

---

## 3. Configure the Service Worker (Serwist Example)

### `next.config.mjs`

```js
import withSerwistInit from '@serwist/next'

const withSerwist = withSerwistInit({
  swSrc: 'app/sw.ts',
  swDest: 'public/sw.js',
  disable: process.env.NODE_ENV === 'development', // avoid caching headaches in dev
})

export default withSerwist({
  // your existing Next.js config
})
```

### `app/sw.ts`

```ts
import { defaultCache } from '@serwist/next/worker'
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist'
import { Serwist } from 'serwist'

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined
  }
}

declare const self: ServiceWorkerGlobalScope

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: defaultCache,
})

serwist.addEventListeners()
```

### `tsconfig.json` additions
```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext", "webworker"]
  },
  "exclude": ["public/sw.js"]
}
```

**Best practices:**
- **Disable the service worker in development.** Stale caches during dev are the #1 source of confusion.
- Use `skipWaiting` + `clientsClaim` so updates apply immediately — but pair this with an update notification (see §7).
- Exclude `public/sw.js` from version control (`.gitignore`) since it's a build artefact:
  ```
  public/sw.js
  public/swe-worker*.js
  ```

---

## 4. Caching Strategy — Match the Strategy to the Content

| Content type | Strategy | Why |
|---|---|---|
| App shell (JS/CSS chunks) | **Precache / Cache First** | Hashed filenames, immutable |
| Images, fonts | **Cache First** with expiry | Rarely change, save bandwidth |
| API data (non-critical) | **Stale While Revalidate** | Instant load, refreshes in background |
| API data (critical/real-time) | **Network First** with fallback | Freshness matters |
| HTML navigations | **Network First** | Avoid serving stale pages |

**Key rules:**
- Never cache POST requests or authenticated API responses containing sensitive data.
- Set `maxEntries` and `maxAgeSeconds` on runtime caches to stop unbounded cache growth.
- Provide an **offline fallback page** (`/offline`) for failed navigations:

```ts
const serwist = new Serwist({
  // ...
  fallbacks: {
    entries: [
      {
        url: '/offline',
        matcher({ request }) {
          return request.destination === 'document'
        },
      },
    ],
  },
})
```

Make sure `/offline` is precached.

---

## 5. Metadata & Viewport (App Router)

In your root `app/layout.tsx`:

```ts
import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: 'Your App',
  description: 'Your app description',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Your App',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a1f44',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
}
```

**iOS-specific best practices:**
- iOS ignores parts of the manifest — `appleWebApp` metadata fills the gaps.
- Add an `apple-touch-icon` (180x180 PNG) in `app/` as `apple-icon.png` — Next.js picks it up automatically.
- Test safe areas with `viewportFit: 'cover'` and CSS `env(safe-area-inset-*)` if you have fixed headers/footers.

---

## 6. HTTPS & Security Headers

PWAs **require HTTPS** (localhost is exempt for development).

Recommended headers in `next.config.mjs`:

```js
async headers() {
  return [
    {
      source: '/sw.js',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
      ],
    },
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
  ]
}
```

**Critical:** `sw.js` must never be cached long-term by the browser/CDN, or users will be stuck on old versions of your app.

---

## 7. Handle Updates Gracefully

A common PWA failure mode: users stuck on a stale version. Mitigate it:

1. **Short-cache the service worker file** (done above).
2. **Notify users when an update is ready** — listen for the new worker and show a "New version available — Refresh" toast:

```tsx
'use client'
import { useEffect } from 'react'

export function SWUpdateListener() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    navigator.serviceWorker.register('/sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing
        newWorker?.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            // Show your "Update available" UI here
          }
        })
      })
    })
  }, [])
  return null
}
```

3. Avoid `skipWaiting` *without* a refresh prompt if your app holds important in-memory state — a silent swap mid-session can break things.

---

## 8. Custom Install Prompt (Optional but Recommended)

Chrome's default install banner is easy to miss. Capture the event and offer your own UI:

```tsx
'use client'
import { useEffect, useState } from 'react'

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  if (!deferredPrompt) return null

  return (
    <button
      onClick={async () => {
        deferredPrompt.prompt()
        await deferredPrompt.userChoice
        setDeferredPrompt(null)
      }}
    >
      Install App
    </button>
  )
}
```

**Best practices:**
- Don't prompt immediately on first visit — wait for an engagement signal (second visit, completed action).
- On iOS there is no `beforeinstallprompt` — show "Add to Home Screen" instructions instead (detect via `navigator.standalone === undefined` check on Safari).

---

## 9. Push Notifications (Optional)

If you need them:
- Use **Web Push with VAPID keys** (`web-push` npm package server-side).
- Request notification permission **only after a user gesture and clear value proposition** — never on page load (Chrome penalises this).
- iOS 16.4+ supports web push, but **only for installed (home-screen) PWAs**.

---

## 10. Testing & Auditing Checklist

- [ ] Run **Lighthouse** (Chrome DevTools → Lighthouse → PWA category) — aim for installability with zero errors
- [ ] Verify manifest loads: DevTools → Application → Manifest
- [ ] Verify service worker registers and activates: Application → Service Workers
- [ ] Test **offline mode**: DevTools → Network → Offline, then reload
- [ ] Test the install flow on Android Chrome and desktop Chrome
- [ ] Test on iOS Safari — Add to Home Screen, icon, splash, safe areas
- [ ] Confirm `sw.js` is served with no-cache headers in production
- [ ] Test an update cycle: deploy a change, confirm users receive it
- [ ] Check cache storage size doesn't balloon (Application → Storage)

---

## 11. Common Pitfalls

| Pitfall | Fix |
|---|---|
| Service worker caching stale pages in dev | Disable SW in development |
| CDN caching `sw.js` | `Cache-Control: max-age=0, must-revalidate` |
| App never updates for users | Update toast + short SW cache |
| Icons cropped on Android | Provide a `maskable` purpose icon |
| iOS looks broken | Add `appleWebApp` metadata + apple-touch-icon |
| Authenticated data served from cache | Exclude auth/API routes from caching |
| Unbounded cache growth | Set `maxEntries` / `maxAgeSeconds` |
| `beforeinstallprompt` never fires | Must pass installability criteria first (HTTPS, manifest, SW, icons) |

---

## Quick-Start Summary

1. `npm install @serwist/next serwist`
2. Create `app/manifest.ts` with icons (192, 512, maskable)
3. Create `app/sw.ts`, wire up `next.config.mjs` with Serwist
4. Add `metadata` + `viewport` exports in root layout
5. Add an `/offline` fallback page
6. Set no-cache headers on `sw.js`
7. Add update notification + custom install prompt
8. Audit with Lighthouse, test offline + iOS

---

*Generated June 2026 — verify package versions against the latest Serwist and Next.js docs before installing.*
