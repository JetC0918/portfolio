import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => readFile(path.join(root, relative), 'utf8');
const exists = async (relative) => {
  try {
    await stat(path.join(root, relative));
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
};

const index = await read('index.html');
const headers = await read('public/_headers');
const main = await read('src/main.jsx');
const vite = await read('vite.config.js');
const workflow = await read('.github/workflows/deploy.yml');
const app = await read('src/App.jsx');
const projects = await read('src/pages/ProjectsPage.jsx');
const projectData = await read('src/data/projects.js');
const projectCard = await read('src/components/ProjectCard.jsx');
const projectSection = await read('src/sections/ProjectsSection.jsx');

assert.match(vite, /base:\s*['"]\/['"]/, 'Vite base must be root-hosted');
const configuredBase = vite.match(/base:\s*['"]([^'"]+)['"]/)?.[1];
assert.equal(configuredBase, '/', 'Vite base must be explicit root path');
assert.match(index, /src="%BASE_URL%src\/main\.jsx"/, 'entry script must be base-aware');
assert.equal(await exists('public/404.html'), false, 'Cloudflare Pages must use native SPA fallback');
assert.equal(await exists('public/spa-redirect.js'), false, 'GitHub Pages redirect script must not ship to Cloudflare');
assert.match(headers, /script-src 'self'/, 'CSP must permit same-origin fallback asset');
assert.doesNotMatch(headers, /script-src[^;]*unsafe-inline/, 'CSP must not allow arbitrary inline scripts');
assert.match(headers, /^\/\*[\s\S]*\n\*\/\s*$/, '_headers must use a complete host policy block');
assert.match(workflow, /pull_request:/, 'CI must validate pull requests');
assert.match(workflow, /branches:\s*\[main\]/, 'CI must validate main pushes');
assert.doesNotMatch(workflow, /deploy-pages|configure-pages|upload-pages-artifact/, 'CI must not deploy GitHub Pages');
assert.match(main, /restoreRecoveryRoute\(\)/, 'main must consume recovery before mount');
assert.match(main, /basename=\{BASE_PATH\}/, 'router basename must use configured base');
assert.match(app, /path="\*"/, 'router must render a wildcard not-found page');
assert.match(app, /document\.title/, 'routes must set document titles');
assert.match(app, /preventScroll/, 'route changes must focus without a scroll jump');
assert.match(projects, /aria-pressed=\{activeFilter === filter\}/, 'filters must expose pressed state');
assert.match(projects, /projectFilters\.map/, 'project filter buttons must come from project data');
assert.match(projectData, /export const projectFilters = \['All', \.\.\.new Set\(projects\.flatMap/, 'filter labels must be derived from card categories');
assert.match(
  projectData,
  /title: 'Codio Live'[\s\S]*title: 'Sakina'[\s\S]*title: 'Resume Builder'[\s\S]*title: 'HotFeed'/,
  'project cards must preserve the requested priority order',
);
for (const repository of [
  'https://github.com/JetC0918/mock-interview-hub',
  'https://github.com/JetC0918/hot-feed',
  'https://github.com/JetC0918/resume-builder',
  'https://github.com/JetC0918/sakina-01',
]) {
  assert.match(projectData, new RegExp(repository.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `missing GitHub repository link for ${repository}`);
}
assert.match(projectCard, /href=\{project\.github\}/, 'project cards must render the repository link');
assert.match(projectCard, /target="_blank"[\s\S]*rel="noopener noreferrer"/, 'GitHub links must open safely in a new tab');
for (const url of [
  'https://hot-feed.jetnyee.my/',
  'https://resume-builder.jetnyee.my/',
  'https://sakina-app.onrender.com/',
]) {
  assert.match(projectData, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `missing project card for ${url}`);
}
for (const image of ['HotFeed.webp', 'ResumeBuilder.webp', 'Sakina.webp']) {
  assert.equal(await exists(`public/${image}`), true, `missing project image ${image}`);
}
assert.match(app, /skip-link/, 'application must expose a skip link');
assert.match(projectSection, /projects\.length > displayProjects\.length/, 'And More must be data-driven');

function restore(base, record) {
  if (!record || typeof record.path !== 'string' || !record.path.startsWith('/') || record.path.startsWith('//')) return null;
  const search = record.search ?? '';
  const hash = record.hash ?? '';
  if ((search && !search.startsWith('?')) || (hash && !hash.startsWith('#'))) return null;
  return `${base.replace(/\/$/, '')}${record.path}${search}${hash}`;
}

assert.equal(restore('/', { path: '/about', search: '', hash: '' }), '/about');
assert.equal(restore('/', { path: '/projects', search: '?tag=web', hash: '#featured' }), '/projects?tag=web#featured');
assert.equal(restore('/', { path: '//evil.example' }), null, 'protocol-relative recovery must be rejected');
assert.equal(restore('/', { path: '/projects', search: 'https://evil.example' }), null, 'untrusted query must be rejected');

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(filename));
    else files.push(filename);
  }
  return files;
}

const scanRoots = [path.join(root, 'src'), path.join(root, 'public')];
const sourceFiles = (await Promise.all(scanRoots.map(walk))).flat();
for (const filename of sourceFiles) {
  const text = await readFile(filename, 'utf8');
  assert.doesNotMatch(text, /\b(?:innerHTML|outerHTML)\s*=|\beval\s*\(/, `executable sink found in ${path.relative(root, filename)}`);
  assert.doesNotMatch(text, /(?:api[_-]?key|secret|access[_-]?token)\s*[:=]\s*['"][^'"]+/i, `possible secret found in ${path.relative(root, filename)}`);
}

let hasDist = true;
try {
  await stat(path.join(root, 'dist'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  hasDist = false;
}

if (hasDist) {
  const distHeaders = await readFile(path.join(root, 'dist/_headers'), 'utf8');
  assert.equal(distHeaders, headers, 'dist/_headers must match public/_headers');
  const distFiles = await walk(path.join(root, 'dist'));
  for (const filename of distFiles.filter((file) => /\.html$/.test(file))) {
    const html = await readFile(filename, 'utf8');
    assert.doesNotMatch(html, /(?:src|href)="\/src\//, `development source path in ${path.relative(root, filename)}`);
  }
}

console.log('Deployment contract checks passed.');
