# Moawia Bsaiso — Portfolio

Personal portfolio for **Moawia Bsaiso**, Software Engineer focused on React, Next.js, TypeScript, and AI-assisted development workflows.

Built with React 18, Vite 5, React Router 6, Framer Motion, GSAP, Lenis, Three.js / React Three Fiber, Matter.js, and modular SCSS.

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (optional)

Copy `.env.example` to `.env` and fill in what you need:

```bash
VITE_FORMSPREE_ENDPOINT=   # Formspree form endpoint; falls back to mailto: when empty
VITE_GA_ID=                # GA4 measurement ID; analytics is disabled when empty
```

### 3. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Production build

```bash
npm run build
npm run preview
```

Output goes to `dist/`.

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Single-page home: hero, about, services, selected work (3D room), highlights, contact form, footer |
| `/projects/:slug` | Data-driven case study page (`vertex`, `varka`, `audira`, `salis`, `lathe-ai`, `wix-headless`) |
| `/sent` | Confirmation screen shown after a successful form submission |
| `*` | Not found page |

`vercel.json` and `public/_redirects` provide SPA fallback rewrites so deep links such as `/projects/vertex` load correctly on static hosts.

---

## Editing Content

All copy, links, services, highlights, and project case studies live in one file:

- `src/data/site.js` — exports `profile`, `socials`, `navLinks`, `hero`, `about`, `services`, `highlights`, `projects`, `projectBySlug`, and `formConfig`.

Project pages (`src/components/Projects/ProjectPage.jsx`) read from `projectBySlug` and map each project to the shared `Template.jsx` layout, including its `theme` (`project-<slug>`) and assets under `public/img/projects/<slug>/`.

---

## Project Structure

```
public/
├── fonts/                      # Sofia Sans Condensed, Spline Sans Mono
├── img/
│   ├── highlights/             # Highlight images + icons
│   ├── projects/<slug>/        # Per-project case study imagery
│   ├── hero-portrait.png, about-*.png, service-*.png
│   ├── texture.png, texture-services.png, barcode.png
│   └── beam_linear_1024x2048.png
├── models/final-scene.glb      # 3D gallery room
├── meta.jpg, favicons, site.webmanifest
└── _redirects                  # Netlify SPA fallback
src/
├── components/
│   ├── About/                  # Bio & profile section
│   ├── Animation/              # Matter.js PhysicsText, CopyTooltip, AnimatedLink
│   ├── Awards/                 # "Highlights" interactive list with hover previews
│   ├── Footer/                 # Sticky interactive footer
│   ├── FormSection/            # Contact form (Formspree + mailto fallback)
│   ├── Header/                 # Navigation, clock, mobile menu
│   ├── Hero/                   # Hero with animated title
│   ├── Loader/                 # Initial loading screen
│   ├── MainPage/               # Home page composition
│   ├── NotFound/               # 404 page
│   ├── PhysicsSection/         # 2D physics sandbox section
│   ├── ProjectRoom/            # Interactive 3D gallery room
│   ├── Projects/               # Template, ProjectPage, shared case styles
│   ├── Sent/                   # Form success page
│   └── ServicesSection/        # Services showcase
├── data/site.js                # Single source of truth for content
├── styles/                     # Reset, fonts, mixins
├── AnimatedRoutes.jsx          # Route transitions (Framer Motion)
├── App.jsx                     # Lenis smooth-scroll wrapper
├── Time.jsx                    # Gaza clock
├── useGATracking.jsx           # Optional GA4 page-view tracking
└── index.jsx                   # Entry point
```

---

## Media Notes

- Images in `public/img/` are branded placeholder graphics (portraits, project covers, case-study panels, highlights, textures) generated for this portfolio. Replace any file in place (keeping the same path) when real screenshots/photos are available.
- Open Graph image: `public/meta.jpg` (1200×630).
- Case pages use absolute asset paths (`/img/...`, `/models/...`) so nested `/projects/:slug` routes resolve correctly.

---

## Deployment Checklist

1. Set `VITE_FORMSPREE_ENDPOINT` and `VITE_GA_ID` in the host's environment variables if desired.
2. Confirm SPA rewrites are active (`vercel.json` on Vercel, `public/_redirects` on Netlify, or equivalent `try_files` on nginx/Cloudflare Pages).
3. Update the placeholder images and links in `src/data/site.js` when final media and URLs are ready.
