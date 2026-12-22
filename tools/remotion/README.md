# Remotion + remocn workspace (covers and hook cards)

Added on 02/12 at the client's request (skills `remotion-*` and `remocn*` in `.claude/skills/`).
The films themselves stay in Lemo-Opuscar (`video/video-N/`, `window.render(t)`): this workspace makes **covers** and
**hook cards** around them, with Remotion and remocn components.

## Install

`sh tools/setup.sh` runs `npm install` here when `node_modules/` is missing (348 MB, not committed).
Renders use the preinstalled Chromium (`/opt/pw-browsers/chromium`, SwiftShader): no browser download.

## Cover of a film (`HookCard`)

```sh
. tools/env.sh && cd tools/remotion
node render-cover.mjs --video ../../video/video-41/output/video-41_v1.mp4 --at 4 \
  --hook "Haut ou bas ? Sois honnête, t'as dormi à quelle heure hier ?" --accent "dormi" \
  --out ../../video/video-41/output/video-41_v1_cover.jpg
```

- `--at` takes a clean frame of the film (no dialogue box, the hero visible); `--poster <jpg>` uses an image instead.
- `--accent` is **one** word of the hook, set in EB Garamond italic; the rest is Cinzel (style rule for hook text).
- `.jpg` out = the settled last frame (a still, a few seconds); `.mp4` out = the 5 s typed hook card (about 20 s).
- Text sits in the TikTok safe zone (y 210–1480, x 60–940). The hook is the client's line, never rewritten.

Use the still as the cover where a platform takes an image (YouTube thumbnail, Instagram cover), set by hand in each
app as before (`AGENTS.md` §8). The animated card is a test, not a pipeline step: a film already opens on its hook.

## remocn components

The official install is `npx shadcn@latest add @remocn/<name>` (skill `remocn-add`), but shadcn also calls
ui.shadcn.com, which this network blocks. `node remocn-add.mjs <name>` does the same from `https://remocn.dev/r/<name>.json`
(follows `registryDependencies`, writes to `src/components/remocn/` and `src/lib/remocn/`, lists missing npm packages).
Catalogue: https://remocn.dev/llms-components.txt (one docs page per component: append `.md`).

Installed: `cooling-type` (typewriter hook line that cools from hot to ink, one word in serif italic).
**Local change**: it loads the brand fonts from `public/fonts/` (`src/lib/brand-fonts.ts`) instead of Google Fonts,
so a render never depends on a font download.

## UGC edits (talking-head clips, 22/12)

`src/ugc/kit.tsx` (captions word by word, slides, app demo, memes, notifications, end card with the App Store badge),
`src/ugc/edits.tsx` (one definition per video: camera cuts, slides, stickers), `words.json` (word timings), `cuts.json`.

1. Cut the silences of the clip and make it 1080×1920 at 30 fps → `video/video-N/assets/footage.mp4` + `voice.m4a`;
   word timings with faster-whisper → `words.json` (correct the text by hand).
2. Add the video to `DEFS` in `edits.tsx`; check frames with `node ugc-render.mjs stills N outDir 0.5,2,…`.
3. Sound: `video/video-N/sound.json` (music, drop, effects), mixed by `tools/ugc_mix.py`.
4. `sh video/video-N/build.sh master && sh video/video-N/build.sh deliver K` (about 2.5 min for 22 s on 4 cores).

Slides that cover the picture need the backdrop colour (`Backdrop`): without it black shows for 3–5 frames on each cut.

## Second edit of the same clip ("tout changer", 22/12)

`src/ugc2/` (kit2.tsx, edits2.tsx, timeline.json) + `tools/ugc2/`. The speaker is cut out (`matte.py`, MODNet), relit and mirrored
frame by frame (`bake.py`: one light per video), then placed in a drawn set. The lines are re-ordered (`timeline.py`), the voice gets
another timbre with the same timing (`refs.py`, `vc.py`: synthetic reference voices only), `track.py` keeps a walking head centred.
`sh video/video-N/build_v2.sh master` rebuilds everything from `video/video-N/assets/`.

## Third batch, raw clips (video-160 to 166, 22/12)

`src/ugc3/` (kit3.tsx, edits3a.tsx, edits3b.tsx) + `tools/ugc3/`. The speaker keeps the real room and voice; type goes between the
room and the head, slides carry a pop-out card of the speaker, app screens are redrawn sharp, pictures are public domain (PD12M).

1. `timeline.py`: cut list (seconds of the clip) → voice, word times, `timeline.json`. Needs `UGC3_WORK/raw/<clip>.mp4` and `.words.json`
   (faster-whisper). Check the cut voice with a second transcription: AI clips swallow words ("Down WeLockIn", "Nike up").
2. `cut.sh`: picture of each phrase, 24 → 30 fps by motion interpolation. 3. `bake.py <id>`: grade, frames, MODNet cut-out, head positions;
   then `heads.py`. 4. `cues.py`: music drop and effects from the same word times → `video/video-N/sound.json`.
5. `rm -rf $UGC_BUNDLE; node ugc-render.mjs bundle x x`, then `tools/ugc3/stills.sh <id> out.jpg t1,t2,…` to look at any moment (1 s a frame).
Traps found on this batch: put the line height inside the `font` shorthand (`84px/1.1 X`): when only the size changes, React rewrites
`font` and a separate `lineHeight` (or font variation) is lost, so some words of a caption sit higher; this shows in the video render, not in
stills. No `LEMO_COLOR=bt709` in `mux.sh` for Remotion pictures: they are already limited range, blacks turn grey.
6. `sh video/video-N/build.sh master` then `deliver 1`. Frames live in `public/work/` (not committed): `build.sh frames` makes them again.

## Files

| Path | What |
|---|---|
| `src/Root.tsx`, `src/HookCard.tsx` | composition `HookCard`, 1080×1920, 30 fps, 150 frames |
| `src/lib/brand-fonts.ts`, `public/fonts/` | Cinzel, EB Garamond italic, Figtree (OFL, licences next to the files) |
| `src/components/remocn/`, `src/lib/remocn/` | remocn sources (MIT), copied by `remocn-add.mjs` |
| `public/samples/poster.jpg` | default background (video-41 poster) for `npx remotion studio` |
| `remotion.config.ts` | Chromium path, SwiftShader, the `@/` alias remocn needs |
| `out/`, `public/work/`, `node_modules/` | not committed |

## Licence

Remotion is free for individuals and for companies of **up to 3 people**; above that a Company licence is needed
(https://www.remotion.dev/license, skill `remotion-license`). WeLockIn is three founders (site FAQ), so it fits the
free licence today; it must be bought if the team grows past 3. remocn is MIT.
