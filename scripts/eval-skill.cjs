const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const repoDir = path.resolve(__dirname, '..');
const builtSkillsDir = path.join(repoDir, 'dist/skills');
const model = 'claude-opus-5-5';
// The default judge (Haiku) misgraded some write-plan-small answers.
const judgeModel = 'claude-sonnet-5-5';
const effort = 'low';

// Skills a suite needs alongside its own, e.g. to test which of the two loads.
const companionSkills = {
  'write-plan-small': ['write-plan'],
  'review-plan': ['manage-plan', 'write-plan', 'review-code'],
};

function git(...args) {
  const { status, stdout, stderr, error } = spawnSync('git', args, { cwd: repoDir, encoding: 'utf8' });
  if (error) throw error;
  if (status !== 0) throw new Error(`git ${args[0]} failed: ${stderr.trim()}`);

  return stdout.trimEnd();
}

function evaluatedSkills(skill) {
  return [skill, ...(companionSkills[skill] ?? [])];
}

/** Saved results point to a commit, so everything that affects them must be in it. */
function requireCommitted(skill) {
  const changes = git(
    'status', '--porcelain', '--untracked-files=all', '--',
    ...evaluatedSkills(skill).map(name => `:(glob)skills/**/${name}/**`),
    'skills/_snippets',
    `evals/${skill}`,
    'scripts/build-skills.cjs',
    'scripts/eval-skill.cjs',
  );

  if (changes) throw new Error(`Commit these changes before running evals:\n${changes}`);
}

function buildSkills() {
  const { status } = spawnSync(process.execPath, [path.join(__dirname, 'build-skills.cjs')], { stdio: 'inherit' });
  if (status !== 0) throw new Error('Skill build failed');
}

function findBuiltSkill(name) {
  const file = fs.readdirSync(builtSkillsDir, { recursive: true })
    .find(entry => path.basename(entry) === 'SKILL.md' && path.basename(path.dirname(entry)) === name);

  if (!file) throw new Error(`Skill not found: ${name}`);

  return path.join(builtSkillsDir, path.dirname(file));
}

function readVariant(file) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('{{snippet:')) throw new Error(`Variant has an unexpanded snippet: ${file}`);

  return content;
}

/** Saved conversations show the loaded skill as {{skill}}, so every version gets the same conversation with its own text. */
function fillHistories(evalsDir, skillFile) {
  const body = fs.readFileSync(skillFile, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
  const escapedBody = JSON.stringify(body).slice(1, -1);
  const histories = fs.readdirSync(evalsDir, { recursive: true }).filter(entry => path.basename(entry) === 'history.jsonl');

  for (const entry of histories) {
    const file = path.join(evalsDir, entry);
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll('{{skill}}', () => escapedBody));
  }
}

/** Uses a new directory per run, so each result stays next to the exact skill text it scored. */
function createPlugin(skill, suiteDir, variant) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const pluginDir = path.join(repoDir, 'dist/evals', skill, timestamp);
  const manifest = { name: `eval-${skill}`, version: '0.0.0', description: `Evaluates the ${skill} skill.` };

  for (const name of evaluatedSkills(skill)) {
    fs.cpSync(findBuiltSkill(name), path.join(pluginDir, 'skills', name), { recursive: true });
  }

  if (variant !== null) fs.writeFileSync(path.join(pluginDir, 'skills', skill, 'SKILL.md'), variant);

  fs.cpSync(suiteDir, path.join(pluginDir, 'evals'), { recursive: true });
  fillHistories(path.join(pluginDir, 'evals'), path.join(pluginDir, 'skills', skill, 'SKILL.md'));
  fs.mkdirSync(path.join(pluginDir, '.claude-plugin'));
  fs.writeFileSync(path.join(pluginDir, '.claude-plugin/plugin.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  return pluginDir;
}

/** Copies results out of the ignored dist directory. The CLI writes none when it stops early, e.g. on a bad option. */
function saveResults(pluginDir, variant, run) {
  const resultsDir = path.join(pluginDir, 'evals/results');
  if (!fs.existsSync(resultsDir)) return;

  const savedDir = path.join(repoDir, 'eval-results', run.skill, path.basename(pluginDir));

  for (const entry of fs.readdirSync(resultsDir)) {
    fs.cpSync(path.join(resultsDir, entry), savedDir, { recursive: true });
  }

  fs.writeFileSync(path.join(savedDir, 'run.json'), `${JSON.stringify(run, null, 2)}\n`);
  if (variant !== null) fs.writeFileSync(path.join(savedDir, 'variant.md'), variant);

  console.log(`Saved results in ${path.relative(repoDir, savedDir)}`);
}

function parseOptions(options) {
  const index = options.indexOf('--skill-file');
  if (index === -1) return { variant: null, claudeArgs: options };

  const file = options[index + 1];
  if (!file) throw new Error('--skill-file needs a path');

  return { variant: readVariant(file), claudeArgs: options.toSpliced(index, 2) };
}

function evalSkill(skill, options) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill ?? '')) throw new Error('Usage: pnpm eval:skill <skill> [--skill-file <path>] [claude plugin eval options]');

  const suiteDir = path.join(repoDir, 'evals', skill);
  if (!fs.existsSync(suiteDir)) throw new Error(`No eval suite at evals/${skill}`);

  const { variant, claudeArgs } = parseOptions(options);
  requireCommitted(skill);
  const commit = git('rev-parse', 'HEAD');
  buildSkills();
  const pluginDir = createPlugin(skill, suiteDir, variant);
  const args = [
    'plugin', 'eval', pluginDir,
    '--model', model,
    '--judge-model', judgeModel,
    '--trust-plugin',
    '--scaffold',
    '--no-publish',
    // Granted so that "never writes" checks can fail.
    '--allow-tools', 'Write,Edit',
    ...claudeArgs,
  ];
  const { status, error } = spawnSync('claude', args, {
    stdio: 'inherit',
    env: { ...process.env, CLAUDE_CODE_EFFORT_LEVEL: effort },
  });
  if (error) throw error;

  const exitStatus = status ?? 1;
  saveResults(pluginDir, variant, { skill, commit, model, judgeModel, effort, options: claudeArgs, exitStatus });

  return exitStatus;
}

try {
  const [skill, ...options] = process.argv.slice(2);
  process.exitCode = evalSkill(skill, options);
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
