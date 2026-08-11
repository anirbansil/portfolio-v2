# Anirban Sil — Portfolio

Personal portfolio site for Anirban Sil, Senior PHP / Web Developer. Static HTML + Tailwind CSS, no framework/build server required to run — just open `index.html`, or serve the folder statically.

## Development

```bash
npm install
npm run watch   # rebuilds css/style.css on change while you edit src/input.css
npm run build   # one-off minified production build
```

Then serve the folder with any static file server, e.g. `npx http-server .` or `python3 -m http.server`.

## Structure

- `index.html` — the site (single page: hero, about, skills, experience, projects, contact)
- `src/input.css` — Tailwind source (theme tokens + component classes)
- `css/style.css` — compiled output, committed so the site works with zero build step
- `js/main.js` — nav, mobile menu, scrollspy, scroll-reveal, hero role rotator
- `resume.html` / `resume-anirban-sil.pdf` — print-styled resume and its rendered PDF (linked from the site's Download Resume buttons)
- `scripts/make-resume-pdf.js` — regenerates `resume-anirban-sil.pdf` from `resume.html` via Playwright/Chromium; run `node scripts/make-resume-pdf.js` after editing `resume.html`
- `scripts/screenshot.js` — dev helper to screenshot the page at various scroll positions for visual review

## Deploying

This repo has no CNAME configured yet. To host on GitHub Pages, enable Pages for this repo (serve from the default branch, root), and optionally add a `CNAME` file if pointing a custom domain here.
