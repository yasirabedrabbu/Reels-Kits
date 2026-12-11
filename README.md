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

## Ki kothay bodlaben
| Ki | File |
|---|---|
| Shot, character action, mood, dialogue shomoy | src/shots.ts |
| Poshak ar rong | src/theme.ts |
| Hook, CTA, reel-er shomoy | src/videos.json |
| Caption-er banan | src/captions.json |
| Music ar sound effect | scripts/make_audio.py |
