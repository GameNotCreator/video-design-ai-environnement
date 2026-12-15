#!/usr/bin/env node
// Cover / hook card for a WeLockIn film, with Remotion + the remocn `cooling-type` component.
//
//   node render-cover.mjs --video ../../video/video-41/output/video-41_v1.mp4 --at 9.5 \
//        --hook "Haut ou bas ? T'as dormi à quelle heure ?" --accent "dormi" \
//        --out ../../video/video-41/output/video-41_v1_cover.jpg
//
// --video + --at   take a clean frame of the film (no burned-in text) as the background
// --poster <jpg>   or use an existing image instead
// --hook, --accent the hook line and ONE word of it set in serif italic
// --footer         small line under the hook (default "welock.in")
// --out            .jpg = still of the settled last frame; .mp4 = the 5 s typed hook card
// --frame          (.jpg) the frame to take, default 149; move it by 15 if the blinking caret shows
//
// Run `. tools/env.sh` first so ffmpeg 7+ is on PATH. Renders with /opt/pw-browsers/chromium (remotion.config.ts).
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const here = dirname(new URL(import.meta.url).pathname);
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => {
    if (a.startsWith("--")) acc.push([a.slice(2), all[i + 1] && !all[i + 1].startsWith("--") ? all[i + 1] : "1"]);
    return acc;
  }, []),
);
const need = (k) => {
  if (!args[k]) {
    console.error(`missing --${k} (see the header of render-cover.mjs)`);
    process.exit(2);
  }
  return args[k];
};

const hook = need("hook");
const accentWord = need("accent");
const out = resolve(need("out"));
if (/\s/.test(accentWord.trim())) {
  console.error("--accent must be one word of the hook (cooling-type sets one word in serif italic)");
  process.exit(2);
}

mkdirSync(resolve(here, "public/work"), { recursive: true });
const bg = resolve(here, "public/work/cover-bg.jpg");
if (args.video) {
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(args.at ?? 8), "-i", resolve(args.video), "-frames:v", "1", "-q:v", "2", bg]);
} else {
  copyFileSync(resolve(need("poster")), bg);
}

const props = JSON.stringify({ poster: "work/cover-bg.jpg", hook, accentWord, footer: args.footer ?? "welock.in" });
mkdirSync(dirname(out), { recursive: true });
const common = ["--props", props, "--log", "error"];
if (out.endsWith(".mp4")) {
  execFileSync("npx", ["remotion", "render", "src/index.ts", "HookCard", out, "--codec", "h264", ...common], { cwd: here, stdio: "inherit" });
} else {
  execFileSync("npx", ["remotion", "still", "src/index.ts", "HookCard", out, "--frame", String(args.frame ?? 149), "--jpeg-quality", "92", ...common], { cwd: here, stdio: "inherit" });
}
console.log(`cover: ${out}`);
