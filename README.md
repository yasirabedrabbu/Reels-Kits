# শেষ বাসের টিকিট — long (16:9) + reel-1..5 (9:16), 1080p 60fps

## GitHub-e render
1. ZIP extract korun.
2. GitHub-e notun repository banan.
3. "uploading an existing file" link-e click kore extract kora folder-er BHITORER shob file/folder drag korun, tarpor Commit.
4. Repo-te `.github/workflows/render.yml` ache kina dekhun. Na thakle: Add file > Create new file >
   nam likhun `.github/workflows/render.yml` > `render.yml.copy.txt`-er puro lekha paste > Commit.
5. Actions tab > Render videos > Run workflow. **Dropdown theke bachun**: `all` (shob kichu) / `reel-5` / `reel-4` / `reel-1` / `reel-2` / `reel-3` / `long` / `thumbnails` — shudhu oi video (ba thumbnail) render hobe.
6. Shob job sobuj hole niche Artifacts theke **`final-videos-WITH-AUDIO`** download korun (eta-te sound soho final video thake). `picture-only-*` artifact gulo shudhu mute picture — tate kokhono sound thake na.

## PC-te preview (optional)
    npm ci
    pip install numpy      # ffmpeg-o lagbe
    npm run audio
    npm run studio

## Reel 4: "রাফির গল্প | পর্ব ৪" (9:16, 1080x1920, 60fps, 36.68s)
- Alada composition: `reel-4` (age-r `long`, `reel-1..3`-e kono bodol nei).
- GitHub Actions-e render korle `final-videos-WITH-AUDIO` artifact-e `reel-4.mp4`-o pabe.
- PC-te alada preview/render:
      npm run audio:reel4     # -> public/mix/reel-4.wav
      npx remotion studio src/index.ts
- Shudhu Reel 4 render (PC-te):
      npx remotion render src/index.ts reel-4 out/reel-4.mp4 --codec=h264 --crf=18
- Caption/word timing bodlate: `scripts/build_captions_reel4.py` edit kore `npm run audio:reel4:captions` chalun
  (eta `src/reel-4/captions.json` + `src/reel-4/envelope.json` notun kore banay).

| Ki | File |
|---|---|
| Reel 4-er scene-gulo (Hook, Note, Flashback, Oath, Outro) | src/reel-4/ |
| Reel 4-er caption timing | scripts/build_captions_reel4.py -> src/reel-4/captions.json |
| Reel 4-er music/SFX/voice mix | scripts/make_audio_reel4.py -> public/mix/reel-4.wav |
| Reel 4-er voice | public/voice/reel-4.mp3 (+ .srt) |

## Reel 5: "রাফির গল্প | পর্ব ৫: প্রথম বাস" (9:16, 1080x1920, 60fps, 50.05s)
- Alada composition: `reel-5` (age-r `long`, `reel-1..3`, `reel-4`-e kono bodol nei).
- Golpo: ভোরের বাস স্ট্যান্ড -> বাস ছেড়ে চলে যায়, রাফি হেঁটেই যায় (বুকে মায়ের টিকিট) -> ইমরানের খবর: প্রেসে ইন্টারভিউ -> দুজনে দৌড় -> INTERVIEW রুমের দরজা -> "চলবে... পর্ব ৬: ইন্টারভিউ"।
- GitHub Actions-e render korle `final-videos-WITH-AUDIO` artifact-e `reel-5.mp4` (audio soho) pabe.
- PC-te alada preview/render:
      npm run audio:reel5:captions   # -> src/reel-5/captions.json + envelope.json
      npm run audio:reel5            # -> public/mix/reel-5.wav
      npx remotion studio src/index.ts
      npx remotion render src/index.ts reel-5 out/reel-5.mp4 --codec=h264 --crf=18

| Ki | File |
|---|---|
| Reel 5-er scene-gulo (Hook, Stand, News, Outro) | src/reel-5/ |
| Reel 5-er caption timing + gold word | scripts/build_captions_reel5.py -> src/reel-5/captions.json |
| Reel 5-er music/SFX/voice mix | scripts/make_audio_reel5.py -> public/mix/reel-5.wav |
| Reel 5-er voice | public/voice/reel-5.mp3 (+ .srt) |

## Thumbnail (GitHub Actions theke)
- Workflow-e alada `thumbnails` job ache; sesh hole `thumbnails` artifact-e `thumb-reel-4.png` ar `thumb-reel-5.png` pabe.
- Composition: `thumb-4`, `thumb-5` (1 frame, 1080x1920). Design edit korte: `src/reel-5/Thumbs.tsx`।
- Nije banate: `npx remotion still src/index.ts thumb-5 out/thumb-reel-5.png`

## Ki kothay bodlaben
| Ki | File |
|---|---|
| Shot, character action, mood, dialogue shomoy | src/shots.ts |
| Poshak ar rong | src/theme.ts |
| Hook, CTA, reel-er shomoy | src/videos.json |
| Caption-er banan | src/captions.json |
| Music ar sound effect | scripts/make_audio.py |
