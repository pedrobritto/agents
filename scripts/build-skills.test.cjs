const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'agents-build-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const repo = path.join(root, 'repo');

  fs.mkdirSync(path.join(repo, 'scripts'), { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'build-skills.cjs'), path.join(repo, 'scripts/build-skills.cjs'));

  return {
    write(file, content) {
      const target = path.join(repo, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content);
    },
    remove(file) {
      fs.rmSync(path.join(repo, file), { recursive: true });
    },
    read(file) {
      return fs.readFileSync(path.join(repo, file), 'utf8');
    },
    exists(file) {
      return fs.existsSync(path.join(repo, file));
    },
    list(directory) {
      return fs.readdirSync(path.join(repo, directory), { recursive: true }).sort();
    },
    run() {
      return spawnSync(process.execPath, [path.join(repo, 'scripts/build-skills.cjs')], { cwd: root, encoding: 'utf8' });
    },
  };
}

test('replaces a directive with the snippet and preserves everything else', t => {
  const f = fixture(t);
  const snippet = 'Use `${$HOME/.agents}`, $& and $1.\n\n### Gate\n\nStop.';
  f.write('skills/_snippets/plan--gate.md', `\n${snippet}\n\n`);
  f.write('skills/workflow/demo/SKILL.md', '# Demo\n\nBefore.\n\n{{snippet:plan--gate}}\n\nAfter.\n\n{{snippet:plan--gate}}\n');
  f.write('skills/workflow/demo/refs/notes.md', 'Literal {{snippet:plan--gate}} stays.\n');
  const result = f.run();

  assert.equal(result.status, 0, result.stderr);
  assert.equal(f.read('dist/skills/workflow/demo/SKILL.md'), `# Demo\n\nBefore.\n\n${snippet}\n\nAfter.\n\n${snippet}\n`);
  assert.equal(f.read('dist/skills/workflow/demo/refs/notes.md'), 'Literal {{snippet:plan--gate}} stays.\n');
});

test('omits snippets and removes stale files from a previous build', t => {
  const f = fixture(t);
  f.write('skills/_snippets/plan--gate.md', 'Stop.\n');
  f.write('skills/workflow/demo/SKILL.md', '{{snippet:plan--gate}}\n');
  f.write('skills/workflow/old/SKILL.md', '# Old\n');
  assert.equal(f.run().status, 0);
  f.remove('skills/workflow/old');
  const result = f.run();

  assert.equal(result.status, 0, result.stderr);
  assert.equal(f.exists('dist/skills/workflow/demo/SKILL.md'), true);
  assert.equal(f.exists('dist/skills/_snippets'), false);
  assert.equal(f.exists('dist/skills/workflow/old'), false);
});

function assertFailureKeepsPreviousBuild(f, messages) {
  f.write('dist/skills/previous/SKILL.md', '# Previous\n');
  const result = f.run();

  assert.notEqual(result.status, 0);

  for (const message of messages) {
    assert.ok(result.stderr.includes(message), `expected "${message}" in: ${result.stderr}`);
  }

  assert.deepEqual(f.list('dist/skills'), ['previous', 'previous/SKILL.md']);
  assert.equal(f.read('dist/skills/previous/SKILL.md'), '# Previous\n');
}

test('fails when a directive names a missing snippet', t => {
  const f = fixture(t);
  f.write('skills/workflow/demo/SKILL.md', '# Demo\n\n{{snippet:plan--missing}}\n');

  assertFailureKeepsPreviousBuild(f, ['skills/workflow/demo/SKILL.md', '{{snippet:plan--missing}}']);
});

test('fails on malformed directives', t => {
  for (const line of ['{{snippet:gate}}', '{{snippet:Plan--gate}}', 'See {{snippet:plan--gate}}', '  {{snippet:plan--gate}}', '{{snippet:plan--gate}}\r']) {
    const f = fixture(t);
    f.write('skills/_snippets/plan--gate.md', 'Stop.\n');
    f.write('skills/workflow/demo/SKILL.md', `# Demo\n\n${line}\n`);

    assertFailureKeepsPreviousBuild(f, ['skills/workflow/demo/SKILL.md', line]);
  }
});

test('fails when a snippet contains a directive, even if unused', t => {
  const f = fixture(t);
  f.write('skills/_snippets/plan--outer.md', 'Outer.\n\n{{snippet:plan--inner}}\n');
  f.write('skills/workflow/demo/SKILL.md', '# Demo\n');

  assertFailureKeepsPreviousBuild(f, ['skills/_snippets/plan--outer.md', '{{snippet:plan--inner}}']);
});

test('fails on a snippet file with an invalid name, ignoring .DS_Store', t => {
  for (const name of ['gate.md', 'plan--gate.txt', 'Plan--gate.md']) {
    const f = fixture(t);
    f.write('skills/_snippets/.DS_Store', '');
    f.write(`skills/_snippets/${name}`, 'Stop.\n');
    f.write('skills/workflow/demo/SKILL.md', '# Demo\n');

    assertFailureKeepsPreviousBuild(f, [`skills/_snippets/${name}`]);
  }

  const f = fixture(t);
  f.write('skills/_snippets/.DS_Store', '');
  f.write('skills/workflow/demo/SKILL.md', '# Demo\n');
  assert.equal(f.run().status, 0);
});

test('fails when there are no skills', t => {
  const f = fixture(t);
  f.write('skills/_snippets/plan--gate.md', 'Stop.\n');

  assertFailureKeepsPreviousBuild(f, ['No SKILL.md found']);
});

test('warns about an unused snippet', t => {
  const f = fixture(t);
  f.write('skills/_snippets/plan--gate.md', 'Stop.\n');
  f.write('skills/_snippets/plan--unused.md', 'Unused.\n');
  f.write('skills/workflow/demo/SKILL.md', '{{snippet:plan--gate}}\n');
  const result = f.run();

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /plan--unused/);
  assert.doesNotMatch(result.stderr, /plan--gate/);
});
