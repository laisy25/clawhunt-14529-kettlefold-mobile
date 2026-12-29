// Rebuilds the original SVG inputs and mirrors the canonical task data into the
// reference application. Run from anywhere: `node scripts/sync-inputs.mjs`.
// The SVG files are authored here, in this repository, and nowhere else.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const iconTargets = [
  resolve(root, 'task', 'icons'),
  resolve(root, 'reference', 'src', 'assets', 'icons')
];
const artTargets = [
  resolve(root, 'task', 'art'),
  resolve(root, 'reference', 'src', 'assets', 'art')
];
const dataSource = resolve(root, 'task', 'data', 'recipes.json');
const dataTarget = resolve(root, 'reference', 'src', 'data', 'recipes.json');

const stroke = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';

const icons = {
  'arrow-left': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M15 5 8 12l7 7"/></svg>`,
  'arrow-right': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="m9 5 7 7-7 7"/></svg>`,
  battery: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><rect x="3" y="8" width="15" height="8" rx="2.2"/><path d="M20.4 10.8v2.4"/><rect x="5.2" y="10" width="9.2" height="4" rx="0.8" fill="currentColor" stroke="none"/></svg>`,
  bean: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><ellipse cx="12" cy="12" rx="6.2" ry="8.6" transform="rotate(35 12 12)"/><path d="M9.1 8c2.8 2 4.8 4.6 5.7 7.8"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="m5 12.6 4.2 4.2L19 6.8"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.2 2"/></svg>`,
  droplet: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M12 3.4c3.4 4.2 5.7 6.8 5.7 9.6a5.7 5.7 0 0 1-11.4 0c0-2.8 2.3-5.4 5.7-9.6Z"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M12 20.2S4.5 15.7 4.5 9.6A4.2 4.2 0 0 1 12 7.1a4.2 4.2 0 0 1 7.5 2.5c0 6.1-7.5 10.6-7.5 10.6Z"/></svg>`,
  'heart-filled': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 20.2S4.5 15.7 4.5 9.6A4.2 4.2 0 0 1 12 7.1a4.2 4.2 0 0 1 7.5 2.5c0 6.1-7.5 10.6-7.5 10.6Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M4.5 10.5 12 4l7.5 6.5"/><path d="M6.5 9.5V20h11V9.5"/><path d="M10 20v-5h4v5"/></svg>`,
  mark: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M8.2 10.2c0-1.9 1.5-2.4 1.5-4.2S8.2 3.5 8.2 1.8"/><path d="M12 11c0-1.9 1.5-2.4 1.5-4.2S12 4.3 12 2.6"/><path d="M15.8 10.2c0-1.9 1.5-2.4 1.5-4.2s-1.5-2.5-1.5-4.2"/><path d="M4.8 14.2h14.4"/><path d="M6.8 14.2c.7 4.2 2.6 6.2 5.2 6.2s4.5-2 5.2-6.2"/></svg>`,
  pause: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="7" y="5" width="3.2" height="14" rx="1.3" fill="currentColor"/><rect x="13.8" y="5" width="3.2" height="14" rx="1.3" fill="currentColor"/></svg>`,
  play: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M8.5 5.7v12.6L19 12 8.5 5.7Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  replay: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 4.2v5.2h-5.2"/></svg>`,
  reset: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4.2v5.2h5.2"/></svg>`,
  signal: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="3.6" y="14" width="2.5" height="6" rx="1" fill="currentColor"/><rect x="8.2" y="11" width="2.5" height="9" rx="1" fill="currentColor"/><rect x="12.8" y="8" width="2.5" height="12" rx="1" fill="currentColor"/><rect x="17.4" y="4.6" width="2.5" height="15.4" rx="1" fill="currentColor"/></svg>`,
  thermometer: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M14 13.4V5.2a2 2 0 1 0-4 0v8.2a4.4 4.4 0 1 0 4 0Z"/><path d="M12 9.2v6.2"/><circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none"/></svg>`,
  wifi: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${stroke}><path d="M4.4 10.5a10.6 10.6 0 0 1 15.2 0"/><path d="M7.4 13.5a6.4 6.4 0 0 1 9.2 0"/><path d="M10.2 16.5a2.4 2.4 0 0 1 3.6 0"/><circle cx="12" cy="19.2" r="0.8" fill="currentColor" stroke="none"/></svg>`
};

const art = {
  cup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 176"><circle cx="116" cy="60" r="42" fill="#DDA35B" fill-opacity=".22"/><circle cx="116" cy="60" r="27" fill="#DDA35B" fill-opacity=".16"/><path d="M36 92c0 28 15 45 44 45s44-17 44-45H36Z" fill="#F8EDDA" fill-opacity=".13" stroke="#F8EDDA" stroke-width="2.2"/><path d="M124 101c18 0 18 24 0 24" fill="none" stroke="#F8EDDA" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="80" cy="92" rx="44" ry="10" fill="#14332A" stroke="#F8EDDA" stroke-width="2.2"/><ellipse cx="80" cy="92" rx="34" ry="6" fill="#C66E44" fill-opacity=".86"/><path d="M56 70c0-8 6-10 6-18s-6-8-6-16" fill="none" stroke="#F8EDDA" stroke-width="2.2" stroke-linecap="round"/><path d="M78 66c0-9 6-11 6-19s-6-8-6-16" fill="none" stroke="#F8EDDA" stroke-width="2.2" stroke-linecap="round" opacity=".55"/><path d="M100 70c0-8 6-10 6-18s-6-8-6-16" fill="none" stroke="#F8EDDA" stroke-width="2.2" stroke-linecap="round" opacity=".35"/><path d="M38 143c28 9 56 9 84 0" fill="none" stroke="#F8EDDA" stroke-width="2.2" stroke-linecap="round" opacity=".35"/></svg>`,
  bag: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 154"><path d="M24 36h70v98c0 8-6 14-14 14H38c-8 0-14-6-14-14V36Z" fill="#1C4035"/><rect x="20" y="24" width="78" height="19" rx="5" fill="#2B5547"/><path d="M20 36h78" fill="none" stroke="#F8EDDA" stroke-opacity=".24" stroke-width="1"/><path d="M31 48h56" fill="none" stroke="#F8EDDA" stroke-opacity=".2" stroke-width="1"/><circle cx="59" cy="86" r="27" fill="#F8EDDA"/><circle cx="59" cy="86" r="20" fill="none" stroke="#1C4035" stroke-opacity=".5" stroke-width="1.1"/><path d="M51 91c0-2.7 2.2-3.4 2.2-6s-2.2-3.3-2.2-6" fill="none" stroke="#1C4035" stroke-width="1.5" stroke-linecap="round"/><path d="M59 91c0-2.7 2.2-3.4 2.2-6s-2.2-3.3-2.2-6" fill="none" stroke="#1C4035" stroke-width="1.5" stroke-linecap="round"/><path d="M67 91c0-2.7 2.2-3.4 2.2-6s-2.2-3.3-2.2-6" fill="none" stroke="#1C4035" stroke-width="1.5" stroke-linecap="round"/><path d="M40 127h38" fill="none" stroke="#F8EDDA" stroke-opacity=".42" stroke-width="1.1"/><path d="M40 132h22" fill="none" stroke="#F8EDDA" stroke-opacity=".26" stroke-width="1.1"/><path d="M96 65l14 6-14 6" fill="#C66E44" fill-opacity=".9"/><path d="M96 80l10 4-10 4" fill="#F8EDDA" fill-opacity=".32"/></svg>`,
  topo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 176" fill="none" stroke="currentColor" stroke-width="1"><path d="M-30 150C44 104 110 136 170 104s112-40 210-4"/><path d="M-26 164C50 122 112 154 172 124s112-42 204-12"/><path d="M-20 126C48 88 108 116 166 88s120-34 208-2"/><path d="M-8 108C52 80 104 100 160 74s128-26 204 4"/><path d="M8 88C64 68 108 84 158 60s134-20 202 8"/><path d="M18 68C68 54 112 66 158 46s136-14 200 12"/></svg>`
};

function writeMany(targets, files) {
  for (const target of targets) {
    mkdirSync(target, { recursive: true });
    for (const [name, contents] of Object.entries(files)) {
      writeFileSync(resolve(target, `${name}.svg`), `${contents}\n`, 'utf8');
    }
  }
}

writeMany(iconTargets, icons);
writeMany(artTargets, art);
mkdirSync(dirname(dataTarget), { recursive: true });
copyFileSync(dataSource, dataTarget);

console.log(`icons: ${Object.keys(icons).length} × ${iconTargets.length} locations`);
console.log(`art: ${Object.keys(art).length} × ${artTargets.length} locations`);
console.log('recipes.json copied into reference/src/data');
