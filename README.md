# শেষ বাসের টিকিট — 1 long (16:9) + 3 reel (9:16), 1080p 60fps

## GitHub-e render
1. ZIP extract korun.
2. GitHub-e notun repository banan.
3. "uploading an existing file" link-e click kore extract kora folder-er BHITORER shob file/folder drag korun, tarpor Commit.
4. Repo-te `.github/workflows/render.yml` ache kina dekhun. Na thakle: Add file > Create new file >
   nam likhun `.github/workflows/render.yml` > `render.yml.copy.txt`-er puro lekha paste > Commit.
5. Actions tab > Render videos > Run workflow. **Dropdown theke bachun**: `all` (shob kichu) / `part-5` / `part-4` / `reel-1` / `reel-2` / `reel-3` / `long` / `thumbnails` — shudhu oi video (ba thumbnail) render hobe.
6. Shob job sobuj hole niche Artifacts theke **`final-videos-WITH-AUDIO`** download korun (eta-te sound soho final video thake). `picture-only-*` artifact gulo shudhu mute picture — tate kokhono sound thake na.

## PC-te preview (optional)
    npm ci
    pip install numpy      # ffmpeg-o lagbe
    npm run audio
    npm run studio

## Part 4: "রাফির গল্প | পর্ব ৪" (9:16, 1080x1920, 60fps, 36.68s)
- Alada composition: `part-4` (age-r `long`, `reel-1..3`-e kono bodol nei).
- GitHub Actions-e render korle `final-videos-WITH-AUDIO` artifact-e `part-4.mp4`-o pabe.
- PC-te alada preview/render:
      npm run audio:part4     # -> public/mix/part-4.wav
      npx remotion studio src/index.ts
- Shudhu Part 4 render (PC-te):
      npx remotion render src/index.ts part-4 out/part-4.mp4 --codec=h264 --crf=18
- Caption/word timing bodlate: `scripts/build_captions_part4.py` edit kore `python scripts/build_captions_part4.py` chalun
  (eta `src/part4/captions.json` + `src/part4/envelope.json` notun kore banay).

| Ki | File |
|---|---|
| Part 4-er scene-gulo (Hook, Note, Flashback, Oath, Outro) | src/part4/ |
| Part 4-er caption timing | scripts/build_captions_part4.py -> src/part4/captions.json |
| Part 4-er music/SFX/voice mix | scripts/make_audio_part4.py -> public/mix/part-4.wav |
| Part 4-er voice | public/Voice For Part 4.mp3 |

## Part 5: "রাফির গল্প | পর্ব ৫: প্রথম বাস" (9:16, 1080x1920, 60fps, 50.05s)
- Alada composition: `part-5` (age-r `long`, `reel-1..3`, `part-4`-e kono bodol nei).
- Golpo: ভোরের বাস স্ট্যান্ড -> বাস ছেড়ে চলে যায়, রাফি হেঁটেই যায় (বুকে মায়ের টিকিট) -> ইমরানের খবর: প্রেসে ইন্টারভিউ -> দুজনে দৌড় -> INTERVIEW রুমের দরজা -> "চলবে... পর্ব ৬: ইন্টারভিউ"।
- GitHub Actions-e render korle `final-videos-WITH-AUDIO` artifact-e `part-5.mp4` (audio soho) pabe.
- PC-te alada preview/render:
      npm run audio:part5:captions   # -> src/part5/captions.json + envelope.json
      npm run audio:part5            # -> public/mix/part-5.wav
      npx remotion studio src/index.ts
      npx remotion render src/index.ts part-5 out/part-5.mp4 --codec=h264 --crf=18

| Ki | File |
|---|---|
| Part 5-er scene-gulo (Hook, Stand, News, Outro) | src/part5/ |
| Part 5-er caption timing + gold word | scripts/build_captions_part5.py -> src/part5/captions.json |
| Part 5-er music/SFX/voice mix | scripts/make_audio_part5.py -> public/mix/part-5.wav |
| Part 5-er voice | public/Voice for Part 5.mp3 (+ .srt) |

## Thumbnail (GitHub Actions theke)
- Workflow-e alada `thumbnails` job ache; sesh hole `thumbnails` artifact-e `thumb-part-4.png` ar `thumb-part-5.png` pabe.
- Composition: `thumb-4`, `thumb-5` (1 frame, 1080x1920). Design edit korte: `src/part5/Thumbs.tsx`।
- Nije banate: `npx remotion still src/index.ts thumb-5 out/thumb-part-5.png`

## Ki kothay bodlaben
| Ki | File |
|---|---|
| Shot, character action, mood, dialogue shomoy | src/shots.ts |
| Poshak ar rong | src/theme.ts |
| Hook, CTA, reel-er shomoy | src/videos.json |
| Caption-er banan | src/captions.json |
| Music ar sound effect | scripts/make_audio.py |
