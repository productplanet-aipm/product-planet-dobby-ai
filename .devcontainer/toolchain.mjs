import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  chmodSync, closeSync, lstatSync, mkdirSync, mkdtempSync, openSync,
  readdirSync, readFileSync, renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const configDir = dirname(fileURLToPath(import.meta.url));
const root = dirname(configDir);
const manifest = JSON.parse(readFileSync(join(configDir, 'toolchain.json'), 'utf8'));
const home = homedir();
const state = join(home, '.local/share/product-planet');
const current = join(state, 'current');
const agentsDir = join(home, '.agents');
const skillsDir = join(agentsDir, 'skills');
const marker = join(current, 'setup-complete');
const revision = createHash('sha256').update(JSON.stringify(manifest)).digest('hex');
const installedCodex = join(current, 'bin/codex');
const utilities = ['bash', 'curl', 'tar', 'flock'];
const architectures = { x64: 'x86_64', arm64: 'aarch64' };

function run(command, args, env = process.env) {
  return spawnSync(command, args, { encoding: 'utf8', timeout: 300_000, cwd: '/', env });
}

function npmVersion() {
  const scratch = mkdtempSync(join(tmpdir(), 'product-planet-npm-'));
  const output = join(scratch, 'version');
  const fd = openSync(output, 'wx', 0o600);
  try {
    const result = spawnSync('npm', [
      '--userconfig=/dev/null', `--globalconfig=${join(scratch, 'npmrc')}`, '--version',
    ], { cwd: '/', timeout: 15_000, stdio: ['ignore', fd, 'ignore'] });
    return result.status === 0 ? readFileSync(output, 'utf8').trim() : '';
  } finally {
    closeSync(fd);
    rmSync(scratch, { recursive: true, force: true });
  }
}

function codexVersion(binary) {
  if (!fileStatus(binary)?.isFile()) return '';
  const scratch = mkdtempSync(join(tmpdir(), 'product-planet-version-'));
  try {
    return run(binary, ['--version'], { PATH: process.env.PATH, HOME: scratch, CODEX_HOME: scratch, LANG: 'C' })
      .stdout?.trim() ?? '';
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function fileStatus(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function matches(path, expected, algorithm = 'sha256', encoding = 'hex') {
  return fileStatus(path)?.isFile() &&
    createHash(algorithm).update(readFileSync(path)).digest(encoding) === expected;
}

function download(url, destination, label) {
  const result = run('curl', [
    '--disable', '--fail', '--silent', '--proto', '=https',
    '--connect-timeout', '15', '--max-time', '240', '--retry', '2',
    '--retry-max-time', '60', '--output', destination, url,
  ]);
  if (result.status !== 0) throw new Error(`Could not download ${label}. Check your connection and retry.`);
}

function skillDestination(base, path) {
  return join(base, path.split('/').slice(3).join('/'));
}

function checkFiles(directory, expected) {
  if (!fileStatus(directory)?.isDirectory()) return false;
  const entries = readdirSync(directory);
  const names = new Set([...expected.keys()].map(path => path.split('/')[0]));
  return entries.length === names.size && entries.every(name => {
    if (!names.has(name)) return false;
    const path = join(directory, name);
    if (expected.has(name)) return matches(path, expected.get(name));
    const children = [...expected].filter(([key]) => key.startsWith(`${name}/`))
      .map(([key, hash]) => [key.slice(name.length + 1), hash]);
    return checkFiles(path, new Map(children));
  });
}

function checkSkill(base, skill) {
  const prefix = `skills/${skill}/`;
  const expected = new Map(skillFiles(skill).map(([path, hash]) => [path.slice(prefix.length), hash]));
  expected.set('LICENSE', manifest.files.LICENSE);
  if (!expected.has('SKILL.md') || !expected.has('agents/openai.yaml') || !checkFiles(base, expected)) return false;
  const name = skill.split('/').at(-1);
  const frontmatter = readFileSync(join(base, 'SKILL.md'), 'utf8').split(/^---\s*$/m)[1];
  const metadata = readFileSync(join(base, 'agents/openai.yaml'), 'utf8');
  const explicitOnly = manifest.explicitOnly.includes(skill);
  return frontmatter?.split(/\r?\n/).includes(`name: ${name}`) &&
    /^disable-model-invocation: true\s*$/m.test(frontmatter) === explicitOnly &&
    /^\s*allow_implicit_invocation: false\s*$/m.test(metadata) === explicitOnly;
}

function checkDirectory(path) {
  if (!fileStatus(path)?.isDirectory()) throw new Error('A setup directory is missing or is a symbolic link.');
}

function verify(report = true) {
  const node = process.versions.node;
  const npm = npmVersion();
  const git = run('git', ['--version']).stdout?.trim() ?? '';
  const codex = fileStatus(current)?.isDirectory() ? codexVersion(installedCodex) : '';
  const skillRootOK = [agentsDir, skillsDir].every(path => fileStatus(path)?.isDirectory());
  const checks = [
    [`Node.js ${node}`, +node.split('.')[0] === manifest.nodeMajor],
    [`npm ${/^[\d.]+$/.test(npm) ? npm : ''}`, /^[\d.]+$/.test(npm) && +npm.split('.')[0] === manifest.npmMajor],
    ['Git', /^git version \d/.test(git)],
    [`Codex CLI ${manifest.codex}`, codex === `codex-cli ${manifest.codex}`],
    ['Pinned upstream skills marketplace catalog', matches(join(current, 'marketplace.json'), manifest.files['.claude-plugin/marketplace.json'])],
    ['Skills license', matches(join(current, 'LICENSE'), manifest.files.LICENSE)],
    ['Workspace starter files', ['README.md', '.devcontainer/devcontainer.json', 'docs/ONBOARDING.md']
      .every(path => fileStatus(join(root, path))?.isFile())],
    ...utilities.map(name => [
      name, run(name, name === 'curl' ? ['--disable', '--version'] : ['--version']).status === 0,
    ]),
    ...manifest.skills.map(skill => [`Skill ${skill.split('/').at(-1)}`, skillRootOK && checkSkill(
      join(skillsDir, skill.split('/').at(-1)), skill,
    )]),
    ['Setup completion', fileStatus(marker)?.isFile() && readFileSync(marker, 'utf8') === revision],
  ];
  if (report) {
    for (const [label, ok] of checks) console.log(`[${ok ? 'OK' : 'MISSING OR INCOMPLETE'}] ${label}`);
    console.log('[PARTICIPANT ACTION] Sign in to Codex with your own ChatGPT account. Authentication was not checked.');
    console.log('[OPTIONAL] Add project tools or API credentials only when your project needs them.');
  }
  return checks.every(([, ok]) => ok);
}

function skillFiles(skill) {
  return Object.entries(manifest.files).filter(([path]) => path.startsWith(`skills/${skill}/`));
}

function install() {
  if (process.getuid() === 0 || process.platform !== 'linux' || !architectures[process.arch]) {
    throw new Error('Run setup as the regular user in a Linux x64 or ARM64 starter container.');
  }
  if (verify(false)) {
    console.log('Product Planet setup is already complete.');
    return;
  }
  checkDirectory(state);
  for (const directory of [agentsDir, skillsDir]) {
    if (!fileStatus(directory)) mkdirSync(directory);
    checkDirectory(directory);
  }

  const staged = mkdtempSync(join(state, 'setup-'));
  const codexStage = join(staged, 'current');
  const upstream = `https://raw.githubusercontent.com/mattpocock/skills/${manifest.skillsCommit}`;
  function fetchSkillFile(path, destination) {
    mkdirSync(dirname(destination), { recursive: true });
    download(`${upstream}/${path}`, destination, 'an upstream skills file');
    if (!matches(destination, manifest.files[path])) throw new Error('A skills download failed the checksum check.');
  }

  try {
    const hasCurrent = Boolean(fileStatus(current));
    let migrating = false;
    if (hasCurrent) {
      checkDirectory(current);
      const installedRevision = fileStatus(marker)?.isFile() ? readFileSync(marker, 'utf8') : '';
      migrating = installedRevision === manifest.legacyRevision;
      if ((!migrating && installedRevision !== revision) ||
          codexVersion(installedCodex) !== `codex-cli ${manifest.codex}` ||
          !matches(join(current, 'marketplace.json'), manifest.files['.claude-plugin/marketplace.json']) ||
          !matches(join(current, 'LICENSE'), manifest.files.LICENSE)) {
        throw new Error('Existing tool files differ from this release. Keep them and use a fresh container, or review and move the managed tool directory before retrying.');
      }
    } else {
      const arch = architectures[process.arch];
      const packageArch = process.arch === 'x64' ? 'x64' : 'arm64';
      const archive = join(staged, 'codex.tgz');
      download(`https://registry.npmjs.org/@openai/codex/-/codex-${manifest.codex}-linux-${packageArch}.tgz`, archive, 'Codex CLI');
      if (!matches(archive, manifest.codexIntegrity[arch], 'sha512', 'base64')) {
        throw new Error('The Codex download failed the checksum check.');
      }
      mkdirSync(codexStage);
      const extracted = run('tar', [
        '--extract', '--gzip', '--file', archive, '--directory', codexStage,
        '--strip-components=3', '--no-same-owner', '--no-same-permissions',
        `package/vendor/${arch}-unknown-linux-musl`,
      ]);
      if (extracted.status !== 0) throw new Error('Could not unpack the verified Codex package.');
      if (codexVersion(join(codexStage, 'bin/codex')) !== `codex-cli ${manifest.codex}`) {
        throw new Error('The installed Codex binary failed its version check.');
      }
      fetchSkillFile('.claude-plugin/marketplace.json', join(codexStage, 'marketplace.json'));
      fetchSkillFile('LICENSE', join(codexStage, 'LICENSE'));
      writeFileSync(join(codexStage, 'setup-complete'), revision);
    }

    const pending = [];
    for (const skill of manifest.skills) {
      const name = skill.split('/').at(-1);
      const dest = join(skillsDir, name);
      const files = skillFiles(skill);
      if (fileStatus(dest)) {
        if (!checkSkill(dest, skill)) throw new Error(`Existing ${name} files differ. Review and move that skill folder before retrying.`);
        continue;
      }
      const source = join(staged, name);
      for (const [path] of files) fetchSkillFile(path, skillDestination(source, path));
      fetchSkillFile('LICENSE', join(source, 'LICENSE'));
      chmodSync(source, 0o700);
      if (!checkSkill(source, skill)) throw new Error(`Staged ${name} failed skill verification.`);
      pending.push([source, dest]);
    }
    for (const [source, dest] of pending) renameSync(source, dest);
    if (!hasCurrent) renameSync(codexStage, current);
    if (migrating) {
      const stagedMarker = join(staged, 'setup-complete');
      writeFileSync(stagedMarker, revision);
      renameSync(stagedMarker, marker);
    }
  } finally {
    rmSync(staged, { recursive: true, force: true });
  }
  if (!verify()) throw new Error('Setup verification failed. Check the missing items above.');
}

try {
  if (process.argv[2] === 'setup') install();
  else if (!verify()) process.exitCode = 1;
} catch (error) {
  console.error(error.code ? 'A local file operation failed. Check container permissions and free space.' : error.message);
  process.exitCode = 1;
}
