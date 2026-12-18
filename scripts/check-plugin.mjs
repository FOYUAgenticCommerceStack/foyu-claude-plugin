// Checks the FOYU plugin for Claude Code: manifests, skills, agents and links.
// Run: node scripts/check-plugin.mjs  (no dependencies)
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const errors = [];
const fail = (m) => errors.push(m);
const readJson = (p) => { try { return JSON.parse(readFileSync(join(root, p), 'utf8')); } catch (e) { fail(`${p}: not valid JSON (${e.message})`); return null; } };

const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const market = readJson('.claude-plugin/marketplace.json');
const versions = new Map();
if (market) {
  if (!market.name) fail('marketplace.json: missing "name"');
  if (!Array.isArray(market.plugins) || market.plugins.length === 0) fail('marketplace.json: no plugins listed');
  for (const p of market.plugins ?? []) {
    const dir = join(root, p.source ?? '');
    if (!p.name || !p.source) { fail('marketplace.json: each plugin needs "name" and "source"'); continue; }
    if (!existsSync(dir)) { fail(`marketplace.json: source ${p.source} does not exist`); continue; }
    const manifest = readJson(join(p.source, '.claude-plugin/plugin.json'));
    if (!manifest) continue;
    for (const k of ['name', 'version', 'description']) if (!manifest[k]) fail(`${p.source}/.claude-plugin/plugin.json: missing "${k}"`);
    if (manifest.name && manifest.name !== p.name) fail(`plugin name "${manifest.name}" differs from marketplace entry "${p.name}"`);
    if (manifest.version && !SEMVER.test(manifest.version)) fail(`${p.name}: version "${manifest.version}" is not semver`);
    if (p.version && manifest.version && p.version !== manifest.version) fail(`${p.name}: marketplace version ${p.version} differs from plugin.json ${manifest.version}`);
    versions.set(p.name, manifest.version);
    if (existsSync(join(dir, '.mcp.json'))) readJson(join(p.source, '.mcp.json'));
    checkFrontmatter(join(dir, 'skills'), 'SKILL.md', true);
    checkFrontmatter(join(dir, 'agents'), null, false);
  }
}

function frontmatter(file) {
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  return Object.fromEntries(m[1].split('\n').map((l) => l.match(/^([A-Za-z_-]+):\s*(.*)$/)).filter(Boolean).map((x) => [x[1], x[2].trim()]));
}
function checkFrontmatter(dir, fileName, nested) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const path = nested ? join(dir, entry, fileName) : join(dir, entry);
    if (nested && !statSync(join(dir, entry)).isDirectory()) continue;
    if (!nested && !entry.endsWith('.md')) continue;
    const rel = path.slice(root.length + 1);
    if (!existsSync(path)) { fail(`${rel}: missing`); continue; }
    const fm = frontmatter(path);
    if (!fm) { fail(`${rel}: no YAML front matter`); continue; }
    if (!fm.name) fail(`${rel}: front matter has no "name"`);
    if (!fm.description) fail(`${rel}: front matter has no "description"`);
    if (nested && fm.name && fm.name !== entry) fail(`${rel}: name "${fm.name}" differs from folder "${entry}"`);
    if (fm.description && fm.description.length > 1024) fail(`${rel}: description longer than 1024 characters`);
  }
}

// Relative links in Markdown files must point at files that exist.
function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    if (e === '.git' || e === 'node_modules') continue;
    const p = join(dir, e);
    statSync(p).isDirectory() ? walk(p, out) : p.endsWith('.md') && out.push(p);
  }
  return out;
}
for (const file of walk(root)) {
  const text = readFileSync(file, 'utf8').replace(/```[\s\S]*?```/g, '');
  // Links inside HTML comments (the README's empty screenshot slots) are not links yet.
  const comments = [...text.matchAll(/<!--[\s\S]*?-->/g)].map((c) => [c.index, c.index + c[0].length]);
  for (const m of text.matchAll(/\]\(([^)\s]+)\)|src="([^"]+)"/g)) {
    if (comments.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const target = (m[1] ?? m[2]).split('#')[0];
    if (!target || /^(https?:|mailto:|#)/.test(target)) continue;
    if (!existsSync(resolve(dirname(file), target))) fail(`${file.slice(root.length + 1)}: broken link ${target}`);
  }
}

// The changelog must have an entry for every plugin version.
if (existsSync(join(root, 'CHANGELOG.md'))) {
  const log = readFileSync(join(root, 'CHANGELOG.md'), 'utf8');
  for (const [name, v] of versions) if (v && !log.includes(`## ${v}`)) fail(`CHANGELOG.md: no section for ${name} ${v}`);
} else fail('CHANGELOG.md: missing');

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
console.log(`✓ plugin checks passed (${[...versions].map(([n, v]) => `${n} ${v}`).join(', ')})`);
