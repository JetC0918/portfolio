import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => readFile(path.join(root, relative), 'utf8');

const index = await read('index.html');
const fallback = await read('public/404.html');
const fallbackScript = await read('public/spa-redirect.js');
const headers = await read('public/_headers');
const main = await read('src/main.jsx');
const vite = await read('vite.config.js');
const app = await read('src/App.jsx');
const projects = await read('src/pages/ProjectsPage.jsx');
const projectSection = await read('src/sections/ProjectsSection.jsx');

assert.match(vite, /base:\s*['"]\/portfolio\//, 'Vite base must remain /portfolio/');
const configuredBase = vite.match(/base:\s*['"]([^'"]+)['"]/)?.[1];
assert.equal(configuredBase, '/portfolio/', 'Vite base must be explicit');
assert.match(index, /src="%BASE_URL%src\/main\.jsx"/, 'entry script must be base-aware');
const fallbackAsset = fallback.match(/<script\s+src="([^"]+spa-redirect\.js)"><\/script>/)?.[1];
assert.equal(fallbackAsset, `${configuredBase}spa-redirect.js`, '404 fallback asset must use the configured base');
assert.doesNotMatch(fallback, /<script>\s*[^<]/, '404 must not contain inline executable script');
assert.match(fallbackScript, /sessionStorage\.setItem/, 'fallback must preserve recovery state');
assert.match(fallbackScript, /window\.location\.search/, 'fallback must preserve query state');
assert.match(fallbackScript, /window\.location\.hash/, 'fallback must preserve hash state');
assert.match(headers, /script-src 'self'/, 'CSP must permit same-origin fallback asset');
assert.doesNotMatch(headers, /script-src[^;]*unsafe-inline/, 'CSP must not allow arbitrary inline scripts');
assert.match(headers, /^\/\*[\s\S]*\n\*\/\s*$/, '_headers must use a complete host policy block');
assert.match(main, /restoreRecoveryRoute\(\)/, 'main must consume recovery before mount');
assert.match(main, /basename=\{BASE_PATH\}/, 'router basename must use configured base');
assert.match(app, /path="\*"/, 'router must render a wildcard not-found page');
assert.match(app, /document\.title/, 'routes must set document titles');
assert.match(app, /preventScroll/, 'route changes must focus without a scroll jump');
assert.match(projects, /aria-pressed=\{activeFilter === 'All'\}/, 'filters must expose pressed state');
assert.match(app, /skip-link/, 'application must expose a skip link');
assert.match(projectSection, /projects\.length > displayProjects\.length/, 'And More must be data-driven');

function restore(base, record) {
  if (!record || typeof record.path !== 'string' || !record.path.startsWith('/') || record.path.startsWith('//')) return null;
  const search = record.search ?? '';
  const hash = record.hash ?? '';
  if ((search && !search.startsWith('?')) || (hash && !hash.startsWith('#'))) return null;
  return `${base.replace(/\/$/, '')}${record.path}${search}${hash}`;
}

assert.equal(restore('/portfolio/', { path: '/about', search: '', hash: '' }), '/portfolio/about');
assert.equal(restore('/portfolio/', { path: '/projects', search: '?tag=web', hash: '#featured' }), '/portfolio/projects?tag=web#featured');
assert.equal(restore('/portfolio/', { path: '//evil.example' }), null, 'protocol-relative recovery must be rejected');
assert.equal(restore('/portfolio/', { path: '/projects', search: 'https://evil.example' }), null, 'untrusted query must be rejected');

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
    assert.doesNotMatch(html, /(?:src|href)="\/(?:src|favicon)/, `root-relative production asset in ${path.relative(root, filename)}`);
  }
}

console.log('Deployment contract checks passed.');
