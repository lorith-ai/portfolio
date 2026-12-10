# lorith-portfolio

Source for [lorith-portfolio.netlify.app](https://lorith-portfolio.netlify.app), the portfolio of Lorith Karthikeyan Balamurugan.

React 19, TypeScript and Vite 8, styled with Tailwind CSS 4 and plain CSS tokens. No UI or animation libraries.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/projects.ts` | Selected work (with full case studies) and the "more projects" table |
| `src/data/site.ts` | Contact links, experience, education, recognition, expertise, film work |
| `src/pages/` | Home, case study template, 404 |
| `src/pages/Home.tsx` | Home: green-screen hero that keys out on scroll, work reel, all sections |
| `src/components/WorkVisual.tsx` | Card visuals for the work reel and each case study's animated hero backdrop |
| `src/components/MocapFigure.tsx` | Real Pose2Sim capture data (take B_02) drawn live on a canvas, in the mocap case study |
| `src/lib/router.tsx` | A small client-side router (`/` and `/work/:slug`) |
| `src/index.css` | Design tokens and all styles |
| `public/data/mocap-b02.bin` | Int16 keypoints: header `[frames, actors, markers, fps]`, then millimetres, Y up |
| `public/media/` | Images, each as `.webp` with a `.jpg` fallback |
| `public/Lorith_Karthikeyan_Resume.pdf` | The résumé linked from the site |

To add a project, add an entry to `projects` (with a `study` for a case-study page) or to `moreWork`, then add its URL to `public/sitemap.xml`.

## Motion

Scroll effects use CSS scroll-driven animations (`animation-timeline: view()`), so there is no animation library and no scroll listener. Chrome, Edge and Safari animate; browsers without support show the still layout with all content. `prefers-reduced-motion` turns every animation off. Pointer parallax in the hero writes two CSS variables per frame.

## Deploy

Netlify builds `main` with `npm run build` and publishes `dist/` (see `netlify.toml`). `public/_redirects` sends every path to `index.html` so case-study URLs work on refresh.

## Content rule

Every claim on the site comes from the project's own files or working notes. Numbers appear only where they were measured. Anything unverified is left out or labelled with its real status.
