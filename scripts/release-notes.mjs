// Release notes come from CHANGELOG.md, so a published release never stands there empty.
//   node scripts/release-notes.mjs v1.2.3           prints the notes of one version
//   node scripts/release-notes.mjs --fill-blank     fills every published release that has no text (CI only)
// It never changes a release that already says something. .github/workflows/release-notes.yml runs it.
import { readFileSync } from "node:fs";
import { env, argv, exit } from "node:process";

/** The CHANGELOG section of a version, or undefined. A heading may name two versions ("0.2.1 and 0.2.0"). */
export function notesOf(changelog, tag) {
  const version = tag.replace(/^v/, "");
  const section = changelog.split(/^## /m).slice(1).find((s) => s.split("\n")[0].replace(/\(.*$/, "").split(/[\s,]+/).includes(version));
  return section?.split("\n").slice(1).join("\n").trim() || undefined;
}

const changelog = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");

async function github(path, init = {}) {
  const r = await globalThis.fetch(`https://api.github.com/repos/${env.GITHUB_REPOSITORY}${path}`, {
    ...init, headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: "application/vnd.github+json", "x-github-api-version": "2022-11-28" },
  });
  if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${path}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

if (argv[2] === "--fill-blank") {
  if (!env.GITHUB_REPOSITORY || !env.GITHUB_TOKEN) { console.error("Set GITHUB_REPOSITORY and GITHUB_TOKEN; the workflow does."); exit(1); }
  let missing = 0;
  for (const r of await github("/releases?per_page=100")) {
    if (r.draft || r.body?.trim()) { console.log(`keep   ${r.tag_name}`); continue; }
    const body = notesOf(changelog, r.tag_name);
    if (!body) { console.log(`MISSING ${r.tag_name}: no section in CHANGELOG.md`); missing++; continue; }
    await github(`/releases/${r.id}`, { method: "PATCH", body: JSON.stringify({ body }) });
    console.log(`filled ${r.tag_name}`);
  }
  exit(missing ? 1 : 0);
} else if (argv[2]) {
  const body = notesOf(changelog, argv[2]);
  if (!body) { console.error(`CHANGELOG.md has no section for ${argv[2]}`); exit(1); }
  console.log(body);
} else { console.error("Usage: node scripts/release-notes.mjs <tag> | --fill-blank"); exit(1); }
