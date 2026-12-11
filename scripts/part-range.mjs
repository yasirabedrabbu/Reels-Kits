// node scripts/part-range.mjs Long 3  -> "start-end" frame range of segment 3 (1-based)
import fs from 'node:fs';
const [,, id, n] = process.argv;
const plan = JSON.parse(fs.readFileSync(new URL('../src/generated/plan.json', import.meta.url), 'utf8'));
const c = plan.comps.find((x) => x.id === id);
const s = c?.segments[Number(n) - 1];
if (!s) { console.error('no such part'); process.exit(1); }
console.log(`${s.startFrame}-${s.startFrame + s.frames - 1}`);
