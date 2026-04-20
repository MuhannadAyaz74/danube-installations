# Danube GmbH — React + Vite Landing Page

## Project Structure
```
danube-installations/
├── index.html              ← Vite entry point
├── package.json            ← Dependencies (React, GSAP, Lenis, Tailwind)
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json             ← Vercel SPA routing
├── .gitignore
├── assets/                 ← Original logo (kept for reference)
│   └── danube-logo.svg
└── src/
    ├── main.jsx            ← ReactDOM.createRoot
    ├── App.jsx             ← Lenis + GSAP setup, component tree
    ├── index.css           ← Tailwind + global styles
    ├── assets/
    │   └── danube-logo.svg ← Logo imported in React components
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── TrustStrip.jsx
        ├── Services.jsx
        ├── BCG2000.jsx
        ├── Process.jsx
        ├── LeadForm.jsx
        ├── About.jsx
        ├── Gallery.jsx
        ├── Testimonials.jsx
        ├── Location.jsx
        ├── FinalCTA.jsx
        └── Footer.jsx
```

---

## Deploy to Vercel (No local Node.js needed)

### Option A — GitHub + Vercel (Recommended)

1. **Install Git** (if not already): https://git-scm.com/download/win
2. Open PowerShell in the project folder and run:
   ```
   git init
   git add .
   git commit -m "Initial commit — Danube GmbH landing page"
   ```
3. Create a repo on https://github.com and push:
   ```
   git remote add origin https://github.com/YOUR_USERNAME/danube-gmbh.git
   git push -u origin main
   ```
4. Go to https://vercel.com → **New Project** → Import your GitHub repo
5. Vercel auto-detects Vite → click **Deploy**
6. Done! Vercel builds and hosts it.

### Option B — Vercel CLI Direct

1. Install Node.js from https://nodejs.org (LTS version)
2. In this folder run:
   ```
   npm install
   npm run dev     ← local preview at localhost:5173
   npm run build   ← production build
   ```
3. Install Vercel CLI: `npm i -g vercel`
4. Run: `vercel` and follow prompts

---

## Logo Usage
The logo (`src/assets/danube-logo.svg`) is used in:
- **Navbar** — top left at all times
- **Mobile Menu** — large centred logo
- **About section** — large featured panel (left column)
- **Footer** — brand column

## Color Palette (from logo)
| Name     | Hex       | Usage                        |
|----------|-----------|------------------------------|
| `brand`  | `#1AABF0` | Sky blue — logo D & "anube"  |
| `signal` | `#E8271F` | Red wave — emergency CTAs    |
| `yellow` | `#FFE600` | Yellow wave — badges/accents |
| `navy`   | `#062138` | Dark sections, navbar        |
