# AMICABLEOBIE® Portfolio

A multi-page React + Tailwind portfolio starter for a photographer and colourist.

## Run locally

1. Install Node.js (18+ recommended).
2. Unzip this folder.
3. Open a terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

## Pages

- `/` — Home
- `/photography` — Photography portfolio and filters
- `/colour` — Colour studio with interactive before/after comparison
- `/about` — About and approach
- `/contact` — Contact form (opens the visitor's email app)
- `/project/:slug` — Individual project case studies

## Personalise before publishing

- Replace demo Unsplash image URLs in `src/data/projects.js` with your own images.
- Update the biography and contact email in `src/data/site.js`.
- Update social profile links in `src/components/Footer.jsx`.
- The images are remote demo images, so an internet connection is required to load them.
- The contact form currently uses `mailto:` and does not store submissions. Connect Formspree, Resend or your own backend for production enquiries.
