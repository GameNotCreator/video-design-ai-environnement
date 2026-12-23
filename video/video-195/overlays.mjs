// Titles, subtitles, Screen Time card and end card → out/ov/*.png (transparent, 1080×1920). node overlays.mjs [only]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), E = JSON.parse(fs.readFileSync(path.join(HERE, 'edit.json')));
const O = path.join(HERE, 'out/ov'); fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O, { recursive: true });
const jobs = [['none', null, 'blank.png'], ...Object.entries(E.titles).map(([k, s]) => ['title', s, `title_${k}.png`]), ...E.subs.map((s, i) => ['sub', s.text, `sub${String(i).padStart(2, '0')}.png`])];
const nc = E.card[1] - E.card[0], ne = E.end[1] - E.end[0], f3 = i => String(i).padStart(3, '0');
for (let i = 0; i < nc; i++) jobs.push(['card', i / (nc - 1), `card${f3(i)}.png`]);
for (let i = 0; i < Math.min(ne, 20); i++) jobs.push(['end', i / E.fps, `end${f3(i)}.png`]);   // still after 0.6 s: the last PNG is held
const b = await chromium.launch(), W = 3;
await Promise.all([...Array(W).keys()].map(async w => {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(HERE, 'overlays.html')); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.all([...document.fonts].map(f => f.load())));
  for (let i = w; i < jobs.length; i += W) { const [id, a, f] = jobs[i]; await p.evaluate(([id, a]) => window.show(id, a), [id, a]); await p.screenshot({ path: path.join(O, f), omitBackground: true }); }
}));
await b.close(); console.log('overlays:', jobs.length);
