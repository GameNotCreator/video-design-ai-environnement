// v3, v4 (Meta ads): same layers as overlays.mjs, moved inside Meta's safe zone (y 269-1248) → out/ov_ad/*.png
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), E = JSON.parse(fs.readFileSync(path.join(HERE, 'edit_ad.json')));
const O = path.join(HERE, 'out/ov_ad'); fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O, { recursive: true });
const f2 = i => String(i).padStart(2, '0'), f3 = i => String(i).padStart(3, '0'), nc = E.card[1] - E.card[0];
const jobs = [...Object.entries(E.titles).map(([k, s]) => ['title', s, `title_${k}.png`]), ...E.subs.map((s, i) => ['sub', s.text, `sub${f2(i)}.png`])];
for (let i = 0; i < nc; i++) jobs.push(['card', i / (nc - 1), `card${f3(i)}.png`]);
for (let i = 0; i < 20; i++) jobs.push(['end', i / E.fps, `end${f3(i)}.png`]);
const CSS = `#title span{top:${E.layout.title}px!important;font-size:86px!important}#sub span{top:${E.layout.sub}px!important}
#card .c{top:${E.layout.card}px!important}`;
const b = await chromium.launch(), W = 3;
await Promise.all([...Array(W).keys()].map(async w => {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(HERE, 'overlays.html')); await p.addStyleTag({ content: CSS });
  await p.evaluate(() => { document.querySelector('#card .h i').textContent = 'Last 7 days, example'; });
  await p.evaluate(() => Promise.all([...document.fonts].map(f => f.load()))); await p.evaluate(() => document.fonts.ready);
  for (let i = w; i < jobs.length; i += W) { const [id, a, f] = jobs[i];
    await p.evaluate(([id, a, k]) => { window.show(id, a); if (id === 'card') document.querySelector('#card .c').style.transform = `scale(${k * (1 + .035 * a)})`; }, [id, a, E.layout.scale]);
    await p.screenshot({ path: path.join(O, f), omitBackground: true }); }
}));
await b.close(); console.log('overlays:', jobs.length);
