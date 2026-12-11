# Bangla Reels Kit — "শেষ বাসের টিকিট" (Long 1920x1080 + 3 Shorts 1080x1920, 60fps)

## Ki ki ache
- `Long` = Voice 1→5 (7:46), `Short1` = Voice_3, `Short2` = Voice_4 (59s theke) + Voice_5, `Short3` = Voice_1
- `SHOT_LIST.md` — 168 shot. `PROMPTS.md` — protita shot-er image prompt + image-to-video prompt (character sheet lock kora)

## Shot asset kothay rakhbe
`public/shots/` e, naam = shot id:
`v1_001.png` (ba .jpg/.webp) ba `v1_001.mp4` (clip thakle clip-i use hobe, 24fps hole-o thik ache)
- Shob image **1:1 square, 2048x2048**; mukh/subject beech-er 55%-er moddhe. 16:9 ar 9:16 duto-i square theke crop hoy.
- Asset na thakle ei shot-e "PLACEHOLDER" dekhabe (chupchap skip hoy na).
- Optional music: `public/music/bed.mp3` (voice-er -20 dB niche, auto loop + fade).

## Shot/timing bodlate
- Shot: `src/data/shots.json` (`[end-second, type, place, who, camera, transition, description]`, start = ager shot-er end)
- Kon video-te kon voice: `src/data/edit.json`
- Voice/SRT bodlale: `public/audio/voice_N.mp3`, `assets/srt/voice_N.srt`
- Prompt abar banate: `npm run prompts`

## PC-te
```
npm ci
npm run studio            # preview
npm run render:short1     # out/Short1_raw.mp4
node scripts/master.mjs out/Short1_raw.mp4 final/Short1.mp4   # -14.6 LUFS, TP -1 dBTP, AAC stereo
```
Long video PC-te: `npm run render:long`, tarpor master. (7:46 @60fps, onek shomoy lagbe.)

## GitHub Actions
1. Repo-te shob file upload (`.github` shoho). `package-lock.json` oboshshoi.
2. Actions > Render videos > Run workflow. **Final render-e `strict` tick dao** (missing shot thakle fail korbe).
3. Shorts 3-ta alada job, Long 5 part-e parallel render hoy, shesh-e jure master hoy.
4. Artifacts theke `Short1`, `Short2`, `Short3`, `Long` download koro.

## Jene rakho
- Lipsync AI clip-er upor nirbhor. Remotion mukh nore na.
- Caption: SRT cue-r bhetor okkhor-onupate 2–4 shobdo-e bhaga (word-level timing na).
- Loudness `master.mjs` e hoy (-14.6 LUFS integrated, true peak -1 dBTP, 0 dBFS na).
