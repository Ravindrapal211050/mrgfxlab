# MrGFXLab India — Organisation Site Plan & Strategy

## 1. Goal

Turn the single-page studio site into an organisation-grade agency platform:
immersive, scroll-driven and playful (cartoon-style 3D), and engineered
to be fast, secure and horizontally scalable.

## 2. Creative direction: "Toon Tech"

Playful, cartoon-style 3D on top of serious engineering.

| Element | How it shows up |
|---|---|
| Hero 3D | "Bit", a toon-shaded cartoon robot with ink outlines, floating over a neon grid among 3D tech icons (one per service). Scroll drives three phases: **Imagine** (Bit waves, icons orbit), **Build** (icons snap into formation), **Launch** (the jet fires and everything lifts off) |
| Palette | Electric violet, cyan, lime, pink and sun-yellow on deep space-navy (dark) or lavender-white (light) |
| UI style | Thick 2px outlines, hard offset "sticker" shadows, bouncy spring hovers, highlighter-marker words, outlined parallax watermark headings |
| Type | Unbounded (chunky display), Geist (body), Geist Mono (labels) |
| Scroll effects | Pinned horizontal services rail, process track drawn by a riding rocket, crossing marquee ribbons, parallax headings, count-up stats |

## 3. Information architecture

| # | Section | Status |
|---|---|---|
| 1 | Navbar: active-section tracking, theme toggle, mobile drawer | rebuilt |
| 2 | Hero: sticky 3D robot scene, 3 scroll phases | new |
| 3 | Crossing marquee ribbons | new |
| 4 | About: story, values, animated counters | rebuilt |
| 5 | Services: pinned horizontal-scroll rail (6 services) | rebuilt |
| 6 | Process: scroll-drawn track with a riding rocket | rebuilt |
| 7 | Industries we serve | new |
| 8 | Why MrGFXLab: trust, speed, AI, security | new |
| 9 | Team: photos, roles, profile links | new |
| 10 | Platforms | new |
| 10b | Toolkit (marketing, video, design, AI, dev tools) | new |
| 11 | FAQ (+ FAQPage JSON-LD for SEO) | new |
| 12 | Contact with a hardened form | rebuilt |
| 13 | Footer | rebuilt |
| — | Portfolio, Testimonials | **removed** |

## 4. Technology

- **Next.js 16 App Router, React 19.** Most sections are Server Components. Only
  interactive islands (3D, scroll effects, form, nav) ship client JavaScript.
- **3D:** `@react-three/fiber` + `three`, all geometry procedural (no model
  downloads). The canvas is lazy-loaded (`next/dynamic`, `ssr:false`), stops
  rendering once the hero leaves the screen, caps pixel ratio, uses fewer
  particles on mobile and draws a still frame for `prefers-reduced-motion`.
- **Scroll:** Lenis smooth scrolling + Framer Motion `useScroll`. Lenis is
  turned off for reduced-motion users.
- **Theme:** CSS variables keyed by `data-theme`. It follows the visitor's OS
  setting by default; a manual choice is stored in `localStorage`. A
  pre-paint script prevents a flash of the wrong theme.
- **Open-source resources used:** Lenis, Simple Icons (CC0 brand marks), Google
  Fonts via `next/font` (self-hosted at build time, so there are no
  third-party font requests), Lucide icons.

## 5. Performance strategy

1. **The page is statically generated** and served from the CDN edge. This is
   the biggest speed lever: no server work per visit.
2. Static CSP headers instead of per-request nonces, which would force dynamic
   rendering (see the Next 16 CSP guide).
3. One WebGL context for the whole site. Other effects are CSS/SVG.
4. Removed the 3.6s blocking page loader, the full-screen star canvas and the
   global custom cursor (which hid the real cursor and ran a rAF loop forever).
5. Fonts self-hosted at build time with `display: swap`.

## 6. Security strategy

| Layer | Measure |
|---|---|
| HTTP headers | CSP, HSTS (2 years, preload), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP; `X-Powered-By` removed |
| Contact API | Zod schema validation and length limits; 10 KB body cap; JSON content-type required; same-origin check; honeypot field; minimum fill-time check (bots submit instantly); all values HTML-escaped before they go into the email (the old route allowed HTML injection) |
| Rate limiting | Upstash Redis sliding window: 5 requests / 10 min per IP, plus 1 identical message per 10 min. Falls back to an in-memory limiter when Redis is not configured, which is per-instance only |
| Errors | Generic messages to the client; details only in server logs |
| Secrets | Only in environment variables; `.env.example` documents them |

## 7. Redis, caching and load balancing

- **Redis (Upstash, serverless HTTP)** holds the shared state that has to be
  identical on every server instance: rate-limit counters and duplicate
  submission locks.
- **The page itself is cached at the CDN**, which is faster than any Redis
  lookup. Redis is used where shared state is actually needed, not to cache
  static HTML.
- **Load balancing:** the app is stateless (all shared state lives in Redis),
  so it scales horizontally behind any load balancer. On Netlify, the global
  CDN and autoscaled functions provide this automatically. For self-hosting,
  run N `next start` instances behind Nginx/ALB and point health checks at
  `GET /api/health`, which also reports Redis connectivity.

## 8. Content still needed from the business

- [ ] Official partner badges (Google Partner, Meta Business Partner) only if
      certified. The current section lists platforms worked with, not claims.
- [ ] Production domain → `NEXT_PUBLIC_SITE_URL`.
- [ ] Upstash Redis credentials → `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

## 9. Next phases (not in this release)

- Case-study pages (`/work/[slug]`) to replace the removed portfolio with
  long-form results.
- Blog/insights with MDX for SEO.
- Analytics with consent, plus Web Vitals reporting.
- CMS (Sanity/Strapi) so the team can edit content without code.
