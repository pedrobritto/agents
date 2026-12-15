const fs = require('node:fs');
const path = require('node:path');

const sourceDir = path.resolve(__dirname, '../skills');
const blockDir = path.join(sourceDir, '_block');
const outputDir = path.resolve(__dirname, '../dist/skills');
const directiveStart = '{{block:';
const blockName = '([a-z0-9]+(?:-[a-z0-9]+)*--[a-z0-9]+(?:-[a-z0-9]+)*)';
const directivePattern = new RegExp(`^\\{\\{block:${blockName}\\}\\}$`);
const blockFilePattern = new RegExp(`^${blockName}\\.md$`);

function readBlocks() {
  const blocks = new Map();
  if (!fs.existsSync(blockDir)) return blocks;

  for (const file of fs.readdirSync(blockDir)) {
    if (file === '.DS_Store') continue;

    const name = file.match(blockFilePattern)?.[1];
    if (!name) throw new Error(`Expected a <scope>--<name>.md block file: skills/_block/${file}`);

    const content = fs.readFileSync(path.join(blockDir, file), 'utf8').trim();
    const nested = content.split('\n').find(line => line.includes(directiveStart));
    if (nested) throw new Error(`Directive not allowed in skills/_block/${file}: ${nested}`);

    blocks.set(name, content);
  }

  return blocks;
}

function renderSkill(file, blocks, usedBlocks) {
  const lines = fs.readFileSync(path.join(sourceDir, file), 'utf8').split('\n');

  return lines.map(line => {
    const name = line.match(directivePattern)?.[1];

    if (!name) {
      if (line.includes(directiveStart)) throw new Error(`Malformed directive in skills/${file}: ${line}`);
      return line;
    }

    if (!blocks.has(name)) throw new Error(`Missing block in skills/${file}: ${line}`);

    usedBlocks.add(name);
    return blocks.get(name);
  }).join('\n');
}

function buildSkills() {
  const blocks = readBlocks();
  const usedBlocks = new Set();
  const rendered = fs.readdirSync(sourceDir, { recursive: true })
    .filter(file => path.basename(file) === 'SKILL.md')
    .map(file => [file, renderSkill(file, blocks, usedBlocks)]);

  if (!rendered.length) throw new Error(`No SKILL.md found in ${sourceDir}`);

  fs.rmSync(outputDir, { recursive: true, force: true });
  fs.cpSync(sourceDir, outputDir, { recursive: true, filter: source => source !== blockDir });

  for (const [file, content] of rendered) {
    fs.writeFileSync(path.join(outputDir, file), content);
  }

  for (const name of blocks.keys()) {
    if (!usedBlocks.has(name)) console.warn(`Warning: unused block skills/_block/${name}.md`);
  }

  console.log(`Built ${rendered.length} skills in ${outputDir}`);
}

try {
  buildSkills();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
