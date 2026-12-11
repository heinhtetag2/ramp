# Ramp Design — React Clone

A React + Vite recreation of [ramp.design](https://ramp.design/), matching the
original's layout, typography (TWK Lausanne), spacing, colors, and interactions.

## Run

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production build into dist/
```

Requires an internet connection — media is hotlinked from the same
`ramp.design` CDN paths the original site loads (showcase videos/posters,
event photos, card-front textures, and the TWK Lausanne webfonts).

## What's implemented

- **Hero card marquee** — auto-scrolling card deck with drag + inertia, mouse
  parallax / 3D tilt, click-to-flip cards, and the "ramp.design" headline.
- **Scroll gate** — the fixed hero morphs/shrinks into the first grid tile as
  you scroll, exactly like the original.
- **Compacting nav** — fixed header that shrinks on scroll; mobile hamburger menu.
- **Case-study grid** — all 12 original videos with in-view autoplay and
  letter-stagger captions; clicking opens a viewer with prev/next, keyboard
  arrows/Esc, credits, and outbound links. Includes the canvas "Green circle"
  world tile (drag to orbit).
- **"Life at Ramp" globe** — auto-rotating sphere of 21 team photos; drag to
  spin, click a photo for the lightbox.
- **"How We Build"** — horizontal post carousel with autoplay preview videos
  and a post viewer.
- **Careers footer** — "Build with us" with the solar-yellow Apply CTA.

## Structure

- `src/App.jsx` — page shell, gate-morph scroll math, nav, viewers
- `src/HeroMarquee.jsx` — hero card deck (rAF loop, drag/flip/tilt)
- `src/LifeGlobe.jsx` — photo globe + lightbox
- `src/sections.jsx` — case grid, Green circle canvas, How We Build, footer
- `src/data.js` — all content data (cards, case studies, photos, posts)
- `src/index.css` — full stylesheet (container-query units so the hero scales
  from full-viewport down to grid-tile size)
