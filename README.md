# Shivank Kashyap — Astro Portfolio

This folder contains a minimal Astro project scaffold with Tailwind CSS configured.

Files of interest:
- `package.json` — scripts and devDependencies (`astro`, `tailwindcss`, `postcss`, `autoprefixer`).
- `src/` — Astro source files: pages, layouts, components, styles, and content.

Quick start (install dependencies and run dev server):

PowerShell:
```powershell
cd "c:\Users\drake\OneDrive\Desktop\port"
npm install
npm run dev
```

Once `npm run dev` is running, open the provided local URL (e.g. `http://localhost:3000`).

Notes & next steps:
- Replace or extend `src/content/projects.json` with more projects; the `projects` index and dynamic pages (`/projects/[slug]`) read from that file.
- Add images under `public/` and reference them from pages/components.
- For production builds, run `npm run build` and deploy the `dist/` output to Netlify, Vercel, or any static host.

If you want, I can run `npm install` here and start the dev server, or generate per-project pages with richer content and images.
# Shivank Kashyap — Portfolio

This folder contains a simple static portfolio for Shivank Kashyap.

Files:
- `index.html` — single-file static site using the Tailwind Play CDN. Replace content as needed.

How to view locally:

PowerShell:
```powershell
# from the project root
python -m http.server 8000; Start-Process "http://localhost:8000"
```

Node (with `npx`):
```powershell
npx http-server -c-1 .
```

Customization tips:
- Update contact details at the top of `index.html`.
- Replace project descriptions and add links to GitHub/demo pages.
- Swap the placeholder SVG avatar for your own image (`<img>` with `alt` text).
- For production, consider converting to a templating framework (Astro/Next) and install Tailwind locally rather than using the Play CDN.

If you'd like, I can convert this to an Astro project with Tailwind configured and example per-project pages.
# Portfolio scaffold

This is a simple static portfolio scaffold modeled after https://astro-port6.netlify.app/.

Files:
- `index.html` — single-file static site using the Tailwind Play CDN.

How to use:

1. Open `index.html` in your browser (double-click) — works offline for layout and content.
2. For a lightweight local server (recommended), run one of these commands in the project folder:

PowerShell:
```
# from the project root (Windows PowerShell)
python -m http.server 8000; Start-Process "http://localhost:8000"
```

Or with Node (if you have `npm`):
```
npx http-server -c-1 .
```

Customizing:
- Replace text and links in `index.html` with your information.
- Replace logos in the Tech Stack with your own images (or keep the SimpleIcons links).
- Add per-project pages or link `Read More` to GitHub repos.

Suggestions to make it production-ready:
- Convert to a framework (Astro, Next.js, or plain templating) for easier updates.
- Use Tailwind locally (install `tailwindcss` and build styles) instead of the Play CDN.
- Optimize and host images in `public/assets` with proper caching headers.
- Add meta tags, sitemap, and structured JSON-LD for SEO.

If you want, I can:
- Convert this static scaffold into an Astro project and wire Tailwind properly.
- Generate real project pages from a list of your GitHub repos.

— GitHub Copilot
