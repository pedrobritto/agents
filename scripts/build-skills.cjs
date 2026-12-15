const fs = require('node:fs');
const path = require('node:path');

const sourceDir = path.resolve(__dirname, '../skills');
const snippetDir = path.join(sourceDir, '_snippets');
const outputDir = path.resolve(__dirname, '../dist/skills');
const directiveStart = '{{snippet:';
const snippetName = '([a-z0-9]+(?:-[a-z0-9]+)*--[a-z0-9]+(?:-[a-z0-9]+)*)';
const directivePattern = new RegExp(`^\\{\\{snippet:${snippetName}\\}\\}$`);
const snippetFilePattern = new RegExp(`^${snippetName}\\.md$`);

function readSnippets() {
  const snippets = new Map();
  if (!fs.existsSync(snippetDir)) return snippets;

  for (const file of fs.readdirSync(snippetDir)) {
    if (file === '.DS_Store') continue;

    const name = file.match(snippetFilePattern)?.[1];
    if (!name) throw new Error(`Expected a <scope>--<name>.md snippet file: skills/_snippets/${file}`);

    const content = fs.readFileSync(path.join(snippetDir, file), 'utf8').trim();
    const nested = content.split('\n').find(line => line.includes(directiveStart));
    if (nested) throw new Error(`Directive not allowed in skills/_snippets/${file}: ${nested}`);

    snippets.set(name, content);
  }

  return snippets;
}

function renderSkill(file, snippets, usedSnippets) {
  const lines = fs.readFileSync(path.join(sourceDir, file), 'utf8').split('\n');

  return lines.map(line => {
    const name = line.match(directivePattern)?.[1];

    if (!name) {
      if (line.includes(directiveStart)) throw new Error(`Malformed directive in skills/${file}: ${line}`);
      return line;
    }

    if (!snippets.has(name)) throw new Error(`Missing snippet in skills/${file}: ${line}`);

    usedSnippets.add(name);
    return snippets.get(name);
  }).join('\n');
}

function buildSkills() {
  const snippets = readSnippets();
  const usedSnippets = new Set();
  const rendered = fs.readdirSync(sourceDir, { recursive: true })
    .filter(file => path.basename(file) === 'SKILL.md')
    .map(file => [file, renderSkill(file, snippets, usedSnippets)]);

  if (!rendered.length) throw new Error(`No SKILL.md found in ${sourceDir}`);

  fs.rmSync(outputDir, { recursive: true, force: true });
  fs.cpSync(sourceDir, outputDir, { recursive: true, filter: source => source !== snippetDir });

  for (const [file, content] of rendered) {
    fs.writeFileSync(path.join(outputDir, file), content);
  }

  for (const name of snippets.keys()) {
    if (!usedSnippets.has(name)) console.warn(`Warning: unused snippet skills/_snippets/${name}.md`);
  }

  console.log(`Built ${rendered.length} skills in ${outputDir}`);
}

try {
  buildSkills();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
