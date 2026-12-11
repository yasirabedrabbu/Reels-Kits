// SHOT_LIST.md + PROMPTS.md (image prompt + image-to-video prompt) shot data theke generate hoy.
import fs from 'node:fs';
const rd = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url), 'utf8'));
const shots = rd('../src/data/shots.json');
const b = rd('../src/data/bible.json');
const mmss = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
let list = '# Shot list (voice-local time)\n\nFile naam: `public/shots/<id>.png|jpg|webp` (still) ba `<id>.mp4` (clip). Clip thakle clip-i use hobe.\n';
let pr = '# Prompts\n\n**Format:** shob image **1:1 square (2048x2048)**. Image-to-video: 1:1, 4-5 second, 24fps hole-o cholbe.\n\n## Locked character sheet\n';
for (const [k, v] of Object.entries(b.characters)) pr += `- **${k}** — ${v}\n`;
pr += `\n## Locked style\n${b.style}\n\n${b.composition}\n\n${b.negative}\n`;
for (const v of Object.keys(shots)) {
  list += `\n## Voice ${v.slice(1)}\n\n| ID | Shomoy | Shot | Place | Camera | Transition | Ki dekha jabe |\n|---|---|---|---|---|---|---|\n`;
  pr += `\n---\n# Voice ${v.slice(1)}\n`;
  let start = 0;
  shots[v].forEach(([end, type, place, who, cam, tr, desc], i) => {
    const id = `${v}_${String(i + 1).padStart(3, '0')}`;
    list += `| ${id} | ${mmss(start)}–${mmss(end)} | ${b.types[type].name} | ${place} | ${b.cams[cam].name} | ${b.trs[tr]} | ${desc} |\n`;
    const p = b.places[place];
    const chars = [...who].map((c) => b.characters[c]).join(' // ');
    pr += `\n### ${id}\n**Image:** ${b.style}. ${b.types[type].prompt}: ${desc}. Setting: ${p.desc}. Lighting: ${p.light}.${chars ? ` Characters: ${chars}.` : ''} ${b.composition} ${b.negative}\n\n**Animate:** Image-to-video, 5 seconds, ${b.cams[cam].anim}. ${b.types[type].motion}. Ambient motion: ${p.motion}. Keep the hand-inked outlines, crosshatch and colour palette perfectly stable, no morphing, no new objects, no text.\n`;
    start = end;
  });
}
fs.writeFileSync(new URL('../SHOT_LIST.md', import.meta.url), list);
fs.writeFileSync(new URL('../PROMPTS.md', import.meta.url), pr);
console.log('SHOT_LIST.md ar PROMPTS.md toiri hoyeche');
