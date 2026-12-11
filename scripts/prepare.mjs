// Audio duration + SRT caption chunks + shot asset manifest + timeline plan.
// Run: npm run assets   (strict: npm run assets:strict -> missing shot hole exit 1)
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const strict = process.argv.includes('--strict');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const wr = (p, o) => fs.writeFileSync(path.join(root, p), JSON.stringify(o, null, 1));
const edit = rd('src/data/edit.json');
const shots = rd('src/data/shots.json');
const FPS = edit.fps;

const probe = (file) => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'});
  const d = parseFloat(r.stdout);
  if (!(d > 0)) throw new Error(`ffprobe failed for ${file}: ${r.stderr}`);
  return Math.round(d * 1000) / 1000;
};

// ---- 1. voices
const voices = {};
for (let v = 1; v <= 5; v++) {
  const f = path.join(root, `public/audio/voice_${v}.mp3`);
  if (!fs.existsSync(f)) throw new Error(`Missing ${f}`);
  voices[v] = {dur: probe(f)};
}

// ---- 2. captions (2-4 words, time spread by characters inside each SRT cue)
const ts = (h, m, s, ms) => (+h) * 3600 + (+m) * 60 + (+s) + (+ms) / 1000;
const parseSrt = (txt) => txt.replace(/^\uFEFF/, '').replace(/\r/g, '').split(/\n\s*\n/).map((b) => {
  const lines = b.trim().split('\n');
  const i = lines.findIndex((l) => l.includes('-->'));
  if (i < 0) return null;
  const m = lines[i].match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
  if (!m) return null;
  return {s: ts(m[1], m[2], m[3], m[4]), e: ts(m[5], m[6], m[7], m[8]), text: lines.slice(i + 1).join(' ')};
}).filter(Boolean);
const FILLER = /^হুঁ[,।.]*$/;
const chunkWords = (w) => {
  if (w.length <= 4) return [w];
  const out = [];
  for (let i = 0; i < w.length; i += 3) out.push(w.slice(i, i + 3));
  if (out.length > 1 && out[out.length - 1].length === 1) out[out.length - 2].push(...out.pop());
  return out;
};
const captions = {};
for (let v = 1; v <= 5; v++) {
  const cues = parseSrt(fs.readFileSync(path.join(root, `assets/srt/voice_${v}.srt`), 'utf8'));
  const list = [];
  cues.forEach((c, ci) => {
    const words = c.text.replace(/["“”‘’']/g, '').split(/\s+/).filter((x) => x && !FILLER.test(x));
    if (!words.length) return;
    const chunks = chunkWords(words).map((w) => w.join(' '));
    const weights = chunks.map((t) => [...t].length + 2);
    const total = weights.reduce((a, b) => a + b, 0);
    const nextStart = cues[ci + 1] ? cues[ci + 1].s : Infinity;
    const end = Math.min(c.e + 0.2, nextStart);
    let t = c.s;
    chunks.forEach((text, k) => {
      const dur = ((end - c.s) * weights[k]) / total;
      list.push({s: +t.toFixed(3), e: +(t + dur).toFixed(3), t: text});
      t += dur;
    });
  });
  captions[v] = list;
}
wr('src/generated/captions.json', captions);

// ---- 3. plan (frames for every composition)
const comps = edit.comps.map((c) => {
  let cursor = 0;
  const segments = c.segments.map((s, i) => {
    const from = s.from ?? 0;
    const to = Math.min(s.to ?? voices[s.voice].dur, voices[s.voice].dur);
    const gap = i === c.segments.length - 1 ? 0 : edit.gap;
    const frames = Math.round((to - from + gap) * FPS);
    const seg = {voice: s.voice, from, to, startFrame: cursor, frames};
    cursor += frames;
    return seg;
  });
  return {id: c.id, width: c.width, height: c.height, durationInFrames: cursor, segments};
});
wr('src/generated/plan.json', {fps: FPS, comps});

// ---- 4. manifest of shot assets in public/shots
const dir = path.join(root, 'public/shots');
const kinds = [['mp4', 'video'], ['mov', 'video'], ['webm', 'video'], ['png', 'image'], ['jpg', 'image'], ['jpeg', 'image'], ['webp', 'image']];
const manifestShots = {};
const missing = [];
let total = 0;
for (const v of Object.keys(shots)) {
  shots[v].forEach((_, i) => {
    total++;
    const id = `${v}_${String(i + 1).padStart(3, '0')}`;
    const hit = kinds.find(([ext]) => fs.existsSync(path.join(dir, `${id}.${ext}`)));
    if (!hit) return missing.push(id);
    const file = `shots/${id}.${hit[0]}`;
    manifestShots[id] = hit[1] === 'video' ? {file, kind: 'video', dur: probe(path.join(root, 'public', file))} : {file, kind: 'image', dur: 0};
  });
}
const music = fs.existsSync(path.join(root, 'public/music/bed.mp3'));
wr('src/generated/manifest.json', {shots: manifestShots, music});

console.log(`voices: ${Object.entries(voices).map(([k, v]) => `v${k}=${v.dur}s`).join(' ')}`);
for (const c of comps) console.log(`${c.id}: ${c.width}x${c.height}, ${c.durationInFrames} frames (${(c.durationInFrames / FPS).toFixed(1)}s)`);
console.log(`shots: ${total - missing.length}/${total} asset pawa gechhe, music bed: ${music ? 'ache' : 'nei'}`);
if (missing.length) {
  console.log(`MISSING (placeholder dekhabe): ${missing.slice(0, 12).join(', ')}${missing.length > 12 ? ` ... +${missing.length - 12}` : ''}`);
  if (strict) { console.error('STRICT mode: missing shot asset, render bondho.'); process.exit(1); }
}
