// UGC edit kit: one talking-head clip + word captions + slides, real app screens, memes, notifications, end card.
// Everything is a pure function of the frame. Times are seconds of the finished cut.
import React from "react";
import { AbsoluteFill, Easing, Freeze, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import "../lib/brand-fonts";
import sprites from "../../public/ugc/sprites.json";

loadFont({ family: "Anton", url: staticFile("fonts/Anton.woff2"), weight: "400" });

export const C = { red: "#C41919", web: "#C8402F", cream: "#F5F0E8", light: "#FBF8F2", ink: "#1A1714", grey: "#6F6759" };
export const SANS = "Figtree, sans-serif";
export const SERIF = "'EB Garamond', serif";
export const BIG = "Anton, sans-serif";
const u = (f: string) => staticFile(`ugc/${f}`);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Dubbed versions: the edit keeps its own clock; `knots` = [seconds in the film, seconds in the edit]. */
export type Dub = { lang: string; knots: [number, number][] };
export const DubCtx = React.createContext<Dub | null>(null);
const pw = (k: [number, number][], x: number, i: 0 | 1, j: 0 | 1) => {
  let q = 0; while (q + 2 < k.length && x >= k[q + 1][i]) q++;
  const a = k[q], b = k[q + 1];
  return a[j] + (x - a[i]) * (x > k[k.length - 1][i] ? 1 : (b[j] - a[j]) / (b[i] - a[i]));
};
export const useT = () => { const d = React.useContext(DubCtx), t = useCurrentFrame() / 30; return d ? pw(d.knots, t, 0, 1) : t; };
/** edit time -> film time */
export const useFilmTime = () => { const d = React.useContext(DubCtx); return (t: number) => (d ? pw(d.knots, t, 1, 0) : t); };
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const ease = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
export const pop = (t: number, a: number, d = 0.28) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.5)) });
export const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], cl);

/** Mount children for [a, b] s, with a short fade/scale out. */
export const At: React.FC<{ a: number; b: number; out?: number; children: React.ReactNode }> = ({ a, b, out = 0.14, children }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  return <AbsoluteFill style={{ opacity: out ? 1 - lin(t, b - out, b) : 1 }}>{children}</AbsoluteFill>;
};
export const Box: React.FC<{ x: number; y: number; w?: number; h?: number; s?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, s, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...s }}>{children}</div>
);

// ───────────────────────── footage
export type Cam = "full" | "bot" | "top" | "pip" | "off";
export type CamKey = [number, Cam, number?]; // time, layout, zoom
export type Face = { x: number; y: number; pip: number };
const rects: Record<Cam, [number, number, number, number, number]> = {
  full: [0, 0, 1080, 1920, 0], bot: [0, 850, 1080, 1070, 0], top: [0, 0, 1080, 930, 0], pip: [395, 1062, 280, 280, 140], off: [395, 2000, 280, 280, 140],
};
export const Footage: React.FC<{ src: string; cam: CamKey[]; cuts: number[]; face: Face; grade?: (t: number) => string; shake?: number[]; end: number }> = ({ src, cam, cuts, face, grade, shake = [], end }) => {
  const t = useT();
  let i = 0;
  while (i + 1 < cam.length && t >= cam[i + 1][0]) i++;
  const cur = cam[i], prev = cam[Math.max(0, i - 1)];
  const p = i === 0 || cur[1] === prev[1] ? 1 : ease(t, cur[0], 0.28);
  const nCut = cuts.filter((c) => c > 0.05 && c <= t + 0.001).length;
  const zOf = (k: CamKey) => (k[1] === "pip" || k[1] === "off" ? face.pip : k[1] === "full" ? (k[2] ?? 1) + (nCut % 2) * 0.07 + 0.018 * (t - k[0]) : (k[2] ?? 1.04) + (nCut % 2) * 0.05);
  const cyOf = (k: CamKey) => (k[1] === "bot" ? face.y + 0.125 : k[1] === "top" ? face.y - 0.02 : k[1] === "full" ? face.y + 0.02 : face.y);
  const R = rects[cur[1]].map((v, j) => mix(rects[prev[1]][j], v, p));
  const shaking = shake.some((s) => t >= s && t < s + 0.3);
  const z = mix(zOf(prev), zOf(cur), p) + (shaking ? 0.05 : 0), cy = mix(cyOf(prev), cyOf(cur), p);
  const [x, y, w, h, rad] = R;
  const vw = 1080 * z, vh = 1920 * z;
  let sx = 0, sy = 0;
  for (const s of shake) if (t >= s && t < s + 0.3) { const k = 1 - (t - s) / 0.3, f = Math.round((t - s) * 30); sx += [18, -16, 12, -9, 7, -5, 3, -2, 1][f] * k || 0; sy += [-12, 14, -9, 8, -5, 4, -2, 1, 0][f] * k || 0; }
  const pipMix = cur[1] === "pip" ? p : prev[1] === "pip" ? 1 - p : 0;
  const L = Math.min(0, Math.max(w - vw, w / 2 - face.x * vw + sx)), T = Math.min(0, Math.max(h - vh, h / 2 - cy * vh + sy - (shaking ? 20 : 0)));
  if (t >= end) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: rad, overflow: "hidden", boxShadow: pipMix > 0 ? `0 0 0 ${10 * pipMix}px ${C.red}, 0 18px 50px rgba(0,0,0,.35)` : undefined, background: "#000" }}>
      <OffthreadVideo muted src={staticFile(src)} style={{ position: "absolute", left: L, top: T, width: vw, height: vh, maxWidth: "none", filter: grade?.(t) }} />
    </div>
  );
};
/** Soft dark gradients so captions stay readable on any footage. */
export const Shade: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <AbsoluteFill style={{ opacity: o, background: "linear-gradient(180deg, rgba(0,0,0,.38) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 52%, rgba(0,0,0,.42) 78%, rgba(0,0,0,.5) 100%)" }} />
);

// ───────────────────────── captions
export type Word = [string, number, number];
export type CapStyle = "pill" | "anton" | "serif";
type Group = { w: Word[]; a: number; b: number };
export const groupWords = (words: Word[], maxChars: number, maxWords: number): Group[] => {
  const g: Group[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) g.push({ w: cur, a: cur[0][1], b: cur[cur.length - 1][2] }); cur = []; };
  words.forEach((w, i) => {
    const len = cur.reduce((s, x) => s + x[0].length + 1, 0) + w[0].length;
    if (cur.length && (len > maxChars || cur.length >= maxWords)) flush();
    cur.push(w);
    const nx = words[i + 1];
    if (/[.,!?:]$/.test(w[0]) || (nx && nx[1] - w[2] > 0.3)) flush();
  });
  flush();
  g.forEach((x, i) => { const nx = g[i + 1]; x.b = nx && nx.a - x.b < 0.55 ? nx.a : x.b + 0.25; });
  return g;
};
export const Captions: React.FC<{ words: Word[]; style?: CapStyle; y: (t: number) => number; hide?: [number, number][]; accent?: string; paper?: (t: number) => boolean }> = ({ words, style = "pill", y, hide = [], accent = C.red, paper }) => {
  const t = useT();
  const groups = React.useMemo(() => groupWords(words, style === "anton" ? 17 : 19, style === "serif" ? 5 : 4), [words, style]);
  const g = groups.find((x) => t >= x.a - 0.03 && t < x.b);
  if (!g || hide.some(([a, b]) => t >= a && t < b)) return null;
  const p = pop(t, g.a - 0.03, 0.16), onPaper = paper?.(t) ?? false;
  const long = g.w.reduce((s, x) => s + x[0].length + 1, 0);
  const size = style === "anton" ? (long > 15 ? 98 : 112) : style === "serif" ? 98 : long > 17 ? 76 : 84;
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top: y(t), transform: `translateY(-50%) scale(${style === "serif" ? 1 : 0.86 + 0.14 * p})`, opacity: style === "serif" ? ease(t, g.a - 0.03, 0.18) : 1, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: style === "anton" ? "6px 24px" : style === "serif" ? "0 20px" : "8px 6px" }}>
      {g.w.map((w, i) => {
        const on = t >= w[1] - 0.03 && (i === g.w.length - 1 || t < g.w[i + 1][1] - 0.03);
        const said = t >= w[1] - 0.03;
        if (style === "pill")
          return <span key={i} style={{ font: `900 ${size}px ${SANS}`, letterSpacing: -1.5, lineHeight: 1.12, color: on || !onPaper ? "#fff" : C.ink, padding: "2px 14px 8px", borderRadius: 20, background: on ? accent : "transparent", textShadow: on || onPaper ? "none" : "0 0 14px rgba(0,0,0,.7), 0 5px 0 rgba(0,0,0,.55)", WebkitTextStroke: on ? undefined : "0", transform: `scale(${on ? 1.03 : 1})` }}>{w[0]}</span>;
        if (style === "anton")
          return <span key={i} style={{ font: `400 ${size}px ${BIG}`, textTransform: "uppercase", lineHeight: 1.12, color: on ? "#fff" : "#fff", opacity: said ? 1 : 0.35, WebkitTextStroke: `${on ? 18 : 14}px ${on ? accent : C.ink}`, paintOrder: "stroke fill", transform: `scale(${on ? 1.05 : 1})` }}>{w[0]}</span>;
        return <span key={i} style={{ font: `italic 600 ${size}px ${SERIF}`, lineHeight: 1.1, color: C.cream, opacity: said ? 1 : 0.42, textShadow: "0 0 24px rgba(0,0,0,.9), 0 3px 10px rgba(0,0,0,.8)" }}>{w[0]}</span>;
      })}
    </div>
  );
};

// ───────────────────────── text blocks
/** Native-looking white hook box, one entry per line. */
export const Hook: React.FC<{ a: number; b: number; lines: string[]; y?: number; size?: number; rot?: number }> = ({ a, b, lines, y = 250, size = 80, rot = -1.5 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const o = lin(t, b - 0.16, b);
  return (
    <div style={{ position: "absolute", left: 60, width: 900, top: y - 40 * o, opacity: 1 - o, display: "flex", flexDirection: "column", alignItems: "center", transform: `rotate(${rot}deg)` }}>
      {lines.map((l, i) => {
        const p = a === 0 ? 1 : pop(t, a + i * 0.1);
        return <div key={i} style={{ font: `900 ${size}px ${SANS}`, letterSpacing: -2, lineHeight: 1.06, padding: "12px 34px 18px", marginTop: i ? -6 : 0, borderRadius: 24, background: i === lines.length - 1 && lines.length > 1 ? C.red : "#fff", color: i === lines.length - 1 && lines.length > 1 ? "#fff" : C.ink, transform: `scale(${p})`, boxShadow: "0 12px 34px rgba(0,0,0,.28)", whiteSpace: "nowrap" }}>{l}</div>;
      })}
    </div>
  );
};
export const Impact: React.FC<{ a: number; b: number; text: string; y?: number; size?: number; color?: string; rot?: number }> = ({ a, b, text, y = 420, size = 300, color = "#fff", rot = -4 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = lin(t, a, a + 0.12);
  return <div style={{ position: "absolute", left: 0, width: 1080, top: y, textAlign: "center", font: `400 ${size}px ${BIG}`, lineHeight: 1.05, color, WebkitTextStroke: `${size * 0.11}px ${C.ink}`, paintOrder: "stroke fill", transform: `rotate(${rot}deg) scale(${mix(1.9, 1, p) + 0.02 * (t - a)})`, opacity: p, whiteSpace: "pre-line" }}>{text}</div>;
};
export const Stamp: React.FC<{ a: number; b: number; text: string; x?: number; y: number; size?: number; rot?: number; bg?: string }> = ({ a, b, text, x = 540, y, size = 110, rot = -9, bg = "rgba(251,248,242,.96)" }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = lin(t, a, a + 0.1);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${mix(2, 1, p)})`, opacity: p, font: `400 ${size}px ${BIG}`, color: C.red, border: `${size * 0.09}px solid ${C.red}`, borderRadius: 18, padding: `${size * 0.06}px ${size * 0.28}px`, background: bg, whiteSpace: "nowrap", letterSpacing: 2, boxShadow: "0 14px 40px rgba(0,0,0,.3)" }}>{text}</div>;
};

// ───────────────────────── sprites (Noto animated emoji, mascot)
type SpriteName = keyof typeof sprites;
export const Sprite: React.FC<{ n: string; size: number; t0?: number; hold?: number; fps?: number; style?: React.CSSProperties }> = ({ n, size, t0 = 0, hold, fps = 10, style }) => {
  const t = useT(), m = sprites[n as SpriteName];
  const f = hold ?? Math.floor(Math.max(0, t - t0) * fps) % m.n;
  const s = size / m.w;
  return (
    <div style={{ width: size, height: m.h * s, overflow: "hidden", position: "relative", ...style }}>
      <Img src={u(`${n}.webp`)} style={{ position: "absolute", maxWidth: "none", width: m.c * m.w * s, height: m.r * m.h * s, left: -(f % m.c) * size, top: -Math.floor(f / m.c) * m.h * s }} />
    </div>
  );
};
export const Sticker: React.FC<{ n: string; a: number; b: number; x: number; y: number; size?: number; rot?: number }> = ({ n, a, b, x, y, size = 220, rot = 0 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = pop(t, a, 0.24) * (1 - lin(t, b - 0.12, b));
  return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, transform: `scale(${p}) rotate(${rot}deg)`, filter: "drop-shadow(0 10px 18px rgba(0,0,0,.35))" }}><Sprite n={`e-${n}`} size={size} t0={a} /></div>;
};
/** The brand mascot peeking from below, with a speech bubble. */
export const Peek: React.FC<{ a: number; b: number; text: string; y?: number; x?: number; size?: number }> = ({ a, b, text, y = 1130, x = 70, size = 470 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = ease(t, a, 0.3) * (1 - lin(t, b - 0.18, b));
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, width: size, height: size * 0.86, overflow: "hidden", background: C.cream, borderRadius: size * 0.2, transform: `scale(${p}) rotate(-3deg)`, boxShadow: "0 18px 44px rgba(0,0,0,.4)" }}><div style={{ position: "absolute", left: "4%", bottom: 0, transform: `translateY(${(1 - ease(t, a + 0.12, 0.3)) * 100}%)` }}><Sprite n="mascot" size={size * 0.92} t0={a} fps={8} /></div></div>
      <div style={{ position: "absolute", left: x + size - 10, top: y - 10, transformOrigin: "0% 100%", transform: `scale(${pop(t, a + 0.2)})`, opacity: p, background: "#fff", color: C.ink, font: `800 62px ${SANS}`, letterSpacing: -1, padding: "18px 30px 24px", borderRadius: "34px 34px 34px 6px", boxShadow: "0 12px 34px rgba(0,0,0,.3)", whiteSpace: "pre-line", lineHeight: 1.08 }}>{text}</div>
    </>
  );
};

// ───────────────────────── slides
export const Paper: React.FC<{ a: number; b: number; h?: number; y?: number; dark?: boolean; children?: React.ReactNode }> = ({ a, b, h = 1920, y = 0, dark, children }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = ease(t, a, 0.26);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: h, overflow: "hidden", clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`, background: dark ? "radial-gradient(120% 90% at 50% 40%, #26201b 0%, #12100e 70%)" : `radial-gradient(circle, rgba(26,23,20,.10) 2.2px, transparent 2.6px) 0 0/44px 44px, ${C.cream}` }}>{children}</div>
  );
};
export const SlideTitle: React.FC<{ a: number; children: string; n?: string; y?: number; dark?: boolean; size?: number }> = ({ a, children, n, y = 226, dark, size = 72 }) => {
  const t = useT(), p = ease(t, a + 0.08, 0.3);
  return (
    <div style={{ position: "absolute", left: 70, top: y, width: 860, display: "flex", alignItems: "center", gap: 26, opacity: p, transform: `translateX(${(1 - p) * -60}px)` }}>
      {n && <div style={{ flex: "none", width: 96, height: 96, borderRadius: 48, background: C.red, color: "#fff", font: `900 60px/92px ${SANS}`, textAlign: "center" }}>{n}</div>}
      <div style={{ font: `900 ${size}px ${SANS}`, letterSpacing: -2.4, lineHeight: 1.02, color: dark ? C.cream : C.ink, whiteSpace: "pre-line" }}>{children}</div>
    </div>
  );
};
/** A crop of the real product video (public/ugc/app-demo.mp4, from welock.in), played from `from` at `rate`. */
export const Demo: React.FC<{ a: number; b: number; from: number; rate?: number; hold?: number; crop: [number, number, number, number]; x: number; y: number; w: number; rad?: number }> = ({ a, b, from, rate = 1, hold, crop, x, y, w, rad = 34 }) => {
  const t = useT(), film = useFilmTime(), now = useCurrentFrame();
  if (t < a || t >= b) return null;
  const s = w / crop[2], p = ease(t, a, 0.3);
  const len = hold ? Math.round(((hold - from) / rate) * 30) : 1e6;
  const vid = <OffthreadVideo muted src={u("app-demo.mp4")} startFrom={Math.round(from * 30)} playbackRate={rate} style={{ position: "absolute", maxWidth: "none", width: 1280 * s, height: 720 * s, left: -crop[0] * s, top: -crop[1] * s }} />;
  const f0 = Math.round(film(a) * 30), f = now - f0;
  return (
    <div style={{ position: "absolute", left: x, top: y + (1 - p) * 90, opacity: p, width: w, height: crop[3] * s, borderRadius: rad, overflow: "hidden", boxShadow: "0 26px 70px rgba(26,23,20,.30), 0 0 0 2px rgba(26,23,20,.08)", background: C.light }}>
      <Sequence from={f0} layout="none"><Freeze frame={len} active={f >= len}>{vid}</Freeze></Sequence>
    </div>
  );
};
export const ImgCard: React.FC<{ src: string; iw: number; ih: number; crop: [number, number, number, number]; x: number; y: number; w: number; rad?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ src, iw, ih, crop, x, y, w, rad = 30, style, children }) => {
  const s = w / crop[2];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: crop[3] * s, borderRadius: rad, overflow: "hidden", ...style }}>
      <Img src={u(src)} style={{ position: "absolute", maxWidth: "none", width: iw * s, height: ih * s, left: -crop[0] * s, top: -crop[1] * s }} />
      {children}
    </div>
  );
};
/** The app's own "Select apps" phone screen. */
export const SelectApps: React.FC<{ a: number; x: number; y: number; w: number }> = ({ a, x, y, w }) => {
  const t = useT(), p = ease(t, a, 0.4), k = w / 540;
  const taps = [[115, 313], [220, 313], [326, 313], [326, 434], [115, 556]];
  return (
    <div style={{ position: "absolute", left: x, top: y + (1 - p) * 500, width: w, height: 720 * k, WebkitMaskImage: "linear-gradient(180deg,#000 80%,transparent 98%)" }}>
      <div style={{ position: "absolute", left: 50 * k, top: 30 * k, width: 450 * k, height: 690 * k, background: "#fffefb", borderRadius: `${58 * k}px ${58 * k}px 0 0` }} />
      <Img src={u("select-apps.webp")} style={{ position: "absolute", width: w }} />
      {taps.map(([cx, cy], i) => { const q = lin(t, a + 0.45 + i * 0.22, a + 0.85 + i * 0.22); return q > 0 && q < 1 ? <div key={i} style={{ position: "absolute", left: (cx - 60) * k, top: (cy - 60) * k, width: 120 * k, height: 120 * k, borderRadius: "50%", border: `${7 * k}px solid ${C.red}`, opacity: 1 - q, transform: `scale(${0.6 + q})` }} /> : null; })}
    </div>
  );
};

// ───────────────────────── phone / OS elements
export const Lock: React.FC<{ size: number; p?: number; color?: string }> = ({ size, p = 1, color = C.red }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120"><path d="M26 58V36a24 24 0 0 1 48 0v22" transform={`translate(0 ${-14 * (1 - p)}) rotate(${24 * (1 - p)} 74 58)`} fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" /><rect x="10" y="52" width="80" height="62" rx="16" fill={color} /><circle cx="50" cy="78" r="8" fill={C.light} /><rect x="46" y="80" width="8" height="18" rx="4" fill={C.light} /></svg>
);
export const fmt = (s: number, h = true) => { s = Math.max(0, Math.round(s)); const p = (n: number) => String(n).padStart(2, "0"); return h ? `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}` : `${p(Math.floor(s / 60))}:${p(s % 60)}`; };
/** The app's running session: thin red ring and serif digits (vector copy of its timer screen, so it stays sharp). */
export const Ring: React.FC<{ x: number; y: number; d: number; left: number; total: number; label?: string; dark?: boolean; sub?: string }> = ({ x, y, d, left, total, label, dark = true, sub }) => (
  <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d }}>
    <svg width={d} height={d} viewBox="0 0 200 200" style={{ position: "absolute" }}><circle cx="100" cy="100" r="93" fill={dark ? "#15120f" : "#fffefb"} stroke={dark ? "#3a322b" : "#e4dccd"} strokeWidth="5" /><circle cx="100" cy="100" r="93" fill="none" stroke={C.red} strokeWidth="5" strokeLinecap="round" strokeDasharray={584.3} strokeDashoffset={584.3 * (1 - left / total)} transform="rotate(-90 100 100)" /></svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      {label && <div style={{ font: `700 ${d * 0.06}px ${SANS}`, color: dark ? C.cream : C.ink, opacity: 0.8 }}>{label}</div>}
      <div style={{ font: `800 ${d * 0.2}px ${SANS}`, letterSpacing: -d * 0.006, fontVariantNumeric: "tabular-nums", color: dark ? C.cream : C.ink, lineHeight: 1.1 }}>{fmt(left)}</div>
      {sub && <div style={{ font: `600 ${d * 0.058}px ${SANS}`, color: dark ? "#b9ad9b" : C.grey }}>{sub}</div>}
    </div>
  </div>
);
export const Notif: React.FC<{ a: number; b: number; y: number; title: string; body: string; when?: string; icon?: string; x?: number; w?: number }> = ({ a, b, y, title, body, when = "now", icon, x = 60, w = 900 }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = pop(t, a, 0.32), o = lin(t, b - 0.15, b);
  return (
    <div style={{ position: "absolute", left: x, top: y - (1 - p) * 260 - o * 60, width: w, opacity: Math.min(1, p) * (1 - o), borderRadius: 46, background: "rgba(248,246,242,.97)", boxShadow: "0 18px 50px rgba(0,0,0,.35)", padding: "20px 32px 22px 22px", boxSizing: "border-box", display: "flex", gap: 26, alignItems: "center" }}>
      {icon ? <div style={{ width: 104, height: 104, borderRadius: 59, background: "#e9e1d3", display: "grid", placeItems: "center", flex: "none" }}><Sprite n={`e-${icon}`} size={80} t0={a} /></div> : <Img src={u("logo-mascot.png")} style={{ width: 104, height: 104, borderRadius: 28, flex: "none", boxShadow: "0 0 0 2px rgba(0,0,0,.07)" }} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", font: `800 42px ${SANS}`, color: C.ink, letterSpacing: -0.8 }}><span>{title}</span><span style={{ fontWeight: 500, fontSize: 36, color: "#8b8375" }}>{when}</span></div>
        <div style={{ font: `600 46px ${SANS}`, color: "#322c26", lineHeight: 1.12, letterSpacing: -0.8, whiteSpace: "pre-line" }}>{body}</div>
      </div>
    </div>
  );
};
export const Bubble: React.FC<{ a: number; me?: boolean; y: number; text: string; who?: string; size?: number }> = ({ a, me, y, text, who, size = 62 }) => {
  const t = useT();
  if (t < a) return null;
  const p = pop(t, a, 0.24);
  return (
    <div style={{ position: "absolute", top: y, ...(me ? { right: 130 } : { left: 70 }), transformOrigin: me ? "100% 100%" : "0% 100%", transform: `scale(${p})` }}>
      {who && <div style={{ font: `700 36px ${SANS}`, color: C.grey, margin: "0 0 4px 26px" }}>{who}</div>}
      <div style={{ display: "inline-block", font: `600 ${size}px ${SANS}`, letterSpacing: -1, lineHeight: 1.1, padding: "18px 34px 24px", borderRadius: me ? "44px 44px 10px 44px" : "44px 44px 44px 10px", background: me ? C.red : "#fff", color: me ? "#fff" : C.ink, boxShadow: "0 8px 22px rgba(26,23,20,.14)" }}>{text}</div>
    </div>
  );
};
/** Generic endless short-video feed (no platform UI copied). */
export const Feed: React.FC<{ x: number; y: number; w: number; h: number; speed?: number; seed?: number; rad?: number; t0?: number }> = ({ x, y, w, h, speed = 2.2, seed = 0, rad = 56, t0 = 0 }) => {
  const t = useT() - t0;
  const pos = Math.floor(t * speed) + Easing.out(Easing.cubic)(Math.min(1, ((t * speed) % 1) * 2.2));
  const cols = [["#5b2a86", "#e0457b"], ["#0b5d7a", "#38c5b0"], ["#a33b12", "#f2a541"], ["#1f2a6b", "#6b8cff"], ["#0f5132", "#8bd450"], ["#6b1230", "#ff7a8a"]];
  const faces = ["joy", "scream", "fire", "weary", "partyface", "cool", "skull", "flushed"];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: rad, background: "#0c0a09", padding: w * 0.03, boxSizing: "border-box", boxShadow: "0 26px 60px rgba(0,0,0,.4)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: rad * 0.8 }}>
        {[0, 1].map((k) => { const i = Math.floor(pos) + k + seed, c = cols[((i % 6) + 6) % 6]; const yy = (k - (pos % 1)) * 100; return (
          <div key={k} style={{ position: "absolute", left: 0, top: `${yy}%`, width: "100%", height: "100%", background: `linear-gradient(160deg, ${c[0]}, ${c[1]})` }}>
            <div style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%,-50%)" }}><Sprite n={`e-${faces[((i * 3) % 8 + 8) % 8]}`} size={w * 0.46} /></div>
            {[0, 1, 2].map((q) => <div key={q} style={{ position: "absolute", right: "6%", top: `${48 + q * 13}%`, width: w * 0.105, height: w * 0.105, borderRadius: "50%", background: "rgba(255,255,255,.85)" }} />)}
            <div style={{ position: "absolute", left: "7%", bottom: "12%", width: "52%", height: h * 0.022, borderRadius: 20, background: "rgba(255,255,255,.9)" }} /><div style={{ position: "absolute", left: "7%", bottom: "7%", width: "38%", height: h * 0.022, borderRadius: 20, background: "rgba(255,255,255,.55)" }} />
          </div>); })}
      </div>
    </div>
  );
};
/** Classic white meme card: text on top, picture below. */
export const Meme: React.FC<{ a: number; b: number; text: string; y?: number; w?: number; rot?: number; children?: React.ReactNode; h?: number; zoom?: boolean }> = ({ a, b, text, y = 250, w = 780, rot = -2, children, h = 340, zoom = true }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = pop(t, a, 0.24), o = lin(t, b - 0.12, b), z = zoom ? 1.12 + 0.55 * lin(t, a, b) : 1.1;
  return (
    <div style={{ position: "absolute", left: 510 - w / 2, top: y, width: w, background: "#fff", borderRadius: 18, boxShadow: "0 24px 60px rgba(0,0,0,.45)", overflow: "hidden", transform: `rotate(${rot}deg) scale(${p * (1 - 0.15 * o)})`, opacity: 1 - o }}>
      <div style={{ font: `700 58px ${SANS}`, letterSpacing: -1.2, lineHeight: 1.1, color: "#111", padding: "22px 30px 24px", whiteSpace: "pre-line" }}>{text}</div>
      <div style={{ position: "relative", width: "100%", height: h, overflow: "hidden", background: "#222" }}>{children ?? <Img src={u("cat.png")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`, transformOrigin: "62% 42%" }} />}</div>
    </div>
  );
};

// ───────────────────────── brand
export const LogoPop: React.FC<{ a: number; b: number; y?: number; size?: number; label?: string }> = ({ a, b, y = 250, size = 300, label }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = pop(t, a, 0.3), o = lin(t, b - 0.15, b), q = lin(t, a, a + 0.5);
  return (
    <div style={{ position: "absolute", left: 0, width: 1020, top: y, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - o }}>
      <div style={{ position: "absolute", top: 0, width: size, height: size, borderRadius: size * 0.22, border: `12px solid ${C.red}`, transform: `scale(${1 + q * 0.9})`, opacity: 1 - q, boxSizing: "border-box" }} />
      <Img src={u("logo-mascot.png")} style={{ width: size, height: size, borderRadius: size * 0.22, transform: `scale(${p})`, boxShadow: "0 24px 60px rgba(0,0,0,.45)" }} />
      {label && <div style={{ marginTop: 22, font: `900 76px ${SANS}`, letterSpacing: -2.5, color: "#fff", background: C.ink, borderRadius: 24, padding: "6px 32px 14px", transform: `scale(${pop(t, a + 0.1)})` }}>{label}</div>}
    </div>
  );
};
export const Badge: React.FC<{ a: number; b: number; y?: number; w?: number; file?: string }> = ({ a, b, y = 270, w = 620, file = "app-store-badge.svg" }) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const p = pop(t, a, 0.32), pulse = 1 + 0.025 * Math.sin((t - a) * 7) * lin(t, a + 0.3, a + 0.5);
  return <Img src={u(file)} style={{ position: "absolute", left: 510 - w / 2, top: y, width: w, transform: `scale(${p * pulse})`, filter: "drop-shadow(0 18px 36px rgba(0,0,0,.45))" }} />;
};
export const Flash: React.FC<{ at: number[]; color?: string }> = ({ at, color = "#fff" }) => {
  const t = useT();
  const o = Math.max(0, ...at.map((a) => (t >= a && t < a + 0.2 ? 0.75 * (1 - (t - a) / 0.2) : 0)));
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o }} /> : null;
};
export const EndCard: React.FC<{ a: number; cta: string; line: string; badge?: string }> = ({ a, cta, line, badge = "app-store-badge.svg" }) => {
  const t = useT();
  if (t < a) return null;
  const o = ease(t, a, 0.2), p = pop(t, a + 0.1, 0.35), q = ease(t, a + 0.35, 0.3), r = pop(t, a + 0.55, 0.3);
  return (
    <AbsoluteFill style={{ opacity: o, background: "radial-gradient(70% 45% at 50% 38%, #2a211c 0%, #110e0c 75%)" }}>
      <div style={{ position: "absolute", left: 340, top: 760, width: 400, height: 150, borderRadius: "50%", background: "rgba(196,25,25,.42)", filter: "blur(70px)" }} />
      <Img src={u("logo-mascot.png")} style={{ position: "absolute", left: 370, top: 480, width: 340, height: 340, borderRadius: 76, transform: `scale(${p})`, boxShadow: "0 30px 80px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 890, textAlign: "center", font: `900 92px ${SANS}`, letterSpacing: -3.4, color: C.cream, opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}>{cta}</div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 1010, textAlign: "center", font: `600 50px ${SANS}`, letterSpacing: -1, color: "#c9bda9", opacity: q }}>{line}</div>
      <Img src={u(badge)} style={{ position: "absolute", left: 255, top: 1130, width: 570, transform: `scale(${r * (1 + 0.02 * Math.sin((t - a) * 6))})` }} />
    </AbsoluteFill>
  );
};
