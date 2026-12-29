// Renders task/rubric.md from task/rubric.json so both stay in sync.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'task', 'rubric.json');
const target = resolve(root, 'task', 'rubric.md');
const rubric = JSON.parse(readFileSync(source, 'utf8'));

const gates = rubric.items.filter((item) => item.mustPass);
const sectionCounts = rubric.sections.map((section) => {
  const items = rubric.items.filter((item) => item.section === section.id);
  const gateCount = items.filter((item) => item.mustPass).length;
  return `| ${section.id} | ${section.title} | ${items.length} | ${gateCount} |`;
});

const lines = [
  `# ${rubric.task} · 验收 rubric`,
  '',
  `- 版本：${rubric.version}`,
  `- 任务：${rubric.task}`,
  `- 适用范围：${rubric.scope}`,
  `- 判定：${rubric.verdict}`,
  '',
  '## 汇总',
  '',
  '| 组 | 内容 | 条目 | 门禁 |',
  '| --- | --- | ---: | ---: |',
  ...sectionCounts,
  '',
  `共 ${rubric.items.length} 条，其中 ${gates.length} 条 mustPass 门禁；E 组仅记录本包参考实现的实测证据，不计入解题者评分。`,
  '',
  '每条都只有「是 / 否」两种判定：条件全部满足为「是」，否则为「否」。不按主观程度打分。',
  ''
];

for (const section of rubric.sections) {
  const items = rubric.items.filter((item) => item.section === section.id);
  if (items.length === 0) continue;
  lines.push(`## ${section.id} · ${section.title}`, '');
  for (const item of items) {
    lines.push(`### ${item.id} · ${item.title}`, '');
    lines.push(`- **判定条件（是/否）**：${item.check}`);
    lines.push(`- **检查方法**：${item.method}`);
    lines.push(`- **参考实现/预期证据**：${item.reference}`);
    lines.push(`- **门禁**：${item.mustPass ? '是（mustPass=true）' : '否（仅记录证据）'}`);
    lines.push('');
  }
}

writeFileSync(target, `${lines.join('\n').replace(/\n+$/, '')}\n`, 'utf8');
console.log(`wrote ${target.replace(`${root}\\`, '')} with ${rubric.items.length} items (${gates.length} gates)`);
