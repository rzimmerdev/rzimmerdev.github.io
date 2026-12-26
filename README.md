# rzimmerdev.github.io

Personal site. React + TypeScript + Vite, with React Router.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in ./dist
npm run preview    # serve ./dist
npm run typecheck
```

## Pages

Routes live in `src/App.tsx`. Only About and CV are enabled; the blog pages (`src/pages/HomePage`, `PostPage`,
`CategoriesPage`, `CategoryPage`, `ArchivesPage`) are kept but their routes are commented out. To bring the blog back,
uncomment those routes and imports in `src/App.tsx`, the tabs in `src/lib/site.ts`, and add the route to
`prerenderedRoutes` in `vite.config.ts`.

## Writing posts

Add `content/posts/YYYY-MM-DD-slug.md` with front matter:

```md
---
title: My post
date: 2025-01-31 12:00:00
categories: [Category]
---
```

The URL is `/posts/<slug>/`. Markdown supports GFM, `$$ math $$` (KaTeX) and fenced code with syntax highlighting.
Posts are rendered in the browser.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds `dist/` and publishes it to GitHub Pages
(Settings → Pages → Source: GitHub Actions). The build copies `index.html` to `about/index.html`, `cv/index.html` and
`404.html` so direct links work on GitHub Pages.
