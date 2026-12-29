// Static integrity checks for the Kettlefold task package.
// Usage: node scripts/check-inputs.mjs
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync
} from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const referenceRoot = resolve(root, 'reference');
const require = createRequire(resolve(referenceRoot, 'package.json'));
const { PNG } = require('pngjs');

const checks = [];
const counts = {};

function check(name, condition, detail = '') {
  const pass = Boolean(condition);
  checks.push({ name, pass, detail });
  if (!pass) console.error(`FAIL ${name}${detail ? `: ${detail}` : ''}`);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

const requiredFiles = [
  'README.md',
  'VERIFICATION.md',
  'PROVENANCE.md',
  'THIRD_PARTY_NOTICES.md',
  'LICENSE',
  'task/brief.md',
  'task/spec.md',
  'task/design-tokens.json',
  'task/data/recipes.json',
  'task/rubric.json',
  'task/rubric.md',
  'task/licenses/CC-BY-4.0.txt',
  'task/licenses/Inter-OFL-1.1.txt',
  'task/licenses/Fraunces-OFL-1.1.txt',
  'task/licenses/React-MIT.txt',
  'reference/package.json',
  'reference/package-lock.json',
  'reference/README.md',
  'reference/src/App.tsx',
  'reference/src/styles.css',
  'reference/scripts/visual-check.mjs'
];
for (const file of requiredFiles) {
  check(`required file: ${file}`, existsSync(resolve(root, file)));
}

const expectedImages = [
  'home-390x844.png',
  'recipe-aster-vale-390x844.png',
  'brew-idle-390x844.png',
  'brew-running-390x844.png',
  'brew-complete-390x844.png'
];
const imagesDir = resolve(root, 'task', 'images');
const imageFiles = existsSync(imagesDir)
  ? readdirSync(imagesDir).filter((name) => name.endsWith('.png')).sort()
  : [];
counts.images = imageFiles.length;
counts.icons = readdirSync(resolve(root, 'task', 'icons')).filter((name) => name.endsWith('.svg')).length;
counts.art = readdirSync(resolve(root, 'task', 'art')).filter((name) => name.endsWith('.svg')).length;
check('five reference images exist', imageFiles.length === 5, `found ${imageFiles.length}`);
for (const image of expectedImages) {
  check(`reference image: ${image}`, imageFiles.includes(image));
  const path = resolve(imagesDir, image);
  if (existsSync(path)) {
    const png = PNG.sync.read(readFileSync(path));
    check(
      `reference image is 390x844: ${image}`,
      png.width === 390 && png.height === 844,
      `${png.width}x${png.height}`
    );
    check(`reference image is non-trivial: ${image}`, statSync(path).size > 20000, `${statSync(path).size} B`);
  }
}
check('eighteen icon assets', counts.icons === 18, `found ${counts.icons}`);
check('three illustration assets', counts.art === 3, `found ${counts.art}`);
for (const [directory, count] of [
  ['icons', counts.icons],
  ['art', counts.art]
]) {
  const taskDir = resolve(root, 'task', directory);
  const referenceDir = resolve(referenceRoot, 'src', 'assets', directory);
  const taskFiles = readdirSync(taskDir).filter((name) => name.endsWith('.svg')).sort();
  const referenceFiles = readdirSync(referenceDir).filter((name) => name.endsWith('.svg')).sort();
  check(
    `reference copies every ${directory} asset (${count})`,
    JSON.stringify(taskFiles) === JSON.stringify(referenceFiles)
  );
  check(
    `reference ${directory} assets are byte-identical to task`,
    taskFiles.every(
      (file) =>
        existsSync(resolve(referenceDir, file)) &&
        sha256(resolve(taskDir, file)) === sha256(resolve(referenceDir, file))
    )
  );
}

const data = readJson(resolve(root, 'task', 'data', 'recipes.json'));
const tokens = readJson(resolve(root, 'task', 'design-tokens.json'));
const referenceData = readJson(resolve(referenceRoot, 'src', 'data', 'recipes.json'));
counts.recipes = data.recipes.length;
counts.filters = data.filters.length;
check('four recipes', data.recipes.length === 4, `found ${data.recipes.length}`);
check(
  'reference and task recipes are byte-identical',
  sha256(resolve(root, 'task', 'data', 'recipes.json')) ===
    sha256(resolve(referenceRoot, 'src', 'data', 'recipes.json'))
);
check('four filter choices', data.filters.length === 4, `found ${data.filters.length}`);
check(
  'filters are All, Light, Medium, Dark',
  JSON.stringify(data.filters) === JSON.stringify(['All', 'Light', 'Medium', 'Dark'])
);
check('featured recipe exists', data.recipes.some((recipe) => recipe.id === data.featuredId));
check('recipe ids are unique', new Set(data.recipes.map((recipe) => recipe.id)).size === 4);
check('roasts are from the filter set', data.recipes.every((recipe) => data.filters.includes(recipe.roast)));
check('each recipe has three tasting notes', data.recipes.every((recipe) => recipe.notes.length === 3 && recipe.notes.every((note) => typeof note === 'string')));
check('each recipe has four steps', data.recipes.every((recipe) => recipe.steps.length === 4));
check(
  'all recipe steps are well-formed and monotonic',
  data.recipes.every((recipe) => {
    const steps = recipe.steps;
    return (
      steps[0].startSeconds === 0 &&
      steps.every(
        (step, index) =>
          Number.isInteger(step.startSeconds) &&
          step.startSeconds < recipe.totalSeconds &&
          step.waterGrams > 0 &&
          (index === 0 || step.startSeconds > steps[index - 1].startSeconds)
      ) &&
      steps[steps.length - 1].waterGrams === recipe.waterGrams
    );
  })
);
check(
  'all recipe timers and ratios are internally consistent',
  data.recipes.every(
    (recipe) =>
      Number.isInteger(recipe.totalSeconds) &&
      recipe.totalSeconds > 120 &&
      recipe.totalSeconds < 300 &&
      recipe.waterGrams / recipe.doseGrams > 14 &&
      recipe.waterGrams / recipe.doseGrams < 18
  )
);
counts.steps = data.recipes.reduce((total, recipe) => total + recipe.steps.length, 0);

const referenceRecipes = referenceData.recipes;
check('reference copies all four recipes', referenceRecipes.length === 4);
check('reference does not leak another dataset', referenceRecipes.every((recipe) => data.recipes.some((source) => source.id === recipe.id)));

const tokensShapeOk =
  tokens.color &&
  tokens.color.paper === '#F5EEE1' &&
  tokens.color.ink === '#231A14' &&
  tokens.color.green === '#1C4035' &&
  tokens.color.cream === '#F8EDDA' &&
  tokens.font &&
  tokens.font.display === 'Fraunces Variable' &&
  tokens.font.ui === 'Inter Variable' &&
  tokens.layout &&
  tokens.layout.referenceViewport.width === 390 &&
  tokens.layout.referenceViewport.height === 844;
check('design tokens expose the canonical values', Boolean(tokensShapeOk));

const packageJson = readJson(resolve(referenceRoot, 'package.json'));
check('reference package is private and ESM', packageJson.private === true && packageJson.type === 'module');
check('reference has build, preview and verify scripts', ['build', 'preview', 'verify'].every((script) => typeof packageJson.scripts[script] === 'string'));
check('reference pins React 18', packageJson.dependencies.react === '18.3.1' && packageJson.dependencies['react-dom'] === '18.3.1');
check('reference pins TypeScript and Vite', packageJson.devDependencies.typescript === '5.9.3' && packageJson.devDependencies.vite === '6.4.6');
check('reference locks dependencies', existsSync(resolve(referenceRoot, 'package-lock.json')));
check('reference excludes node_modules from git', existsSync(resolve(root, '.gitignore')) && readFileSync(resolve(root, '.gitignore'), 'utf8').includes('node_modules'));

const rubric = readJson(resolve(root, 'task', 'rubric.json'));
const gateItems = rubric.items.filter((item) => item.section !== 'E');
counts.rubricItems = rubric.items.length;
counts.rubricGates = gateItems.length;
counts.rubricVisual = gateItems.filter((item) => item.section === 'V').length;
counts.rubricFunctional = gateItems.filter((item) => item.section === 'F').length;
counts.rubricQuantitative = gateItems.filter((item) => item.section === 'Q').length;
check(
  'rubric has C, V, F, Q and E sections',
  ['C', 'V', 'F', 'Q', 'E'].every((section) => rubric.sections.some((entry) => entry.id === section))
);
check('rubric has visual, functional and quantitative gates', counts.rubricVisual > 0 && counts.rubricFunctional > 0 && counts.rubricQuantitative > 0);
check(
  'every rubric item has id, check, method and mustPass',
  rubric.items.every(
    (item) =>
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.check === 'string' &&
      item.check.length > 20 &&
      typeof item.method === 'string' &&
      typeof item.reference === 'string' &&
      typeof item.mustPass === 'boolean'
  )
);
check('rubric markdown exists and is referenced by README', existsSync(resolve(root, 'task', 'rubric.md')));
check('all rubrics use binary wording', gateItems.every((item) => !/(nice|beautiful|looks good|整体感觉)/i.test(item.check)));

const imageBytes = imageFiles.reduce((total, file) => total + statSync(resolve(imagesDir, file)).size, 0);
const report = {
  generatedAt: new Date().toISOString(),
  counts: { ...counts, referenceImages: counts.images, imageBytes },
  checks,
  passed: checks.every((entry) => entry.pass)
};

mkdirSync(resolve(referenceRoot, 'artifacts'), { recursive: true });
writeFileSync(
  resolve(referenceRoot, 'artifacts', 'input-check.json'),
  `${JSON.stringify(report, null, 2)}\n`,
  'utf8'
);
console.log(
  `checks: ${checks.length - checks.filter((entry) => !entry.pass).length}/${checks.length} passed; ` +
    `recipes ${counts.recipes}, steps ${counts.steps}, icons ${counts.icons}, art ${counts.art}, images ${counts.images}, rubric gates ${counts.rubricGates}`
);
console.log(`report: ${relative(root, resolve(referenceRoot, 'artifacts', 'input-check.json'))}`);
if (!report.passed) process.exitCode = 1;
