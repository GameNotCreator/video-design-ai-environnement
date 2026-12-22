// Shared parts of video-186 (inquiry), 187 (match day) and 188 (App Store slides): speakers cut out of their room, a phone with real
// thickness, directional blur for the swipes, end-card blocks. Pure function of the frame; cut lists in tools/mix3/tl.py.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import FACES from "../mix3/faces.json";
import TL from "../mix3/tl.json";
import { C, SANS, SERIF, Word, ease, fmt, groupWords, lin, mix, pop, useT } from "../ugc/kit";
import { LockedScreen, Padlock, Tap, TimerScreen } from "../ugc3/kit3";

type Seg = [string, string, number, number, number]; // name, clip, first film frame, last + 1, first clip frame
type Film = { end: number; segs: Seg[]; words: [string, number, number, string][] };
export const FT = TL as unknown as Record<string, Film>;
const K = FACES as unknown as Record<string, { n: number; k: number[][] }>;
export const TAIL4 = 3;
export const len4 = (v: string) => Math.round((FT[v].end + TAIL4) * 30);
export const m4 = (f: string) => staticFile(`mix4/${f}`), g1 = (f: string) => staticFile(`ugc/${f}`), g3 = (f: string) => staticFile(`ugc3/${f}`);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const io = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
/** Fast in, long settle: the swipe curve. */
export const swipe = (t: number, a: number, d = 0.42) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.bezier(0.3, 0, 0.05, 1) });
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export type Sg = { name: string; id: string; a: number; b: number; c0: number; n: number; i: number };
/** Times of a film: A/B = start and end of a phrase, W = start of a word in it, at = the phrase being spoken. */
export const film = (v: string) => {
  const f = FT[v], q = (n: string) => f.segs.find((s) => s[0] === n)!, A = (n: string) => q(n)[2] / 30, B = (n: string) => q(n)[3] / 30;
  const sg = (s: Seg, fr: number): Sg => ({ name: s[0], id: s[1], a: s[2] / 30, b: s[3] / 30, c0: s[4], n: s[3] - s[2], i: s[4] + fr - s[2] });
  return { f, A, B, seg: (n: string, fr: number) => sg(q(n), fr), at: (fr: number) => sg(f.segs.find((s) => fr < s[3]) ?? f.segs[f.segs.length - 1], fr),
    W: (n: string, w: string, k = 0) => { const m = f.words.filter((x) => x[1] >= A(n) - 0.1 && x[1] < B(n) && x[0].toLowerCase().replace(/[^a-z0-9*]/g, "").startsWith(w)); if (!m[k]) throw new Error(`${v} ${n}: no word ${w} #${k}`); return m[k][1]; } };
};

// ───────── speakers
const keyAt = (id: string, i: number) => { const { k } = K[id], q = clamp(i / 5, 0, k.length - 1.001), j = Math.floor(q), p = q - j; return [0, 1, 2].map((m) => mix(k[j][m], k[j + 1][m], p)); };
const MED: Record<string, number[]> = {};
const med = (s: Sg) => (MED[`${s.id}:${s.c0}`] ??= (() => { const l = Array.from({ length: Math.ceil(s.n / 5) }, (_, j) => keyAt(s.id, s.c0 + j * 5)); return [0, 1, 2].map((m) => l.map((q) => q[m]).sort((a, b) => a - b)[l.length >> 1]); })());
export type Put = { x: number; y: number; fh: number; track?: number; cover?: [number, number]; flip?: boolean; r?: number };
/** Left, top and scale of the 1080x1920 picture so that the face sits at (x, y) with half height fh. */
export const place = (s: Sg, { x, y, fh, track = 0.35, cover, flip }: Put) => {
  const m = med(s), k = keyAt(s.id, s.i), a = [mix(m[0], k[0], track), mix(m[1], k[1], track)]; let z = fh / (1920 * m[2]); if (cover) z = Math.max(z, cover[0] / 1080, cover[1] / 1920);
  let l = x - (flip ? 1 - a[0] : a[0]) * 1080 * z, tp = y - a[1] * 1920 * z; if (cover) { l = clamp(l, cover[0] - 1080 * z, 0); tp = clamp(tp, cover[1] - 1920 * z, 0); }
  return { l, t: tp, z, fx: l + (flip ? 1 - k[0] : k[0]) * 1080 * z, fy: tp + k[1] * 1920 * z };
};
/** The speaker, with (`cut` = false) or without the room. `f` freezes a clip frame. */
export const Who: React.FC<Put & { s: Sg; cut?: boolean; f?: number; flt?: string; style?: React.CSSProperties }> = ({ s, cut, f, flt, style, ...p }) => {
  const i = clamp(Math.round(f ?? s.i), Math.max(0, s.c0 - 4), Math.min(K[s.id].n - 1, s.c0 + s.n + 3)), q = place({ ...s, i }, p);
  return <Img src={staticFile(`work/cut/${s.id}/${cut ? "p" : "f"}${String(i).padStart(4, "0")}.${cut ? "webp" : "jpg"}`)} style={{ position: "absolute", maxWidth: "none", left: q.l, top: q.t, width: 1080 * q.z, height: 1920 * q.z, transform: `${p.r ? `rotate(${p.r}deg) ` : ""}${p.flip ? "scaleX(-1)" : ""}` || undefined, transformOrigin: "50% 90%", filter: flt, ...style }} />;
};
/** Room, then type, then the head in front of the type. */
export const Deep4: React.FC<Put & { s: Sg; flt?: string; shade?: React.ReactNode; children?: React.ReactNode }> = ({ s, flt, shade, children, ...p }) => { const q = { cover: [1080, 1920] as [number, number], ...p }; return <><Who s={s} {...q} flt={flt} />{shade}{children}{children && <Who s={s} cut {...q} flt={flt} />}</>; };

// ───────── helpers
export const At: React.FC<{ x?: number; y?: number; w?: number | string; h?: number | string; s?: React.CSSProperties; children?: React.ReactNode }> = ({ x = 0, y = 0, w, h, s, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...s }}>{children}</div>;
export const On4: React.FC<{ a: number; b?: number; children: React.ReactNode }> = ({ a, b = 999, children }) => { const t = useT(); return t >= a - 1e-4 && t < b - 1e-4 ? <>{children}</> : null; };
/** Directional blur for fast moves (px of spread along x and y). */
export const Streak: React.FC<{ id: string; x?: number; y?: number; children: React.ReactNode; s?: React.CSSProperties }> = ({ id, x = 0, y = 0, children, s }) => { const on = x > 0.8 || y > 0.8; return <><svg width="0" height="0" style={{ position: "absolute" }}><filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${x.toFixed(1)} ${y.toFixed(1)}`} /></filter></svg><AbsoluteFill style={{ ...s, filter: on ? `url(#${id})` : undefined }}>{children}</AbsoluteFill></>; };
export const beat4 = (t: number, t0: number, bpm: number, every = 1) => { if (t < t0) return 0; const p = (60 / bpm) * every; return Math.exp(-((t - t0) % p) / 0.11); };
export const hit = (t: number, list: [number, number][]) => { let x = 0, y = 0; for (const [a, k] of list) if (t >= a && t < a + 0.4) { const q = 1 - (t - a) / 0.4, n = Math.round((t - a) * 30); x += [20, -17, 13, -11, 8, -6, 4, -3, 2, -1, 1, 0, 0][n] * k * q; y += [-14, 15, -11, 9, -7, 5, -3, 2, -1, 1, 0, 0, 0][n] * k * q; } return x || y ? `translate(${x}px,${y}px) scale(1.045)` : undefined; };
export const useGroup = (v: string, chars: number, max: number) => {
  const t = useT(), f = FT[v], gs = React.useMemo(() => f.segs.flatMap(([, , a, b]) => groupWords(f.words.filter((q) => q[1] >= a / 30 - 0.08 && q[1] < b / 30 - 0.02).map((q) => [q[0], q[1], q[2]] as Word), chars, max).map((g) => ({ ...g, b: Math.min(g.b, b / 30) }))), [f, chars, max]);
  const gi = gs.findIndex((q) => t >= q.a - 0.03 && t < q.b - 0.001), g = gs[gi]; if (!g || t >= f.end) return null;
  return { g, gi, now: g.w.reduce((k, w, i) => (t >= w[1] - 0.03 ? i : k), 0), txt: g.w.map((w) => w[0]).join(" ") };
};

// ───────── phone with thickness: stacked slices between the back and the glass
export const Phone3: React.FC<{ x: number; y: number; w: number; rx?: number; ry?: number; rz?: number; s?: number; bg?: string; shadow?: string; glare?: number; children: React.ReactNode }> = ({ x, y, w, rx = 0, ry = 0, rz = 0, s = 1, bg = "#12100d", shadow = "0 50px 70px rgba(0,0,0,.45)", glare = 1, children }) => {
  const k = w / 400, h = 846 * k, T = 30 * k, n = 11, r = 66 * k, g = 50 - ry * 2.6;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, perspective: 1900 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: r, boxShadow: shadow, transform: `rotate(${rz}deg) scale(${s * 0.94})` }} />
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotate(${rz}deg) scale(${s})` }}>
        {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", inset: i === 0 || i === n - 1 ? 1.5 * k : 0, borderRadius: r, background: `linear-gradient(100deg,#d8d2c8 0%,#6d675f 14%,#3a3632 50%,#7d766c 86%,#e6e0d6 100%)`, transform: `translateZ(${-T / 2 + (T * i) / (n - 1)}px)` }} />)}
        <div style={{ position: "absolute", inset: 3 * k, borderRadius: r - 3 * k, background: "#080706", transform: `translateZ(${T / 2 + 0.6}px)`, padding: 8 * k, boxSizing: "border-box" }}>
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: r - 11 * k, background: bg }}>{children}
            <div style={{ position: "absolute", left: "50%", top: 13 * k, width: 112 * k, height: 32 * k, marginLeft: -56 * k, borderRadius: 20 * k, background: "#000" }} />
            {glare > 0 && <div style={{ position: "absolute", inset: 0, opacity: glare, background: `linear-gradient(112deg, rgba(255,255,255,0) ${g - 26}%, rgba(255,255,255,.20) ${g - 6}%, rgba(255,255,255,.05) ${g + 2}%, rgba(255,255,255,0) ${g + 20}%)` }} />}
          </div>
        </div>
      </div>
    </div>
  );
};
/** Screens for Phone3 (width of the phone in px). */
export const ScreenPick: React.FC<{ w: number; a: number; step?: number }> = ({ w, a, step = 0.16 }) => { const k = (w / 400) * (378 / 450); return <div style={{ position: "absolute", inset: 0, background: "#fffefb" }}><div style={{ position: "absolute", left: -48 * k, top: -30 * k, width: 540 * k, height: 720 * k, WebkitMaskImage: `linear-gradient(180deg, transparent ${44 * k}px, #000 ${46 * k}px)` }}><Img src={g1("select-apps.webp")} style={{ position: "absolute", width: 540 * k, maxWidth: "none" }} />{[[115, 313], [220, 313], [326, 313], [326, 434], [115, 556]].map(([x, y], i) => <Tap key={i} a={a + i * step} x={x * k} y={y * k} s={140 * k} />)}</div></div>; };
export const ScreenTimer: React.FC<{ w: number; left: number; bar?: boolean }> = ({ w, left, bar = true }) => <TimerScreen w={(w / 400) * 378} left={left} bar={bar} />;
export const ScreenLocked: React.FC<{ w: number; p?: number; left?: string }> = ({ w, p = 1, left = "1:59 left." }) => <LockedScreen w={(w / 400) * 378} p={p} left={left} />;

/** App tiles (glyphs: Simple Icons, CC0). */
const APPS: Record<string, [string, string]> = { tiktok: ["#0b0b0c", "#fff"], instagram: ["linear-gradient(45deg,#feda75,#fa7e1e 28%,#d62976 55%,#962fbf 78%,#4f5bd5)", "#fff"], youtube: ["#fff", "#f00"], reddit: ["#ff4500", "#fff"], snapchat: ["#fffc00", "#111"], x: ["#0b0b0c", "#fff"], netflix: ["#0b0b0c", "#e50914"], twitch: ["#9146ff", "#fff"] };
export const AppTile: React.FC<{ n: string; s: number; style?: React.CSSProperties }> = ({ n, s, style }) => <div style={{ width: s, height: s, borderRadius: s * 0.235, background: APPS[n][0], display: "grid", placeItems: "center", ...style }}><div style={{ width: s * 0.6, height: s * 0.6, background: APPS[n][1], WebkitMaskImage: `url(${m4(`icons/${n}.svg`)})`, WebkitMaskSize: "contain", WebkitMaskRepeat: "no-repeat", WebkitMaskPosition: "center" }} /></div>;
export const Logo4: React.FC<{ s: number; style?: React.CSSProperties }> = ({ s, style }) => <Img src={g1("logo-mascot.png")} style={{ width: s, height: s, borderRadius: s * 0.22, display: "block", ...style }} />;
/** Official badge, unmodified; it breathes a little while it holds. */
export const Badge4: React.FC<{ a: number; b?: number; x?: number; y: number; w?: number; r?: number; ring?: string }> = ({ a, b = 999, x = 540, y, w = 640, r = 0, ring }) => { const t = useT(); if (t < a - 1e-4 || t >= b) return null; const p = pop(t, a, 0.3); return <Img src={g1("app-store-badge.svg")} style={{ position: "absolute", left: x - w / 2, top: y, width: w, borderRadius: w * 0.05, transform: `rotate(${r}deg) scale(${(0.5 + 0.5 * p) * (1 + 0.018 * Math.sin((t - a) * 6.4))})`, opacity: Math.min(1, p * 2), boxShadow: `${ring ? `0 0 0 4px ${ring}, ` : ""}0 24px 60px rgba(0,0,0,.4)` }} />; };
/** Drop-in photo: cover crop with a slow move. */
export const Pic4: React.FC<{ src: string; w: number; h: number; pos?: string; z?: number; flt?: string; s?: React.CSSProperties; children?: React.ReactNode }> = ({ src, w, h, pos = "50% 50%", z = 1, flt, s, children }) => <div style={{ position: "relative", width: w, height: h, overflow: "hidden", ...s }}><Img src={g3(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, filter: flt }} />{children}</div>;
export { AbsoluteFill, C, Img, Padlock, SANS, SERIF, Tap, ease, fmt, lin, mix, pop, staticFile, useCurrentFrame, useT };
