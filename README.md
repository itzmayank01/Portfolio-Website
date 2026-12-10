# Portfolio Website

My personal portfolio, built with Next.js, React, TypeScript and Tailwind CSS.

## Sections

Hero, live GitHub activity graph, AWS certifications, tech stack, projects, experience and contact. Light and dark themes are supported.

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open <http://localhost:3000>.

## Editing content

Profile details, stats and skills live in `lib/site-data.ts`; certifications in `lib/certifications.ts`. Page sections are in `components/` and assembled in `app/page.tsx`.

## Deployment

Pushing to `main` builds a static export and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). The export mode is switched on by `GITHUB_PAGES=true`; other builds serve the app normally.
