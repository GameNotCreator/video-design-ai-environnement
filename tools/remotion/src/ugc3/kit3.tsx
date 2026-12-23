// Third edit kit (video-160 to 166): the speaker stays in his or her real room; big type sits between the room and the head,
// real product screens are redrawn sharp, and every edit has its own captions, slides and end card.
// Pure function of the frame. Times are seconds of the finished cut (timeline.json).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import TL from "./timeline.json";
import HEAD from "./head.json";
import LAND from "./land.json";
import { BIG, C, SANS, SERIF, Word, ease, fmt, groupWords, lin, mix, pop, useT } from "../ugc/kit";
import { BLK, BRI, INS, MONO } from "../ugc2/kit2";

const F = (family: string, file: string, weight = "400", style = "normal") => loadFont({ family, url: staticFile(`fonts/${file}.ttf`), weight, style });
F("EB Garamond", "EBGaramond", "400 800"); // fixed cuts of Bodoni Moda (optical size 9 and 24): Chrome mixes instances when opsz is set in CSS during a video render
F("Bodoni", "BodoniModa9pt-700", "700"); F("Bodoni", "BodoniModa9pt-900", "900"); F("Bodoni", "BodoniModa9pt-700Italic", "700", "italic"); F("Bodoni", "BodoniModa9pt-900Italic", "900", "italic"); F("Bodoni Mast", "BodoniModa24pt-900", "900"); F("Barlow", "BarlowCondensed-Bold", "700");
export const BOD = "Bodoni, serif", BAR = "Barlow, sans-serif";
export type Seg = [string, number, number, number, number];
export const T3 = TL as unknown as Record<string, { end: number; frames: number; segs: Seg[]; words: Word[] }>;
const H3 = HEAD as unknown as Record<string, Record<string, [number, number, number]>>; // segment -> head centre x, head top, face y (1080x1920)
export const g3 = (f: string) => staticFile(`ugc3/${f}`), g1 = (f: string) => staticFile(`ugc/${f}`);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const io = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
const pad = (n: number) => String(n).padStart(5, "0");
export const seg = (id: string, n: string) => { const s = T3[id].segs.find((q) => q[0] === n)!; return [s[1], s[2]] as const; };
/** Start of the k-th spoken word that begins with `w`. */
export const say = (id: string, w: string, k = 0) => { const m = T3[id].words.filter((q) => q[0].toLowerCase().replace(/[^a-z0-9*]/g, "").startsWith(w.toLowerCase())); if (!m[k]) throw new Error(`${id}: no word ${w} #${k}`); return m[k][1]; };

export const Box: React.FC<{ x?: number; y?: number; w?: number | string; h?: number | string; s?: React.CSSProperties; children?: React.ReactNode }> = ({ x = 0, y = 0, w, h, s, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...s }}>{children}</div>;
export const On: React.FC<{ a: number; b?: number; children: React.ReactNode }> = ({ a, b = 999, children }) => { const t = useT(); return t >= a - 1e-4 && t < b - 1e-4 ? <>{children}</> : null; };
export const shake = (t: number, a: number, k = 1, d = 0.35) => { if (t < a || t > a + d) return [0, 0]; const q = 1 - (t - a) / d, n = (t - a) * 95; return [Math.sin(n) * 22 * q * k, Math.cos(n * 1.31) * 16 * q * k]; };
/** 1 on every beat after the drop, decaying fast. */
export const beat = (t: number, drop: number, bpm: number, every = 1) => { if (t < drop) return 0; const p = (60 / bpm) * every, x = (t - drop) % p; return Math.exp(-x / 0.1); };

// ───────── footage
export type Shot = { z?: number; cx?: number; cy?: number; tx?: number; ty?: number; r?: number; flip?: boolean; free?: boolean };
const place = (s: Shot): React.CSSProperties => {
  const { z = 1, cx = 540, cy = 960, r = 0, flip, free } = s; let { tx = 540, ty = 960 } = s;
  if (!free) { const l = flip ? 1080 - cx : cx; tx = Math.min(l * z, Math.max(1080 - (1080 - l) * z, tx)); ty = Math.min(cy * z, Math.max(1920 - (1920 - cy) * z, ty)); }
  return { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, maxWidth: "none", transformOrigin: "0 0", transform: `translate(${tx}px,${ty}px) rotate(${r}deg) scale(${flip ? -z : z},${z}) translate(${-cx}px,${-cy}px)` };
};
/** One frame of the speaker: `cut` = without the room. `f` freezes. */
export const Take: React.FC<{ id: string; shot: Shot; cut?: boolean; f?: number; style?: React.CSSProperties }> = ({ id, shot, cut, f, style }) => {
  const t = useT(), n = Math.min(T3[id].frames - 1, Math.max(0, f ?? Math.round(t * 30)));
  return <Img src={staticFile(`work/ugc3/${id}/${cut ? "p" : "f"}${pad(n)}.${cut ? "webp" : "jpg"}`)} style={{ ...place(shot), ...style }} />;
};
export const headOf = (id: string, name: string) => H3[id]?.[name] ?? [540, 380, 800];
export const segAt = (id: string, t: number) => { const s = T3[id].segs; let i = 0; while (i + 1 < s.length && t >= s[i + 1][1] - 1e-4) i++; return s[i]; };
/** Framing: per phrase, alternate wide and close on the face; `set` overrides by phrase; slow push while it holds. */
export const cam = (id: string, t: number, set: Record<string, Shot & { push?: number }> = {}, alt = [1.04, 1.2]): Shot => {
  const s = segAt(id, t), i = T3[id].segs.indexOf(s), [hx, , fy] = headOf(id, s[0]), o = set[s[0]] ?? {};
  const z = (o.z ?? alt[i % 2]) * (1 + (o.push ?? 0.014) * (t - s[1]));
  return { cx: hx, cy: fy, tx: 520, ty: 800, ...o, z };
};
/** Speaker lowered in front of a slide: head top at `top`. */
export const low = (id: string, t: number, top = 900, z = 1): Shot => { const [hx, ht] = headOf(id, segAt(id, t)[0]); return { z, cx: hx, cy: ht, tx: z < 1 ? 505 : Math.min(hx * z, Math.max(1080 - (1080 - hx) * z, 520)), ty: top, free: true }; };
export const Low: React.FC<{ id: string; a: number; b: number; top?: number; z?: number; from?: number }> = ({ id, a, b, top = 900, z = 1, from = 420 }) => { const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null; const s = low(id, t, top, z); return <Take id={id} cut shot={{ ...s, ty: s.ty! + (1 - ease(t, a, 0.3)) * from }} style={z < 1 ? { WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 13%, #000 87%, transparent 100%)" } : { filter: "drop-shadow(0 0 40px rgba(0,0,0,.35))" }} />; };

/** Speaker in a card (the real room), head rising out of its top edge. `z` sizes the head; bottom of the card = y + h. */
export const PopCard: React.FC<{ id: string; a: number; b: number; x?: number; y?: number; w?: number; h?: number; z: number; up?: number; r?: string; rot?: number; edge?: string; still?: boolean; lift?: number }> = ({ id, a, b, x = 230, y = 1000, w = 560, h = 440, z, up = 130, r = "44px", rot = 0, edge, still, lift = 0 }) => {
  const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null;
  const [hx, ht] = headOf(id, segAt(id, t)[0]), p = still ? 1 : ease(t, a, 0.3), s: Shot = { z, cx: hx, cy: ht, tx: Math.min(hx * z, Math.max(w - (1080 - hx) * z, w / 2)), ty: 400 - up + lift, free: true };
  const [rt, rb = rt] = r.split("/").map((q) => q.trim());
  return (
    <Box x={x} y={y - 400 + (1 - p) * 520} w={w} h={h + 400} s={{ transform: `rotate(${rot}deg)`, transformOrigin: "50% 80%" }}>
      <div style={{ position: "absolute", left: 0, top: 400, width: w, height: h, borderRadius: `${rt} ${rt} ${rb} ${rb}`, boxShadow: `${edge ? `0 0 0 ${edge}, ` : ""}0 30px 70px rgba(0,0,0,.45)`, overflow: "hidden", background: "#222" }}><div style={{ position: "absolute", left: 0, top: -400 }}><Take id={id} shot={s} /></div></div>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: `0 0 ${rb} ${rb}` }}><Take id={id} cut shot={s} /></div>
    </Box>
  );
};
/** Camera shake on a hit: slightly larger while it moves, so no edge shows. */
export const jolt = (v: number[]) => (v[0] || v[1] ? `translate(${v[0]}px,${v[1]}px) scale(1.075)` : undefined);

/** Full-screen still with a slow move: from/to = [scale, x %, y %]. */
export const Still: React.FC<{ src: string; a: number; b: number; from?: [number, number, number]; to?: [number, number, number]; k?: number; children?: React.ReactNode; filter?: string }> = ({ src, a, b, from = [1, 0, 0], to = [1.1, 0, 0], k = 0, children, filter }) => {
  const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null; const p = lin(t, a, b), m = from.map((v, i) => mix(v, to[i], p)), e = 0.09 * (1 - ease(t, a, 0.22));
  return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><Img src={g3(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `translate(${m[1]}%,${m[2]}%) scale(${m[0] + e + k})`, filter }} />{children}</AbsoluteFill>;
};
/** Meme lettering: heavy white capitals with a black edge. */
export const Meme: React.FC<{ y: number; size?: number; a?: number; children: React.ReactNode; r?: number; color?: string }> = ({ y, size = 118, a = 0, children, r = 0, color = "#fff" }) => { const t = useT(); if (t < a) return null; const p = lin(t, a, a + 0.1); return <Box x={50} y={y} w={900} s={{ textAlign: "center", font: `400 ${size}px ${BIG}`, lineHeight: 1.12, textTransform: "uppercase", color, WebkitTextStroke: `${size * 0.13}px #0c0b0a`, paintOrder: "stroke fill", whiteSpace: "pre-line", transform: `scale(${mix(1.35, 1, Math.max(p, 0.34))}) rotate(${r}deg)`, opacity: Math.max(p, 0.34), letterSpacing: 1 }}>{children}</Box>; };
export const Vig: React.FC<{ o?: number; c?: string; part?: "room" | "floor" }> = ({ o = 0.5, c = "0,0,0", part }) => { const room = `radial-gradient(75% 60% at 50% 45%, rgba(${c},0) 45%, rgba(${c},${o}) 100%), linear-gradient(180deg, rgba(${c},${o * 0.7}) 0%, rgba(${c},0) 30%)`, floor = `linear-gradient(180deg, rgba(${c},0) 58%, rgba(${c},${o * 0.9}) 100%)`; return <AbsoluteFill style={{ background: part === "room" ? room : part === "floor" ? floor : `${room}, ${floor}` }} />; };
/** Room, shade, type, then the head on top of the type. */
export const Deep: React.FC<{ id: string; shot: Shot; children?: React.ReactNode; dim?: number; o?: number; c?: string }> = ({ id, shot, children, dim = 0, o = 0.45, c = "0,0,0" }) => <><Take id={id} shot={shot} />{dim > 0 && <AbsoluteFill style={{ background: "#000", opacity: dim }} />}<Vig o={o} c={c} part="room" />{children}{children && <Take id={id} cut shot={shot} />}<Vig o={o} c={c} part="floor" /></>;
export const Flash: React.FC<{ at: number[]; c?: string; d?: number; o?: number }> = ({ at, c = "#fff", d = 0.12, o = 0.85 }) => { const t = useT(), v = Math.max(0, ...at.map((a) => (t >= a - 1e-4 && t < a + d ? o * 0.6 * (1 - (t - a) / d) : 0))); return v > 0 ? <AbsoluteFill style={{ background: c, opacity: v }} /> : null; };

/** Word groups: same limits as the kit, plus a break after each phrase end listed in `brk` ("shifts", or "me:0" for its first use). */
const groups = (segs: Seg[], words: Word[], chars: number, max: number, brk: string[]) => { const parts: Word[][] = [[]], seen: Record<string, number> = {}; words.forEach((w) => { const c = w[0].replace(/[^\w'-]/g, ""), n = (seen[c] = (seen[c] ?? -1) + 1); parts[parts.length - 1].push(w); if (brk.includes(c) || brk.includes(`${c}:${n}`)) parts.push([]); }); const g = parts.flatMap((p) => (p.length ? groupWords(p, chars, max) : [])); g.forEach((x, i) => { const nx = g[i + 1], at = x.w[x.w.length - 1][1], sg = segs.find((q) => at >= q[1] - 0.02 && at < q[2]); if (nx && nx.a - x.b < 0.55) x.b = nx.a; if (sg) x.b = Math.min(x.b, sg[2] - 0.005); }); return g; };

// ───────── captions, one look per edit
export type Cap = "duel" | "sms" | "dymo" | "film" | "marker" | "swiss" | "vogue";
const LIM: Record<Cap, [number, number]> = { duel: [15, 3], sms: [22, 5], dymo: [17, 4], film: [30, 6], marker: [17, 4], swiss: [22, 5], vogue: [18, 4] };
const HL = ["#ffe45c", "#ff9ecb", "#8fe3c8", "#8fc8ff"];
// line height lives inside `font`: when the size changes, React rewrites the shorthand only, which resets a separate lineHeight
export const Captions3: React.FC<{ id: string; kind: Cap; y: (t: number) => number; hide?: [number, number][]; onPaper?: (t: number) => boolean; accent?: string; brk?: string[] }> = ({ id, kind, y, hide = [], onPaper, accent = "#ffc24b", brk = [] }) => {
  const t = useT(), gs = React.useMemo(() => groups(T3[id].segs, T3[id].words, ...LIM[kind], brk), [id, kind]), gi = gs.findIndex((x) => t >= x.a - 0.03 && t < x.b), g = gs[gi];
  if (!g || t >= T3[id].end - 0.01 || hide.some(([a, b]) => t >= a - 0.005 && t < b - 0.005)) return null;
  const now = g.w.reduce((k, w, i) => (t >= w[1] - 0.03 ? i : k), 0), txt = g.w.map((w) => w[0]).join(" "), n = txt.length, paper = onPaper?.(t + 0.004) ?? false, p = pop(t, g.a - 0.03, 0.14);
  const row = (s: React.CSSProperties, c: React.ReactNode) => <div style={{ position: "absolute", left: 60, width: 890, top: y(t + 0.004), display: "flex", justifyContent: "center", transform: "translateY(-50%)", ...s }}>{c}</div>;
  const sp = (i: number) => (i < g.w.length - 1 ? " " : "");
  if (kind === "duel") return row({ gap: "0 24px", flexWrap: "wrap", transform: `translateY(-50%) scale(${0.9 + 0.1 * p})` }, g.w.map((w, i) => <span key={i} style={{ font: `400 ${n > 13 ? 104 : 122}px/1.18 ${BIG}`, textTransform: w[0].includes("LockIn") ? "none" : "uppercase", color: i === now ? accent : "#fff", WebkitTextStroke: "15px #0d0b09", paintOrder: "stroke fill", filter: "drop-shadow(0 8px 14px rgba(0,0,0,.5))" }}>{w[0].replace(/[.,]$/, "")}</span>));
  if (kind === "sms") return row({ justifyContent: "flex-end", left: 120, width: 820 }, <div style={{ font: `600 ${n > 17 ? 66 : 74}px/1.12 ${SANS}`, letterSpacing: -1.6, color: "#fff", background: C.red, padding: "20px 40px 26px", borderRadius: "52px 52px 14px 52px", transformOrigin: "100% 100%", transform: `scale(${0.7 + 0.3 * p})`, boxShadow: "0 16px 40px rgba(60,5,15,.45)" }}>{g.w.map((w, i) => <span key={i} style={{ opacity: i <= now ? 1 : 0.35 }}>{w[0]}{sp(i)}</span>)}</div>);
  if (kind === "dymo") return row({ gap: 0 }, g.w.map((w, i) => <span key={i} style={{ font: `700 ${n > 14 ? 68 : 76}px ${MONO}`, letterSpacing: -2, textTransform: "uppercase", color: i <= now ? "#fff" : "rgba(255,255,255,.35)", background: i === now ? "linear-gradient(180deg,#d8281f,#b01310)" : "linear-gradient(180deg,#25211d,#120f0d)", padding: "12px 20px 18px", transform: `rotate(${((i + gi) % 2 ? 1 : -1) * 1.1}deg) scale(${i === now ? 1.05 : 1})`, zIndex: i === now ? 2 : 1, boxShadow: "0 12px 26px rgba(0,0,0,.4)", textShadow: "0 0 2px #fff" }}>{w[0].replace(/[.,]$/, "").replace("WeLockIn", "WELOCKIN")}</span>));
  if (kind === "film") return row({ left: 90, width: 860 }, <div style={{ font: `italic 600 ${n > 24 ? 80 : 88}px/1.08 ${SERIF}`, textAlign: "center", color: "#fff6e6", opacity: ease(t, g.a - 0.03, 0.16), textShadow: "0 2px 6px rgba(0,0,0,.75), 0 0 38px rgba(0,0,0,.85)" }}>{txt}</div>);
  if (kind === "marker") return row({ gap: "10px 0", flexWrap: "wrap" }, g.w.map((w, i) => { const q = lin(t, w[1] - 0.05, w[1] + 0.11); return <span key={i} style={{ position: "relative", font: `800 ${n > 14 ? 88 : 100}px/1.1 ${BRI}`, letterSpacing: -3, padding: "0 15px 10px", color: q > 0.4 ? "#17130f" : paper ? "#17130f" : "#fff", textShadow: q > 0.4 || paper ? "none" : "0 3px 14px rgba(0,0,0,.8)" }}><i style={{ position: "absolute", left: 0, top: 10, bottom: 4, width: `${100 * q}%`, background: HL[gi % 4], borderRadius: "14px 20px 12px 22px", transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }} /><span style={{ position: "relative" }}>{w[0]}</span></span>; }));
  if (kind === "swiss") return row({ justifyContent: "flex-start", left: 90, width: 860, gap: "8px 18px", flexWrap: "wrap" }, g.w.map((w, i) => { const q = t >= w[1] - 0.03 || w[0].includes("█"), cens = w[0].includes("█"); return <span key={i} style={{ position: "relative", font: `900 ${n > 18 ? 76 : 86}px/1.12 ${SANS}`, letterSpacing: -2.6, color: q ? "#fff" : "transparent", textShadow: q ? "0 2px 18px rgba(0,0,0,.85)" : "none" }}>{cens ? <>p<b style={{ display: "inline-block", width: 118, height: 66, background: C.red, transform: "translateY(8px)", marginLeft: 6 }} /></> : w[0]}{!q && <i style={{ position: "absolute", left: 0, right: 0, top: "20%", bottom: "12%", background: "#0b0a09" }} />}</span>; }));
  return row({ gap: "0 22px", flexWrap: "wrap", left: 70, width: 870 }, g.w.map((w, i) => <span key={i} style={{ font: `italic ${i === now ? 900 : 700} ${n > 15 ? 84 : 94}px/1.16 ${BOD}`, letterSpacing: -2, color: paper ? (i === now ? C.red : C.ink) : "#fff", opacity: i <= now ? 1 : 0.45, textShadow: paper ? "none" : "0 2px 5px rgba(60,20,10,.75), 0 0 34px rgba(50,20,10,.75)" }}>{w[0]}</span>));
};

// ───────── product screens, redrawn from the app (welock.in demo video and screenshots)
export const Shell: React.FC<{ w: number; children?: React.ReactNode; bg?: string }> = ({ w, children, bg = "#12100d" }) => { const k = w / 400; return (
  <div style={{ position: "relative", width: w, height: 846 * k, borderRadius: 66 * k, background: "#0b0a09", boxShadow: `0 0 0 ${3 * k}px #6b655d, 0 0 0 ${5 * k}px #1c1917, 0 ${40 * k}px ${90 * k}px rgba(0,0,0,.5)`, padding: 11 * k, boxSizing: "border-box" }}>
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 56 * k, background: bg }}>{children}<div style={{ position: "absolute", left: "50%", top: 13 * k, width: 112 * k, height: 32 * k, marginLeft: -56 * k, borderRadius: 20 * k, background: "#000" }} /></div>
  </div>); };
const Lk: React.FC<{ s: number; c: string; hole?: string; p?: number }> = ({ s, c, hole = "#12100d", p = 1 }) => <svg width={s} height={s * 1.25} viewBox="0 0 80 100" style={{ overflow: "visible" }}><path d="M20 46V30a20 20 0 0 1 40 0v16" transform={`translate(0 ${-12 * (1 - p)}) rotate(${22 * (1 - p)} 60 46)`} fill="none" stroke={c} strokeWidth="10" /><rect x="8" y="42" width="64" height="52" rx="12" fill={c} /><circle cx="40" cy="63" r="6.5" fill={hole} /><rect x="36.8" y="64" width="6.4" height="15" rx="3" fill={hole} /></svg>;
export const Padlock = Lk;
/** The app's session screen: ring, serif digits, hard lock line, focus sounds. */
export const TimerScreen: React.FC<{ w: number; left: number; total?: number; sound?: number; bar?: boolean }> = ({ w, left, total = 7200, sound = 0, bar = true }) => { const k = w / 378, d = 262 * k; return (
  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(90% 55% at 50% 40%, #29231d 0%, #14110e 75%)", color: "#f1e9dc" }}>
    <div style={{ position: "absolute", top: 96 * k, width: "100%", textAlign: "center", font: `700 ${19 * k}px ${SANS}` }}><span style={{ color: C.red }}>● </span>Deep Work</div>
    <div style={{ position: "absolute", left: "50%", top: 172 * k, width: d, height: d, marginLeft: -d / 2 }}><svg width={d} height={d} viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="none" stroke="#3a322b" strokeWidth="4" /><circle cx="100" cy="100" r="95" fill="none" stroke="#c6271f" strokeWidth="4" strokeDasharray={596.9} strokeDashoffset={596.9 * (1 - left / total)} strokeLinecap="round" transform="rotate(-90 100 100)" /></svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><div style={{ font: `600 ${62 * k}px ${SERIF}`, fontVariantNumeric: "lining-nums tabular-nums", letterSpacing: -1 * k, lineHeight: 1 }}>{fmt(left)}</div><div style={{ font: `500 ${15 * k}px ${SANS}`, color: "#9d9284", marginTop: 6 * k }}>remaining</div></div></div>
    <div style={{ position: "absolute", top: 476 * k, width: "100%", textAlign: "center", font: `600 ${16.5 * k}px ${SANS}`, color: "#b9ad9b" }}>6 apps & sites · locked</div>
    <div style={{ position: "absolute", top: 520 * k, left: 30 * k, right: 30 * k, textAlign: "center", font: `600 ${15.5 * k}px ${SANS}`, color: "#e7dccb", background: "rgba(255,255,255,.07)", borderRadius: 30 * k, padding: `${11 * k}px 0 ${13 * k}px` }}>Hard lock-in active. No way out.</div>
    {bar && <div style={{ position: "absolute", top: 596 * k, left: 22 * k, right: 22 * k }}><SoundBar w={334 * k} on={sound} /></div>}
  </div>); };
export const SoundBar: React.FC<{ w: number; on: number }> = ({ w, on }) => { const k = w / 334, t = useT(); return (
  <div style={{ width: w, background: "#211c18", borderRadius: 26 * k, padding: 16 * k, boxSizing: "border-box", color: "#f1e9dc", border: `${1.5 * k}px solid #3b332c` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 * k }}><div style={{ display: "flex", gap: 4 * k, alignItems: "center", height: 40 * k }}>{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ width: 6 * k, borderRadius: 4 * k, background: "#d2392f", height: (12 + 24 * Math.abs(Math.sin(t * (5 + i * 1.3) + i * 1.7))) * k }} />)}</div><div><div style={{ font: `800 ${22 * k}px ${SANS}`, letterSpacing: -0.3 }}>{["Rain", "Lo-fi", "Café"][on]}</div><div style={{ font: `500 ${14 * k}px ${SANS}`, color: "#9d9284" }}>Playing</div></div></div>
    <div style={{ display: "flex", gap: 10 * k, marginTop: 14 * k }}>{["Rain", "Lo-fi", "Café"].map((n, i) => <div key={n} style={{ flex: 1, textAlign: "center", font: `700 ${17 * k}px ${SANS}`, padding: `${9 * k}px 0 ${11 * k}px`, borderRadius: 24 * k, background: i === on ? "#f5efe4" : "transparent", color: i === on ? "#1a1714" : "#d9cebd", border: `${1.5 * k}px solid ${i === on ? "#f5efe4" : "#4a4138"}` }}>{n}</div>)}</div>
  </div>); };
/** What the phone shows when a blocked app is opened. */
export const LockedScreen: React.FC<{ w: number; p?: number; left?: string; children?: React.ReactNode }> = ({ w, p = 1, left = "1:59 left.", children }) => { const k = w / 378; return (
  <div style={{ position: "absolute", inset: 0, background: "#fffefb" }}>
    <Img src={g1("select-apps.webp")} style={{ position: "absolute", width: 446 * k, left: -34 * k, top: -4 * k, maxWidth: "none" }} />
    <div style={{ position: "absolute", inset: 0, background: "#12110d", opacity: 0.965 * p }} />
    <div style={{ position: "absolute", top: 292 * k, width: "100%", textAlign: "center", opacity: p, color: "#f6efe3" }}><div style={{ transform: `scale(${mix(1.5, 1, p)})` }}><Lk s={82 * k} c="#f3eee4" /></div><div style={{ font: `800 ${36 * k}px ${SANS}`, letterSpacing: -0.8 * k, marginTop: 20 * k }}>Locked in.</div><div style={{ font: `500 ${20 * k}px/1.35 ${SANS}`, color: "#cfc4b4", marginTop: 8 * k }}>{left}<br />Get back to it.</div><div style={{ font: `800 ${19 * k}px ${SANS}`, marginTop: 28 * k }}>welock<span style={{ color: "#e0463b" }}>.in</span></div></div>
    {children}
  </div>); };
/** The browser page shown instead of a blocked site. */
export const BlockedPage: React.FC<{ w: number; site: React.ReactNode; line?: string }> = ({ w, site, line = "Don't you have a deadline?" }) => { const k = w / 480; return (
  <div style={{ width: w, borderRadius: 18 * k, overflow: "hidden", background: "#eeeadf", boxShadow: "0 30px 80px rgba(0,0,0,.45)" }}><div style={{ height: 44 * k, background: "#e0dbcf", display: "flex", alignItems: "center", gap: 8 * k, padding: `0 ${16 * k}px` }}>{["#ec6a5e", "#f4bf4f", "#61c554"].map((c) => <i key={c} style={{ width: 13 * k, height: 13 * k, borderRadius: 9, background: c }} />)}</div>
    <div style={{ textAlign: "center", padding: `${26 * k}px 0 ${30 * k}px`, color: C.ink }}><div style={{ font: `italic 400 ${30 * k}px ${INS}`, color: "#a5695c" }}>{line}</div><div style={{ margin: `${14 * k}px 0 ${6 * k}px` }}><Lk s={62 * k} c="#1a1714" hole="#eeeadf" /></div><div style={{ font: `900 ${38 * k}px ${SANS}`, letterSpacing: -1 * k }}>{site}</div><div style={{ font: `500 ${19 * k}px ${SANS}`, color: C.grey, marginTop: 4 * k }}>is blocked by welock.in</div></div></div>); };
export const Tap: React.FC<{ a: number; x: number; y: number; s?: number; c?: string }> = ({ a, x, y, s = 150, c = C.red }) => { const t = useT(), q = lin(t, a, a + 0.4); return q > 0 && q < 1 ? <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", border: `9px solid ${c}`, boxSizing: "border-box", opacity: 1 - q, transform: `scale(${0.35 + q})` }} /> : null; };
/** Real "Lock in" panel of the app; the hard lock-in switch flips on at `on`, the start button is pressed at `go`. */
export const HardLock: React.FC<{ w: number; on: number; go: number }> = ({ w, on, go }) => { const t = useT(), k = w / 556, p = io(t, on, 0.18), q = lin(t, go, go + 0.08) * (1 - lin(t, go + 0.12, go + 0.26)); return (
  <div style={{ position: "relative", width: w, height: 612 * k, borderRadius: 34 * k, overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,.45)", background: "#efeadf" }}>
    <Img src={g3("hiw-2.webp")} style={{ width: "100%", height: "100%" }} />
    <div style={{ position: "absolute", left: 467 * k, top: 444 * k, width: 46 * k, height: 29 * k, borderRadius: 15 * k, background: p > 0.5 ? "#1a1714" : "#c9c1b2", boxShadow: `0 0 0 ${4 * k}px #e8e2d4` }}><div style={{ position: "absolute", top: 3 * k, left: mix(3, 20, p) * k, width: 23 * k, height: 23 * k, borderRadius: 14 * k, background: "#fff" }} /></div>
    <div style={{ position: "absolute", left: 29 * k, top: 545 * k, width: 504 * k, height: 46 * k, borderRadius: 11 * k, background: "#c41919", opacity: q * 0.55 }} />
    <Tap a={on - 0.12} x={490 * k} y={458 * k} s={120 * k} /><Tap a={go - 0.08} x={280 * k} y={568 * k} s={150 * k} />
  </div>); };
/** The app's own "Select apps" screen with taps on the apps being chosen. */
export const PickApps: React.FC<{ w: number; a: number; step?: number }> = ({ w, a, step = 0.16 }) => { const inner = (w / 400) * 378, k = inner / 450; return (
  <Shell w={w} bg="#fffefb"><div style={{ position: "absolute", left: -48 * k, top: -30 * k, width: 540 * k, height: 720 * k, WebkitMaskImage: `linear-gradient(180deg, transparent ${44 * k}px, #000 ${46 * k}px)` }}><Img src={g1("select-apps.webp")} style={{ position: "absolute", width: 540 * k, maxWidth: "none" }} />{[[115, 313], [220, 313], [326, 313], [326, 434], [115, 556]].map(([x, y], i) => <Tap key={i} a={a + i * step} x={x * k} y={y * k} s={130 * k} />)}</div></Shell>); };
export const Tilt: React.FC<{ x: number; y: number; w: number; ry?: number; rx?: number; rz?: number; s?: number; o?: number; children: React.ReactNode }> = ({ x, y, w, ry = 0, rx = 0, rz = 0, s = 1, o = 1, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, perspective: 1700, opacity: o }}><div style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotate(${rz}deg) scale(${s})` }}>{children}</div></div>;

// ───────── small props
export const Icon: React.FC<{ s: number }> = ({ s }) => <Img src={g1("logo-mascot.png")} style={{ width: s, height: s, borderRadius: s * 0.22, display: "block", boxShadow: "0 24px 60px rgba(0,0,0,.4)" }} />;
export const LogoIn: React.FC<{ a: number; b?: number; x?: number; y: number; s?: number }> = ({ a, b = 999, x = 505, y, s = 280 }) => { const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null; const q = lin(t, a, a + 0.5); return <><div style={{ position: "absolute", left: x - s / 2, top: y, width: s, height: s, borderRadius: s * 0.22, border: `12px solid ${C.red}`, boxSizing: "border-box", transform: `scale(${1 + q * 0.8})`, opacity: 1 - q }} /><Box x={x - s / 2} y={y} s={{ transform: `scale(${pop(t, a, 0.26)})` }}><Icon s={s} /></Box></>; };
export const Badge3: React.FC<{ a: number; b?: number; y: number; w?: number; x?: number }> = ({ a, b = 999, y, w = 600, x = 505 }) => { const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null; const p = pop(t, a, 0.3); return <Img src={g1("app-store-badge.svg")} style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${p * (1 + 0.02 * Math.sin((t - a) * 7))})`, filter: "drop-shadow(0 16px 34px rgba(0,0,0,.5))" }} />; };
export const Notif3: React.FC<{ a: number; b?: number; y: number; x?: number; w?: number; title: string; body: string; when?: string; icon?: React.ReactNode }> = ({ a, b = 999, y, x = 70, w = 870, title, body, when = "now", icon }) => { const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null; const p = pop(t, a, 0.3), o = lin(t, b - 0.14, b); return (
  <Box x={x} y={y - (1 - p) * 220} w={w} s={{ opacity: Math.min(1, p) * (1 - o), borderRadius: 46, background: "rgba(248,246,242,.96)", boxShadow: "0 22px 60px rgba(0,0,0,.45)", padding: "24px 34px 28px 26px", boxSizing: "border-box", display: "flex", gap: 26, alignItems: "center" }}>{icon}<div style={{ flex: 1 }}><div style={{ display: "flex", justifyContent: "space-between", font: `800 44px ${SANS}`, color: C.ink, letterSpacing: -1 }}><span>{title}</span><span style={{ font: `500 36px ${SANS}`, color: "#8b8375" }}>{when}</span></div><div style={{ font: `600 52px ${SANS}`, letterSpacing: -1, color: "#322c26", lineHeight: 1.1 }}>{body}</div></div></Box>); };
export const Check: React.FC<{ s: number; p: number; c?: string }> = ({ s, p, c = C.red }) => <svg width={s} height={s} viewBox="0 0 100 100"><path d="M14 54 L40 80 L88 20" fill="none" stroke={c} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={135} strokeDashoffset={135 * (1 - p)} /></svg>;

/** Dotted globe (Natural Earth land, public domain), seen from lon/lat; pins = [lon, lat, start]. */
export const Globe: React.FC<{ x: number; y: number; R: number; lon: number; lat: number; pins: [number, number, number][]; dot?: string; sea?: string; pin?: string }> = ({ x, y, R, lon, lat, pins, dot = "#1a1714", sea = "#fffaf0", pin = C.red }) => {
  const t = useT(), d = Math.PI / 180, s0 = Math.sin(lat * d), c0 = Math.cos(lat * d);
  const pr = (lo: number, la: number, h = 1) => { const a = (lo - lon) * d, sl = Math.sin(la * d), cll = Math.cos(la * d); return [R * h * cll * Math.sin(a), -R * h * (c0 * sl - s0 * cll * Math.cos(a)), s0 * sl + c0 * cll * Math.cos(a)]; };
  return (
    <svg width={R * 2.4} height={R * 2.4} viewBox={`${-R * 1.2} ${-R * 1.2} ${R * 2.4} ${R * 2.4}`} style={{ position: "absolute", left: x - R * 1.2, top: y - R * 1.2, overflow: "visible" }}>
      <circle r={R} fill={sea} stroke={dot} strokeOpacity={0.25} strokeWidth={3} />
      {(LAND as number[][]).map(([lo, la], i) => { const [px, py, z] = pr(lo, la); return z > 0.04 ? <circle key={i} cx={px.toFixed(1)} cy={py.toFixed(1)} r={(R * 0.0165 * (0.45 + 0.55 * z)).toFixed(1)} fill={dot} opacity={0.35 + 0.65 * z} /> : null; })}
      {pins.map(([lo, la, a], i) => { const [px, py, z] = pr(lo, la), p = pop(t, a, 0.25), q = ((t - a) * 1.1) % 1; return z > 0.05 && t >= a ? <g key={i} transform={`translate(${px} ${py})`}><circle r={R * 0.03 + q * R * 0.09} fill="none" stroke={pin} strokeWidth={4} opacity={1 - q} /><circle r={R * 0.03 * p} fill={pin} stroke="#fff" strokeWidth={4} /></g> : null; })}
    </svg>
  );
};

// ───────── end card: same brand block for all, each in the colours and type of its edit
export const End3: React.FC<{ a: number; bg: string; fg?: string; sub?: string; font?: string; size?: number; line?: string; glow?: string; children?: React.ReactNode; ring?: boolean }> = ({ a, bg, fg = "#fff", sub = "rgba(255,255,255,.75)", font = `900 118px ${SANS}`, line = "Free to download", glow = "rgba(196,25,25,.45)", children, ring }) => {
  const t = useT(); if (t < a - 1e-4) return null; const p = 0.6 + 0.4 * pop(t, a - 0.03, 0.26), q = ease(t, a + 0.06, 0.24), r = pop(t, a + 0.18, 0.28);
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>{children}
      <div style={{ position: "absolute", left: 300, top: 680, width: 480, height: 190, borderRadius: "50%", background: glow, filter: "blur(80px)" }} />
      <Box x={370} y={430} s={{ transform: `scale(${p})` }}><Icon s={340} /></Box>
      <Box x={40} y={806} w={1000} h={290} s={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}><div style={{ font, letterSpacing: -4, lineHeight: 1.12, color: fg }}>Download now</div><div style={{ font: `600 52px/1.18 ${SANS}`, letterSpacing: -1, color: sub, marginTop: 6 }}>{line}<br />iPhone, Mac & Windows</div></Box>
      <Img src={g1("app-store-badge.svg")} style={{ position: "absolute", left: 220, top: 1124, width: 640, transform: `scale(${r * (1 + 0.018 * Math.sin((t - a) * 6.5))})`, borderRadius: 32, boxShadow: ring ? "0 0 0 3px #6a6058, 0 24px 60px rgba(0,0,0,.4)" : "0 24px 60px rgba(0,0,0,.35)" }} />
    </AbsoluteFill>
  );
};
export { BIG, BLK, BRI, C, INS, MONO, SANS, SERIF, ease, fmt, lin, mix, pop, useT };
