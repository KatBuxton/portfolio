# Kat Buxton – portfolio

Personal portfolio website: https://katbuxton.netlify.app/

A single-page app built with React, TypeScript, Vite and Tailwind CSS. It has a home page (about, projects, contact) and one page per project.

## Getting started

Requires Node 22.12+ (or 24+). `.nvmrc` pins Node 22.

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # type-check and build to dist/
npm run preview  # serve the production build locally
npm run lint     # ESLint (zero warnings allowed)
```

## Project structure

```
src/
  App.tsx                 routes: / , /project/:slug , 404
  projects.ts             all project content (the only file to edit to add a project)
  types.ts                Project type
  usePageMeta.ts          sets page title, description, canonical link per page
  components/             page sections (Header, AboutSection, ProjectsSection, ...)
  components/UI/          small reusable pieces (ButtonLink, Tag, ProjectImage, ContactLinks, ...)
  images/                 source images, resized at build time
public/                   files copied as-is: favicon, og-image.png, robots.txt, sitemap.xml, _redirects
```

## Adding a project

1. Put a 16:9 screenshot in `src/images/` (e.g. `my-project.jpg`).
2. In `src/projects.ts`, import it the same way as the existing ones
   (`?w=480;800;1200;1600&format=webp&as=srcset` for the srcset and `?w=800&format=webp` for the src)
   and add an entry to the `projects` array. The `slug` becomes the URL: `/project/<slug>`.
3. Add the new URL to `public/sitemap.xml`.

## Images

Images are processed at build time by [vite-imagetools](https://github.com/JonasKruckenberg/vite-imagetools),
which creates several widths so each device downloads a suitably small file. Don't link images from external
hosts; keep them in `src/images/`. Original photos can contain GPS data, so resize and strip metadata before
committing them.

## Contact details

The email address in `src/components/UI/ContactLinks.tsx` is stored base64-encoded so it doesn't appear as plain
text in the built files. To change it, run `printf 'new@address.com' | base64` and paste the result into `atob(...)`.

## Deployment

Hosted on Netlify. `public/_redirects` sends every URL to `index.html` so direct links and refreshes on
`/project/<slug>` work. Build command: `npm run build`, publish directory: `dist`. Netlify reads the Node version from `.nvmrc`
(a `NODE_VERSION` environment variable in Netlify would override it).

Social link previews use `public/og-image.png` (1200×630) and the tags in `index.html`.
