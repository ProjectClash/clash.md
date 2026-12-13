// Refreshes the rule sets in docs/public/rules/ from MetaCubeX/meta-rules-dat.
//
//   node scripts/refresh-rules.mjs            update the files when upstream changed them
//   node scripts/refresh-rules.mjs --check    the same checks, writing nothing
//
// Every file comes from one upstream commit. A file has to download, look like
// its format, and hold about as many entries as the copy it replaces; if any
// file fails, nothing is written. README.txt records the commit.
//
// Exit 0: nothing to change. Exit 10: files changed (with --check: would
// change). Exit 2: a download or a check failed; the files are as they were.

import {readFileSync, writeFileSync, renameSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RULES = join(ROOT, 'docs/public/rules');
const REPO = 'MetaCubeX/meta-rules-dat';
const BRANCH = 'meta';
const check = process.argv.includes('--check');

// Upstream path → the files here that hold it, and the fewest entries it may have.
const FILES = [
  ['geo/geosite/category-ads-all.mrs', ['geosite-category-ads-all.mrs', 'AdvertisingLite_Domain.mrs']],
  ['geo/geosite/category-ads-all@telemetry.mrs', ['Privacy_Domain.mrs']],
  ['geo/geosite/classical/category-ads-all.yaml', ['AdvertisingLite.yaml'], 500],
  ['geo/geosite/classical/category-ads-all@telemetry.yaml', ['Privacy.yaml'], 50],
  ['geo/geosite/category-ads-all.list', ['source/geosite-category-ads-all.list'], 500],
  ['geo/geosite/category-ads-all@telemetry.list', ['source/geosite-category-ads-all@telemetry.list'], 50],
  ['geo/geosite/apple.mrs', ['geosite-apple.mrs', 'Apple_Domain.mrs']],
  ['geo/geosite/classical/apple.yaml', ['Apple.yaml'], 500],
  ['geo/geosite/apple.list', ['source/geosite-apple.list'], 500],
  ['geo/geosite/cn.mrs', ['geosite-cn.mrs', 'ChinaMax_Domain.mrs']],
  ['geo/geosite/cn.list', ['source/geosite-cn.list'], 50000],
  ['geo/geoip/cn.mrs', ['geoip-cn.mrs', 'ChinaMax_IP.mrs']],
  ['geo/geoip/cn.list', ['source/geoip-cn.list'], 2000],
];
const ZSTD = Buffer.from([0x28, 0xb5, 0x2f, 0xfd]);
const COMMIT_LINE = /^Commit:  ([0-9a-f]{40}) \((\d{4}-\d{2}-\d{2})\)$/m;

function fail(message) {
  console.error(`refresh-rules: ${message}`);
  process.exit(2);
}

async function get(url, as) {
  let last;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {'User-Agent': 'clash-md-rules-refresh', Accept: as === 'json' ? 'application/vnd.github+json' : '*/*'},
        signal: AbortSignal.timeout(120_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return as === 'json' ? await res.json() : Buffer.from(await res.arrayBuffer());
    } catch (err) {
      last = err;
    }
  }
  fail(`${url}: ${last.message}`);
}

function entries(name, bytes) {
  const lines = bytes.toString('utf8').split('\n');
  if (name.endsWith('.yaml')) {
    if (lines[0].trim() !== 'payload:') fail(`${name}: no payload`);
    return lines.filter((l) => /^\s+- \S/.test(l)).length;
  }
  return lines.filter((l) => l.trim() && !l.startsWith('#')).length;
}

const readme = readFileSync(join(RULES, 'README.txt'), 'utf8');
const pinned = readme.match(COMMIT_LINE);
if (!pinned || readme.match(new RegExp(COMMIT_LINE.source, 'gm')).length !== 1) fail('README.txt: no single Commit line');

const head = await get(`https://api.github.com/repos/${REPO}/commits/${BRANCH}`, 'json');
const sha = head?.sha;
const date = head?.commit?.committer?.date?.slice(0, 10);
if (!/^[0-9a-f]{40}$/.test(sha ?? '') || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) fail('no commit in the GitHub answer');
if (sha === pinned[1]) {
  console.log(`unchanged: ${REPO}@${sha.slice(0, 7)} is the copy here`);
  process.exit(0);
}

const updates = [];
for (const [path, names, least] of FILES) {
  const bytes = await get(`https://raw.githubusercontent.com/${REPO}/${sha}/${path}`);
  if (bytes.length === 0) fail(`${path}: empty`);
  const old = existsSync(join(RULES, names[0])) ? readFileSync(join(RULES, names[0])) : null;
  if (path.endsWith('.mrs')) {
    if (!bytes.subarray(0, 4).equals(ZSTD)) fail(`${path}: not an MRS file`);
    if (old && (bytes.length < old.length / 2 || bytes.length > old.length * 3)) {
      fail(`${path}: ${bytes.length} bytes, was ${old.length}`);
    }
  } else {
    const count = entries(path, bytes);
    if (count < least) fail(`${path}: ${count} entries, fewer than ${least}`);
    const was = old ? entries(names[0], old) : 0;
    if (was && (count < was / 2 || count > was * 3)) fail(`${path}: ${count} entries, was ${was}`);
  }
  for (const name of names) {
    const here = join(RULES, name);
    if (!existsSync(here) || !readFileSync(here).equals(bytes)) updates.push([here, bytes, name]);
  }
}

if (updates.length === 0) {
  console.log(`unchanged: ${REPO}@${sha.slice(0, 7)} holds the same files`);
  process.exit(0);
}
console.log(`${check ? 'would update' : 'updating'} to ${REPO}@${sha.slice(0, 7)} (${date}): ${updates.map((u) => u[2]).join(', ')}`);
if (check) process.exit(10);

updates.push([join(RULES, 'README.txt'), readme.replace(COMMIT_LINE, `Commit:  ${sha} (${date})`), 'README.txt']);
for (const [file, bytes] of updates) {
  writeFileSync(`${file}.new`, bytes);
  renameSync(`${file}.new`, file);
}
process.exit(10);
