// video-82: what his PC screen shows (the same drawing on the 3D monitor and in the close ups): the course notes
// (chapter 5), the notes with a green tick, the video site (a grid of thumbnails), a video playing, the WeLockIn lock
// ("Verrouillé") and the screen off. Generic UI, no real site or app; no saturated red (the red is his).
const P = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
function tick(g, x, y, s, k = 1) {
  g.fillStyle = '#2e8a5a'; g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill();
  if (k <= 0) return; g.strokeStyle = '#f4f2ea'; g.lineWidth = s * .28; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  const a = [x - s * .45, y], b = [x - s * .1, y + s * .38], c = [x + s * .5, y - s * .35], k1 = Math.min(1, k * 2), k2 = Math.max(0, k * 2 - 1);
  g.moveTo(...a); g.lineTo(a[0] + (b[0] - a[0]) * k1, a[1] + (b[1] - a[1]) * k1); if (k2 > 0) g.lineTo(b[0] + (c[0] - b[0]) * k2, b[1] + (c[1] - b[1]) * k2); g.stroke();
}
export function notes(g, W, H, en, done = 0) {
  P(g, 0, 0, W, H, '#e9ebf1'); P(g, 0, 0, W, H * .09, '#c9cdd8');
  for (const [i, c] of [[0, '#9aa0ae'], [1, '#9aa0ae'], [2, '#9aa0ae']]) { g.fillStyle = c; g.beginPath(); g.arc(W * (.03 + i * .03), H * .045, H * .018, 0, 7); g.fill(); }
  g.fillStyle = '#1e2433'; g.font = `700 ${Math.round(H * .11)}px Figtree`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.fillText(en ? 'Chapter 5' : 'Chapitre 5', W * .07, H * .25);
  for (let i = 0; i < 6; i++) P(g, W * .07, H * (.34 + i * .085), W * (i % 3 === 2 ? .38 : .52), H * .03, '#8a90a0');
  // a figure: axes and a curve
  g.strokeStyle = '#5a6478'; g.lineWidth = Math.max(1, H * .012); g.beginPath(); g.moveTo(W * .68, H * .36); g.lineTo(W * .68, H * .8); g.lineTo(W * .93, H * .8); g.stroke();
  g.strokeStyle = '#3a6ab0'; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, x = W * (.68 + .25 * u), y = H * (.78 - .38 * u * u); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  if (done > 0) tick(g, W * .88, H * .2, H * .1, done);
}
export function grid(g, W, H, t) {
  P(g, 0, 0, W, H, '#15171f'); P(g, 0, 0, W, H * .12, '#20232e');
  g.fillStyle = '#343846'; g.beginPath(); g.roundRect(W * .28, H * .025, W * .44, H * .07, H * .035); g.fill();
  const cols = [['#2c5a9a', '#7fb0e6'], ['#c4a040', '#f0d88a'], ['#5a3878', '#a888d0'], ['#266270', '#7ec0c8'], ['#4a8060', '#a8d8a0'], ['#9a6a3a', '#e0b080']];
  for (let i = 0; i < 6; i++) {
    const cx = i % 3, cy = Math.floor(i / 3), x = W * (.04 + cx * .32), y = H * (.17 + cy * .42), w = W * .28, h = H * .26, [a, b] = cols[(i + Math.floor(t * 1.5)) % 6];
    const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(x + w * .44, y + h * .32); g.lineTo(x + w * .44, y + h * .68); g.lineTo(x + w * .6, y + h * .5); g.closePath(); g.fill();
    P(g, x, y + h + H * .03, w * .9, H * .03, '#8a8fa0'); P(g, x, y + h + H * .075, w * .55, H * .025, '#5a5e6e');
  }
}
export function video(g, W, H, t) {
  const hue = (t * 22) % 360, gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, `hsl(${200 + 40 * Math.sin(t * .7)},60%,${32 + 8 * Math.sin(t * 1.3)}%)`); gr.addColorStop(1, `hsl(${260 + 50 * Math.sin(t * .5 + 1)},55%,40%)`);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { const x = W * (.5 + .35 * Math.sin(t * (.6 + i * .2) + i * 2)), y = H * (.45 + .25 * Math.cos(t * (.5 + i * .17) + i)); g.fillStyle = `hsla(${(hue + i * 70) % 360 < 20 ? 60 : (hue + i * 70) % 360},70%,65%,.55)`; g.beginPath(); g.arc(x, y, H * (.12 + .05 * i), 0, 7); g.fill(); }
  P(g, 0, H * .9, W, H * .1, 'rgba(10,12,18,.7)'); P(g, W * .03, H * .94, W * .94, H * .02, '#555a68'); P(g, W * .03, H * .94, W * .94 * ((t * .05) % 1), H * .02, '#f0f0f4');
}
export function lock(g, W, H, en, cream = '#F5F0E8') {
  P(g, 0, 0, W, H, '#10131f'); padlock(g, W / 2, H * .42, H * .3, cream);
  g.fillStyle = cream; g.font = `700 ${Math.round(H * .12)}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(en ? 'Locked' : 'Verrouillé', W / 2, H * .82); g.textAlign = 'left';
}
// mode: 'notes' | 'done' (k = how far the tick is drawn) | 'grid' | 'video' | 'lock' | 'off'
export function drawScreen(g, W, H, mode, t, en, k = 1) {
  if (mode === 'notes') notes(g, W, H, en);
  else if (mode === 'done') notes(g, W, H, en, k);
  else if (mode === 'grid') grid(g, W, H, t);
  else if (mode === 'video') video(g, W, H, t);
  else if (mode === 'lock') lock(g, W, H, en);
  else P(g, 0, 0, W, H, '#07080c');
}
export { padlock, tick };
