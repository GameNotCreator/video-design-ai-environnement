// UGC edits: stills (contact sheet frames) or full picture render, without audio (mix.py adds it).
//   node ugc-render.mjs stills <id> <outDir> 0.5,2.1,…      (frames at scale 1/2)
//   node ugc-render.mjs video  <id> <out.mp4> [concurrency]   (UGC_RANGE=408-470: only these frames, both included)
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
const [mode, id, out, arg] = process.argv.slice(2);
const root = path.dirname(new URL(import.meta.url).pathname);
const alias = (c) => ({ ...c, resolve: { ...c.resolve, alias: { ...(c.resolve?.alias ?? {}), "@": path.join(root, "src") } } });
const serveUrl = process.env.UGC_BUNDLE && fs.existsSync(path.join(process.env.UGC_BUNDLE, "index.html")) ? process.env.UGC_BUNDLE : await bundle({ entryPoint: path.join(root, "src/index.ts"), webpackOverride: alias, outDir: process.env.UGC_BUNDLE, symlinkPublicDir: true });
if (mode === "bundle") process.exit(0); // remove UGC_BUNDLE first to rebuild
const browserExecutable = process.env.REMOTION_CHROME ?? "/opt/pw-browsers/chromium";
const chromiumOptions = { gl: "swiftshader" };
const [pid, plang] = id.split("-"); // "155" or, for a dubbed edit, "155-fr"
const inputProps = { id: pid, ...(plang ? { lang: plang } : {}), ...(process.env.UGC_BADGE ? { badge: process.env.UGC_BADGE } : {}), ...(process.env.UGC_FOOTAGE ? { footage: `${pid}_${process.env.UGC_FOOTAGE}` } : {}) };
const composition = await selectComposition({ serveUrl, id: `${process.env.UGC_COMP ?? "ugc"}-${id}`, inputProps, browserExecutable, chromiumOptions });
if (mode === "stills") {
  fs.mkdirSync(out, { recursive: true });
  const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
  for (const t of arg.split(",").map(Number)) await renderStill({ serveUrl, composition, inputProps, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 30)), output: path.join(out, `${t.toFixed(2).padStart(6, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 88, scale: Number(process.env.UGC_SCALE ?? 0.4), puppeteerInstance });
  await puppeteerInstance.close({ silent: true });
} else {
  const t0 = Date.now();
  await renderMedia({ serveUrl, composition, inputProps, codec: "h264", muted: true, ...(process.env.UGC_RANGE ? { frameRange: process.env.UGC_RANGE.split("-").map(Number) } : {}), crf: 15, x264Preset: "veryfast", imageFormat: "jpeg", jpegQuality: 94, colorSpace: "bt709", outputLocation: out, concurrency: Number(arg ?? 3), browserExecutable, chromiumOptions });
  console.log(`${id}: ${composition.durationInFrames} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s → ${out}`);
}
process.exit(0);
