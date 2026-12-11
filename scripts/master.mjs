// Loudness master: node scripts/master.mjs in.mp4 out.mp4   (target -14.6 LUFS, true peak -1 dBTP, AAC stereo 48k)
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const [,, inp, outp] = process.argv;
if (!inp || !outp) { console.error('usage: node scripts/master.mjs in.mp4 out.mp4'); process.exit(1); }
fs.mkdirSync(path.dirname(outp), {recursive: true});
const I = -14.6, TP = -1, LRA = 11;
const p1 = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', inp, '-vn', '-af', `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:print_format=json`, '-f', 'null', '-'], {encoding: 'utf8'});
const m = p1.stderr.match(/\{[^{}]*"input_i"[^{}]*\}/s);
if (!m) { console.error(p1.stderr); process.exit(1); }
const j = JSON.parse(m[0]);
console.log('measured:', j.input_i, 'LUFS, TP', j.input_tp);
const af = `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
const p2 = spawnSync('ffmpeg', ['-hide_banner', '-y', '-i', inp, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-af', af, '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', outp], {stdio: 'inherit'});
process.exit(p2.status ?? 1);
