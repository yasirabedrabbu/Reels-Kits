# শেষ বাসের টিকিট — 1 long (16:9) + 3 reel (9:16), 1080p 60fps

## GitHub-e render
1. ZIP extract korun.
2. GitHub-e notun repository banan.
3. "uploading an existing file" link-e click kore extract kora folder-er BHITORER shob file/folder drag korun, tarpor Commit.
4. Repo-te `.github/workflows/render.yml` ache kina dekhun. Na thakle: Add file > Create new file >
   nam likhun `.github/workflows/render.yml` > `render.yml.copy.txt`-er puro lekha paste > Commit.
5. Actions tab > Render videos > Run workflow.
6. Shob job sobuj hole niche Artifacts theke `final-videos` download korun.

## PC-te preview (optional)
    npm ci
    pip install numpy      # ffmpeg-o lagbe
    npm run audio
    npm run studio

## Part 4: "রাফির গল্প | পর্ব ৪" (9:16, 1080x1920, 60fps, 36.68s)
- Alada composition: `part-4` (age-r `long`, `reel-1..3`-e kono bodol nei).
- GitHub Actions-e render korle `final-videos` artifact-e `part-4.mp4`-o pabe.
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

## Ki kothay bodlaben
| Ki | File |
|---|---|
| Shot, character action, mood, dialogue shomoy | src/shots.ts |
| Poshak ar rong | src/theme.ts |
| Hook, CTA, reel-er shomoy | src/videos.json |
| Caption-er banan | src/captions.json |
| Music ar sound effect | scripts/make_audio.py |
