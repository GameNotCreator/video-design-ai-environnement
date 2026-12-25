/* The factory's dashboard: draws docs/dashboard/data.js (written by tools/dashboard.py). No figure is written here. */
"use strict";
const D = window.USINE, main = document.getElementById("main"), tip = document.getElementById("tip"), sheet = document.getElementById("sheet");
const NET = { tiktok: "TikTok", youtube: "YouTube", instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn" };
const SHORT = { Welockin: "W1", Welockin2: "W2", Welockin3: "W3", Welockin4: "W4" };
const COLOR = { Welockin: "var(--w1)", Welockin2: "var(--w2)", Welockin3: "var(--w3)", Welockin4: "var(--w4)" };
const VIDEO = new Map(D.videos.map(v => [v.n, v]));
const FORMATS = [...new Set(D.videos.map(v => v.format))];
const cut = (s, n) => s && s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s || "";

/* ---------- small helpers ---------- */
/* French spacing: a guillemet or a colon never starts a line alone */
const nb = s => s.replace(/« /g, "«\u00a0").replace(/ (?=[»:;?!%])/g, "\u00a0");
function h(tag, props, ...kids) {
  const svg = /^(svg|g|rect|circle|line|path|text|title)$/.test(tag);
  const el = svg ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "html") el.innerHTML = nb(v);                 // only for text already escaped by tools/dashboard.py
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...kids.flat(9).filter(k => k != null && k !== false && k !== "").map(k => typeof k === "string" ? nb(k) : k));
  return el;
}
const nf = new Intl.NumberFormat("fr-FR");
const fmt = n => n == null ? "–" : nf.format(Math.round(n));
const short = n => n >= 10000 ? nf.format(Math.round(n / 100) / 10) + " k" : fmt(n);
const pct = n => n == null ? "–" : nf.format(Math.round(n * 10) / 10) + " %";
const plural = (n, one, many) => `${fmt(n)} ${n > 1 ? many || one + "s" : one}`;
const median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const sum = a => a.reduce((x, y) => x + y, 0);
const by = (a, f) => a.reduce((m, x) => { const k = f(x); (m.get(k) || m.set(k, []).get(k)).push(x); return m; }, new Map());
/* every time in the data is Zurich time, written without zone: compare the strings */
const now = () => new Date().toLocaleString("sv-SE", { timeZone: "Europe/Zurich" }).slice(0, 16).replace(" ", "T");
const utc = s => new Date(s.length > 10 ? s.slice(0, 16) + ":00Z" : s + "T00:00:00Z");
const addDays = (s, n) => { const d = utc(s.slice(0, 10)); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const hours = (a, b) => (utc(b) - utc(a)) / 36e5;
const say = (s, o) => utc(s).toLocaleDateString("fr-FR", { timeZone: "UTC", ...o });
const day = s => say(s, { weekday: "short", day: "numeric", month: "short" });
const longDay = s => say(s, { weekday: "long", day: "numeric", month: "long" });
const dm = s => s.slice(8, 10) + "/" + s.slice(5, 7);
const hm = s => s.slice(11, 16);
const monday = s => addDays(s, -((utc(s.slice(0, 10)).getUTCDay() + 6) % 7));
const NOW = now(), TODAY = NOW.slice(0, 10);

/* ---------- posts ---------- */
const STATE = {
  live: ["good", "✓", "publié"], next: ["", "○", "programmé"], late: ["warn", "~", "parti, à confirmer"],
  error: ["bad", "✕", "erreur"], part: ["warn", "!", "en partie publié"], draft: ["", "▢", "brouillon"]
};
for (const p of D.posts) {
  const s = p.nets.map(n => n.s);
  p.state = p.draft ? "draft" : s.every(x => x === "PUBLISHED") ? "live" : s.every(x => x === "ERROR") ? "error"
    : s.includes("ERROR") ? "part" : p.t < NOW ? "late" : "next";
  p.views = p.nets.some(n => n.v != null) ? sum(p.nets.map(n => n.v || 0)) : null;
  p.video = VIDEO.get(p.vid);
}
const LIVE = D.posts.filter(p => ["live", "part", "late"].includes(p.state));
const NEXT = D.posts.filter(p => p.state === "next");
const viral = p => /OUT and FREE/i.test(p.title);
const tag = (kind, icon, text) => h("span", { class: "tag " + kind }, icon && h("span", { "aria-hidden": "true" }, icon), text);
const stateTag = s => tag(...STATE[s]);
const brand = b => h("span", { class: "b " + b }, b);
const STATUS = { "accepted": ["good", "✓", "accepté"], "pas accepté": ["warn", "?", "attend ta réponse"], "refusé": ["bad", "✕", "refusé"], "remplacée": ["", "↻", "remplacée"], "pas faite": ["", "·", "pas faite"], "avant le registre": ["", "·", "avant le registre"] };
const statusTag = s => tag(...(STATUS[s] || ["", "", s]));

function thumb(n, cls = "thumb") {
  const v = VIDEO.get(n), src = window.THUMBS ? THUMBS[n] : `dashboard/thumbs/${n}.webp`;
  const img = v && v.thumb && h("img", { src, alt: "", loading: "lazy", width: 216, height: 384 });
  return h("span", { class: cls }, img);
}
function postTitle(p) {
  if (p.kind === "photo") return (p.carousel || "Carrousel") + " · " + cut(p.title, 90);
  return p.video ? p.video.title : cut(p.title, 100) || "Vidéo non reliée au catalogue";
}
function nets(p) {
  return h("div", { class: "nets" }, p.nets.map(n => h("span", { title: n.e || null },
    n.u ? h("a", { href: n.u, target: "_blank", rel: "noopener" }, NET[n.n]) : NET[n.n], " ",
    n.s === "ERROR" ? "✕ " + cut(n.e || "erreur", 60) : n.v != null ? [h("b", {}, fmt(n.v)), " vues"] : p.state === "next" || p.state === "draft" ? "" : "pas encore de chiffre")));
}
function postRow(p) {
  const title = postTitle(p);
  return h("li", { class: "post" },
    h("time", {}, hm(p.t)), p.vid ? h("button", { class: "thumb", onclick: () => openVideo(p.vid), "aria-label": `Ouvrir la fiche : ${title}` }, thumb(p.vid).firstChild) : h("span", { class: "thumb" }),
    h("div", {}, h("div", { class: "t" }, p.vid ? h("button", { onclick: () => openVideo(p.vid) }, title) : title),
      h("div", { class: "nets" }, brand(p.b), p.vid && h("span", {}, `n° ${p.vid}${p.ver ? " " + p.ver : ""}`), p.video && h("span", {}, p.video.format)), nets(p)),
    h("div", { class: "st" }, stateTag(p.state)));
}
function freeSlots(d, brands = D.brands) {       // slots of the current rule with nothing in them, from now on
  const out = [];
  for (const b of brands) for (const s of D.factory.slots[b] || []) {
    const t = `${d}T${s}`;
    if (t > NOW && !D.posts.some(p => p.b === b && !p.draft && Math.abs(hours(p.t, t)) < 3)) out.push({ t, b });
  }
  return out;
}
/* a queue ends at its first hole of more than a day: a lone post in January does not feed the brand until then */
const queue = Object.fromEntries(D.brands.map(b => { let end = null; for (const p of NEXT) if (p.b === b && hours(end || NOW, p.t) <= 24) end = p.t; return [b, end]; }));

/* figures: one line per post and per network */
const ROWS = LIVE.flatMap(p => p.nets.filter(n => n.v != null).map(n => ({ p, b: p.b, n: n.n, v: n.v, l: n.l, c: n.c, sh: n.sh, sa: n.sa, w: n.w, d: n.d, sk: n.sk, id: n.id, u: n.u, t: p.t })));
const account = (b, n) => ROWS.filter(r => r.b === b && r.n === n);
const ACCOUNTS = D.brands.flatMap(b => Object.keys(NET).filter(n => account(b, n).length).map(n => ({ b, n })));
const FORBIDDEN = new Set(["Welockin:instagram", "Welockin:facebook"]);
function dead(b, n) {                             // the last five posts older than a day got almost nothing
  const last = account(b, n).filter(r => hours(r.t, NOW) > 24).slice(-5);
  return !FORBIDDEN.has(`${b}:${n}`) && last.length === 5 && hours(last[4].t, NOW) < 24 * 14 && median(last.map(r => r.v)) <= 5 ? last : null;
}

/* ---------- waiting for the client ---------- */
const PENDING = D.videos.map(v => ({ v, wait: v.versions.filter(x => x.status === "pas accepté") })).filter(x => x.wait.length).reverse();
const ACCEPTED = D.videos.flatMap(v => v.versions.filter(x => x.status === "accepted").map(x => ({ v, x })));
const READY = ACCEPTED.filter(({ x }) => !x.when);

/* ---------- charts ---------- */
function showTip(ev, rows) {
  tip.replaceChildren(...rows.map(r => typeof r === "string" ? h("div", {}, r) : h("div", {}, r.color && h("i", { style: `--c:${r.color}` }), h("b", {}, r.value), r.label)));
  tip.hidden = false;
  const r = ev.type === "focus" ? ev.target.getBoundingClientRect() : { left: ev.clientX, top: ev.clientY, width: 0 };
  const x = Math.min(innerWidth - tip.offsetWidth - 8, Math.max(8, r.left + r.width / 2 + 12)), y = r.top - tip.offsetHeight - 12;
  tip.style.left = x + "px"; tip.style.top = (y < 8 ? r.top + 20 : y) + "px";
}
const hideTip = () => { tip.hidden = true; };
const hover = rows => ({ tabindex: 0, onpointermove: e => showTip(e, rows()), onfocus: e => showTip(e, rows()), onpointerleave: hideTip, onblur: hideTip });
function niceStep(m, n = 4) { const raw = Math.max(1, m / n), p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, p >= 10 ? 2.5 : 3, 5, 10].map(x => x * p).find(x => x >= raw - 1e-9); }
function niceMax(m, n = 4) { const s = niceStep(m, n); return Math.max(s, Math.ceil(m / s - 1e-9) * s); }
const drawings = [];
function chart(label, draw, height) {              // draws again when the width changes
  const box = h("div", { class: "chart", role: "group", "aria-label": label });
  const paint = () => { const w = box.clientWidth; if (w) box.replaceChildren(draw(w, height)); };
  drawings.push(paint); requestAnimationFrame(paint);
  return box;
}
let timer; addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(() => drawings.forEach(f => f()), 120); });
function yAxis(svg, w, H, top, left, max, ticks = Math.round(max / niceStep(max))) {
  for (let i = 0; i <= ticks; i++) {
    const v = max * i / ticks, y = H - (H - top) * i / ticks;
    svg.append(h("line", { class: "axis", x1: left, x2: w, y1: y, y2: y }), h("text", { x: left - 8, y: y + 4, "text-anchor": "end" }, short(v)));
  }
}
/* stacked columns: keys = x labels, series = [{name, color, values}] */
function columns(label, keys, series, { name = k => k, tick = k => k, height = 220, unit = "" } = {}) {
  const max = niceMax(Math.max(1, ...keys.map((_, i) => sum(series.map(s => s.values[i] || 0)))));
  return chart(label, (w, height) => {
    const left = max >= 1000 ? 50 : 34, H = height - 22, svg = h("svg", { viewBox: `0 0 ${w} ${height}`, height });
    yAxis(svg, w, H, 10, left, max);
    const step = (w - left) / keys.length, bw = Math.min(24, Math.max(3, step - 3)), every = Math.ceil(46 / step);
    keys.forEach((k, i) => {
      const x = left + step * i + (step - bw) / 2, total = sum(series.map(s => s.values[i] || 0));
      let y = H; const parts = series.filter(s => s.values[i]);
      parts.forEach((s, j) => {
        const hh = (H - 10) * s.values[i] / max, last = j === parts.length - 1, top = y - hh, r = last ? Math.min(4, hh, bw / 2) : 0, gap = j ? 2 : 0;
        if (hh > gap) svg.append(h("path", { fill: s.color, d: `M${x} ${y - gap}V${top + r}q0 ${-r} ${r} ${-r}H${x + bw - r}q${r} 0 ${r} ${r}V${y - gap}Z` }));
        y = top;
      });
      if ((keys.length - 1 - i) % every === 0) svg.append(h("text", { x: x + bw / 2, y: height - 5, "text-anchor": "middle" }, tick(k)));
      svg.append(h("rect", { class: "hit", x: left + step * i, y: 10, width: step, height: H - 10, ...hover(() => [name(k), ...(series.length > 1 ? parts.slice().reverse().map(s => ({ color: s.color, value: fmt(s.values[i]), label: s.name })) : []), { value: fmt(total), label: unit || "au total" }]) }));
    });
    return svg;
  }, height);
}
function dataTable(head, rows, summary = "Voir le tableau") {
  const d = h("details", { class: "tbl" }, h("summary", {}, summary));
  d.addEventListener("toggle", () => d.children.length < 2 && d.append(tableOf(head, rows)), { once: false });
  return d;
}
function tableOf(head, rows) {
  const right = head.map(x => x.startsWith(">")), names = head.map(x => x.replace(/^>/, ""));
  return h("div", { class: "scroll" }, h("table", {}, h("thead", {}, h("tr", {}, names.map((x, i) => h("th", { class: right[i] ? "r" : null, scope: "col" }, x)))),
    h("tbody", {}, rows.map(r => h("tr", {}, r.map((c, i) => h("td", { class: right[i] ? "r" : null }, c)))))));
}
const brandLegend = () => h("div", { class: "legend" }, D.brands.map(b => brand(b)));
function dots(b, n, rows, from, to, cap) {
  return chart(`${b}, ${NET[n]} : les vues de chaque post`, (w, height) => {
    const left = 40, H = height - 20, svg = h("svg", { viewBox: `0 0 ${w} ${height}`, height }), span = Math.max(1, hours(from, to));
    yAxis(svg, w, H, 18, left, cap, 2);
    [from, to].forEach((d, i) => svg.append(h("text", { x: i ? w : left, y: height - 3, "text-anchor": i ? "end" : "start" }, dm(d))));
    for (const r of rows) {
      const x = left + 6 + (w - left - 12) * hours(from, r.t) / span, over = r.v > cap, y = over ? 9 : H - (H - 18) * r.v / cap;
      const open = () => r.p.vid ? openVideo(r.p.vid) : r.u && window.open(r.u, "_blank", "noopener");
      svg.append(h("circle", { class: "dot", cx: x, cy: y, r: 4.5, fill: COLOR[b], stroke: "var(--card)", "stroke-width": 2, style: "cursor:pointer", role: "button", "aria-label": `${postTitle(r.p)}, ${fmt(r.v)} vues`, onclick: open, onkeydown: e => e.key === "Enter" && open(), ...hover(() => [{ value: fmt(r.v), label: "vues" }, cut(postTitle(r.p), 70), `${day(r.t)}, ${hm(r.t)}`]) }));
      if (over && r.v === Math.max(...rows.map(q => q.v))) svg.append(h("text", { class: "v", x: x > w - 70 ? x - 8 : x + 8, y: 13, "text-anchor": x > w - 70 ? "end" : "start" }, short(r.v)));
    }
    return svg;
  }, 120);
}
function lineChart(label, sets, { height = 170, x = v => v, y = fmt, max, unit = "" } = {}) {
  return chart(label, (w, height) => {
    const left = 44, H = height - 20, svg = h("svg", { viewBox: `0 0 ${w} ${height}`, height });
    const xs = sets.flatMap(s => s.pts.map(p => p[0])), x0 = Math.min(...xs), x1 = Math.max(...xs), top = max || niceMax(Math.max(...sets.flatMap(s => s.pts.map(p => p[1]))), 2);
    const px = v => left + (w - left - 60) * (v - x0) / (x1 - x0 || 1), py = v => H - (H - 10) * v / top;
    for (let i = 0; i <= 2; i++) svg.append(h("line", { class: "axis", x1: left, x2: w - 60, y1: py(top * i / 2), y2: py(top * i / 2) }), h("text", { x: left - 8, y: py(top * i / 2) + 4, "text-anchor": "end" }, y(top * i / 2)));
    svg.append(h("text", { x: left, y: height - 3 }, x(x0)), h("text", { x: w - 60, y: height - 3, "text-anchor": "end" }, x(x1)));
    for (const s of sets) {
      svg.append(h("path", { d: "M" + s.pts.map(p => `${px(p[0]).toFixed(1)} ${py(p[1]).toFixed(1)}`).join("L"), fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }));
      const e = s.pts.at(-1); svg.append(h("text", { class: "v", x: px(e[0]) + 7, y: py(e[1]) + 4 }, s.name || y(e[1])));
    }
    const all = [...new Set(xs)].sort((a, b) => a - b), step = (w - left - 60) / all.length;
    all.forEach(v => svg.append(h("rect", { class: "hit", x: px(v) - Math.max(step, 6) / 2, y: 4, width: Math.max(step, 6), height: H - 4, ...hover(() => [x(v) + (unit && " " + unit), ...sets.map(s => { const p = s.pts.find(q => q[0] === v); return p && { color: s.color, value: y(p[1]), label: s.name || "" }; }).filter(Boolean)]) })));
    return svg;
  }, height);
}
function spark(pts, color) {
  if (pts.length < 2) return "";
  const v = pts.map(p => p[1]), lo = Math.min(...v), hi = Math.max(...v), y = x => 20 - 16 * (hi === lo ? .5 : (x - lo) / (hi - lo));
  return h("svg", { viewBox: "0 0 90 24", width: 90, height: 24, "aria-hidden": "true" }, h("path", { d: "M" + v.map((x, i) => `${3 + 84 * i / (v.length - 1)} ${y(x)}`).join("L"), fill: "none", stroke: color, "stroke-width": 2, "stroke-linejoin": "round" }));
}

/* ---------- pages ---------- */
const head = (title, lead) => [h("h1", {}, title), lead && h("p", { class: "lead" }, lead)];
const h2 = (title, sub, id) => [h("h2", { id }, title), sub && h("p", { class: "sub" }, sub)];
const doc = html => h("div", { class: "doc", html });
const fold = (title, meta, html, open) => h("details", { class: "fold", open }, h("summary", {}, h("span", {}, title), meta), doc(html));
function inHours(t) {
  const m = Math.round(hours(NOW, t) * 60);
  return m < 60 ? `dans ${Math.max(1, m)} min` : m < 48 * 60 ? `dans ${Math.floor(m / 60)} h${m % 60 && m < 600 ? " " + String(m % 60).padStart(2, "0") : ""}` : `dans ${Math.round(m / 1440)} jours`;
}
function agenda(d, posts, slots = []) {
  // Keep separate network receipts in the source, but show one scheduled slideshow.
  const rows = new Map();
  posts.forEach((p, index) => {
    const key = p.carousel && p.state === "next" ? [p.b, p.t, p.carousel].join("|") : index;
    const existing = rows.get(key);
    if (existing && !existing.nets.some(a => p.nets.some(b => a.n === b.n))) existing.nets.push(...p.nets);
    else rows.set(existing ? index : key, { ...p, nets: [...p.nets] });
  });
  const items = [...[...rows.values()].map(p => [p.t, postRow(p)]), ...slots.map(s => [s.t, h("li", { class: "post free" }, h("time", {}, hm(s.t)), h("span", { class: "thumb" }), h("div", {}, h("div", { class: "t" }, "Créneau libre"), h("div", { class: "nets" }, brand(s.b), "rien de programmé")), "")])];
  items.sort((a, b) => a[0] < b[0] ? -1 : 1);
  return items.length ? h("ul", { class: "posts" }, items.map(i => i[1])) : h("p", { class: "soft" }, "Rien ce jour-là.");
}

function alerts() {
  const out = [], add = (kind, icon, word, ...body) => out.push(h("li", {}, tag(kind, icon, word), h("div", {}, ...body)));
  const reads = Object.values(D.read_at).sort(), age = reads.length ? hours(reads[0], NOW) : 999;
  if (age > 30) add("warn", "!", "données", `Le planning Metricool a été lu il y a ${Math.round(age)} h. Ce que tu vois peut avoir changé depuis.`);
  const photos = D.posts.filter(p => {
    if (p.kind !== "photo" || p.state !== "next") return false;
    const item = window.WLI_CAROUSELS?.find(c => c.brand === p.b && c.id + " v" + c.version === p.carousel);
    return !item || !p.t.endsWith("T18:00") || !(item.status === "accepted" ||
      (item.status === "pending" && item.brand !== "Welockin" && item.distribution === "automatic"));
  });
  if (photos.length) add("warn", "!", "carrousel", `${plural(photos.length, "programmation")} à vérifier sur `, photos.map(p => `${p.b} le ${day(p.t)} à ${hm(p.t)}`).join(", "), ".");
  const errors = D.posts.filter(p => ["error", "part"].includes(p.state) && hours(p.t, NOW) < 24 * 7);
  for (const p of errors) add("bad", "✕", "erreur", h("strong", {}, `${p.b}, ${day(p.t)} à ${hm(p.t)}`), ` : ${postTitle(p)}. `, h("span", { class: "soft" }, cut([...new Set(p.nets.filter(n => n.e).map(n => `${NET[n.n]} : ${n.e}`))].join(" · "), 170)));
  for (const { b, n } of ACCOUNTS) {
    const last = dead(b, n);
    if (last) add("bad", "✕", "0 vue", h("strong", {}, `${NET[n]} de ${b}`), ` : les 5 derniers posts mesurés font ${last.map(r => fmt(r.v)).join(", ")} vues. La plateforme ne montre pas ce compte ; à vérifier dans l'appli.`);
  }
  const ends = D.brands.filter(b => queue[b]).sort((a, b) => queue[a] < queue[b] ? -1 : 1), empty = D.brands.filter(b => !queue[b]);
  if (empty.length) add("bad", "✕", "file vide", `Plus rien de programmé sur ${empty.join(", ")}.`);
  if (ends.length && hours(NOW, queue[ends[0]]) < 96) add("warn", "!", "file", "La file se termine bientôt : ", ends.map((b, i) => [i ? ", " : "", b, " ", h("strong", {}, `${day(queue[b])} ${hm(queue[b])}`)]), ". Il faut 12 vidéos acceptées par jour pour les 4 marques.");
  if (PENDING.length) add("warn", "?", "à toi", `${plural(sum(PENDING.map(x => x.wait.length)), "version")} de ${plural(PENDING.length, "vidéo")} attendent ton oui ou ton non. `, h("a", { href: "#videos/attente" }, "Les voir"));
  return out.length ? h("ul", { class: "alerts" }, out) : h("p", { class: "soft" }, "Rien à signaler.");
}

function pageHome() {
  const next = NEXT[0], since = addDays(TODAY, -7), week = ROWS.filter(r => r.t >= since), before = ROWS.filter(r => r.t < since && r.t >= addDays(TODAY, -14) && !viral(r.p));
  const made = D.videos.filter(v => v.versions.length), published = new Set(LIVE.filter(p => p.vid).map(p => p.vid));
  const stations = [
    ["Idées", D.ideas.todo.length, "prêtes à produire", "#idees"],
    ["En fabrication", D.videos.filter(v => !v.versions.some(x => x.mp4)).length, "numéro réservé, pas encore de vidéo", "#videos"],
    ["À valider", sum(PENDING.map(x => x.wait.length)), "attendent ta réponse", "#videos/attente", "you"],
    ["Acceptées", READY.length, "sans date de sortie", "#videos/pretes"],
    ["Programmées", NEXT.length, "posts à venir", "#calendrier"],
    ["Publiées", published.size, "vidéos sorties au moins une fois", "#videos"],
    ["Mesurées", new Set(ROWS.map(r => r.p)).size, "posts avec leurs chiffres", "#chiffres"]
  ];
  const soon = [TODAY, addDays(TODAY, 1)];
  const top = [...by(week.filter(r => !viral(r.p)), r => r.p)].map(([p, r]) => [p, sum(r.map(x => x.v))]).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return [
    head("Comment va l'usine", `${longDay(TODAY)[0].toUpperCase() + longDay(TODAY).slice(1)}. Tout ce que tu lis ici vient des fichiers de l'usine et de Metricool.`),
    next ? h("section", { class: "soon" }, next.vid ? h("button", { class: "thumb", onclick: () => openVideo(next.vid), "aria-label": "Ouvrir la fiche" }, thumb(next.vid).firstChild) : h("span", { class: "thumb" }),
      h("div", {}, h("p", { class: "soft" }, "Prochaine sortie"), h("div", { class: "when" }, inHours(next.t)), h("p", {}, h("strong", {}, postTitle(next))),
        h("p", { class: "nets" }, brand(next.b), h("span", {}, `${day(next.t)} à ${hm(next.t)}`), h("span", {}, next.nets.map(n => NET[n.n]).join(" + "))))) : h("section", { class: "card" }, "Plus rien n'est programmé."),
    h2("La chaîne", "Où en est chaque vidéo, de l'idée aux chiffres. Une seule étape dépend de toi : « À valider »."),
    h("ol", { class: "line" }, stations.map(([name, n, what, to, cls]) => h("li", { class: cls }, h("a", { href: to }, h("b", {}, fmt(n)), h("span", {}, name), h("small", {}, what))))),
    h2("À regarder"), alerts(),
    h("div", { class: "tiles", style: "margin-top:32px" }, [
      ["Vues, posts des 7 derniers jours", fmt(sum(week.map(r => r.v))), `${plural(new Set(week.map(r => r.p)).size, "post mesuré", "posts mesurés")}`],
      ["Médiane par post et par réseau", fmt(median(week.map(r => r.v))), `${fmt(median(before.map(r => r.v)))} la semaine d'avant`],
      ["Vidéos fabriquées", fmt(made.length), `${fmt(sum(D.videos.map(v => v.versions.length)))} versions depuis le 18/11`],
      ["Posts publiés", fmt(LIVE.length), `${plural(LIVE.filter(p => p.t >= since).length, "cette semaine", "cette semaine")}`],
      ["Total des vues mesurées", short(sum(ROWS.map(r => r.v))), "4 marques, tous réseaux"]
    ].map(([a, b, c]) => h("div", { class: "tile" }, h("span", {}, a), h("b", {}, b), h("small", {}, c)))),
    h("div", { class: "two" }, soon.map((d, i) => h("section", {}, h2(i ? "Demain" : "Aujourd'hui", longDay(d)), h("div", { class: "card" }, agenda(d, D.posts.filter(p => p.t.startsWith(d) && !p.draft), freeSlots(d)))))),
    h2("Ce qui a le mieux marché cette semaine", "Vues additionnées sur tous les réseaux du post, sorties des 7 derniers jours."),
    h("div", { class: "card" }, top.length ? h("ul", { class: "posts" }, top.map(([p]) => { const r = postRow(p); r.querySelector("time").textContent = dm(p.t); return r; })) : "Pas encore de chiffres.")
  ];
}

let calMonth = TODAY.slice(0, 7), calDay = TODAY, calBrand = "", calDraft = false;
function pageCalendar() {
  const brands = calBrand ? [calBrand] : D.brands, show = D.posts.filter(p => (!calBrand || p.b === calBrand) && (calDraft || !p.draft)), perDay = by(show, p => p.t.slice(0, 10));
  const first = calMonth + "-01", start = monday(first), cellsOut = [];
  for (let d = start; d.slice(0, 7) <= calMonth || cellsOut.length % 7; d = addDays(d, 1)) {
    const posts = perDay.get(d) || [], off = d.slice(0, 7) !== calMonth, free = d <= addDays(TODAY, 7) ? freeSlots(d, brands) : [];
    cellsOut.push(h("button", { class: `day${off ? " off" : ""}${d === TODAY ? " today" : ""}`, disabled: off, "aria-pressed": String(d === calDay), "aria-label": `${longDay(d)}, ${plural(posts.length, "post")}`, onclick: () => { calDay = d; render(); } },
      h("span", { class: "n" }, String(+d.slice(8))),
      brands.map(b => { const mine = [...posts.filter(p => p.b === b).map(p => [p.t, p.state === "part" ? "error" : p.state]), ...free.filter(s => s.b === b).map(s => [s.t, "free"])].sort((x, y) => x[0] < y[0] ? -1 : 1); return mine.length ? h("span", { class: "row " + b }, h("span", {}, SHORT[b]), h("span", { class: "pills" }, mine.map(([, s]) => h("i", { class: "pill " + s })))) : null; })));
  }
  const move = n => { const d = utc(first); d.setUTCMonth(d.getUTCMonth() + n); calMonth = d.toISOString().slice(0, 7); render(); };
  const posts = perDay.get(calDay) || [], v = sum(posts.map(p => p.views || 0)), months = by(show, p => p.t.slice(0, 7)).get(calMonth) || [];
  const up = show.filter(p => p.state === "next");
  return [
    head("Calendrier", "Tout ce qui est sorti et tout ce qui va sortir, sur les 4 marques. Heures de Zurich. Touche un jour pour le détail."),
    h("div", { class: "filters" }, select("Marque", calBrand, [["", "Les 4 marques"], ...D.brands.map(b => [b, b])], x => { calBrand = x; render(); }),
      h("label", { class: "check" }, h("input", { type: "checkbox", checked: calDraft, onchange: e => { calDraft = e.target.checked; render(); } }), "Montrer les brouillons (ils ne partent pas)")),
    h("div", { class: "calhead" }, h("h2", {}, say(first, { month: "long", year: "numeric" })), h("button", { class: "btn", onclick: () => move(-1), "aria-label": "Mois précédent" }, "←"), h("button", { class: "btn", onclick: () => { calMonth = TODAY.slice(0, 7); calDay = TODAY; render(); } }, "Aujourd'hui"), h("button", { class: "btn", onclick: () => move(1), "aria-label": "Mois suivant" }, "→")),
    h("div", { class: "cal" }, ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"].map(d => h("div", { class: "dow" }, d)), cellsOut),
    h("div", { class: "legend" }, [["live", "publié"], ["next", "programmé"], ["free", "créneau libre (7 jours)"], ["error", "erreur"], ...(calDraft ? [["draft", "brouillon"]] : [])].map(([c, t]) => h("span", {}, h("i", { class: "pill " + c }), t)), D.brands.map(b => h("span", { class: "b " + b }, `${SHORT[b]} ${b}`)), h("span", {}, `${plural(months.filter(p => p.state !== "draft").length, "post")} ce mois-ci`)),
    h2(longDay(calDay), posts.length ? `${plural(posts.length, "post")}${v ? `, ${fmt(v)} vues à ce jour` : ""}` : null),
    h("div", { class: "card" }, agenda(calDay, posts, calDay >= TODAY ? freeSlots(calDay, brands) : [])),
    h2(`À venir (${up.length})`, `File la plus courte : ${D.brands.filter(b => queue[b]).sort((a, b) => queue[a] < queue[b] ? -1 : 1).map(b => `${b} jusqu'au ${day(queue[b])} ${hm(queue[b])}`).join(" · ")}`),
    h("div", { class: "card" }, up.length ? tableOf(["Quand", "Marque", "Vidéo", "Format", "Réseaux"], up.map(p => [h("span", { class: "num" }, `${day(p.t)} ${hm(p.t)}`), brand(p.b), p.vid ? h("a", { href: "#video/" + p.vid }, `${p.vid} ${p.ver || ""} · ${postTitle(p)}`) : postTitle(p), p.video ? p.video.format : "–", p.nets.map(n => NET[n.n]).join(", ")])) : "Rien de programmé.")
  ];
}
function select(label, value, options, onchange) {
  return h("label", {}, label, h("select", { onchange: e => onchange(e.target.value) }, options.map(([v, t]) => h("option", { value: v, selected: v === value }, t))));
}

const F = { q: "", format: "", status: "", brand: "", lang: "", sort: "new", more: 48 };
const viewsOf = v => sum(ROWS.filter(r => r.p.vid === v.n).map(r => r.v));
for (const v of D.videos) { v.posts = D.posts.filter(p => p.vid === v.n); v.views = viewsOf(v); v.measured = ROWS.some(r => r.p.vid === v.n); }
function bestStatus(v) { const s = v.versions.map(x => x.status); return ["pas accepté", "accepted", "refusé", "remplacée", "pas faite", "avant le registre"].find(x => s.includes(x)) || "pas faite"; }
function pageVideos(arg) {
  if (arg === "attente") F.status = "pas accepté"; else if (arg === "pretes") F.status = "prêtes";
  const grid = h("div", {}), draw = () => {
    const q = F.q.toLowerCase().trim();
    let list = D.videos.filter(v => (!q || `${v.n} ${v.title} ${v.concept || ""} ${v.versions.map(x => (x.title || "") + " " + (x.caption || "")).join(" ")}`.toLowerCase().includes(q)) && (!F.format || v.format === F.format) && (!F.brand || v.posts.some(p => p.b === F.brand && !p.draft))
      && (!F.lang || v.versions.some(x => x.lang === F.lang)) && (!F.status || (F.status === "prêtes" ? READY.some(r => r.v === v) : F.status === "publiée" ? v.posts.some(p => LIVE.includes(p)) : F.status === "programmée" ? v.posts.some(p => p.state === "next") : v.versions.some(x => x.status === F.status))));
    list = list.sort(F.sort === "views" ? (a, b) => b.views - a.views : F.sort === "old" ? (a, b) => a.n - b.n : (a, b) => b.n - a.n);
    grid.replaceChildren(h("p", { class: "sub" }, plural(list.length, "vidéo")), h("div", { class: "vids" }, list.slice(0, F.more).map(v => h("button", { class: "vid", onclick: () => openVideo(v.n) }, thumb(v.n),
      h("span", { class: "t" }, v.title), h("span", { class: "m" }, `n° ${v.n} · ${v.format}`), h("span", { class: "m" }, v.measured ? `${fmt(v.views)} vues` : v.posts.some(p => p.state === "next") ? "programmée" : "pas publiée"), h("span", {}, statusTag(F.status in STATUS ? F.status : bestStatus(v)))))),
      list.length > F.more ? h("p", {}, h("button", { class: "btn", onclick: () => { F.more += 96; draw(); } }, `Voir la suite (${list.length - F.more})`)) : "");
  };
  const set = k => x => { F[k] = x; F.more = 48; draw(); };
  draw();
  return [head("Vidéos", "Le catalogue complet : chaque version, ta réponse, où elle est sortie et ce qu'elle a fait."),
    h("div", { class: "filters" }, h("label", {}, "Chercher", h("input", { type: "search", value: F.q, placeholder: "titre, numéro, légende", oninput: e => set("q")(e.target.value) })),
      select("Statut", F.status, [["", "Tous"], ["pas accepté", "Attend ta réponse"], ["accepted", "Accepté"], ["prêtes", "Accepté, sans date"], ["programmée", "Programmée"], ["publiée", "Publiée"], ["refusé", "Refusé"], ["remplacée", "Remplacée"], ["avant le registre", "Avant le registre"]], set("status")),
      select("Format", F.format, [["", "Tous"], ...FORMATS.map(f => [f, f])], set("format")), select("Marque", F.brand, [["", "Toutes"], ...D.brands.map(b => [b, b])], set("brand")),
      select("Langue", F.lang, [["", "Toutes"], ["EN", "Anglais"], ["FR", "Français"], ["ES", "Espagnol"]], set("lang")), select("Trier", F.sort, [["new", "Plus récentes"], ["views", "Plus vues"], ["old", "Plus anciennes"]], set("sort"))), grid];
}

const C = { days: "30", brand: "", net: "", viral: false };
function heat(title, rows, keyName, keyOf, order) {
  const nets = Object.keys(NET).filter(n => rows.some(r => r.n === n)), groups = by(rows, keyOf), keys = order.filter(k => groups.has(k));
  const cell = (k, n) => { const v = groups.get(k).filter(r => r.n === n).map(r => r.v); return v.length ? { m: median(v), c: v.length } : null; };
  const max = Object.fromEntries(nets.map(n => [n, Math.max(1, ...keys.map(k => cell(k, n)?.m || 0))]));
  return h("section", { class: "card" }, h("h3", {}, title), h("div", { class: "scroll" }, h("table", { class: "heat" }, h("thead", {}, h("tr", {}, h("th", {}, keyName), nets.map(n => h("th", { class: "h" }, NET[n])))),
    h("tbody", {}, keys.map(k => h("tr", {}, h("td", {}, k), nets.map(n => { const c = cell(k, n); return h("td", { class: "h", style: c ? `background:rgb(var(--heat) / ${(.06 + .34 * c.m / max[n]).toFixed(2)})` : null }, c ? [fmt(c.m), " ", h("small", {}, `(${c.c})`)] : "–"); })))))));
}
function pageNumbers() {
  const from = C.days === "all" ? "2026-11-18" : addDays(TODAY, -C.days), rows = ROWS.filter(r => r.t >= from && (!C.brand || r.b === C.brand) && (!C.net || r.n === C.net) && (C.viral || !viral(r.p)));
  const posts = new Set(rows.map(r => r.p)), likes = rows.filter(r => r.l != null), best = [...rows].sort((a, b) => b.v - a.v)[0];
  const weekly = C.days === "all", key = r => weekly ? monday(r.t) : r.t.slice(0, 10), keys = [];
  for (let d = weekly ? monday(from) : from; d <= TODAY; d = addDays(d, weekly ? 7 : 1)) keys.push(d);
  const brands = C.brand ? [C.brand] : D.brands, cube = by(rows, r => key(r) + r.b), series = brands.map(b => ({ name: b, color: COLOR[b], values: keys.map(k => sum((cube.get(k + b) || []).map(r => r.v))) }));
  const accounts = ACCOUNTS.filter(a => (!C.brand || a.b === C.brand) && (!C.net || a.n === C.net)), skips = rows.filter(r => r.n === "instagram" && r.sk != null), cap = 2000;
  const set = k => x => { C[k] = x; render(); };
  const out = [head("Chiffres", `Vues, j'aime et temps regardé de chaque post, au relevé du ${dm(Object.values(D.read_at).sort().at(-1) || D.generated)}. Metricool a un à trois jours de retard sur YouTube et Instagram.`),
    h("div", { class: "filters" }, select("Posts publiés depuis", C.days, [["7", "7 jours"], ["14", "14 jours"], ["30", "30 jours"], ["all", "Le début (18/11)"]], set("days")), select("Marque", C.brand, [["", "Les 4"], ...D.brands.map(b => [b, b])], set("brand")),
      select("Réseau", C.net, [["", "Tous"], ...Object.keys(NET).filter(n => ROWS.some(r => r.n === n)).map(n => [n, NET[n]])], set("net")),
      h("label", { class: "check" }, h("input", { type: "checkbox", checked: C.viral, onchange: e => set("viral")(e.target.checked) }), "Compter ton annonce « OUT and FREE » (37 623 vues sur TikTok)"))];
  if (!rows.length) return [...out, h("p", { class: "card" }, "Aucun post mesuré avec ces filtres.")];
  out.push(h("div", { class: "tiles" }, [["Vues", fmt(sum(rows.map(r => r.v))), `${plural(posts.size, "post")}`], ["Médiane par post et réseau", fmt(median(rows.map(r => r.v))), "la moitié des posts fait plus"], ["J'aime pour 100 vues", sum(likes.map(r => r.v)) < 200 ? "–" : pct(100 * sum(likes.map(r => r.l)) / sum(likes.map(r => r.v))), `${fmt(sum(likes.map(r => r.l)))} j'aime`], ["Meilleur post", fmt(best.v), `${NET[best.n]}, ${cut(postTitle(best.p), 34)}`]].map(([a, b, c]) => h("div", { class: "tile" }, h("span", {}, a), h("b", {}, b), h("small", {}, c)))),
    h2(weekly ? "Vues par semaine de sortie" : "Vues par jour de sortie", "Les vues gagnées jusqu'ici par les posts sortis ce jour-là. Les derniers jours montent encore."),
    h("div", { class: "card" }, brands.length > 1 && brandLegend(), columns("Vues par date de sortie et par marque", keys, series, { name: k => weekly ? `Semaine du ${dm(k)}` : longDay(k), tick: dm, unit: "vues" }), dataTable([weekly ? "Semaine du" : "Jour", ...brands.map(b => ">" + b)], keys.map((k, i) => [dm(k), ...series.map(s => fmt(s.values[i]))]))),
    h2("Chaque compte, post par post", "Un point = un post. Même échelle partout : un post au-dessus de 2 000 vues est posé tout en haut, et le plus haut a son nombre écrit. Touche un point pour ouvrir la vidéo."),
    h("div", { class: "card facets" }, accounts.map(({ b, n }) => { const r = rows.filter(x => x.b === b && x.n === n); return r.length ? h("section", {}, h("h3", {}, h("span", { class: "b " + b }, b), " ", NET[n]), h("p", { class: "soft small", style: "margin:0 0 6px" }, `médiane ${fmt(median(r.map(x => x.v)))}, ${plural(r.length, "post")}`), dots(b, n, r, from, addDays(TODAY, 1), cap)) : null; })),
    h2("Les comptes", "Médiane des 7 derniers jours contre les 7 jours d'avant. Abonnés : Metricool."),
    h("div", { class: "card" }, tableOf(["Marque", "Réseau", ">Abonnés", "Évolution", ">Posts, 7 j", ">Médiane, 7 j", ">7 j d'avant", ">Meilleur post", "État"], accounts.map(({ b, n }) => {
      const a = account(b, n), w = a.filter(r => r.t >= addDays(TODAY, -7)).map(r => r.v), o = a.filter(r => r.t < addDays(TODAY, -7) && r.t >= addDays(TODAY, -14) && !viral(r.p)).map(r => r.v), f = D.followers[`${b}:${n}`] || [], top = Math.max(...a.map(r => r.v)), link = a.filter(r => r.u).at(-1);
      const handle = n === "tiktok" && link ? "@" + link.u.split("@")[1].split("/")[0] : "";
      return [brand(b), [NET[n], handle && h("div", { class: "soft small" }, handle)], f.length ? fmt(f.at(-1)[1]) : "–", spark(f, COLOR[b]), fmt(w.length), fmt(median(w)), fmt(median(o)), fmt(top), FORBIDDEN.has(`${b}:${n}`) ? tag("", "–", "interdit depuis le 14/12") : dead(b, n) ? tag("bad", "✕", "ne sort pas") : w.length ? tag("good", "✓", "actif") : tag("", "–", "rien de mesuré")];
    }))),
    h2("Ce qui change les vues", "Médiane des vues, avec le nombre de posts entre parenthèses. À lire colonne par colonne : les réseaux ne se comparent pas entre eux, et moins de 5 posts ne prouvent rien."),
    h("div", { class: "two" }, h("div", { class: "stack" }, heat("Par format", rows, "Format", r => r.p.video ? r.p.video.format : "sans fiche", [...FORMATS, "sans fiche"]),
        heat("Par jour de la semaine", rows, "Jour", r => say(r.t, { weekday: "long" }), ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]),
        heat("Par durée", rows.filter(r => r.d), "Durée", r => r.d < 15 ? "moins de 15 s" : r.d < 25 ? "15 à 24 s" : r.d < 40 ? "25 à 39 s" : "40 s et plus", ["moins de 15 s", "15 à 24 s", "25 à 39 s", "40 s et plus"])),
      heat("Par heure de sortie", rows, "Heure", r => hm(r.t).slice(0, 2) + " h", Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0") + " h"))));
  if (skips.length > 5) out.push(h2("Instagram : les 3 premières secondes décident", "Chaque point est un Reel. À gauche, peu de gens zappent. Règle de l'usine : au-delà de 36 % de zappeurs, un Reel ne perce presque jamais."),
    h("div", { class: "card" }, chart("Zappeurs et vues des Reels", (w, height) => {
      const left = 46, H = height - 36, svg = h("svg", { viewBox: `0 0 ${w} ${height}`, height }), max = niceMax(Math.max(...skips.map(r => r.v))), x = s => left + 6 + (w - left - 12) * (s - 20) / 60;
      yAxis(svg, w, H, 10, left, max); [20, 40, 60, 80].forEach(s => svg.append(h("text", { x: x(s), y: H + 17, "text-anchor": s === 80 ? "end" : "middle" }, s + " %")));
      svg.append(h("text", { x: w, y: height - 2, "text-anchor": "end" }, "part des gens partis avant 3 s"), h("line", { class: "ref", x1: x(36), x2: x(36), y1: 4, y2: H }), h("text", { x: x(36) + 6, y: 12 }, "seuil : 36 %"));
      for (const r of skips) svg.append(h("circle", { class: "dot", cx: Math.min(w - 6, x(Math.max(20, r.sk))), cy: H - (H - 10) * r.v / max, r: 4.5, fill: "var(--mono)", stroke: "var(--card)", "stroke-width": 2, ...hover(() => [{ value: fmt(r.v), label: "vues" }, { value: pct(r.sk), label: "de zappeurs" }, cut(postTitle(r.p), 70), `${r.b}, ${day(r.t)}`]) }));
      return svg;
    }, 260), dataTable(["Reel", "Marque", ">Zappeurs", ">Vues"], [...skips].sort((a, b) => a.sk - b.sk).map(r => [cut(postTitle(r.p), 60), r.b, pct(r.sk), fmt(r.v)]))));
  let limit = 25; const box = h("div", { class: "card" }), draw = () => box.replaceChildren(tableOf(["Vidéo", "Sortie", "Marque", "Réseau", ">Vues", ">J'aime", ">Partages", ">Temps moyen"], [...rows].sort((a, b) => b.v - a.v).slice(0, limit).map(r => [r.p.vid ? h("a", { href: "#video/" + r.p.vid }, `${r.p.vid} · ${cut(postTitle(r.p), 56)}`) : cut(postTitle(r.p), 60), h("span", { class: "num" }, `${dm(r.t)} ${hm(r.t)}`), brand(r.b), r.u ? h("a", { href: r.u, target: "_blank", rel: "noopener" }, NET[r.n]) : NET[r.n], fmt(r.v), fmt(r.l), fmt(r.sh), r.w != null ? `${nf.format(Math.round(r.w * 10) / 10)} s` : "–"])),
    rows.length > limit ? h("button", { class: "btn", onclick: () => { limit += 100; draw(); } }, `Voir la suite (${rows.length - limit})`) : ""); draw();
  return [...out, h2("Tous les posts, du plus vu au moins vu"), box];
}

function pageDecisions() {
  const kinds = { live: ["good", "✓", "en vigueur"], part: ["warn", "~", "en partie en vigueur"], past: ["", "↻", "remplacée"] };
  const all = D.videos.flatMap(v => v.versions), count = s => all.filter(x => x.status === s).length, total = count("accepted") + count("refusé");
  const parts = [["accepted", "acceptées", "#0a7d1b"], ["refusé", "refusées", "#b3261e"], ["pas accepté", "attendent ta réponse", "#8a5a00"], ["remplacée", "remplacées", "#6b6356"]].map(p => [...p, count(p[0])]), all4 = sum(parts.map(p => p[3]));
  const fm = FORMATS.map(f => { const x = D.videos.filter(v => v.format === f).flatMap(v => v.versions), a = x.filter(y => y.status === "accepted").length, r = x.filter(y => y.status === "refusé").length; return [f, a, r]; }).filter(x => x[1] + x[2]);
  return [head("Tes décisions", "Ce que tu as demandé, avec tes mots, et ce qui s'applique encore aujourd'hui."),
    h("section", { class: "card" }, h("h3", {}, "Tes réponses sur les vidéos"), h("p", { class: "soft small", style: "margin:0" }, `Tu as accepté ${pct(100 * count("accepted") / (total || 1))} des ${total} versions sur lesquelles tu as répondu.`),
      h("div", { class: "split", role: "img", "aria-label": parts.map(p => `${p[3]} ${p[1]}`).join(", ") }, parts.map(p => h("span", { style: `background:${p[2]};flex:${p[3]}`, title: `${p[3]} ${p[1]}` }, p[3] / all4 > .06 ? String(p[3]) : ""))),
      h("div", { class: "legend" }, parts.map(p => h("span", { class: "key", style: `--c:${p[2]}` }, `${p[1]} (${p[3]})`))),
      dataTable(["Format", ">Acceptées", ">Refusées", ">Part acceptée"], fm.map(([f, a, r]) => [f, fmt(a), fmt(r), pct(100 * a / (a + r))]), "Par format")),
    h2("Les règles en vigueur", "Celles que tous les agents appliquent aujourd'hui. « Le client », dans ces textes, c'est toi.", "regles"),
    h("div", { class: "card" }, h("div", { class: "scroll" }, h("table", {}, h("thead", {}, h("tr", {}, ["Sujet", "Règle", "Depuis"].map(x => h("th", {}, x)))), h("tbody", {}, D.factory.rules.map(r => h("tr", {}, h("td", { html: `<strong>${r.topic}</strong>` }), h("td", { html: r.rule }), h("td", { html: r.since })))))),
      D.factory.gone && h("p", { class: "soft small", html: "<strong>Ne s'applique plus :</strong> " + D.factory.gone })),
    h2("Tes demandes, une par une", "De la plus récente à la plus ancienne. Ouvre une ligne pour lire ce qui a été fait."),
    D.decisions.map(d => h("details", { class: "fold" }, h("summary", {}, h("strong", {}, d.title), h("span", { class: "soft small" }, dm(d.date)), tag(...kinds[d.kind]), d.quote && h("span", { class: "q", html: d.quote })), doc((d.state ? `<p class="small soft">${d.state}</p>` : "") + d.html))),
    h2("Tes réponses, au fil des jours", "Quelles vidéos tu as acceptées ou refusées, et quand."), D.journal.map((j, i) => fold(h("strong", {}, j.title), null, j.html, i === 0))];
}

function pageIdeas() {
  const L = D.lessons, live = L.rules.filter(r => !r.gone);
  return [head("Idées et leçons", "Ce que l'usine sait déjà de ce qui marche, et ce qu'elle peut produire ensuite."),
    h2("Dernières analyses", "Écrites chaque jour vers 12:47 après le relevé des chiffres."), L.notes.slice(0, 8).map((n, i) => fold(h("strong", { html: n.title }), null, n.html, i === 0)),
    h("p", { class: "small" }, "Rapports de semaine : ", L.reports.map((r, i) => [i ? ", " : "", h("a", { href: `${D.blob}docs/reports/${r.file}` }, `semaine au ${dm(r.date)}`)])),
    h2(`Les règles de script (${live.length})`, "Tirées des chiffres. Une règle ne change que si deux vidéos de plus de 48 h vont dans le même sens."), live.map(r => fold(h("strong", { html: r.title }), null, r.html)),
    h2(`Idées prêtes à produire (${D.ideas.todo.length})`, `${D.ideas.done} idées de cette liste sont déjà faites, ${D.ideas.dropped} écartées. Tes clips et tes reels passent toujours avant.`),
    h("div", { class: "card" }, h("div", { class: "scroll" }, h("table", {}, h("thead", {}, h("tr", {}, ["N°", "Titre", "Idée"].map(x => h("th", {}, x)))), h("tbody", {}, D.ideas.todo.map(i => h("tr", {}, h("td", { class: "num" }, String(i.n)), h("td", {}, h("strong", {}, i.title)), h("td", {}, h("span", { html: i.idea }), i.note && h("div", { class: "soft small", html: i.note }))))))))];
}

function pageFactory() {
  const f = D.factory, start = D.videos[0].reserved, days = [], act = Object.fromEntries(D.activity.days);
  for (let d = start; d <= TODAY; d = addDays(d, 1)) days.push(d);
  const made = by(D.videos, v => v.reserved), html = (rows, head) => h("div", { class: "scroll" }, h("table", {}, h("thead", {}, h("tr", {}, head.map(x => h("th", {}, x)))), h("tbody", {}, rows.map(r => h("tr", {}, r.map(c => typeof c === "string" ? h("td", { html: c }) : h("td", {}, c)))))));
  const stock = D.brands.map(b => [b, NEXT.filter(p => p.b === b).length, queue[b]]), agents = [...by(D.videos, v => v.agent)].map(([a, v]) => [a, v.length]).sort((a, b) => b[1] - a[1]);
  return [head("L'usine", "Comment elle fonctionne, ce qui tourne tout seul, et où tout est rangé."),
    h2("Du clip à la publication", "La vie d'une vidéo. Toi seul peux la faire passer à « accepté »."), h("div", { class: "card" }, html(f.life.map(x => [x.state, x.proof, x.who]), ["Étape", "Ce qui le prouve", "Qui la fait avancer"])),
    h2("Ce qui tourne tout seul"), h("div", { class: "card" }, html(f.autos.map(x => [`<strong>${x.name}</strong>`, x.when, x.state]), ["Tâche", "Quand (Zurich)", "État"])),
    h2("Le stock de chaque marque", "3 posts par jour et par marque, un toutes les 8 h."), h("div", { class: "card" }, tableOf(["Marque", "Créneaux", ">Posts en file", "Dernier programmé", "Tient encore"], stock.map(([b, n, q]) => [brand(b), (f.slots[b] || []).join(", "), fmt(n), q ? `${day(q)} ${hm(q)}` : "–", q ? tag(hours(NOW, q) < 48 ? "bad" : hours(NOW, q) < 96 ? "warn" : "good", hours(NOW, q) < 96 ? "!" : "✓", nf.format(Math.round(hours(NOW, q) / 2.4) / 10) + " jours") : tag("bad", "✕", "vide")]))),
    h2("La production", "Vidéos commencées par jour, d'après le numéro réservé."), h("div", { class: "card" }, columns("Vidéos commencées par jour", days, [{ name: "vidéos", color: "var(--mono)", values: days.map(d => (made.get(d) || []).length) }], { name: longDay, tick: dm, unit: "vidéos", height: 170 }), dataTable(["Jour", ">Vidéos", ">Modifications"], days.slice().reverse().map(d => [dm(d), fmt((made.get(d) || []).length), fmt(act[d] || 0)])), h("p", { class: "small soft" }, "Par agent : ", agents.map(([a, n]) => `${a} ${n}`).join(", "), ".")),
    h2("Les formats"), h("div", { class: "card" }, html(f.formats.map(x => { const v = D.videos.filter(y => y.format.toLowerCase() === x.name.toLowerCase()), r = ROWS.filter(q => v.includes(q.p.video)); return [`<strong>${x.name}</strong>`, String(v.length), r.length ? fmt(median(r.map(q => q.v))) : "–", x.what, x.how]; }), ["Format", "Vidéos", "Vues, médiane", "C'est quoi", "Pour en refaire un"])),
    h2("L'activité du dépôt", "Chaque modification enregistrée : vidéos, textes, outils, chiffres."), h("div", { class: "card" }, columns("Modifications par jour", days, [{ name: "modifications", color: "var(--mono)", values: days.map(d => act[d] || 0) }], { name: longDay, tick: dm, unit: "modifications", height: 150 }),
      h("details", { class: "tbl" }, h("summary", {}, "Les 30 dernières"), tableOf(["Date", "Quoi"], D.activity.recent.map(r => [dm(r.date), h("a", { href: `${D.repo}/commit/${r.sha}` }, r.text)])))),
    h2("Où vit chaque donnée"), h("details", { class: "fold" }, h("summary", {}, `${f.where.length} sortes de données, un seul endroit chacune`), h("div", { class: "doc" }, html(f.where.map(x => [x.what, x.where, x.who]), ["Donnée", "Où", "Écrit par"]))),
    h("details", { class: "fold" }, h("summary", {}, `${D.tools.length} outils`), h("div", { class: "doc" }, tableOf(["Outil", "À quoi il sert"], D.tools.map(t => [h("a", { href: D.repo + "/tree/main/tools/" + t.name.replace(/\/$/, "") }, h("code", {}, t.name)), t.what])))),
    h("details", { class: "fold" }, h("summary", {}, `${D.skills.length} skills (les savoir-faire que les agents ouvrent)`), h("div", { class: "doc" }, tableOf(["Skill", "Quand il sert"], D.skills.map(t => [h("code", {}, t.name), t.what])))),
    h("details", { class: "fold" }, h("summary", {}, `${D.music.length} musiques`), h("div", { class: "doc" }, html(D.music.map(m => [m.title, m.len, m.bpm, m.mood, m.used]).map(r => r.map((c, i) => i < 4 ? document.createTextNode(c) : c)), ["Titre", "Durée", "BPM", "Ambiance", "Utilisée dans"]))),
    h("details", { class: "fold" }, h("summary", {}, `${D.docs.length} documents`), h("div", { class: "doc" }, h("ul", {}, D.docs.map(d => h("li", {}, h("a", { href: D.blob + d.file }, d.title)))))),
    h("details", { class: "fold" }, h("summary", {}, "Les mots de l'usine"), h("div", { class: "doc" }, html(f.words.map(w => [`<strong>${w.w}</strong>`, w.d]), ["Mot", "Sens"])))];
}

function accountsTable() {
  const site = { tiktok: a => `https://www.tiktok.com/${a}`, youtube: a => `https://www.youtube.com/${a.startsWith("@") ? a : "channel/" + a}`, instagram: a => `https://www.instagram.com/${a}/` };
  const cell = (b, n) => {
    const a = (D.factory.accounts[b] || {})[n], f = (D.followers[`${b}:${n}`] || []).at(-1);
    return [a ? h("a", { href: site[n](a), target: "_blank", rel: "noopener" }, a.startsWith("UC") ? "la chaîne" : a) : "chaîne gardée à ta demande", f && h("div", { class: "soft small" }, plural(f[1], "abonné")), FORBIDDEN.has(`${b}:${n}`) && h("div", {}, tag("bad", "✕", "rien n'y est publié"))];
  };
  return tableOf(["Marque", "TikTok", "YouTube", "Instagram", "Créneaux"], D.brands.map(b => [brand(b), cell(b, "tiktok"), cell(b, "youtube"), cell(b, "instagram"), (D.factory.slots[b] || []).join(", ")]));
}
function pageProduct() {
  const links = [["Site", "https://welock.in"], ["App Store", "https://apps.apple.com/app/id6796330736"], ["Dépôt de l'usine", D.repo]];
  return [head("WeLockIn", "Un bloqueur d'applis et de sites fait par des étudiants, pour des étudiants. iPhone, iPad, Mac et Windows. Quand le verrou Nuclear est mis, rien ne l'arrête avant la fin du timer."),
    h("p", {}, links.map(([t, u]) => [h("a", { class: "btn", href: u, target: "_blank", rel: "noopener" }, t), " "])),
    h2("Les comptes", "Les quatre marques de Metricool, et ce qui est relié à chacune."), h("div", { class: "card" }, accountsTable()),
    h2("Les pubs Meta", "Rien n'est lancé sans ton oui écrit sur le montant."), h("div", { class: "card doc", html: D.ads.now }), h("div", { class: "two", style: "margin-top:14px" }, h("section", { class: "card" }, h("h3", {}, "Ce qu'il faut de toi pour démarrer"), doc(D.ads.need)), h("section", { class: "card" }, h("h3", {}, "La méthode en bref"), doc(D.ads.principles))),
    h2("Ce que les vidéos ont le droit de dire", "La liste des faits vérifiés, en anglais parce que les vidéos le sont."), h("div", { class: "card doc", lang: "en", html: D.facts })];
}

/* ---------- one video ---------- */
/* GitHub serves the file without saying it is a video, and Safari then refuses it: fetch it, then name its type */
async function watch(file, pic, button) {
  button.disabled = true; button.textContent = "Chargement…";
  const sorry = () => button.replaceWith(h("span", { class: "small" }, "La vidéo ne se lit pas ici. ", h("a", { href: D.blob + file }, "L'ouvrir sur GitHub")));
  try {
    const answer = await fetch(D.raw + file);
    if (!answer.ok) throw new Error(answer.status);
    const el = h("video", { src: URL.createObjectURL(new Blob([await answer.arrayBuffer()], { type: "video/mp4" })), controls: true, autoplay: true, playsinline: true });
    el.addEventListener("error", () => { el.replaceWith(pic); sorry(); }, { once: true });
    el.addEventListener("loadeddata", () => button.remove(), { once: true });
    pic.replaceWith(el);
  } catch { sorry(); }
}
function openVideo(n) { location.hash = "video/" + n; }
function videoSheet(n) {
  const v = VIDEO.get(n); if (!v) return;
  const folder = `${D.blob}video/video-${n}/`, latest = v.versions.filter(x => x.mp4).at(-1), pic = thumb(n);
  const play = latest && h("button", { class: "btn", onclick: () => watch(`video/video-${n}/output/${latest.mp4}`, pic, play) }, `▶ Regarder ${latest.v}`);
  const curves = v.posts.flatMap(p => p.nets.filter(x => D.curves[`${x.n}:${x.id}`]).map(x => ({ name: "", label: `${NET[x.n]}, ${p.b}`, color: COLOR[p.b], pts: D.curves[`${x.n}:${x.id}`].map(([d, y]) => [Date.parse(d), y]) }))).filter(c => c.pts.length > 2);
  const posts = v.posts.filter(p => !p.draft), drafts = v.posts.length - posts.length;
  sheet.replaceChildren(h("div", { class: "sheet", tabindex: -1, autofocus: true }, h("button", { class: "btn close", onclick: () => sheet.close() }, "Fermer"),
    h("div", { class: "top" }, pic, h("div", {}, h("p", { class: "soft small", style: "margin:0" }, `n° ${n} · ${v.format} · par ${v.agent} · ${v.reserved ? "commencée le " + dm(v.reserved) : ""}`), h("h1", { style: "font-size:23px" }, v.title), v.concept && h("p", { class: "soft" }, "Idée : ", v.concept),
      v.measured && h("p", {}, h("strong", { style: "font-size:22px" }, fmt(v.views)), " vues en tout"), h("p", {}, play), h("p", { class: "small" }, h("a", { href: `${D.repo}/tree/main/video/video-${n}` }, "Dossier"), v.files.map(f => [" · ", h("a", { href: folder + f }, { "script.md": "Script", "TREATMENT.md": "Traitement", CREDITS: "Droits" }[f])])))),
    h2("Où elle est sortie"), posts.length ? h("ul", { class: "posts" }, posts.map(p => { const r = postRow(p); r.querySelector("time").textContent = dm(p.t); r.children[1].remove(); r.style.gridTemplateColumns = "48px minmax(0,1fr) auto"; r.querySelector(".t").textContent = `${day(p.t)} à ${hm(p.t)}`; return r; })) : h("p", { class: "soft" }, "Nulle part."), drafts ? h("p", { class: "soft small" }, `${plural(drafts, "brouillon")} dans Metricool, qui ne partent pas.`) : "",
    posts.some(p => p.nets.some(x => x.v != null)) && tableOf(["Réseau", ">Vues", ">J'aime", ">Comm.", ">Partages", ">Enreg.", ">Temps moyen", ">Zappeurs"], posts.flatMap(p => p.nets.filter(x => x.v != null).map(x => [`${NET[x.n]} (${SHORT[p.b]})`, fmt(x.v), fmt(x.l), fmt(x.c), fmt(x.sh), fmt(x.sa), x.w != null ? nf.format(Math.round(x.w * 10) / 10) + " s" : "–", x.sk != null ? pct(x.sk) : "–"]))),
    curves.length ? [h2("Vues, relevé après relevé"), curves.map(c => h("div", {}, h("p", { class: "small soft", style: "margin:8px 0 0" }, c.label), lineChart(`Vues sur ${c.label}`, [c], { height: 120, x: t => dm(new Date(t).toISOString()) })))] : "",
    v.ret ? [h2("Qui reste jusqu'où", "Part des gens encore là, seconde par seconde (Windsor)."), Object.entries(v.ret).map(([net, pts]) => h("div", {}, h("p", { class: "small soft", style: "margin:8px 0 0" }, NET[net]), lineChart(`Rétention ${NET[net]}`, [{ name: "", color: "var(--mono)", pts: pts.map(([a, b]) => [net === "youtube" ? Math.round(a * 100) : a, b * 100]) }], { height: 130, x: t => net === "youtube" ? `${t} %` : `${t} s`, y: y => Math.round(y) + " %" })))] : "",
    h2(plural(v.versions.length, "version")), v.versions.slice().reverse().map(x => h("div", { class: "ver" }, h("p", {}, h("strong", {}, x.v), " ", x.lang, " ", statusTag(x.status), " ", x.title && x.title), x.when && h("p", { class: "small" }, x.when), x.note && h("p", { class: "small soft" }, x.note), x.caption && h("p", { class: "cap" }, x.caption),
      x.mp4 && h("p", { class: "small" }, h("a", { href: `${folder}output/${x.mp4}` }, `MP4${x.mb ? ` (${nf.format(x.mb)} Mo)` : ""}`), x.sheet && [" · ", h("a", { href: `${folder}output/${x.mp4.replace(".mp4", "_sheet.jpg")}` }, "Planche d'images")])))));
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}

/* ---------- router ---------- */
const PAGES = { accueil: ["Accueil", pageHome], calendrier: ["Calendrier", pageCalendar], videos: ["Vidéos", pageVideos], carrousels: ["Carrousels", () => window.pageCarousels?.() || head("Carrousels", "Ouvre la version en ligne pour consulter les carrousels.")], chiffres: ["Chiffres", pageNumbers], decisions: ["Décisions", pageDecisions], idees: ["Idées et leçons", pageIdeas], usine: ["L'usine", pageFactory], welockin: ["WeLockIn", pageProduct] };
let page = "accueil", back = "accueil";
function render(keep = true) {
  const y = scrollY, [name, arg] = page.split("/"), entry = PAGES[name] || PAGES.accueil;
  drawings.length = 0; hideTip();
  main.replaceChildren(...[entry[1](arg)].flat(9).filter(x => x != null && x !== false && x !== ""));
  document.title = `${entry[0]} · L'usine WeLockIn`;
  const pending = { videos: sum(PENDING.map(x => x.wait.length)), carrousels: window.WLI_CAROUSELS?.filter(c => c.status === "pending" && c.distribution !== "automatic").length };
  document.getElementById("nav").replaceChildren(...Object.entries(PAGES).map(([k, [t]]) => h("a", { href: "#" + k, "aria-current": k === name ? "page" : null }, t, pending[k] ? h("b", { title: "versions qui attendent ta réponse" }, fmt(pending[k])) : "")));
  document.querySelector("nav [aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  scrollTo(0, keep ? y : 0);
}
function route() {
  const hash = decodeURIComponent(location.hash.slice(1)) || "accueil";
  if (hash.startsWith("video/")) { if (!main.children.length || main.querySelector("noscript")) render(false); return videoSheet(+hash.slice(6)); }
  if (sheet.open) { sheet.dataset.quiet = "1"; sheet.close(); }
  if (!PAGES[hash.split("/")[0]]) return;
  const same = page === hash && main.children.length > 1; page = back = hash;
  if (!same) render(false);
  if (hash === "videos") F.status = F.status === "prêtes" || F.status === "pas accepté" ? "" : F.status;
}
sheet.addEventListener("close", () => { if (sheet.dataset.quiet) delete sheet.dataset.quiet; else history.replaceState(null, "", "#" + back); sheet.replaceChildren(); });
sheet.addEventListener("click", e => { if (e.target === sheet) sheet.close(); });
addEventListener("hashchange", route);
const reads = Object.values(D.read_at).sort();
document.getElementById("fresh").textContent = `Mis à jour le ${dm(D.generated)} à ${hm(D.generated)}. Planning lu le ${reads.length ? `${dm(reads[0])} à ${hm(reads[0])}` : "–"}.`;
route();
