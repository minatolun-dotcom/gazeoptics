# Gaze Optics — Optical Store Website

The website for **Gaze Optics**, an offline optical store in New Lamka, Churachandpur
(eye care + eyewear showroom). Built as a digital showroom — eye care, lens guide,
showroom gallery, location and contact. **No e-commerce.**

Design direction: **"The Lens Slider, opened in daylight"** — warm paper, ink type,
Manrope extra bold with Cormorant italic accents, and a full-screen colour-flood
lens explorer.

---

## ✨ Highlights

- **Open in Daylight hero** — a hairline opens between GA and ZE into a pill photo
  window, while the paper background and footer settle in. Replayable, the photo
  slideshow is pausable, and it is static with reduced motion.
- **The Lens Slider** — all seven lens types from the lens guide (Blue Cut,
  Photochromic, Polarized, Progressive, Hard Coat, Anti-Reflective, High-Index),
  each with its own colour, giant word, lens disc and floating fact chips. A glass
  index rail sits on the right (dots on phones), with arrows, keyboard, swipe and
  gentle autoplay (pauses after any touch).
- **Eye care** — seven services, the free eye-test offer and practical store facts.
- **Showroom** — Sharon's quote, four showroom pillars and the six-photo gallery
  with a keyboard-friendly lightbox.
- **Magnetic scroll snap** — every scroll ends on a stop: a section top, the
  page top or bottom, or the end of a section taller than the screen. A short or
  slow scroll glides back to the stop it started from; a longer scroll glides on
  to the next stop. It never rests halfway.
- **Unique section entrances** — paper and ink sheets roll over the colour flood,
  rows rise, gallery tiles tilt in, FAQ rows unfold, the map opens with a clip reveal.
- **FAQ, Visit, Footer** — six key questions in a native accordion, a dark closing
  sheet with live "Open now / Closed" badge, embedded Google Map and contact links.
- **Accessible** — skip link, one `h1`, semantic landmarks, focus states, keyboard
  tabs and lightbox, `prefers-reduced-motion` respected throughout.
- **One-file content** — all text, contact details, services, lenses and photos live
  in `src/content/site.ts`.

---

## 🚀 Quickstart

```bash
npm install       # install dependencies
npm run dev       # start dev server (http://localhost:5173)
npm run build     # typecheck + production build → dist/
npm run preview   # serve the production build locally
```

Requires Node 20+.

## 🗂 Architecture

```
public/                      # static assets (favicon, og-image, store photos)
src/
  content/site.ts            # ⭐ ALL editable content & placeholders
  components/
    layout/                  # Header (+ mobile menu), Footer, SmoothScroll
    home/                    # Hero, LensSlider, Care, Showroom, Faq, Visit
    ui/                      # LensChipIcon (Lucide icons), Lightbox
  hooks/                     # usePrefersReducedMotion, useStoreStatus
  lib/                       # scroll (Lenis bridge + scrollToId), utils
  index.css                  # tokens + all section styles
```

| File | Purpose |
| --- | --- |
| `src/content/site.ts` | All copy, contact info, services, lens slides, gallery |
| `src/components/home/Hero.tsx` | The "Open in Daylight" reveal (Web Animations API) |
| `src/components/home/LensSlider.tsx` | The colour-flood lens explorer |
| `index.html` | SEO meta tags + JSON-LD schema |

## ✏️ How to edit

1. **Text, phone, address, hours, services, lens slides, gallery** →
   `src/content/site.ts` (placeholders are marked `// TODO`).
2. **Photos** → drop files into `public/img/gallery/` with the same filenames, or
   edit the `src` in `gallery` / `opening.slides` (relative paths, no leading slash).
3. **SEO / domain** → `index.html` (canonical URL, OG image, JSON-LD). See
   [`DOMAIN.md`](DOMAIN.md).
4. **Colours / fonts / layout** → `src/index.css`.

## 🛠 Tech stack

React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · Framer Motion (menu + lightbox)
· Lenis smooth scroll · self-hosted fonts (Manrope Variable + Cormorant Garamond
via Fontsource). All icons are ready-made [Lucide](https://lucide.dev) icons.

## 🚢 Deployment

Build with `npm run build` and host `dist/` on any static host (GitHub Pages,
Netlify, Vercel, Cloudflare Pages). The build uses relative paths (`base: './'`),
so it works at a domain root or under a sub-path.
