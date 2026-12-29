#!/usr/bin/env node
// Diaporama vertical (TikTok, Instagram) : un JSON -> des JPEG prêts à publier + une planche. Le script refuse un texte qui déborde ou trop petit.
// usage : node diaporama.cjs diapo.json dossier/      (Playwright + Chromium)      modèle : assets/diapo.exemple.json
const fs = require('fs'), path = require('path');
let chromium; for (const m of ['playwright', 'playwright-core', '@playwright/test']) try { chromium = require(m).chromium; break; } catch { }
const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('usage : node diaporama.cjs diapo.json dossier/'); process.exit(2); }
if (!chromium) { console.error('✗ Playwright absent : npm i -g playwright && npx playwright install chromium'); process.exit(2); }
const J = JSON.parse(fs.readFileSync(src, 'utf8')), base = path.dirname(path.resolve(src)), err = [];
if (!/^[\w-]+$/.test(J.id || '') || !/^v\d+$/.test(J.version || '')) { console.error('✗ id (lettres, chiffres, tirets) et version (v1, v2…) obligatoires : une version publiée ne se remplace jamais'); process.exit(1); }
const [W, H] = J.format || [1080, 1350], t = { fond: '#15120f', texte: '#fffaf2', accent: '#ffb35c', police: 'Georgia, serif', ...J.theme };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = f => { if (!f) return ''; const p = path.resolve(base, f); if (!fs.existsSync(p)) { err.push(`image introuvable : ${f}`); return ''; } return `data:image/${path.extname(p).slice(1).replace('jpg', 'jpeg')};base64,${fs.readFileSync(p).toString('base64')}`; };
const css = `*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;background:${t.fond};color:${t.texte};font-family:${t.police};overflow:hidden;position:relative}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.voile{position:absolute;inset:0;background:linear-gradient(transparent 25%,${t.fond}cc 62%,${t.fond} 92%)}
.z{position:absolute;left:72px;right:140px;display:flex;flex-direction:column}.couv{top:120px;bottom:170px;justify-content:flex-end;gap:6px}.couv b{font-size:118px;line-height:1.04;letter-spacing:-.02em;white-space:nowrap;width:max-content;max-width:none}
.liste{top:96px;bottom:150px;justify-content:space-between}.liste h2{font-size:82px;line-height:1.05;letter-spacing:-.02em}.et{display:grid;grid-template-columns:104px 1fr;border-top:3px solid ${t.texte}33;padding-top:30px}.et i{font-style:normal;font-size:64px;color:${t.accent};font-weight:700;line-height:1}.et b{font-size:56px;line-height:1.1}.et p{font-size:44px;line-height:1.28;margin-top:12px;opacity:.9}
.fin{top:0;bottom:0;left:90px;right:90px;align-items:center;justify-content:center;text-align:center;gap:34px}.fin img{width:250px;height:250px;object-fit:contain}.fin h2{font-size:96px;line-height:1.05}.fin p{font-size:52px;line-height:1.25;opacity:.9}.fin span{font-size:54px;font-weight:700;background:${t.texte};color:${t.fond};padding:24px 60px;margin-top:26px}`;
const page = s => s.type === 'couverture' ? (s.photo ? `<img class="ph" src="${img(s.photo)}">` : '') + `<div class="voile"></div><div class="z couv">${s.lignes.map(l => `<b data-t>${esc(l)}</b>`).join('')}</div>`
  : s.type === 'etapes' ? `<div class="z liste"><h2 data-t>${esc(s.titre)}</h2>${s.etapes.map(([a, b], i) => `<div class="et"><i>${i + 1}</i><div><b data-t>${esc(a)}</b><p data-t>${esc(b)}</p></div></div>`).join('')}</div>`
    : `<div class="z fin">${s.logo ? `<img src="${img(s.logo)}">` : ''}<h2 data-t>${esc(s.titre)}</h2><p data-t>${esc(s.sous || '')}</p>${s.action ? `<span data-t>${esc(s.action)}</span>` : ''}</div>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } }); fs.mkdirSync(out, { recursive: true }); const shots = [];
  if (J.slides[0]?.type !== 'couverture') err.push('la première diapo doit être une couverture');
  for (const [i, s] of J.slides.entries()) {
    if (!['couverture', 'etapes', 'fin'].includes(s.type)) { err.push(`diapo ${i + 1} : type inconnu « ${s.type} »`); continue; }
    await p.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${page(s)}`); await p.evaluate(() => document.fonts.ready);
    const pb = await p.evaluate(([W, H]) => {   // la couverture se resserre pour tenir ; ailleurs un débordement est une erreur
      const c = [...document.querySelectorAll('.couv b')], place = W - 72 - 140; if (c.length) { const k = Math.min(1, place / Math.max(...c.map(e => e.getBoundingClientRect().width))); c.forEach(e => { e.style.fontSize = Math.floor(118 * k) + 'px'; }); }
      const z = document.querySelector('.z').getBoundingClientRect(), o = [];
      for (const e of document.querySelectorAll('[data-t]')) { const r = e.getBoundingClientRect(), f = parseFloat(getComputedStyle(e).fontSize); if (!e.textContent) continue; if (r.right > z.right + 2 || r.bottom > z.bottom + 2 || r.top < z.top - 2) o.push(`« ${e.textContent.slice(0, 40)} » déborde`); if (f < (e.closest('.couv') ? 76 : 40)) o.push(`« ${e.textContent.slice(0, 40)} » trop petit (${f}px) : raccourcir la ligne`); }
      return o;
    }, [W, H]);
    pb.forEach(x => err.push(`diapo ${i + 1} : ${x}`)); const f = path.join(out, `${J.id}_${J.version}_${i + 1}.jpg`);
    shots.push((await p.screenshot({ path: f, type: 'jpeg', quality: 92 })).toString('base64'));
  }
  await p.setViewportSize({ width: 420 * shots.length, height: Math.round(420 * H / W) }); await p.setContent(`<body style="margin:0;display:flex">${shots.map(s => `<img width="420" src="data:image/jpeg;base64,${s}">`).join('')}`); await p.screenshot({ path: path.join(out, `${J.id}_${J.version}_planche.jpg`), type: 'jpeg', quality: 85 });
  await b.close(); err.forEach(e => console.error('✗ ' + e)); console.log(`${shots.length} diapos ${W}x${H} dans ${out} : ${err.length ? err.length + ' erreur(s)' : 'PASS'}`); process.exit(err.length ? 1 : 0);
})();
