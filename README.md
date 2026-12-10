# heeguk.github.io

Personal portfolio site. Plain static HTML, generated from `src/` by a
zero-dependency Node script (no `npm install` needed).

Live at <https://heeguk.github.io/>

## Layout

```
src/site.mjs          Home page content: profile, links, background, NAVER overview, scale, stack
src/projects.mjs      Project categories and case studies (single source for sidebar + pages)
src/diagrams/*.svg    Architecture diagrams, inlined at build time (styled by CSS, light + dark)
src/render.mjs        Page templates and components
scripts/build.mjs     Writes the generated pages below
assets/site.css       Design tokens and styles

index.html, projects/**/index.html, 404.html   Generated. Do not edit by hand.
```

## Build and preview

```bash
npm run build     # or: node scripts/build.mjs   (Node 18+)
npm run serve     # http://localhost:4173
```

Commit the generated HTML along with the sources; GitHub Pages serves the repo
root as-is.

## Adding a project

1. Append an entry to `projects` in `src/projects.mjs` (pick a `category` id, or
   add a category to `categories`).
2. Optionally add diagrams to `src/diagrams/` and reference them in `figures`.
3. `npm run build`. The sidebar, overview list, home page links, and
   previous/next navigation update automatically.

## Deploy

GitHub Pages serves this repo from `main` / root. Build, then commit and push.

## Notes

- Only external dependency is Google Fonts (Inter, JetBrains Mono).
- Light and dark themes follow `prefers-color-scheme`.
- Architecture diagrams are simplified; proprietary names, configuration,
  and data are omitted.
