// Removes machine-specific paths from generated JSON artifacts before they are
// committed or published. Run after Playwright writes e2e-report.json.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const referenceRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const projectRoot = resolve(referenceRoot, '..');
const artifactsDir = resolve(referenceRoot, 'artifacts');
const rootVariants = [projectRoot, projectRoot.replaceAll('\\', '/')];

function sanitizeString(value) {
  let text = value;
  for (const root of rootVariants) {
    const separator = root.includes('\\') ? '\\' : '/';
    text = text.split(`${root}${separator}reference`).join('.');
    text = text.split(root).join('..');
  }
  text = text.replace(/[A-Za-z]:[\\/][^"'<>|?*\r\n]*/g, (match) =>
    match.includes('node_modules') ? '<node_modules>' : '<absolute-path>'
  );
  text = text.replace(/file:\/\/\/[^\s"']+/g, '<file-url>');
  return text;
}

function sanitize(value) {
  if (typeof value === 'string') return sanitizeString(value);
  if (Array.isArray(value)) return value.map((entry) => sanitize(entry));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, sanitize(entry)])
    );
  }
  return value;
}

if (!existsSync(artifactsDir)) {
  console.log('no artifacts directory; nothing to sanitize');
  process.exit(0);
}

let files = 0;
for (const file of readdirSync(artifactsDir)) {
  if (!file.endsWith('.json')) continue;
  const path = resolve(artifactsDir, file);
  const parsed = JSON.parse(readFileSync(path, 'utf8'));
  writeFileSync(path, `${JSON.stringify(sanitize(parsed), null, 2)}\n`, 'utf8');
  files += 1;
}
console.log(`sanitized ${files} artifact report(s) for publication`);
