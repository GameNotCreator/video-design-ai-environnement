// from parts.js, as it is
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const P = (light, dark) => ({ light, dark });
const { t, second, hero, accent, muted, root } = system({ ground: P("#A5DDFE", "#012A3E"), well: P("#7DCFFE", "#003A54"), ink: P("#012333", "#E5F4FE"), gray: P("#012333BF", "#E5F4FEB8"), accent: P("#024E6E", "#85D2FE"), muted: P("#012333B8", "#E5F4FE9E") });
const DAY = 86400000, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const BRANDS = ["Welockin", "Welockin2", "Welockin4"], HOSTS = ["www.youtube.com", "www.tiktok.com", "www.instagram.com"];
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const text = v => (typeof v === "string" ? v.trim() : "");
const num = v => (typeof v === "number" && isFinite(v) ? Math.round(v) : -1);
const link = u => (HOSTS.some(h => u.startsWith("https://" + h + "/")) ? u : "");
const big = (n, locale) => (n < 0 ? "—" : new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(n));
const when = (ms, ctx) => formatOf(ctx.locale, { weekday: "short", hour: "2-digit", minute: "2-digit", timeZone: ctx.timeZone }).format(new Date(ms));

widget = {
  layout: 2,
  initialState: { at: 0, views: 0, posted: 0, planned: 0, posts: [] },
  refreshMinutes: 60,
  // The iPhone puts the newest data.json under "data", then runs load(). Each level is tested: a run can write less.
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN, s = ctx.state;
    s.at = isNaN(at) ? 0 : at;
    s.views = d ? Math.max(0, num(d.views)) : 0;
    s.posted = d ? Math.max(0, num(d.posted)) : 0;
    s.planned = d ? Math.max(0, num(d.planned)) : 0;
    s.posts = (d && Array.isArray(d.posts) ? d.posts : []).filter(p => p && text(p.vid) && !isNaN(Date.parse(p.time))).slice(0, 40)
      .map(p => ({ vid: text(p.vid), brand: text(p.brand), at: Date.parse(p.time), live: p.live === true, views: num(p.views), split: text(p.split), url: link(text(p.url)) }));
  },
  timeline(ctx) {
    return [...new Set(ctx.state.posts.filter(p => !p.live && p.at > ctx.now).map(p => p.at))].sort((a, b) => a - b).slice(0, 4).map(at => ({ at: at + 60000, state: {} }));
  },
  render(ctx) {
    const s = ctx.state, f = ctx.family, small = f === "small", wide = f === "extraWide", xl = f === "extraLarge", tall = f === "large" || xl || wide;
    const base = { ...root, spacing: 0, align: "leading" }, W = (wide ? (ctx.width - 72) / 2 : ctx.width - 40);
    const old = s.at > 0 && ctx.now - s.at > 2 * DAY;
    const ahead = s.posts.filter(p => !p.live && p.at > ctx.now), nextAt = ahead.length ? Math.min(...ahead.map(p => p.at)) : 0;
    const nextVids = ahead.filter(p => p.at === nextAt).map(p => p.vid).join(" · ");
    // The motif: 1 column of 3 dots per slot, 1 row per brand. Posted = strong, the stronger the more views; to come = faint mark.
    const slots = [...new Set(s.posts.map(p => p.at))].sort((a, b) => a - b), most = Math.max(1, ...s.posts.map(p => p.views));
    const grid = (w, h) => { const n = Math.max(slots.length, 1), pitch = Math.min(w / n, h / 3);
      const data = slots.length ? slots.flatMap(at => BRANDS.map(b => { const p = s.posts.find(q => q.at === at && q.brand === b); return !p ? null : p.live ? 0.55 + 0.45 * Math.max(0, p.views) / most : 0; })) : Array(9).fill(0);
      return Dots({ data, rows: 3, gap: 0.3, shape: "circle", color: accent, width: pitch * n, height: pitch * 3, privacy: true, label: s.posted + " posts publiés sur " + s.planned }); };
    const meta = z => old ? HStack({ spacing: 4, ...LEFT }, small ? null : second("Relevé", z), Text({ date: s.at, style: "relative", font: z, color: muted, lineLimit: 1, ...LEFT }))
      : second(s.at ? s.posted + " sur " + s.planned + " publiés" : "Relevé demain", z, LEFT);
    const next = z => second(nextAt ? "Prochain " + when(nextAt, ctx) + " · " + nextVids : "Rien de programmé", z, { ...LEFT, minScale: 0.85 });
    const head = (z, h) => VStack({ align: "leading", spacing: 4, height: h, frameAlign: "topLeading" }, hero("Vues des posts", s.at ? big(s.views, ctx.locale) : "—", z, { privacy: true }), meta(z > 28 ? 15 : 13));
    // A row: the video and its brand, the hour; the split by network, or the title of what comes. The views at right.
    const row = (p, h) => {
      const late = !p.live && p.at <= ctx.now;
      const body = HStack({ spacing: 12, height: h, ...LEFT },
        VStack({ align: "leading", spacing: 4, ...LEFT },
          HStack({ spacing: 6, ...LEFT }, t(p.vid + " · " + p.brand, 13, "semibold", { layoutPriority: 1 }), t(when(p.at, ctx), 13, "regular", { color: muted, fixedSize: true }), Spacer({ minLength: 0 })),
          second(p.live ? p.split || "Publié" : late ? "Parti, chiffres demain" : "Programmé", 13, { ...LEFT, privacy: true })),
        p.live ? t(big(p.views, ctx.locale), 13, "bold", { color: accent, monospacedDigit: true, width: 52, textAlign: "trailing", frameAlign: "trailing", privacy: true })
          : Icon(late ? "hourglass" : "clock", { font: 17, color: muted, width: 52, frameAlign: "trailing", label: late ? "Chiffres demain" : "Programmé" }));
      return p.url ? Link(p.url, body) : body;
    };
    const list = (n, H) => s.posts.length
      ? List({ id: "posts", spacing: 0 }, Header({ height: 32 }, t(s.posts.length + " posts suivis", 17, "semibold", { minScale: 0.9, ...LEFT })), s.posts.map(p => row(p, (H - 32) / n)))
      : VStack({ ...FULL, spacing: 6, align: "leading", frameAlign: "topLeading" }, t(s.at ? "Aucun post programmé" : "Premier relevé demain", 17, "semibold", LEFT), second(s.at ? "Rien à suivre pour l'instant" : "Chaque matin vers 7 h", 15, LEFT));
    // A block of a new kind for the tallest sizes: posts and views by brand.
    const brands = () => HStack({ spacing: 12, height: 56, ...LEFT }, BRANDS.map(b => { const mine = s.posts.filter(p => p.brand === b), live = mine.filter(p => p.live);
      return VStack({ align: "leading", spacing: 4, maxWidth: "infinity", frameAlign: "leading" }, t(b, 13, "semibold"), second(big(live.reduce((a, p) => a + Math.max(0, p.views), 0), ctx.locale) + " vues", 13, { privacy: true }), second(live.length + " sur " + mine.length, 13, { color: muted })); }));
    if (small) return VStack({ ...base, padding: { horizontal: 4, bottom: 4 } }, head(34, 80), Spacer({ minLength: 0 }), grid(ctx.width - 40, 26));
    if (f === "medium") return VStack({ ...base, padding: { horizontal: 4, bottom: 4 } },
      HStack({ align: "top", spacing: 16, ...LEFT }, head(34, 82), VStack({ align: "trailing", spacing: 0, height: 82, frameAlign: "topTrailing" }, Spacer({ minLength: 0 }), grid(140, 52))),
      Spacer({ minLength: 0 }), next(15));
    const top = VStack({ align: "leading", spacing: 12, width: W }, HStack({ align: "top", spacing: 16, ...LEFT }, head(34, 82), VStack({ height: 82, frameAlign: "bottomTrailing" }, Spacer({ minLength: 0 }), grid(W * 0.45, 52))), f === "large" ? null : next(15));
    if (wide) return HStack({ ...root, align: "top", spacing: 32, padding: { horizontal: 4 } }, VStack({ align: "leading", spacing: 16, width: W, height: ctx.height - 40 }, top, brands(), Spacer({ minLength: 0 })), VStack({ width: W, height: ctx.height - 40 }, list(5, ctx.height - 40)));
    const room = ctx.height - 40 - (xl ? 112 + 12 + 68 : 82 + 12);
    return VStack({ ...base, spacing: 12, padding: { horizontal: 4 } }, top, xl ? brands() : null, list(xl ? 5 : 4, room));
  },
  lockScreen: {
    circular: ctx => Gauge({ value: Math.min(ctx.state.posted, Math.max(ctx.state.planned, 1)), max: Math.max(ctx.state.planned, 1), valueLabel: String(ctx.state.posted), label: "Posts", style: "circularCapacity" }),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Posts WeLockIn", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(big(ctx.state.views, ctx.locale) + " vues", { font: 15, lineLimit: 1, minScale: 0.6, privacy: true }), Text(ctx.state.posted + " sur " + ctx.state.planned + " publiés", { font: 15, lineLimit: 1, color: "secondary" })),
    inline: ctx => Text(big(ctx.state.views, ctx.locale) + " vues · " + ctx.state.posted + "/" + ctx.state.planned + " posts", { lineLimit: 1, minScale: 0.6 }),
  },
  extraWide: ctx => widget.render(ctx),
};
