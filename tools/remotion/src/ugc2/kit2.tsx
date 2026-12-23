// Second edit kit ("v2"): the speaker is a relit cut-out (frames baked by tools/ugc2/bake.py) placed inside drawn sets.
// Pure function of the frame; times are seconds of the v2 cut (timeline.json).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import TL from "./timeline.json";
import TRACK from "./track.json";
import DUBS from "./dubs.json";
import { C, DubCtx, SANS, Sprite, Word, ease, groupWords, lin, mix, pop, useT } from "../ugc/kit";

const F = (family: string, file: string, weight = "400", style = "normal") => loadFont({ family, url: staticFile(`fonts/${file}.woff2`), weight, style });
F("Marker", "PermanentMarker"); F("Archivo Black", "ArchivoBlack"); F("Space Mono", "SpaceMono-Bold", "700"); F("Bebas Neue", "BebasNeue");
F("Instrument Serif", "InstrumentSerif-Italic", "400", "italic"); F("Bricolage", "BricolageGrotesque-800", "800");
export const MARK = "Marker, cursive", BLK = "'Archivo Black', sans-serif", MONO = "'Space Mono', monospace", BEB = "'Bebas Neue', sans-serif", INS = "'Instrument Serif', serif", BRI = "Bricolage, sans-serif";
export type Id = keyof typeof TL;
type TL2 = { end: number; frames: number; segs: [string, number, number][]; words: Word[]; knots?: [number, number][] };
export const T2 = { ...(TL as unknown as Record<string, TL2>), ...(DUBS as unknown as Record<string, TL2>) };
const u = (f: string) => staticFile(`ugc/${f}`);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const io = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
export const Abs: React.FC<{ x?: number; y?: number; w?: number; h?: number; s?: React.CSSProperties; children?: React.ReactNode }> = ({ x = 0, y = 0, w, h, s, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...s }}>{children}</div>;
/** Show between a and b; `out` fades at the end. */
export const On: React.FC<{ a: number; b: number; out?: number; children: React.ReactNode }> = ({ a, b, out = 0, children }) => { const t = useT(); return t < a || t >= b ? null : <AbsoluteFill style={{ opacity: out ? 1 - lin(t, b - out, b) : 1 }}>{children}</AbsoluteFill>; };

// ───────── the speaker
const FACE: Record<string, [number, number]> = { "153": [0.43, 0.42], "154": [0.53, 0.43], "155": [0.47, 0.3], "156": [0.52, 0.42], "157": [0.5, 0.45], "158": [0.5, 0.42], "159": [0.52, 0.42] };
const pad = (n: number) => String(n).padStart(5, "0");
export type Shot = { z: number; x?: number; y?: number; r?: number }; // zoom, where the face sits (px), tilt
/** Speaker (alpha) or the matching room picture, face centred on (x, y) of its container. */
export const Me: React.FC<{ id: string; shot: Shot; room?: boolean; style?: React.CSSProperties; blur?: number }> = ({ id, shot, room, style, blur }) => {
  const dub = React.useContext(DubCtx), key = dub ? `${id}_${dub.lang}` : id, now = useCurrentFrame(), f = Math.max(0, Math.min(T2[key].frames - 1, now)), k = (TRACK as unknown as Record<string, [number, number][]>)[key]?.[f], fx = k ? k[0] : FACE[id][0], fy = FACE[id][1], { x = 540, y = 800, r = 0 } = shot;
  // the room always fills the frame, even when the face sits low
  const z = room && !style ? Math.max(shot.z, (y + 30) / (fy * 1920), (x + 30) / (fx * 1080), (1110 - x) / ((1 - fx) * 1080)) : shot.z;
  return <Img src={staticFile(`work/v2/${key}/${room ? "b" : "p"}${pad(f)}.${room ? "jpg" : "webp"}`)} style={{ position: "absolute", maxWidth: "none", width: 1080 * z, height: 1920 * z, left: x - fx * 1080 * z, top: y - fy * 1920 * z, transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: r ? `rotate(${r}deg)` : undefined, filter: blur ? `blur(${blur}px)` : undefined, ...style }} />;
};
/** Camera list: [time, shot, move seconds (0 = hard cut)], with a slow push while a shot holds. */
export type Key = [number, Shot, number?];
export const camera = (keys: Key[], t: number, push = 0.012): Shot => {
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  const hold = (k: number, at: number): Shot => { const s = keys[k][1]; return { x: 540, y: 800, r: 0, ...s, z: s.z * (1 + push * (at - keys[k][0]) * (k % 2 ? -0.6 : 1)) }; };
  const c = hold(i, t), d = keys[i][2] ?? 0;
  if (!d || i === 0 || t > keys[i][0] + d) return c;
  const p = io(t, keys[i][0], d), o = hold(i - 1, keys[i][0]);
  return { z: mix(o.z, c.z, p), x: mix(o.x!, c.x!, p), y: mix(o.y!, c.y!, p), r: mix(o.r!, c.r!, p) };
};
/** Speaker coming out of a disc: body kept inside it, head free above. */
export const PopOut: React.FC<{ id: string; cx: number; cy: number; R: number; z: number; color?: string; a?: number }> = ({ id, cx, cy, R, z, color = C.red, a = 0 }) => {
  const t = useT(), p = pop(t, a, 0.3), [, fy] = FACE[id];
  return (
    <div style={{ position: "absolute", left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, transform: `scale(${p})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: color, boxShadow: "0 24px 60px rgba(0,0,0,.28)" }} />
      <div style={{ position: "absolute", left: 0, top: -R, width: 2 * R, height: 3 * R, overflow: "hidden", borderRadius: `0 0 ${R}px ${R}px` }}><Me id={id} shot={{ z, x: R, y: R + R * 0.62 + (fy - 0.42) * 100 }} /></div>
    </div>
  );
};

// ───────── captions: one look per video
export type Cap2 = "strip" | "chip" | "one" | "sweep" | "mono" | "bar" | "cc";
const LIM: Record<Cap2, [number, number]> = { strip: [16, 3], chip: [20, 4], one: [11, 1], sweep: [18, 4], mono: [24, 5], bar: [22, 5], cc: [26, 6] };
export const Captions2: React.FC<{ words: Word[]; kind: Cap2; y: (t: number) => number; hide?: [number, number][]; dark?: (t: number) => boolean }> = ({ words, kind, y, hide = [], dark }) => {
  const me = { fr: "Moi", es: "Yo" }[React.useContext(DubCtx)?.lang ?? ""] ?? "Me", t = useT(), gs = React.useMemo(() => groupWords(words, ...LIM[kind]), [words, kind]);
  const gi = gs.findIndex((x) => t >= x.a - 0.03 && t < x.b), g = gs[gi];
  if (!g || hide.some(([a, b]) => t >= a && t < b)) return null;
  const now = g.w.reduce((k, w, i) => (t >= w[1] - 0.03 ? i : k), 0), txt = g.w.map((w) => w[0]).join(" "), n = txt.length, Y = y(t);
  const row = (s: React.CSSProperties, c: React.ReactNode) => <div style={{ position: "absolute", left: 70, width: 870, top: Y, display: "flex", justifyContent: "center", transform: "translateY(-50%)", ...s }}>{c}</div>;
  if (kind === "strip") return row({ gap: 0, flexDirection: "column", alignItems: "center" }, <div style={{ font: `400 ${n > 14 ? 74 : 86}px ${MARK}`, color: C.ink, background: "#fffdf7", padding: "10px 34px 14px", transform: `rotate(${gi % 2 ? 1.6 : -1.8}deg) scale(${0.9 + 0.1 * pop(t, g.a - 0.03, 0.14)})`, boxShadow: "0 10px 22px rgba(0,0,0,.28)", clipPath: "polygon(0 4%,3% 0,20% 3%,48% 0,74% 4%,100% 0,99% 48%,100% 97%,70% 100%,42% 96%,12% 100%,0 96%)", whiteSpace: "nowrap" }}>{g.w.map((w, i) => <span key={i} style={{ color: i === now ? C.red : C.ink }}>{w[0]}{i < g.w.length - 1 ? " " : ""}</span>)}</div>);
  if (kind === "chip") return row({}, <div style={{ font: `800 ${n > 18 ? 66 : 74}px ${BRI}`, letterSpacing: -1.5, background: "rgba(18,16,15,.9)", color: "#fff", borderRadius: 26, padding: "12px 32px 18px", textAlign: "center", lineHeight: 1.1 }}>{g.w.map((w, i) => <span key={i} style={{ opacity: i <= now ? 1 : 0.38 }}>{w[0]}{i < g.w.length - 1 ? " " : ""}</span>)}</div>);
  if (kind === "one") { const p = pop(t, g.a - 0.03, 0.12); return row({}, <div style={{ font: `400 ${n > 9 ? 112 : 136}px ${BLK}`, letterSpacing: -5, color: "#fff", textTransform: "lowercase", textShadow: "0 0 40px rgba(0,0,0,.75), 0 6px 0 rgba(0,0,0,.6)", transform: `scale(${0.8 + 0.2 * p}) translateY(${(1 - p) * 30}px)` }}>{txt.replace("welockin", "WeLockIn")}</div>); }
  if (kind === "sweep") return row({ gap: "0 20px", flexWrap: "wrap" }, g.w.map((w, i) => <span key={i} style={{ position: "relative", font: `italic 400 ${n > 15 ? 100 : 112}px ${INS}`, lineHeight: 1.05, letterSpacing: -2, color: "#fffaf0", textShadow: "0 3px 16px rgba(70,35,5,.95), 0 0 44px rgba(70,35,5,.9)" }}>{w[0]}<i style={{ position: "absolute", left: 0, bottom: 2, height: 10, borderRadius: 5, width: `${100 * lin(t, w[1] - 0.03, w[2])}%`, background: C.red }} /></span>));
  if (kind === "mono") { const k = Math.floor(lin(t, g.a - 0.03, Math.max(g.a + 0.1, g.w[g.w.length - 1][1] + 0.12)) * n); return row({ justifyContent: "flex-start", left: 80 }, <div style={{ font: `700 ${n > 20 ? 58 : 64}px ${MONO}`, letterSpacing: -3, color: "#f1ebe0", background: "rgba(8,8,9,.72)", padding: "8px 22px 14px", borderLeft: `12px solid ${C.red}` }}>{txt.slice(0, k)}<span style={{ color: C.red }}>▌</span></div>); }
  if (kind === "bar") return row({ justifyContent: "flex-start", left: 60 }, <div style={{ display: "flex", transform: "skewX(-9deg)", boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}><div style={{ width: 26, background: C.red }} /><div style={{ font: `400 ${n > 18 ? 92 : 104}px ${BEB}`, lineHeight: 1, letterSpacing: 1, color: "#111", background: "#fff", padding: "16px 34px 6px", whiteSpace: "nowrap" }}><div style={{ transform: "skewX(9deg)" }}>{g.w.map((w, i) => <span key={i} style={{ color: i === now ? C.red : i < now ? "#111" : "#b9b4ae" }}>{w[0]}{i < g.w.length - 1 ? " " : ""}</span>)}</div></div></div>);
  void dark;
  return row({ justifyContent: "flex-start", left: 60, width: 880 }, <div style={{ width: "100%", boxSizing: "border-box", background: "rgba(16,18,24,.86)", borderRadius: 30, padding: "18px 32px 24px" }}><div style={{ font: `700 36px ${SANS}`, color: "#8fa4bd" }}>{me}</div><div style={{ font: `700 ${n > 23 ? 60 : 66}px ${SANS}`, letterSpacing: -1.6, color: "#fff", lineHeight: 1.12 }}>{g.w.slice(0, now + 1).map((w) => w[0]).join(" ")}</div></div>);
};

// ───────── props
export const Tape: React.FC<{ x: number; y: number; r?: number; w?: number }> = ({ x, y, r = -8, w = 190 }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: 56, background: "rgba(232,214,170,.82)", transform: `rotate(${r}deg)`, boxShadow: "0 3px 8px rgba(0,0,0,.16)", clipPath: "polygon(0 0,3% 20%,0 40%,3% 60%,0 80%,3% 100%,97% 100%,100% 80%,97% 60%,100% 40%,97% 20%,100% 0)" }} />;
/** Something slapped on the page: falls a little, lands tilted. */
export const Slap: React.FC<{ a: number; b?: number; x: number; y: number; r?: number; children: React.ReactNode; s?: React.CSSProperties }> = ({ a, b = 99, x, y, r = 0, children, s }) => { const t = useT(); if (t < a || t >= b) return null; const p = lin(t, a, a + 0.12), o = lin(t, b - 0.1, b); return <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${r * (2 - p)}deg) scale(${mix(1.45, 1, p) * (1 - 0.2 * o)})`, opacity: Math.min(1, p * 1.5) * (1 - o), ...s }}>{children}</div>; };
export const Photo: React.FC<{ src?: string; w: number; h: number; cap?: string; font?: string; pos?: string; zoom?: number; children?: React.ReactNode }> = ({ src, w, h, cap, font = MARK, pos = "60% 30%", zoom = 1, children }) => (
  <div style={{ background: "#fff", padding: 18, paddingBottom: cap ? 0 : 18, boxShadow: "0 18px 44px rgba(0,0,0,.34)" }}><div style={{ position: "relative", width: w, height: h, overflow: "hidden", background: "#e9e1d3" }}>{src ? <Img src={u(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: "60% 42%" }} /> : children}</div>{cap && <div style={{ font: `400 58px ${font}`, color: C.ink, textAlign: "center", padding: "10px 0 16px", maxWidth: w, whiteSpace: "pre-line", lineHeight: 1.05 }}>{cap}</div>}</div>
);
/** A hungry phone (original drawing): the screen is a mouth that eats revision sheets. */
export const PhoneMonster: React.FC<{ a: number; x: number; y: number; w: number; eats?: string[] }> = ({ a, x, y, w, eats = ["maths", "droit", "éco"] }) => {
  const t = useT() - a, j = Math.abs(Math.sin(t * 9)), k = w / 300;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300 * k, height: 560 * k }}>
      {[0, 1, 2].map((i) => { const q = ((t * 1.5 + i / 3) % 1), sx = (i - 1) * 60; return <div key={i} style={{ position: "absolute", left: (110 + sx * (1 - q)) * k, top: mix(-170, 250, q * q) * k, width: 92 * k, height: 116 * k, background: "#fffdf7", transform: `rotate(${(i - 1) * 24 * (1 - q)}deg) scale(${1 - 0.45 * q})`, boxShadow: "0 6px 14px rgba(0,0,0,.25)", font: `400 ${27 * k}px ${MARK}`, color: C.red, textAlign: "center", paddingTop: 14 * k, boxSizing: "border-box", zIndex: q > 0.8 ? 0 : 3 }}>{eats[i]}<div style={{ height: 5 * k, margin: `${8 * k}px ${14 * k}px 0`, background: "#cfc6b6", boxShadow: `0 ${13 * k}px 0 #cfc6b6, 0 ${26 * k}px 0 #cfc6b6` }} /></div>; })}
      <svg width={300 * k} height={560 * k} viewBox="0 0 300 560" style={{ position: "absolute", zIndex: 1 }}>
        <rect x="22" y="60" width="256" height="480" rx="46" fill="#15120f" /><rect x="38" y="78" width="224" height="444" rx="32" fill="#2b2622" />
        <circle cx="105" cy="160" r="38" fill="#fff" /><circle cx="195" cy="160" r="38" fill="#fff" /><circle cx={105 + 8 * Math.sin(t * 5)} cy="150" r="17" fill="#15120f" /><circle cx={195 + 8 * Math.sin(t * 5)} cy="150" r="17" fill="#15120f" />
        <path d="M62 112 L132 134 M238 112 L168 134" stroke="#C41919" strokeWidth="13" strokeLinecap="round" />
        <g><path d={`M58 ${290 - 34 * j} H242 V${330 + 80 * j} Q242 ${420 + 60 * j} 150 ${420 + 60 * j} Q58 ${420 + 60 * j} 58 ${330 + 80 * j} Z`} fill="#C41919" /><ellipse cx="150" cy={405 + 50 * j} rx="56" ry="26" fill="#ff7a72" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 36} ${288 - 34 * j} h36 l-18 36 z`} fill="#fff" />)}</g>
      </svg>
    </div>
  );
};
/** Old-school error dialog. */
export const Dialog: React.FC<{ a: number; b: number; x: number; y: number; title: string; text: string; btn: [string, string]; w?: number }> = ({ a, b, x, y, title, text, btn, w = 760 }) => { const t = useT(); if (t < a || t >= b) return null; const bev = "inset 4px 4px 0 #fff, inset -4px -4px 0 #7d776d"; return (
  <div style={{ position: "absolute", left: x, top: y, width: w, background: "#d6d0c5", boxShadow: `${bev}, 0 20px 50px rgba(0,0,0,.5)`, padding: 10, boxSizing: "border-box", transform: `scale(${pop(t, a, 0.12)})` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(90deg,#8d1010,#d9473c)", color: "#fff", font: `800 42px ${SANS}`, padding: "8px 16px 10px" }}>{title}<span style={{ width: 48, height: 42, background: "#d6d0c5", boxShadow: bev, color: "#111", textAlign: "center", lineHeight: "38px" }}>×</span></div>
    <div style={{ display: "flex", gap: 24, alignItems: "center", padding: "26px 20px 10px", font: `600 48px ${SANS}`, color: "#111", lineHeight: 1.12, letterSpacing: -1 }}><svg width="96" height="96" viewBox="0 0 100 100" style={{ flex: "none" }}><circle cx="50" cy="50" r="47" fill="#C41919" /><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" strokeWidth="13" strokeLinecap="round" /></svg><span style={{ whiteSpace: "pre-line" }}>{text}</span></div>
    <div style={{ display: "flex", justifyContent: "center", gap: 26, padding: "16px 0 18px" }}>{btn.map((q, i) => <span key={i} style={{ font: `700 40px ${SANS}`, color: i ? "#111" : "#8a8478", background: "#d6d0c5", boxShadow: bev, padding: "8px 34px 12px" }}>{q}</span>)}</div>
  </div>); };
export const Logo: React.FC<{ a: number; b?: number; x: number; y: number; s: number; r?: number }> = ({ a, b = 99, x, y, s, r = 0 }) => { const t = useT(); if (t < a || t >= b) return null; return <Img src={u("logo-mascot.png")} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s * 0.22, transform: `scale(${pop(t, a, 0.3)}) rotate(${r}deg)`, boxShadow: "0 26px 60px rgba(0,0,0,.4)" }} />; };
export const AppBadge: React.FC<{ a: number; b?: number; x?: number; y: number; w?: number; r?: number }> = ({ a, b = 99, x = 505, y, w = 600, r = 0 }) => { const t = useT(); if (t < a || t >= b) return null; const p = ease(t, a, 0.35); return <Img src={u("app-store-badge.svg")} style={{ position: "absolute", left: x - w / 2, top: y + (1 - p) * -260, width: w, opacity: p, transform: `rotate(${r * p}deg)`, filter: "drop-shadow(0 16px 30px rgba(0,0,0,.4))" }} />; };
/** Post-it / chat note. */
export const Note: React.FC<{ c?: string; w?: number; who?: string; children: React.ReactNode; size?: number }> = ({ c = "#ffe89a", w = 420, who, children, size = 58 }) => <div style={{ width: w, background: c, padding: "26px 28px 34px", boxSizing: "border-box", boxShadow: "0 16px 34px rgba(0,0,0,.28)", font: `400 ${size}px ${MARK}`, lineHeight: 1.08, color: C.ink, whiteSpace: "pre-line" }}>{who && <div style={{ fontSize: size * 0.68, color: C.red }}>{who}</div>}{children}</div>;
export const Emo: React.FC<{ n: string; a?: number; b?: number; x: number; y: number; s: number; r?: number }> = ({ n, a = 0, b = 99, x, y, s, r = 0 }) => { const t = useT(); if (t < a || t >= b) return null; return <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, transform: `scale(${pop(t, a, 0.22) || 1}) rotate(${r}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.3))" }}><Sprite n={`e-${n}`} size={s} t0={a} /></div>; };

// ───────── end card v2: light page, app screen rising from the bottom, brand and badge on top
export const End2: React.FC<{ a: number; cta: string; line: string; tone?: "cream" | "red" | "ink" }> = ({ a, cta, line, tone = "cream" }) => {
  const t = useT(); if (t < a) return null;
  const bg = { cream: "#F5F0E8", red: "#C41919", ink: "#191512" }[tone], fg = tone === "cream" ? C.ink : "#fff", p = ease(t, a, 0.3), q = ease(t, a + 0.12, 0.35), r = ease(t, a + 0.28, 0.35), s = io(t, a + 0.1, 0.8);
  return (
    <AbsoluteFill style={{ background: bg, clipPath: `circle(${p * 130}% at 50% 45%)` }}>
      <AbsoluteFill style={{ opacity: tone === "cream" ? 0.5 : 0.16, backgroundImage: `linear-gradient(${tone === "cream" ? "#d9cfbd" : "#fff"} 2px, transparent 2px), linear-gradient(90deg, ${tone === "cream" ? "#d9cfbd" : "#fff"} 2px, transparent 2px)`, backgroundSize: "72px 72px" }} />
      <Abs x={70} y={250} s={{ display: "flex", alignItems: "center", gap: 34, transform: `translateX(${(1 - q) * -120}px)`, opacity: q }}><Img src={u("logo-mascot.png")} style={{ width: 250, height: 250, borderRadius: 56, boxShadow: "0 18px 44px rgba(0,0,0,.28)" }} /><div><div style={{ font: `900 96px ${SANS}`, letterSpacing: -4, color: fg, lineHeight: 1 }}>WeLockIn</div><div style={{ font: `600 48px ${SANS}`, letterSpacing: -1, color: tone === "cream" ? C.grey : "rgba(255,255,255,.82)", marginTop: 12, whiteSpace: "pre-line", lineHeight: 1.12 }}>{line}</div></div></Abs>
      <Abs x={70} y={560} w={870} s={{ font: `800 116px ${BRI}`, letterSpacing: -5, lineHeight: 0.98, whiteSpace: "pre-line", color: fg, opacity: r, transform: `translateY(${(1 - r) * 50}px)` }}>{cta}</Abs>
      <Img src={u("app-store-badge.svg")} style={{ position: "absolute", left: 70, top: 830, width: 640, opacity: r, transform: `translateY(${(1 - r) * 80}px) scale(${1 + 0.018 * Math.sin(Math.max(0, t - a - 0.8) * 7)})`, transformOrigin: "0 50%", boxShadow: tone === "ink" ? "0 0 0 3px #5a5048" : undefined, borderRadius: 32 }} />
      <Abs x={250} y={1120 + (1 - s) * 800} w={640} h={860} s={{ filter: "drop-shadow(0 -10px 50px rgba(0,0,0,.25))" }}><div style={{ position: "absolute", left: 59, top: 36, width: 533, height: 840, background: "#fffefb", borderRadius: "68px 68px 0 0" }} /><Img src={u("select-apps.webp")} style={{ position: "absolute", width: 640 }} /></Abs>
    </AbsoluteFill>
  );
};
