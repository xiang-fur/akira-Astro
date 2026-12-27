import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const manifestPath = path.join(rootDir, '.typography-upstream.json');
const pkgPath = path.join(rootDir, 'package.json');

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

async function fetchJson(url) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'akira-astro-typography-checker',
  };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function checkHeti() {
  const info = manifest.heti;
  const currentSpec =
    pkg.dependencies?.heti || pkg.devDependencies?.heti || 'missing';
  const commit = await fetchJson(
    `https://api.github.com/repos/${info.repo}/commits/master`
  );
  const npmPkg = await fetchJson('https://registry.npmjs.org/heti/latest');
  const hasNpmUpdate = npmPkg.version !== info.version;
  const hasGitUpdate = commit.sha !== info.commit;

  console.log(`[heti]`);
  console.log(`  package.json : ${currentSpec}`);
  console.log(
    `  tracked npm  : ${info.version} (latest: ${npmPkg.version})${hasNpmUpdate ? '  <-- UPDATE AVAILABLE' : ''}`
  );
  console.log(
    `  tracked git  : ${info.commit.slice(0, 7)} (latest: ${commit.sha.slice(0, 7)} @ ${commit.commit.committer.date.slice(0, 10)})${hasGitUpdate ? '  <-- NEW COMMIT' : ''}`
  );
  return hasNpmUpdate || hasGitUpdate;
}

async function checkTypo() {
  const info = manifest['typo.css'];
  const commit = await fetchJson(
    `https://api.github.com/repos/${info.repo}/commits/${info.branch}`
  );
  const hasUpdate = commit.sha !== info.commit;
  const title = (commit.commit.message || '').split('\n')[0];

  console.log(`[typo.css]`);
  console.log(`  tracked git  : ${info.commit.slice(0, 7)}`);
  console.log(
    `  latest git   : ${commit.sha.slice(0, 7)} @ ${commit.commit.committer.date.slice(0, 10)} ("${title}")${hasUpdate ? '  <-- UPDATE AVAILABLE' : ''}`
  );
  if (hasUpdate) {
    console.log(
      `  diff url     : https://github.com/${info.repo}/compare/${info.commit.slice(0, 7)}...${commit.sha.slice(0, 7)}`
    );
  }
  return hasUpdate;
}

try {
  const hetiUpdated = await checkHeti();
  const typoUpdated = await checkTypo();

  if (hetiUpdated || typoUpdated) {
    console.log(
      '\nUpstream updates detected. Run `npm update heti && npm run build:typography` for heti and review the diff URL above for typo.css.'
    );
    process.exitCode = process.argv.includes('--strict') ? 1 : 0;
  } else {
    console.log('\nAll tracked CJK typography upstreams are up to date.');
  }
} catch (err) {
  console.error('[check-typography] failed:', err.message);
  process.exitCode = 1;
}
