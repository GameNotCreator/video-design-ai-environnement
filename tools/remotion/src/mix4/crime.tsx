// video-186 "Who stole my semester?": a true-crime documentary about a phone. Cork wall, interviews, CCTV, a line-up, a cage, a sentence.
import React from "react";
import { HardLock, Vig } from "../ugc3/kit3";
import { MARK, MONO } from "../ugc2/kit2";
import { BIG } from "../ugc/kit";
import { AbsoluteFill, At, Badge4, Deep4, FT, Img, Logo4, On4, Padlock, Phone3, Pic4, Put, SANS, ScreenLocked, ScreenPick, Streak, Tap, Who, clamp, ease, film, g3, hit, io, len4, lin, m4, mix, pop, swipe, useCurrentFrame, useGroup, useT } from "./kit4";

const V = "186", F = film(V), W = F.W, A = F.A, B = F.B;
const INK = "#1a1510", PAPER = "#f3ecdc", RED = "#c41919";
export const len186 = len4(V);
const T = {
  censor: [W("furious", "sh*t"), W("furious", "made")], monkey: W("furious", "furious"), time: W("eating", "time"), focus: W("eating", "focus"), motiv: W("eating", "motivation"), study: W("eating", "studying"), felt: W("eating", "felt"), imp: W("eating", "impossible"),
  sleeps: W("wakes", "it", 1), nothing: W("nothing", "nothing"), disc: W("access", "problem"), have: W("access", "i", 1), acc: W("access", "access"), prob2: W("access", "problem", 1), apps: W("cage", "my"), cage: W("cage", "cage"), wel: W("cage", "welockin"),
  exams: W("until", "exams"), over: W("until", "over"), only: W("code", "only"), friend: W("code", "friend"), unb: W("unbox", "unboxing"), early: W("unbox", "early"), back: W("back", "back"), get: W("cta", "get"), wl2: W("cta", "welockin"), app: W("cta", "app"), on: W("cta", "on"), end: FT[V].end,
};
const SH = "0 5px 8px rgba(20,10,0,.38), 0 26px 46px rgba(20,10,0,.46)";

// ───────── the wall: one big board, the camera whips from item to item
type Key = [number, number, number, number, number, number]; // start of the move, x, y, zoom, tilt, seconds
const CAM: Key[] = [
  [0, -700, -40, 1.04, -5, 0], [A("eating") - 0.1, 0, 32, 1, 0, 0.36], [T.focus - 0.4, 880, 102, 1, 1.4, 0.36], [T.motiv - 0.42, 1760, 2, 1, -1.2, 0.36], [T.study - 0.12, 880, 640, 0.385, 0, 0.5],
  [A("nothing") - 0.02, 1020, 2600, 1.02, 0.6, 0.34], [A("access") - 0.05, 4600, 60, 1, 0, 0.3], [T.have - 0.2, 5640, 60, 1, 0, 0.38],
  [A("cage") - 0.02, 4600, 2600, 1, 0, 0.3], [A("until") - 0.02, 5900, 2700, 0.94, 0.5, 0.3], [W("until", "my") - 0.04, 5900, 2706, 1.1, 0.3, 0.8], [A("unbox") - 0.02, 7200, 2600, 1, 0, 0.3], [A("back") - 0.02, 880, 96, 1.02, 1, 0.34], [B("back") + 1, 880, 96, 1.02, 1, 0.3], [T.end - 0.04, 1020, 5200, 1, 0, 0.4],
];
const pose = (t: number) => { let c = CAM[0].slice(1, 5), last = 0; for (const k of CAM.slice(1)) { if (t < k[0]) break; const p = swipe(t, k[0], k[5]); c = c.map((v, i) => mix(v, k[i + 1], p)); last = k[0]; } return [c[0] + Math.sin(t * 1.3) * 5, c[1] + Math.cos(t * 1.07) * 5, c[2] * (1 + 0.014 * (t - last)), c[3]]; };
const Wall: React.FC<{ children: React.ReactNode; cy?: number }> = ({ children, cy = 640 }) => {
  const t = useT(), [x, y, z, r] = pose(t), p = pose(t - 1 / 30), dx = Math.abs(x - p[0]) * z, dy = Math.abs(y - p[1]) * z;
  return <Streak id="wall" x={clamp(dx * 0.16, 0, 46)} y={clamp(dy * 0.16, 0, 46)}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(500px,${cy}px) scale(${z}) rotate(${r}deg) translate(${-x}px,${-y}px)` }}>
    <div style={{ position: "absolute", left: -4000, top: -3000, width: 16000, height: 12000, backgroundImage: `url(${m4("wall.jpg")})`, backgroundSize: "1500px 1500px" }} />{children}</div></Streak>;
};
const Lamp: React.FC<{ o?: number; y?: number }> = ({ o = 1, y = 36 }) => <AbsoluteFill style={{ opacity: o, background: `radial-gradient(70% 44% at 47% ${y}%, rgba(255,205,130,.26) 0%, rgba(255,190,110,.05) 55%, rgba(0,0,0,0) 75%), radial-gradient(88% 60% at 47% ${y}%, rgba(12,6,2,0) 42%, rgba(12,6,2,.62) 78%, rgba(8,4,1,.9) 100%)` }} />;
const Pin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 44 }) => <At x={x - s / 2} y={y - s / 2} w={s} h={s} s={{ borderRadius: "50%", background: "radial-gradient(circle at 34% 28%, #ff8d80 0%, #d92420 32%, #8f0d0c 82%)", boxShadow: `${s * 0.16}px ${s * 0.42}px ${s * 0.3}px rgba(0,0,0,.5)` }} />;
/** An item on the wall, thrown on at `a`: centre x, y. */
const Item: React.FC<{ x: number; y: number; w: number; h: number; r?: number; a?: number; pin?: boolean; bg?: string; children?: React.ReactNode; s?: React.CSSProperties }> = ({ x, y, w, h, r = 0, a = -9, pin = true, bg = "paper.jpg", children, s }) => {
  const t = useT(); if (t < a - 1e-4) return null; const p = lin(t, a, a + 0.14), q = p * p;
  return <At x={x - w / 2} y={y - h / 2} w={w} h={h} s={{ transform: `rotate(${mix(r + 9, r, q)}deg) scale(${mix(1.42, 1, q)})`, opacity: Math.min(1, 0.35 + p) }}><div style={{ position: "absolute", inset: 0, background: `url(${m4(bg)}) center / 100% 100%`, boxShadow: SH, ...s }}>{children}</div>{pin && <Pin x={w / 2} y={26} />}</At>;
};
const Poster: React.FC<{ x: number; y: number; r: number; a: number; src: string; pos: string; name: string; seen: string; z?: number; children?: React.ReactNode }> = ({ x, y, r, a, src, pos, name, seen, z, children }) => (
  <Item x={x} y={y} w={700} h={860} r={r} a={a}><div style={{ position: "absolute", top: 44, width: "100%", textAlign: "center", font: `400 142px/1 ${BIG}`, letterSpacing: 8, color: RED }}>MISSING</div>
    <Pic4 src={src} w={600} h={258} pos={pos} z={z} flt="grayscale(.3) contrast(1.08)" s={{ position: "absolute", left: 50, top: 200, border: `6px solid ${INK}`, boxSizing: "border-box" }} />
    <div style={{ position: "absolute", top: 470, width: "100%", textAlign: "center", font: `400 112px/1 ${BIG}`, color: INK, letterSpacing: 1 }}>{name}</div><div style={{ position: "absolute", top: 590, width: "100%", textAlign: "center", font: `700 40px/1.2 ${MONO}`, letterSpacing: -2, color: "#4b4136" }}>{seen}</div>{children}</Item>
);
const Stamp: React.FC<{ n: string; a: number; x: number; y: number; w: number; r?: number; pad?: boolean }> = ({ n, a, x, y, w, r = -9, pad }) => { const t = useT(); if (t < a - 1e-4) return null; const p = lin(t, a, a + 0.1), q = p * p; return <At x={x - w / 2} y={y} w={w} s={{ transform: `rotate(${r}deg) scale(${mix(2.1, 1, q)})`, opacity: Math.min(1, 0.25 + q), mixBlendMode: !pad && q > 0.99 ? "multiply" : undefined, background: pad ? "rgba(246,240,228,.93)" : undefined, boxShadow: pad ? "0 10px 24px rgba(0,0,0,.4)" : undefined, borderRadius: w * 0.03 }}><Img src={m4(`st-${n}.webp`)} style={{ width: "100%", display: "block" }} /></At>; };
const Yarn: React.FC<{ d: string; a: number; dur?: number; len: number; w?: number }> = ({ d, a, dur = 0.4, len, w = 13 }) => { const t = useT(), p = ease(t, a, dur); return p <= 0 ? null : <svg width="10" height="10" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(6px 14px 5px rgba(0,0,0,.45))" }}><path d={d} fill="none" stroke="#a81313" strokeWidth={w} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} /><path d={d} fill="none" stroke="#e4473d" strokeWidth={w * 0.3} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} /></svg>; };

// ───────── the desk in front of the witness, the typed labels
const Desk: React.FC<{ y?: number }> = ({ y = 1560 }) => <><At y={y} w={1080} h={1920 - y} s={{ background: "linear-gradient(180deg,#8a6038 0,#6a4524 14px,#3d2613 60px,#22140a 190px,#150c05 100%)", boxShadow: "0 -26px 50px rgba(0,0,0,.5)" }} />
  <At x={590} y={y + 96} w={560} h={420} s={{ background: `url(${m4("folder.jpg")}) center/cover`, transform: "rotate(-7deg)", boxShadow: "0 14px 34px rgba(0,0,0,.6)", filter: "brightness(.62)" }}><div style={{ margin: "46px 44px", font: `700 42px ${MONO}`, letterSpacing: -2, color: INK }}>CASE FILE<br />MY SEMESTER</div></At>
  <At x={-60} y={y + 150} w={470} h={400} s={{ background: `url(${m4("paper.jpg")}) center/cover`, transform: "rotate(9deg)", boxShadow: "0 14px 34px rgba(0,0,0,.6)", filter: "brightness(.5)" }} /></>;
const Labels: React.FC<{ y?: number; hide?: [number, number][] }> = ({ y = 1414, hide = [] }) => {
  const t = useT(), q = useGroup(V, 21, 5); if (!q || hide.some(([a, b]) => t >= a && t < b)) return null; const { g, now, txt, gi } = q, size = txt.length > 17 ? 62 : 70;
  return <At x={40} y={y} w={920} s={{ display: "flex", justifyContent: "center", transform: `translateY(-50%) rotate(${gi % 2 ? 0.8 : -0.8}deg)` }}><div style={{ background: PAPER, padding: `16px 34px 22px`, boxShadow: "0 5px 0 #cfc4ab, 0 20px 40px rgba(0,0,0,.55)", font: `700 ${size}px/1.1 ${MONO}`, letterSpacing: -4, whiteSpace: "nowrap" }}>{g.w.map((w, i) => { const c = w[0].includes("*"); return <span key={i} style={{ color: i === now ? RED : INK, opacity: i <= now ? 1 : 0.13 }}>{c ? <>sh<b style={{ display: "inline-block", width: size * 0.62, height: size * 0.72, background: INK, transform: "translateY(8%)", margin: "0 3px" }} />t</> : w[0]}{i < g.w.length - 1 ? " " : ""}</span>; })}</div></At>;
};
const Third: React.FC<{ a: number; b?: number; y?: number; head: string; line: string }> = ({ a, b = 99, y = 1176, head, line }) => { const t = useT(), p = swipe(t, a, 0.3) * (1 - lin(t, b - 0.12, b)); return p <= 0 ? null : <At x={60} y={y}><div style={{ overflow: "hidden", width: "max-content" }}><div style={{ background: RED, color: "#fff", font: `400 58px/1 ${BIG}`, letterSpacing: 2, padding: "10px 24px 14px", transform: `translateX(${-102 * (1 - p)}%)` }}>{head}</div></div><div style={{ overflow: "hidden", width: "max-content" }}><div style={{ background: "rgba(16,12,9,.9)", color: "#fff", font: `700 38px/1 ${MONO}`, letterSpacing: -2, padding: "14px 24px 20px", transform: `translateX(${-102 * (1 - swipe(t, a + 0.08, 0.3))}%)` }}>{line}</div></div></At>; };
const DOC = "saturate(.78) contrast(1.07)";
/** The witness in front of the wall. */
const Wit: React.FC<Put & { n: string; from?: number; a?: number }> = ({ n, from = 0, a, ...p }) => { const f = useCurrentFrame(), t = useT(), s = F.seg(n, f), q = a === undefined ? 1 : ease(t, a, 0.28); return <><At x={p.x - p.fh * 2.6} y={p.y - p.fh * 2} w={p.fh * 5.2} h={p.fh * 6} s={{ background: "radial-gradient(closest-side, rgba(10,5,2,.62), rgba(10,5,2,0))", opacity: q }} /><Who s={s} cut {...p} y={p.y + (1 - q) * from} flt="saturate(.86) contrast(1.05) brightness(.97)" /></>; };

// ───────── CCTV
const Cctv: React.FC<{ cam: string; clock: string; date?: string; green?: boolean; children: React.ReactNode }> = ({ cam, clock, green, children }) => { const f = useCurrentFrame(), c = green ? "#b9ffc9" : "#fff"; return (
  <AbsoluteFill style={{ background: "#050806", overflow: "hidden" }}>{children}
    {green ? <AbsoluteFill style={{ background: "#2fe06a", mixBlendMode: "multiply" }} /> : <AbsoluteFill style={{ background: "rgba(70,110,150,.16)" }} />}
    <Img src={m4(`noise${f % 5}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", opacity: green ? 0.16 : 0.1, mixBlendMode: "screen" }} />
    <AbsoluteFill style={{ background: "repeating-linear-gradient(180deg, rgba(0,0,0,.26) 0 3px, rgba(0,0,0,0) 3px 8px), radial-gradient(75% 60% at 50% 48%, rgba(0,0,0,0) 50%, rgba(0,0,0,.72) 100%)" }} />
    <At y={(f * 23) % 2300 - 200} w={1080} h={90} s={{ background: "linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,.09), rgba(255,255,255,0))" }} />
    <At x={64} y={224} s={{ font: `700 54px/1 ${MONO}`, letterSpacing: -2, color: c, textShadow: "0 2px 8px #000" }}>{cam}</At>
    <At x={700} y={224} s={{ font: `700 54px/1 ${MONO}`, letterSpacing: -2, color: c, display: "flex", alignItems: "center", gap: 14, textShadow: "0 2px 8px #000" }}><i style={{ width: 34, height: 34, borderRadius: 20, background: "#ff2a22", opacity: f % 20 < 12 ? 1 : 0.15 }} />REC</At>
    <At x={64} y={300} s={{ font: `700 150px/1 ${MONO}`, letterSpacing: -10, color: c, textShadow: "0 3px 14px #000" }}>{clock}</At></AbsoluteFill>); };
const Target: React.FC<{ a: number; x: number; y: number; w: number; h: number; label: string }> = ({ a, x, y, w, h, label }) => { const t = useT(); if (t < a) return null; const p = ease(t, a, 0.2), g = (1 - p) * 90, on = Math.floor((t - a) * 9) % 2 === 0 || t > a + 0.45; return <At x={x - g} y={y - g} w={w + 2 * g} h={h + 2 * g} s={{ opacity: on ? 1 : 0.25 }}>{[["left", "top"], ["right", "top"], ["left", "bottom"], ["right", "bottom"]].map(([m, n]) => <i key={m + n} style={{ position: "absolute", [m]: 0, [n]: 0, width: 58, height: 58, borderStyle: "solid", borderColor: "#ff2a22", borderWidth: 0, [m === "left" ? "borderLeftWidth" : "borderRightWidth"]: 9, [n === "top" ? "borderTopWidth" : "borderBottomWidth"]: 9 }} />)}<div style={{ position: "absolute", left: 0, bottom: "calc(100% + 14px)", background: "#ff2a22", color: "#fff", font: `700 44px/1 ${MONO}`, letterSpacing: -2, padding: "10px 16px 14px", whiteSpace: "nowrap" }}>{label}</div></At>; };
const Handset: React.FC<{ x: number; y: number; w: number; r: number; sk?: number }> = ({ x, y, w, r, sk = 0 }) => { const t = useT(); return <At x={x - w * 1.6} y={y - w * 1.9} w={w * 4.2} h={w * 5.4} s={{ background: `radial-gradient(closest-side, rgba(190,225,255,${0.6 + 0.12 * Math.sin(t * 17)}), rgba(190,225,255,0))` }}><div style={{ position: "absolute", left: w * 1.6, top: w * 1.7, width: w, height: w * 2.05, borderRadius: w * 0.16, background: "linear-gradient(170deg,#fff,#bfe0ff)", border: `${w * 0.05}px solid #0c0d10`, boxSizing: "border-box", transform: `rotate(${r}deg) skewX(${sk}deg)`, boxShadow: "0 8px 14px rgba(0,0,0,.6)" }} /></At>; };
const Static: React.FC<{ at: number[]; d?: number }> = ({ at, d = 0.1 }) => { const t = useT(), f = useCurrentFrame(); return at.some((a) => t >= a - 1e-4 && t < a + d) ? <AbsoluteFill><Img src={m4(`noise${(f * 3) % 5}.jpg`)} style={{ width: "100%", height: "100%", opacity: 0.86 }} /><AbsoluteFill style={{ background: "rgba(10,20,26,.35)" }} /></AbsoluteFill> : null; };

// ───────── props
const BARS = Array.from({ length: 9 }, (_, i) => Math.cos((i / 8) * Math.PI)); // projected round cage
const Cage: React.FC<{ front?: boolean; w: number; h: number }> = ({ front, w, h }) => { const c = w / 2, ry = w * 0.12, d = h * 0.17; return (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", overflow: "visible" }}><defs><linearGradient id="bar" x1="0" x2="1"><stop offset="0" stopColor="#5b5f66" /><stop offset=".35" stopColor="#f2f4f6" /><stop offset=".6" stopColor="#a4a9b0" /><stop offset="1" stopColor="#3b3e44" /></linearGradient></defs>
    {BARS.map((b, i) => { const x = c + b * c * 0.97, k = Math.sqrt(1 - b * b) * ry * (front ? 1 : -1); return <g key={i}><path d={`M${c} 14 C ${c + b * c * 0.5} 10, ${x} ${d * 0.35}, ${x} ${d + k}`} fill="none" stroke={front ? "#aeb3ba" : "#4a4d53"} strokeWidth={front ? 13 : 9} /><rect x={x - (front ? 9 : 6)} y={d + k} width={front ? 18 : 12} height={h - d - ry} fill={front ? "url(#bar)" : "#43464c"} /></g>; })}
    <path d={`M${c * 0.03} ${d} A ${c * 0.97} ${ry} 0 0 ${front ? 0 : 1} ${c * 1.97} ${d}`} fill="none" stroke={front ? "#d7dade" : "#4a4d53"} strokeWidth={front ? 20 : 12} /><path d={`M${c * 0.03} ${h - ry} A ${c * 0.97} ${ry} 0 0 ${front ? 0 : 1} ${c * 1.97} ${h - ry}`} fill="none" stroke={front ? "#d7dade" : "#4a4d53"} strokeWidth={front ? 30 : 14} />
    {front && <circle cx={c} cy={2} r={24} fill="none" stroke="#c6cad0" strokeWidth="12" />}</svg>); };
const Tape: React.FC<{ x: number; y: number; w: number; r: number; a: number; text: string }> = ({ x, y, w, r, a, text }) => { const t = useT(), p = ease(t, a, 0.16); return p <= 0 ? null : <At x={x} y={y} w={w} h={92} s={{ transform: `rotate(${r}deg)`, transformOrigin: "0 50%", overflow: "hidden", clipPath: `inset(-40px ${100 - 100 * p}% -40px 0)`, background: RED, boxShadow: "0 14px 26px rgba(0,0,0,.45)", color: "#fff", font: `400 58px/86px ${BIG}`, letterSpacing: 4, whiteSpace: "nowrap" }}>{text.repeat(4)}</At>; };
const Mug: React.FC<{ x: number; src: string; pos: string; name: string; no: string; a: number; children?: React.ReactNode; z?: number }> = ({ x, src, pos, name, no, a, children, z = 1 }) => (
  <Item x={x} y={-35} w={740} h={680} r={x < 5000 ? -1.6 : 1.4} a={a} bg="paper2.jpg"><Pic4 src={src} w={684} h={440} pos={pos} z={z} flt="grayscale(.2) contrast(1.06)" s={{ position: "absolute", left: 28, top: 28 }}><AbsoluteFill style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,.0) 0 86px, rgba(255,255,255,.3) 86px 90px)" }} /></Pic4>
    <div style={{ position: "absolute", left: 60, right: 60, top: 428, background: "#14110e", border: "8px solid #f3ecdc", boxShadow: "0 16px 30px rgba(0,0,0,.45)", textAlign: "center", color: "#fff", padding: "8px 0 14px" }}><div style={{ font: `700 38px/1 ${MONO}`, letterSpacing: -1, color: "#cfc4ab", paddingTop: 8 }}>{no}</div><div style={{ font: `400 124px/1.05 ${BIG}`, letterSpacing: 3 }}>{name}</div></div>{children}</Item>
);
const Bub: React.FC<{ a: number; me?: boolean; y: number; children: React.ReactNode }> = ({ a, me, y, children }) => { const t = useT(); if (t < a) return null; const p = pop(t, a, 0.18); return <At x={60} y={y} w={880} s={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start" }}><div style={{ font: `600 84px/1.05 ${SANS}`, letterSpacing: -2.5, padding: "22px 44px 32px", color: me ? "#fff" : INK, background: me ? RED : "#f3efe8", borderRadius: me ? "60px 60px 18px 60px" : "60px 60px 60px 18px", transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: me ? "100% 100%" : "0 100%", boxShadow: "0 20px 44px rgba(0,0,0,.42)" }}>{children}</div></At>; };

export const F186: React.FC = () => {
  const t = useT(), f = useCurrentFrame(), sh = hit(t, [[T.nothing, 0.7], [T.disc, 0.5], [T.prob2, 0.8], [T.cage, 1.5], [T.over, 0.8], [T.early, 0.9], [T.back, 0.6], [T.end + 0.62, 0.9]]);
  const sg = F.at(f), wall = t >= A("eating") && t < A("wakes") || (t >= A("nothing") && t < A("code")) || (t >= A("unbox") && t < A("cta")) || t >= T.end;
  const ph = W("unbox", "no"), wob = Math.sin((t - ph) * 38) * 3.2 * (t > ph && t < T.early ? 1 : 0), code = [0, 1, 2, 3].map((i) => t >= W("code", "by") - 0.12 + i * 0.15);
  return (
    <AbsoluteFill style={{ background: "#0d0805", overflow: "hidden" }}><AbsoluteFill style={{ transform: sh }}>
      {/* 1. the victim */}
      <On4 a={0} b={T.monkey}><Deep4 s={sg} x={500} y={940} fh={297 * (1 + 0.03 * t)} flt={DOC} shade={<Vig o={0.55} />}><At x={58} y={206} s={{ font: `400 208px/1 ${BIG}`, letterSpacing: 2, color: "#fff", whiteSpace: "nowrap", textShadow: "0 6px 30px rgba(0,0,0,.6)" }}>WHO STOLE</At></Deep4>
        <At x={58} y={424} s={{ font: `400 154px/1 ${BIG}`, letterSpacing: 1, color: "#fff", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 20, textShadow: "0 6px 30px rgba(0,0,0,.7)" }}><span>MY</span><span style={{ background: RED, padding: "4px 20px 12px", textShadow: "none", boxShadow: "0 16px 40px rgba(0,0,0,.45)" }}>SEMESTER?</span></At>
        {t >= T.censor[0] - 0.02 && t < T.censor[1] && <At x={500 - 200} y={990} w={400} h={138} s={{ background: "#0d0a08", transform: "rotate(-2deg)" }} />}<Third a={0.1} head="VICTIM Nº 1" line="lost: 1 whole semester" /></On4>
      <On4 a={T.monkey} b={A("eating")}><AbsoluteFill><Img src={g3("monkey-v.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.06 + 0.28 * (t - T.monkey)})`, filter: "contrast(1.08) saturate(.85)" }} /><Vig o={0.6} /><At x={60} y={216} s={{ font: `700 58px/1 ${MONO}`, letterSpacing: -3, color: INK, background: PAPER, padding: "14px 24px 20px" }}>(reconstruction)</At></AbsoluteFill></On4>

      {wall && <><Wall>
        {t < A("wakes") && <>
          <Poster x={0} y={0} r={-2.4} a={A("eating") + 0.06} src="ostrich.webp" pos="50% 26%" name="MY TIME" seen="last seen: “just 1 video”" />
          <Poster x={880} y={70} r={1.8} a={T.focus - 0.12} src="squirrel.webp" pos="50% 9%" name="MY FOCUS" seen="last seen: page 2" />
          <Poster x={1760} y={-30} r={-1.4} a={T.motiv - 0.14} src="bulldog-sad.webp" pos="78% 62%" z={1.15} name="MOTIVATION" seen="last seen: September" />
          <Yarn d="M0 -390 Q 430 -190 880 -330 T 1760 -430" len={2000} a={T.study - 0.05} dur={0.5} w={20} /><Yarn d="M0 -390 Q -60 420 560 700 M1760 -430 Q 1860 420 1200 700 M880 -330 Q 900 200 880 560" len={1500} a={T.study + 0.25} dur={0.45} w={20} />
          {t > T.study && <><Pin x={0} y={-390} s={80} /><Pin x={880} y={-330} s={80} /><Pin x={1760} y={-430} s={80} /></>}
          {t >= T.felt && <Item x={880} y={770} w={1060} h={430} r={-3} a={T.felt} pin={false} s={{ background: "#fff" }}><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", font: `400 250px/1 ${MARK}`, color: RED }}>WHO???</div></Item>}</>}
        {t >= A("nothing") - 0.1 && t < A("access") + 0.3 && <Item x={1020} y={2600} w={800} h={880} r={-1.6}><div style={{ position: "absolute", left: 60, top: 66, font: `700 44px/1.1 ${MONO}`, letterSpacing: -2, color: "#5a4e40" }}>EVIDENCE 04</div><div style={{ position: "absolute", left: 56, top: 128, font: `400 112px/1.05 ${BIG}`, color: INK }}>WHAT MY PHONE<br />GAVE ME BACK</div>{["my sleep", "my evenings", "my grades"].map((x, i) => <div key={x} style={{ position: "absolute", left: 60, right: 60, top: 404 + i * 84, display: "flex", justifyContent: "space-between", borderBottom: `4px dotted ${INK}`, font: `700 56px/1.2 ${MONO}`, letterSpacing: -3, color: INK, opacity: lin(t, A("nothing") + 0.08 + i * 0.13, A("nothing") + 0.14 + i * 0.13) }}><span>{x}</span><span style={{ color: RED }}>0</span></div>)}<Stamp n="nothing" a={T.nothing} x={400} y={384} w={744} pad /></Item>}
        {t >= A("access") - 0.1 && t < A("cage") + 0.3 && <><At x={3700} y={-900} w={2900} h={2100} s={{ background: "linear-gradient(180deg,#b9b2a2,#cfc8b8)" }}>{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 60 + i * 172, height: 7, background: "rgba(26,21,16,.55)" }}>{[0, 1, 2, 3, 4, 5].map((j) => <span key={j} style={{ position: "absolute", left: 60 + j * 520, top: -62, font: `700 46px/1 ${MONO}`, color: "rgba(26,21,16,.6)" }}>{220 - i * 10}</span>)}</div>)}</At>
          <Mug x={4600} src="bulldog-cap.webp" pos="58% 16%" name="DISCIPLINE" no="SUSPECT Nº 1" a={-9}><Stamp n="cleared" a={T.disc} x={370} y={120} w={600} r={-10} pad /></Mug>
          <Mug x={5640} src="../ugc/raccoon.webp" pos="50% 62%" name="ACCESS" no="SUSPECT Nº 2" a={-9}><Stamp n="guilty" a={T.prob2} x={500} y={232} w={410} r={9} pad /></Mug></>}
        {t >= A("until") - 0.1 && t < A("code") + 0.3 && <Item x={5900} y={2850} w={960} h={1180} r={-0.8}><div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", font: `400 150px/1 ${BIG}`, letterSpacing: 8, color: RED }}>SENTENCE</div><div style={{ position: "absolute", left: 130, top: 228 }}><HardLock w={700} on={W("until", "my")} go={T.exams + 0.18} /></div><div style={{ position: "absolute", top: 1018, width: "100%", textAlign: "center", font: `700 50px/1.1 ${MONO}`, letterSpacing: -3, color: INK }}>no way out before the timer</div></Item>}
        {t >= A("back") - 0.1 && t < A("cta") + 0.3 && <><Poster x={0} y={0} r={-2.4} a={-9} src="ostrich.webp" pos="50% 26%" name="MY TIME" seen="last seen: “just 1 video”" /><Poster x={1760} y={-30} r={-1.4} a={-9} src="bulldog-sad.webp" pos="78% 62%" z={1.15} name="MOTIVATION" seen="last seen: September" /><Poster x={880} y={70} r={1.8} a={-9} src="squirrel.webp" pos="50% 9%" name="MY FOCUS" seen="last seen: right here"><Stamp n="found" a={T.back} x={350} y={196} w={640} r={-11} pad /></Poster></>}
        {t >= T.end - 0.05 && <EndFolder />}
      </Wall><Lamp y={t >= T.end ? 40 : 34} /></>}

      {/* witnesses in front of the wall */}
      <On4 a={A("eating")} b={A("wakes")}><Wit n="eating" x={404} y={mix(1152, 1120, io(t, T.study - 0.1, 0.5))} fh={mix(178, 206, io(t, T.study - 0.1, 0.5))} a={A("eating") - 0.12} from={500} /><Desk /></On4>
      <On4 a={A("nothing")} b={A("access")}><Wit n="nothing" x={500} y={1160} fh={176} /><Desk /></On4>
      <On4 a={A("access")} b={A("cage")}><Wit n="access" x={500} y={1090} fh={150 + 8 * (t - A("access"))} /><Desk /></On4>

      {/* 2. CCTV */}
      <On4 a={A("wakes")} b={T.sleeps - 0.06}><Cctv cam="CAM 01 BEDROOM" clock={`07:00:0${Math.min(9, 1 + Math.floor((t - A("wakes")) * 3))}`}><Who s={sg} x={506} y={1000} fh={161 * 1.02} cover={[1080, 1920]} flt="grayscale(.72) contrast(1.15) brightness(.98)" /><Handset x={112} y={1016} w={78} r={-64} sk={-10} /><Target a={W("wakes", "wakes")} x={64} y={964} w={190} h={190} label="ALREADY AWAKE" /></Cctv></On4>
      <On4 a={T.sleeps - 0.06} b={A("nothing")}><Cctv cam="CAM 01 BEDROOM" clock="02:13:47" green><Img src={g3("frenchie-v.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.12) brightness(2.3)", transform: `scale(${1.04 + 0.05 * (t - T.sleeps)})` }} /><Handset x={655} y={622} w={122} r={18} /><Target a={W("wakes", "sleeps")} x={520} y={560} w={390} h={330} label="STILL ONLINE" /></Cctv></On4>
      <Static at={[A("wakes"), T.sleeps - 0.06]} />

      {/* 3. the cage */}
      <On4 a={A("cage")} b={A("until")}>{(() => { const cx = 330, top = 250, w = 392, fall = lin(t, T.cage - 0.17, T.cage), cy = -1350 * (1 - fall * fall), sway = t > T.cage ? Math.sin((t - T.cage) * 9) * 1.4 * Math.exp(-(t - T.cage) * 3) : 0; return <>
        <At x={cx - 330} y={1040} w={660} h={170} s={{ background: "radial-gradient(closest-side, rgba(0,0,0,.65), rgba(0,0,0,0))" }} />
        <At x={cx - 270} y={top - 50 + cy} s={{ transform: `rotate(${sway}deg)`, transformOrigin: "270px 0" }}><Cage w={540} h={1010} /></At>
        <Phone3 x={cx - w / 2} y={top + 88} w={w} ry={14 - 9 * ease(t, A("cage"), 1.2)} rx={5} rz={-2} s={0.98}><ScreenPick w={w} a={T.apps + 0.02} step={0.13} /></Phone3>
        <At x={cx - 270} y={top - 50 + cy} s={{ transform: `rotate(${sway}deg)`, transformOrigin: "270px 0" }}><Cage w={540} h={1010} front /><At x={270 - 84} y={560} s={{ filter: "drop-shadow(0 14px 18px rgba(0,0,0,.5))", transform: `scale(${pop(t, T.cage + 0.02, 0.2)})` }}><Padlock s={168} c={RED} hole="#2a0505" p={lin(t, T.cage + 0.14, T.cage + 0.22)} /></At></At></>; })()}
        <Wit n="cage" x={742} y={1030} fh={196} flip /><Desk />{t >= T.wel && <At x={742 - 118} y={352} s={{ transform: `scale(${pop(t, T.wel, 0.24)})` }}><Logo4 s={236} style={{ boxShadow: "0 24px 50px rgba(0,0,0,.5)" }} /></At>}</On4>

      {/* 4. the key holder */}
      <On4 a={A("code")} b={T.only}><Deep4 s={sg} x={510} y={930} fh={288 * (1 + 0.03 * (t - A("code")))} flt={DOC} shade={<Vig o={0.55} />} /><At x={60} y={232} w={880} s={{ display: "flex", justifyContent: "center", gap: 26 }}>{code.map((on, i) => <div key={i} style={{ width: 168, height: 208, background: PAPER, boxShadow: "0 8px 0 #cfc4ab, 0 24px 44px rgba(0,0,0,.5)", display: "grid", placeItems: "center" }}><div style={{ width: 104, height: 128, background: on ? INK : "transparent", borderBottom: on ? undefined : `10px solid ${INK}`, boxSizing: "border-box" }} /></div>)}</At><Third a={A("code") + 0.05} head="KEY WITNESS" line="does not know the code" /></On4>
      <On4 a={T.only} b={A("unbox")}><Img src={g3("golden-v.webp")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.03 + 0.05 * (t - T.only) + 0.05 * (1 - ease(t, T.only, 0.2))})` }} /><Vig o={0.4} /><Bub a={T.only + 0.12} me y={856}>code pls??</Bub><Bub a={T.friend - 0.06} y={1004}>no.</Bub><Third a={T.only + 0.08} head="BEST FRIEND" line="the only one with the code" /></On4>

      {/* 5. no parole */}
      <On4 a={A("unbox")} b={A("back")}><At x={350} y={1080} w={660} h={170} s={{ background: "radial-gradient(closest-side, rgba(0,0,0,.6), rgba(0,0,0,0))" }} /><Phone3 x={510} y={232} w={420} ry={-13 + 5 * ease(t, A("unbox"), 1)} rx={4} rz={2 + wob}><ScreenLocked w={420} left="4 exams left." /></Phone3>{[0, 0.17, 0.34, 0.51].map((d, i) => <Tap key={i} a={ph + 0.05 + d} x={690 + i * 22} y={760 - i * 34} s={210} />)}
        <Tape x={330} y={1010} w={800} r={-9} a={T.unb - 0.08} text="DO NOT OPEN  ·  " /><Wit n="unbox" x={268} y={1060} fh={196} /><Desk /><Stamp n="noparole" a={T.early} x={470} y={330} w={760} r={-8} pad /></On4>

      <On4 a={A("back")} b={A("cta")}><Wit n="back" x={426} y={1152} fh={178} /><Desk /></On4>

      {/* 6. the verdict */}
      <On4 a={A("cta")} b={T.end}><Deep4 s={sg} x={500} y={910} fh={290 * (1 + 0.012 * (t - A("cta")))} flt={DOC} shade={<Vig o={0.5} />} />{t >= T.wl2 && <At x={500 - 112} y={208} s={{ transform: `scale(${pop(t, T.wl2, 0.26)})` }}><Logo4 s={224} style={{ boxShadow: "0 24px 60px rgba(0,0,0,.5)" }} /></At>}<Third a={A("cta") + 0.06} b={T.get} head="SURVIVOR" line="studies again" /><Badge4 a={T.on} x={500} y={1262} w={700} ring="#fff" /></On4>

      <Labels hide={[[T.on - 0.02, T.end]]} />
    </AbsoluteFill></AbsoluteFill>
  );
};
const EndFolder: React.FC = () => { const t = useT(), a = T.end; return (
  <Item x={1020} y={5330} w={960} h={1330} r={0} a={-9} bg="folder.jpg" pin={false} s={{ borderRadius: 18 }}>
    <div style={{ position: "absolute", left: 50, top: -58, width: 400, height: 70, background: "#d5ab70", borderRadius: "22px 22px 0 0", font: `700 40px/72px ${MONO}`, letterSpacing: -2, textAlign: "center", color: INK }}>MY SEMESTER</div>
    <div style={{ position: "absolute", left: 480 - 165, top: 330, transform: `scale(${pop(t, a + 0.1, 0.3)})` }}><Logo4 s={330} style={{ boxShadow: "0 26px 56px rgba(40,20,0,.5)" }} /></div>
    <div style={{ position: "absolute", top: 700, width: "100%", textAlign: "center", font: `400 150px/1 ${BIG}`, letterSpacing: 1, color: INK, opacity: lin(t, a + 0.25, a + 0.35), transform: `translateY(${30 * (1 - ease(t, a + 0.25, 0.3))}px)` }}>Download now</div>
    <Badge4 a={a + 0.42} x={480} y={894} w={690} />
    <Stamp n="closed" a={a + 0.62} x={480} y={96} w={820} r={-4} /></Item>); };
