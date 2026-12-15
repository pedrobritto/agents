const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'agents-copy-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const repo = path.join(root, 'repo');
  const home = path.join(root, 'home');

  for (const dir of [path.join(repo, 'scripts'), path.join(repo, 'skills'), home]) {
    fs.mkdirSync(dir, { recursive: true });
  }

  for (const script of ['build-skills.cjs', 'copy-skills.sh']) {
    fs.copyFileSync(path.join(__dirname, script), path.join(repo, 'scripts', script));
  }

  function write(file, content) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }

  return {
    writeSource(file, content) {
      write(path.join(repo, 'skills', file), content);
    },
    writeInstalled(file, content) {
      write(path.join(home, '.agents/skills', file), content);
    },
    read(file) {
      return fs.readFileSync(path.join(home, '.agents', file), 'utf8');
    },
    list(directory) {
      const target = path.join(home, '.agents', directory);
      return fs.existsSync(target) ? fs.readdirSync(target).sort() : [];
    },
    run() {
      return spawnSync('bash', [path.join(repo, 'scripts/copy-skills.sh')], {
        cwd: root,
        encoding: 'utf8',
        env: { ...process.env, HOME: home },
      });
    },
  };
}

test('deploys built skills without the snippet directory', t => {
  const f = fixture(t);
  f.writeSource('_snippets/plan--gate.md', 'Stop.\n');
  f.writeSource('workflow/demo/SKILL.md', '# Demo\n\n{{snippet:plan--gate}}\n');
  const result = f.run();

  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(f.list('skills'), ['demo']);
  assert.equal(f.read('skills/demo/SKILL.md'), '# Demo\n\nStop.\n');
});

function assertFailureLeavesInstalledSkills(f) {
  f.writeInstalled('local/SKILL.md', '# Local\n');
  const result = f.run();

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /failed to build or copy skills/);
  assert.deepEqual(f.list('.'), ['skills']);
  assert.deepEqual(f.list('skills'), ['local']);
  assert.equal(f.read('skills/local/SKILL.md'), '# Local\n');
}

test('leaves installed skills untouched when the build fails', t => {
  const f = fixture(t);
  f.writeSource('workflow/demo/SKILL.md', '{{snippet:plan--missing}}\n');

  assertFailureLeavesInstalledSkills(f);
});

test('leaves installed skills untouched when the source has no skills', t => {
  assertFailureLeavesInstalledSkills(fixture(t));
});

test('archives installed skills that are no longer in the source', t => {
  const f = fixture(t);
  f.writeSource('workflow/demo/SKILL.md', '# Demo\n');
  f.writeInstalled('old/SKILL.md', '# Old\n');
  const result = f.run();

  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(f.list('skills'), ['demo']);
  const [backup] = f.list('skills-removed');
  assert.equal(f.read(`skills-removed/${backup}/old/SKILL.md`), '# Old\n');
});
