const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const claudeStub = `#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
if (process.env.STUB_RESULTS === 'yes') {
  const results = path.join(process.argv[4], 'evals/results/run');
  fs.mkdirSync(results, { recursive: true });
  fs.writeFileSync(path.join(results, 'aggregate-result.json'), '{"costUsd":1}');
  fs.writeFileSync(path.join(results, 'report.html'), '<p>Report</p>');
}
fs.writeFileSync(process.env.STUB_LOG, JSON.stringify({ args: process.argv.slice(2), effort: process.env.CLAUDE_CODE_EFFORT_LEVEL }));
process.exit(Number(process.env.STUB_STATUS));
`;

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'agents-eval-'));
  const repo = path.join(root, 'repo');
  const log = path.join(root, 'claude.json');

  function write(file, content) {
    const target = path.join(repo, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);

    return target;
  }

  for (const script of ['build-skills.cjs', 'eval-skill.cjs']) {
    write(`scripts/${script}`, fs.readFileSync(path.join(__dirname, script)));
  }

  write('skills/_snippets/plan--gate.md', 'Stop.\n');
  write('skills/workflow/write-plan-small/SKILL.md', '{{snippet:plan--gate}}\n');
  write('skills/workflow/write-plan/SKILL.md', '# Plan\n');
  write('skills/workflow/other/SKILL.md', '# Other\n');
  write('evals/write-plan-small/clear-task/prompt.md', 'Plan it.\n');
  write('.gitignore', 'dist\n');

  function git(...args) {
    const identity = ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false'];
    const { status, stdout, stderr } = spawnSync('git', [...identity, ...args], { cwd: repo, encoding: 'utf8' });
    assert.equal(status, 0, stderr);

    return stdout.trim();
  }

  function commit() {
    git('add', '.');
    git('commit', '--quiet', '--message', 'Change');

    return git('rev-parse', 'HEAD');
  }

  git('init', '--quiet');
  commit();

  const bin = path.join(root, 'bin');
  fs.mkdirSync(bin);
  fs.writeFileSync(path.join(bin, 'claude'), claudeStub, { mode: 0o755 });

  return {
    repo,
    write,
    commit,
    head: () => git('rev-parse', 'HEAD'),
    savedRuns() {
      const dir = path.join(repo, 'eval-results/write-plan-small');

      return fs.existsSync(dir) ? fs.readdirSync(dir).map(name => path.join(dir, name)) : [];
    },
    claudeCall: () => (fs.existsSync(log) ? JSON.parse(fs.readFileSync(log, 'utf8')) : null),
    run(args, status = 0, results = 'yes') {
      return spawnSync(process.execPath, [path.join(repo, 'scripts/eval-skill.cjs'), ...args], {
        cwd: root,
        encoding: 'utf8',
        env: { ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}`, STUB_LOG: log, STUB_STATUS: String(status), STUB_RESULTS: results },
      });
    },
  };
}

test('packages the built skill, its companions, and its cases as a plugin', () => {
  const f = fixture();
  const result = f.run(['write-plan-small']);

  assert.equal(result.status, 0, result.stderr);
  const plugin = f.claudeCall().args[2];
  assert.equal(fs.readFileSync(path.join(plugin, 'skills/write-plan-small/SKILL.md'), 'utf8'), 'Stop.\n');
  assert.deepEqual(fs.readdirSync(path.join(plugin, 'skills')).sort(), ['write-plan', 'write-plan-small']);
  assert.equal(fs.existsSync(path.join(plugin, 'evals/clear-task/prompt.md')), true);
  assert.equal(JSON.parse(fs.readFileSync(path.join(plugin, '.claude-plugin/plugin.json'), 'utf8')).name, 'eval-write-plan-small');
});

test('pins the model and effort, keeps the report local, and forwards extra options', () => {
  const f = fixture();
  f.run(['write-plan-small', '--runs', '1']);
  const { args, effort } = f.claudeCall();

  assert.deepEqual(args.slice(0, 2), ['plugin', 'eval']);
  assert.equal(args[args.indexOf('--model') + 1], 'claude-opus-5-5');
  assert.equal(args[args.indexOf('--judge-model') + 1], 'claude-sonnet-5-5');
  assert.equal(effort, 'low');
  assert.equal(args.includes('--no-publish'), true);
  assert.deepEqual(args.slice(-2), ['--runs', '1']);
});

test('returns the eval exit status', () => {
  assert.equal(fixture().run(['write-plan-small'], 2).status, 2);
});

test('fails without calling Claude when the skill has no suite', () => {
  const f = fixture();
  const result = f.run(['other']);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /No eval suite/);
  assert.equal(f.claudeCall(), null);
});

test('does not evaluate a stale build when the build fails', () => {
  const f = fixture();
  f.write('skills/workflow/write-plan/SKILL.md', '{{snippet:plan--missing}}\n');
  f.commit();
  const result = f.run(['write-plan-small']);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Skill build failed/);
  assert.equal(f.claudeCall(), null);
});

test('evaluates a variant file in place of the built skill', () => {
  const f = fixture();
  const variant = f.write('variants/short.md', '# Short\n');
  const result = f.run(['write-plan-small', '--skill-file', variant, '--runs', '1']);

  assert.equal(result.status, 0, result.stderr);
  const { args } = f.claudeCall();
  assert.equal(fs.readFileSync(path.join(args[2], 'skills/write-plan-small/SKILL.md'), 'utf8'), '# Short\n');
  assert.equal(args.includes('--skill-file'), false);
  assert.deepEqual(args.slice(-2), ['--runs', '1']);
});

test('rejects a variant with unexpanded snippets', () => {
  const f = fixture();
  const variant = f.write('variants/short.md', '{{snippet:plan--gate}}\n');
  const result = f.run(['write-plan-small', '--skill-file', variant]);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /unexpanded snippet/);
  assert.equal(f.claudeCall(), null);
});

test('rejects --skill-file without a path', () => {
  const f = fixture();

  assert.equal(f.run(['write-plan-small', '--skill-file']).status, 1);
  assert.equal(f.claudeCall(), null);
});

test('fills saved conversations with the skill text being evaluated', () => {
  const f = fixture();
  const history = f.write('evals/write-plan-small/follow-up/history.jsonl', '{"text":"Skill:\\n{{skill}}"}\n');
  f.commit();
  const variant = f.write('variants/short.md', '---\nname: write-plan-small\n---\n\n# Short\n\nSay "$&".\n');
  const result = f.run(['write-plan-small', '--skill-file', variant]);

  assert.equal(result.status, 0, result.stderr);
  const filled = fs.readFileSync(path.join(f.claudeCall().args[2], 'evals/follow-up/history.jsonl'), 'utf8');
  assert.equal(JSON.parse(filled).text, 'Skill:\n# Short\n\nSay "$&".');
  assert.match(fs.readFileSync(history, 'utf8'), /\{\{skill\}\}/);
});

for (const file of [
  'skills/workflow/write-plan-small/SKILL.md',
  'skills/workflow/write-plan/SKILL.md',
  'skills/_snippets/plan--gate.md',
  'evals/write-plan-small/new-case/prompt.md',
]) {
  test(`fails without calling Claude when ${file} is not committed`, () => {
    const f = fixture();
    f.write(file, 'Changed.\n');
    const result = f.run(['write-plan-small']);

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Commit these changes before running evals/);
    assert.equal(result.stderr.includes(file), true);
    assert.equal(f.claudeCall(), null);
  });
}

test('runs when only an unrelated skill has uncommitted changes', () => {
  const f = fixture();
  f.write('skills/workflow/other/SKILL.md', '# Changed\n');

  assert.equal(f.run(['write-plan-small']).status, 0);
});

test('saves all results with the commit and settings they ran on', () => {
  const f = fixture();
  const commit = f.head();
  const result = f.run(['write-plan-small', '--runs', '1']);

  assert.equal(result.status, 0, result.stderr);
  const [saved, ...others] = f.savedRuns();
  assert.deepEqual(others, []);
  assert.equal(fs.readFileSync(path.join(saved, 'aggregate-result.json'), 'utf8'), '{"costUsd":1}');
  assert.equal(fs.readFileSync(path.join(saved, 'report.html'), 'utf8'), '<p>Report</p>');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(saved, 'run.json'), 'utf8')), {
    skill: 'write-plan-small',
    commit,
    model: 'claude-opus-5-5',
    judgeModel: 'claude-sonnet-5-5',
    effort: 'low',
    options: ['--runs', '1'],
    exitStatus: 0,
  });
});

test('saves the results of a failed eval', () => {
  const f = fixture();

  assert.equal(f.run(['write-plan-small'], 1).status, 1);
  const [saved] = f.savedRuns();
  assert.equal(JSON.parse(fs.readFileSync(path.join(saved, 'run.json'), 'utf8')).exitStatus, 1);
});

test('saves nothing when Claude writes no results', () => {
  const f = fixture();

  assert.equal(f.run(['write-plan-small'], 2, 'no').status, 2);
  assert.deepEqual(f.savedRuns(), []);
});

test('saved results do not block the next run', () => {
  const f = fixture();
  f.run(['write-plan-small']);

  assert.equal(f.run(['write-plan-small']).status, 0);
  assert.equal(f.savedRuns().length, 2);
});

test('saves the exact text of a variant, since it is in no commit', () => {
  const f = fixture();
  const variant = f.write('variants/short.md', '# Short\n');
  f.run(['write-plan-small', '--skill-file', variant]);

  const [saved] = f.savedRuns();
  assert.equal(fs.readFileSync(path.join(saved, 'variant.md'), 'utf8'), '# Short\n');
});
