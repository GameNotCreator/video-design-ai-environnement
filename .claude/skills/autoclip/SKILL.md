---
name: autoclip
description: Cut a long or third-party video into 9:16 clips with AutoClip (github.com/zhouxiaoka/autoclip) in zero-API-key mode (local transcription, the agent writes the clip plan, local render), and download reels or videos with yt-dlp (GitHub build). Use when the client sends a long video, podcast or interview to turn into TikToks, asks to keep a reel's original footage and trim it, or when a reel or video has to be downloaded.
---

# AutoClip + yt-dlp in this studio

Full procedure, plan format, network limits and rules: `docs/autoclip.md`. In short:

1. Download (Instagram works from the cloud VM; YouTube is blocked there):
   `. tools/env.sh && yt-dlp -o "<dir>/ref.%(ext)s" "<link>"`
2. Transcribe locally: `sh tools/autoclip.sh ingest /abs/path/ref.mp4 --name video-N` → `project_id`, timed transcript.
3. Read the transcript, choose the passages, write `plan.json` (`clips[].scenes[{start, end}]`, `hook` empty when the
   source already has its own titles).
4. Render: `sh tools/autoclip.sh render <project_id> --plan plan.json --platform tiktok --no-subtitles`
   (`--portrait-layout crop` follows the face in a 16:9 source).
5. Always finish with the studio's own tail (phone locks, 59:59, end card with « Download now » and the App Store badge),
   our subtitles if the source has none, our description (AGENTS.md §7–8). Never AutoClip's `publish`, `run` or `produce`.
6. Check the first and last frames of the source: a card that names the person must never be shown.
