// Generates the static site from src/ into the repository root (served by GitHub Pages).
// Usage: node scripts/build.mjs
import { mkdirSync, writeFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHome, renderProjectsIndex, renderProject, renderNotFound } from '../src/render.mjs';
import { projects, categories, homeProjects } from '../src/projects.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Validate data before writing anything.
const slugs = new Set();
for (const p of projects) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`Invalid slug: ${p.slug}`);
  if (slugs.has(p.slug)) throw new Error(`Duplicate slug: ${p.slug}`);
  if (!categories.some((c) => c.id === p.category)) throw new Error(`Unknown category "${p.category}" in ${p.slug}`);
  slugs.add(p.slug);
}
for (const slug of homeProjects) if (!slugs.has(slug)) throw new Error(`Unknown Home project: ${slug}`);

const write = (rel, html) => {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log('wrote', rel);
};

// Remove generated project pages that no longer have data.
const projectsDir = join(root, 'projects');
if (existsSync(projectsDir)) {
  for (const d of readdirSync(projectsDir, { withFileTypes: true })) {
    if (d.isDirectory() && !slugs.has(d.name)) {
      rmSync(join(projectsDir, d.name), { recursive: true });
      console.log('removed', `projects/${d.name}/`);
    }
  }
}

write('index.html', renderHome());
write('projects/index.html', renderProjectsIndex());
for (const p of projects) write(`projects/${p.slug}/index.html`, renderProject(p));
write('404.html', renderNotFound());
