# I Am Sorry 🥺💗 (`sorry2`)

**Live URL:** https://sorry2-rho.vercel.app/  
**GitHub Repository:** https://github.com/Akshaj-Kumar/sorry2

An animated, interactive "I Am Sorry" scrapbook & pleading-cards apology website crafted with React, Tailwind CSS, Framer Motion, canvas-confetti, and synthesized Web Audio music & sound effects.

## Features
- Pastel cream & yellow vertical striped wallpaper with tiny scattered stars
- Scrapbook letter spread with circular memories sticker, *"To my Fav Person"* script, waving tabby cat, and taped pink paper typewriter apology letter
- 12-stage interactive pink taped card sequence (*"I Am Sorry"*, *"Pleaseeeeee"*, *"Are you sure?"*, *"Flowers for you"*, *"Okay Cake too..."*, *"Momos?"*, *"Okay I'm leaving now, don't miss me"*, *"Pleaseeeeeeeeee..."*, *"Wanna fight?"*, *"No, I can't fight you"*, *"Please, I won't do it again"*, and the runaway-No *"You can't click \"No\" now, try clicking if you want"*)
- Playful dodging `"No"` button on Stage 12 that escapes cursor/touch attempts
- Final *"Yayyyy!! Thank you for forgiving"* celebration card with the *"you are amazing"* doodle sign and pastel confetti
- Top-center music toggle with gentle synthesized Web Audio music-box melody and cute UI sound effects

## Scrapbook memories

1. Put the 7 photos in `public/memories/` using `photo-01.jpg` through `photo-07.jpg`.
2. Optional videos use `video-01.mp4`, `video-02.mp4`, `video-03.mp4`, etc. Add matching poster frames such as `video-01-poster.jpg`.
3. An optional finale can use `public/memories/finale.mp4` with `public/memories/finale-poster.jpg`. It is hidden automatically when absent.
4. Edit captions, back-of-card notes, alt text, and video slots in `src/data/memories.js`.
5. Keep media out of Git until optimized: photos should be WebP/JPEG, max 1600px on the long side, roughly 200–400 KB each.

Example photo conversion:
```bash
convert input.jpg -resize '1600x1600>' -quality 82 public/memories/photo-01.jpg
```

Example video conversion and poster frame:
```bash
ffmpeg -i input.mov -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 96k -movflags +faststart public/memories/video-01.mp4
ffmpeg -i public/memories/video-01.mp4 -ss 00:00:01 -vframes 1 public/memories/video-01-poster.jpg
```

Prefer 720p clips of 5–15 seconds and less than about 3 MB each. Files larger than 10 MB should use a hosted embed or external URL instead. Deploy normally with `npm run build`; Vercel serves files from `public/` automatically.

## Run Locally
```bash
npm install
npm run dev
```
