// Presentation: page layout and components. Content lives in site.mjs and projects.mjs.
// Every page uses the same app shell: persistent sidebar + inset main panel with a top bar.
import { readFileSync } from 'node:fs';
import { site, experience, education, naver, stack, architecture } from './site.mjs';
import { categories, orderedProjects } from './projects.mjs';

const diagramDir = new URL('./diagrams/', import.meta.url);
const diagram = (file) => readFileSync(new URL(file, diagramDir), 'utf8').trim();

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const projectUrl = (p) => `/projects/${p.slug}/`;
const extAttrs = (l) => (l.external ? ' target="_blank" rel="noopener noreferrer"' : '');
const catOf = (p) => categories.find((c) => c.id === p.category);

// ---------- icons (16px, stroke) ----------

const icon = (d) =>
  `<svg class="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const icons = {
  home: icon('<path d="M2.5 7 8 2.5 13.5 7v6a.5.5 0 0 1-.5.5h-3v-4h-4v4H3a.5.5 0 0 1-.5-.5z"/>'),
  projects: icon('<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M2.5 6.5h11M6.5 6.5v7"/>'),
  doc: icon('<path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/>'),
  Email: icon('<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4 5.5-4"/>'),
  LinkedIn: icon('<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5.5 7v4M5.5 5v.01M8 11V7m0 1.8c0-1 .7-1.8 1.7-1.8s1.3.7 1.3 1.6V11"/>'),
  GitHub: icon('<path d="M6 13c-3 .9-3-1.5-4-1.8m8 3.3v-2.2c0-.6.1-1-.3-1.4 1.8-.2 3.3-.9 3.3-3.6a2.8 2.8 0 0 0-.8-2 2.6 2.6 0 0 0-.1-2s-.7-.2-2.2.8a7.6 7.6 0 0 0-3.8 0C4.6 3.1 3.9 3.3 3.9 3.3a2.6 2.6 0 0 0-.1 2 2.8 2.8 0 0 0-.8 2c0 2.7 1.5 3.4 3.3 3.6-.4.4-.4.9-.3 1.4v2.2"/>'),
  building: icon('<path d="M3 13.5V3.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v10M10 6.5h2a1 1 0 0 1 1 1v6M2 13.5h12M5.5 5h2M5.5 7.5h2M5.5 10h2"/>'),
  calendar: icon('<rect x="2.5" y="3.5" width="11" height="10" rx="1.5"/><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"/>'),
  menu: icon('<path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/>'),
  chevronUp: icon('<path d="m4.5 10 3.5-3.5 3.5 3.5"/>'),
  chevronDown: icon('<path d="m4.5 6 3.5 3.5L11.5 6"/>'),
  arrowRight: icon('<path d="M3 8h10M9 4l4 4-4 4"/>'),
  external: icon('<path d="M6 3.5H3.5v9h9V10M9 3.5h3.5V7M12.5 3.5 7 9"/>'),
};

// ---------- shell ----------

function sidebar(active, currentSlug) {
  const nav = (href, label, ic, isActive) =>
    `<a class="nav-item${isActive ? ' is-active' : ''}" href="${href}"${isActive ? ' aria-current="page"' : ''}>${ic}<span>${label}</span></a>`;

  const groups = categories
    .map((c) => {
      const items = orderedProjects().filter((p) => p.category === c.id);
      if (!items.length) return '';
      return `<div class="nav-group">
        <p class="nav-heading">${esc(c.title)}</p>
        ${items.map((p) => nav(projectUrl(p), esc(p.title), icons.doc, p.slug === currentSlug)).join('')}
      </div>`;
    })
    .join('');

  const links = site.links
    .map(
      (l) =>
        `<a class="nav-item nav-item-muted" href="${l.href}"${extAttrs(l)}>${icons[l.label] || icons.external}<span>${esc(l.label)}</span>${l.external ? `<span class="nav-ext">${icons.external}</span>` : ''}</a>`,
    )
    .join('');

  return `<aside class="sidebar" id="sidebar" aria-label="Site navigation">
    <a class="profile" href="/">
      <span class="monogram" aria-hidden="true">HS</span>
      <span class="profile-text"><span class="profile-name">${esc(site.name)}</span><span class="profile-role">${esc(site.role)}</span></span>
    </a>
    <nav class="sidebar-nav" aria-label="Primary">
      <div class="nav-group">
        ${nav('/', 'Home', icons.home, active === 'home')}
      </div>
      <div class="nav-section" role="group" aria-labelledby="nav-projects">
        <p class="nav-section-title" id="nav-projects">Projects</p>
        ${groups}
      </div>
    </nav>
    <div class="sidebar-foot">${links}</div>
  </aside>`;
}

function topbar(crumbs, right = '') {
  const trail = crumbs
    .map((c, i) =>
      c.href && i < crumbs.length - 1
        ? `<a href="${c.href}">${esc(c.label)}</a><span class="crumb-sep" aria-hidden="true">›</span>`
        : `<span class="crumb-current" aria-current="page">${esc(c.label)}</span>`,
    )
    .join('');
  return `<div class="topbar">
    <button class="menu-btn" type="button" aria-controls="sidebar" aria-expanded="false" aria-label="Open navigation">${icons.menu}</button>
    <nav class="crumbs" aria-label="Breadcrumb">${trail}</nav>
    <div class="topbar-right">${right}</div>
  </div>`;
}

function layout({ path, title, description, active, currentSlug, crumbs, topRight, content }) {
  const url = site.url + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#08090A">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<div class="app">
  ${sidebar(active, currentSlug)}
  <div class="scrim" hidden></div>
  <div class="panel">
    ${topbar(crumbs, topRight)}
    <main id="main" class="main">
${content}
    </main>
    <footer class="panel-foot">© ${new Date().getFullYear()} ${esc(site.name)}</footer>
  </div>
</div>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------- components ----------

function figure(f) {
  return `<figure class="figure">
  <figcaption class="figure-label">${esc(f.label)}</figcaption>
  <div class="plate">${diagram(f.diagram)}</div>
  <p class="scroll-hint" aria-hidden="true">Scroll sideways to see the full diagram.</p>
  ${f.caption ? `<p class="figure-caption">${f.caption}</p>` : ''}
</figure>`;
}

function entryList(title, items) {
  return `<div class="list">
    <div class="list-head">${esc(title)}</div>
    ${items
      .map(
        (e) => `<div class="list-row">
        <div class="row-main"><span class="row-title">${esc(e.org)}</span><span class="row-sub">${esc(e.role)}</span></div>
        <span class="row-meta">${esc(e.dates)}</span>
      </div>`,
      )
      .join('')}
  </div>`;
}

function projectRows(items) {
  return items
    .map(
      (p) => `<a class="list-row list-link" href="${projectUrl(p)}">
        ${icons.doc}
        <div class="row-main"><span class="row-title">${esc(p.title)}</span><span class="row-sub">${p.summary}</span></div>
        <span class="row-meta">${esc(p.period)}</span>
      </a>`,
    )
    .join('');
}

// ---------- home ----------

export function renderHome() {
  const content = `<div class="page">
  <header class="hero">
    <h1 class="title">${esc(site.name)}</h1>
    <p class="hero-role">${esc(site.role)} · ${esc(site.credential)}</p>
    <p class="hero-text hero-intro">${site.intro}</p>
    <div class="buttons">${site.links
      .map((l) => `<a class="btn" href="${l.href}"${extAttrs(l)}>${icons[l.label]}<span>${esc(l.text)}</span></a>`)
      .join('')}</div>
  </header>

  <section class="block" aria-labelledby="h-background">
    <h2 class="block-title" id="h-background">Background</h2>
    <div class="grid-2">
      ${entryList('Experience', experience)}
      ${entryList('Education', education)}
    </div>
  </section>

  <section class="block" aria-labelledby="h-naver">
    <h2 class="block-title" id="h-naver">At NAVER</h2>
    <p class="body-text">${naver.intro}</p>
    <div class="cells cells-3">
      ${naver.responsibilities
        .map((r) => `<div class="cell"><h3 class="cell-title">${esc(r.title)}</h3><p class="cell-text">${r.text}</p></div>`)
        .join('')}
      <div class="cell"><h3 class="cell-title">${esc(naver.scale.title)}</h3><p class="stat-value">${esc(naver.scale.value)}<span class="stat-unit">${esc(naver.scale.unit)}</span></p><p class="cell-text">${esc(naver.scale.label)}</p></div>
    </div>
  </section>

  <section class="block block-wide" aria-labelledby="h-arch">
    <h2 class="block-title" id="h-arch">Backend architecture</h2>
    ${figure(architecture)}
  </section>

  <section class="block" aria-labelledby="h-stack">
    <h2 class="block-title" id="h-stack">Technology</h2>
    <dl class="stack">${stack
      .map((g) => `<div><dt>${esc(g.group)}</dt><dd>${g.items.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</dd></div>`)
      .join('')}</dl>
  </section>

  <section class="block" aria-labelledby="h-projects">
    <h2 class="block-title" id="h-projects">Projects</h2>
    <div class="list">${projectRows(orderedProjects())}</div>
    <a class="text-link" href="/projects/">View all ${icons.arrowRight}</a>
  </section>
</div>`;

  return layout({
    path: '/',
    title: `${site.name} · ${site.role}`,
    description: site.description,
    active: 'home',
    crumbs: [{ label: 'Home' }],
    content,
  });
}

// ---------- projects ----------

export function renderProjectsIndex() {
  const groups = categories
    .map((c) => {
      const items = orderedProjects().filter((p) => p.category === c.id);
      if (!items.length) return '';
      return `<div class="list-head list-head-group"><span>${esc(c.title)}</span><span class="count">${items.length}</span></div>${projectRows(items)}`;
    })
    .join('');

  const content = `<div class="page">
  <header class="hero hero-compact">
    <h1 class="title">Projects</h1>
  </header>
  <div class="list">${groups}</div>
</div>`;

  return layout({
    path: '/projects/',
    title: `Projects · ${site.name}`,
    description: 'Engineering projects by Heeguk Son: high availability, distributed systems, and AI-powered engineering automation.',
    active: 'projects-index',
    crumbs: [{ label: 'Projects' }],
    content,
  });
}

export function renderProject(p) {
  const list = orderedProjects();
  const i = list.indexOf(p);
  const prev = list[i - 1];
  const next = list[i + 1];
  const cat = catOf(p);
  const prose = (paras) => paras.map((t) => `<p>${t}</p>`).join('');

  const stepper = `<span class="stepper">
    <span class="stepper-count">${i + 1} / ${list.length}</span>
    ${prev ? `<a class="icon-btn" href="${projectUrl(prev)}" aria-label="Previous project: ${esc(prev.title)}">${icons.chevronUp}</a>` : `<span class="icon-btn is-disabled" aria-hidden="true">${icons.chevronUp}</span>`}
    ${next ? `<a class="icon-btn" href="${projectUrl(next)}" aria-label="Next project: ${esc(next.title)}">${icons.chevronDown}</a>` : `<span class="icon-btn is-disabled" aria-hidden="true">${icons.chevronDown}</span>`}
  </span>`;

  const content = `<div class="detail">
  <article class="detail-body">
    <h1 class="title">${esc(p.title)}</h1>
    <p class="hero-text">${p.summary}</p>
    <p class="meta-inline">${esc(p.company)} · ${esc(p.period)} · ${p.technologies.map(esc).join(', ')}</p>

    <dl class="cells cells-auto outcomes">${p.outcomes
      .map((o) => `<div class="cell"><dt class="stat-value">${esc(o.value)}</dt><dd class="cell-text">${esc(o.label)}</dd></div>`)
      .join('')}</dl>
  </article>

  <aside class="props" aria-label="Project details">
    <div class="props-card">
      <p class="props-title">Details</p>
      <dl>
        <div class="prop">${icons.building}<dt>Company</dt><dd>${esc(p.company)}</dd></div>
        <div class="prop">${icons.calendar}<dt>Period</dt><dd>${esc(p.period)}</dd></div>
      </dl>
      <div class="props-section">
        <p class="props-label">Technologies</p>
        <div class="props-chips">${p.technologies.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </div>
    </div>
  </aside>

  <div class="brief">
    <section class="brief-row" aria-labelledby="problem"><h2 id="problem">Problem</h2><div class="brief-body">${prose(p.problem)}</div></section>
    <section class="brief-row" aria-labelledby="design"><h2 id="design">Design</h2><div class="brief-body">${prose(p.design)}</div></section>
    <section class="brief-row" aria-labelledby="result"><h2 id="result">Result</h2><div class="brief-body">${prose(p.result)}</div></section>
  </div>

  ${p.figures?.length ? `<section class="figures" aria-label="Architecture">${p.figures.map(figure).join('')}</section>` : ''}

  ${next ? `<a class="next-card" href="${projectUrl(next)}"><span class="next-label">Next project</span><span class="next-title">${esc(next.title)} ${icons.arrowRight}</span></a>` : ''}
</div>`;

  return layout({
    path: projectUrl(p),
    title: `${p.title} · ${site.name}`,
    description: p.summary,
    active: 'project',
    currentSlug: p.slug,
    crumbs: [{ label: 'Projects', href: '/projects/' }, { label: cat.title, href: '/projects/' }, { label: p.title }],
    topRight: stepper,
    content,
  });
}

export function renderNotFound() {
  const content = `<div class="page">
  <header class="hero">
    <h1 class="title">Page not found</h1>
    <p class="hero-text">The page you requested does not exist. Go to <a class="text-link-inline" href="/">Home</a> or <a class="text-link-inline" href="/projects/">Projects</a>.</p>
  </header>
</div>`;
  return layout({
    path: '/404.html',
    title: `Not found · ${site.name}`,
    description: site.description,
    active: '',
    crumbs: [{ label: 'Not found' }],
    content,
  });
}
