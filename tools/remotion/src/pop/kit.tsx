// Kit of video-180 to 182: one take ("popcorn brain"), three edits. Pure function of the frame; times are seconds of the finished cut.
// Frames: public/work/pop/%05d.jpg (room, 1296x2304) and %05d.webp (cut-out), baked by tools/pop/bake.py; timeline.json maps film frame -> take frame.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import TL from "./timeline.json";
import { BIG, C, SANS, SERIF, Word, ease, fmt, groupWords, lin, mix, pop, useT } from "../ugc/kit";
import { BLK, BRI, INS, MONO } from "../ugc2/kit2";
import { Padlock, Shell } from "../ugc3/kit3";

export type Seg = [string, number, number];
export const P = TL as unknown as Record<string, { end: number; frames: number; segs: Seg[]; words: Word[]; map: number[] }>;
export const A = (id: string, n: string) => P[id].segs.find((s) => s[0] === n)![1];
export const B = (id: string, n: string) => P[id].segs.find((s) => s[0] === n)![2];
/** Start of the k-th word beginning with w. */
export const W = (id: string, w: string, k = 0) => { const m = P[id].words.filter((q) => q[0].toLowerCase().replace(/[^a-z']/g, "").startsWith(w)); if (!m[k]) throw new Error(`${id}: ${w} #${k}`); return m[k][1]; };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const io = (t: number, a: number, d = 0.45) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
export const pub = (f: string) => staticFile(`pop/${f}`), g1 = (f: string) => staticFile(`ugc/${f}`), g3 = (f: string) => staticFile(`ugc3/${f}`);
export const Abs: React.FC<{ x?: number; y?: number; w?: number | string; h?: number | string; s?: React.CSSProperties; children?: React.ReactNode }> = ({ x = 0, y = 0, w, h, s, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...s }}>{children}</div>;
export const On: React.FC<{ a: number; b?: number; children: React.ReactNode }> = ({ a, b = 999, children }) => { const t = useT(); return t >= a - 1e-4 && t < b - 1e-4 ? <>{children}</> : null; };

// ───────── the speaker: head centre (522, 826 = top of the hair) in the 1080x1920 picture
export type Shot = { x?: number; top?: number; z?: number };
const HX = 522, HT = 826;
/** One frame of him. x = head centre, top = top of the hair, z = zoom. `cut`: without the room (free placement); room pictures never show an edge. */
export const Him: React.FC<{ id: string; shot: Shot; cut?: boolean; behind?: boolean; f?: number; style?: React.CSSProperties; box?: [number, number] }> = ({ id, shot, cut, behind, f, style, box = [1080, 1920] }) => {
  const now = useCurrentFrame(), m = P[id].map, n = m[Math.max(0, Math.min(m.length - 1, f ?? now))], { x = 540, top = 640, z = 1.3 } = shot;
  let l = x - HX * z, tp = top - HT * z;
  if (!cut || behind) { l = Math.min(0, Math.max(box[0] - 1080 * z, l)); tp = Math.min(0, Math.max(box[1] - 1920 * z, tp)); }
  const src = staticFile(`work/pop/${String(n).padStart(5, "0")}.${cut ? "webp" : "jpg"}`);
  return <Img src={src} style={{ position: "absolute", maxWidth: "none", left: cut ? l + 54.17 * z : l, top: cut ? tp + 738.33 * z : tp, width: (cut ? 971.67 : 1080) * z, height: (cut ? 960 : 1920) * z, ...style }} />;
};
/** Keyframed framing: [time, shot], eased over d. */
export const track = (t: number, keys: [number, Shot][], d = 0.5): Required<Shot> => {
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  const c = { x: 540, top: 640, z: 1.3, ...keys[i][1] }, p = { x: 540, top: 640, z: 1.3, ...keys[Math.max(0, i - 1)][1] }, q = i ? io(t, keys[i][0], d) : 1;
  return { x: mix(p.x, c.x, q), top: mix(p.top, c.top, q), z: mix(p.z, c.z, q) };
};

// ───────── popcorn: thrown from one point, falls (closed form, no state)
const LOBES = [[[34, 38, 19], [61, 31, 23], [76, 55, 17], [55, 69, 22], [29, 63, 17]], [[30, 34, 17], [55, 27, 19], [76, 42, 20], [66, 68, 19], [40, 71, 21], [23, 55, 15]], [[38, 30, 21], [68, 38, 24], [60, 70, 18], [33, 64, 22]]];
/** A popped kernel: lobes with one shared outline, butter in the folds, a bit of hull on the rim. */
export const Kernel: React.FC<{ s: number; k?: number }> = ({ s, k = 0 }) => { const L = LOBES[k % 3], e = L[(k * 2) % L.length]; return (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ overflow: "visible" }}><g transform={`rotate(${k * 67} 50 50)`}>
    {L.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 3} fill="#a9702a" />)}<circle cx="50" cy="50" r="22" fill="#fff3cf" />
    {L.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#fff8e4" : "#fff1c9"} />)}
    {L.map(([x, y, r], i) => <path key={i} d={`M${x - r * 0.62} ${y + r * 0.3} A ${r * 0.72} ${r * 0.72} 0 0 0 ${x + r * 0.62} ${y + r * 0.3}`} fill="none" stroke="#efc56d" strokeWidth="4.5" strokeLinecap="round" />)}
    <ellipse cx={mix(50, e[0], 0.35)} cy={mix(50, e[1], 0.35)} rx="9" ry="5.5" fill="#f2b84b" transform={`rotate(${k * 40} 50 50)`} /><path d={`M${e[0] - 7} ${e[1] + 3} q7 9 14 0`} fill="none" stroke="#8a4a17" strokeWidth="6" strokeLinecap="round" />
  </g></svg>); };
export const Pops: React.FC<{ a: number; b: number; x: number; y: number; n?: number; pow?: number; g?: number; s?: number; life?: number; seed?: number }> = ({ a, b, x, y, n = 30, pow = 1, g = 1900, s = 1, life = 1.6, seed = 0 }) => {
  const t = useT(); if (t < a || t >= b + life) return null;
  return <>{Array.from({ length: n }, (_, i) => {
    const t0 = a + ((b - a) * i) / n, d = t - t0; if (d < 0 || d > life) return null;
    const r = Math.sin((i + seed) * 91.7), q = Math.abs(Math.cos((i + seed) * 47.3)), vx = 640 * r * pow, vy = -1250 * (0.72 + 0.38 * q) * pow, z = (84 + 62 * q) * s;
    return <Abs key={i} x={x + vx * d - z / 2} y={y + vy * d + (g / 2) * d * d - z / 2} s={{ transform: `rotate(${d * 380 * r}deg) scale(${0.3 + 0.7 * pop(t, t0, 0.14)})` }}><Kernel s={z} k={i} /></Abs>;
  })}</>;
};

// ───────── captions
export type Cap = "deck" | "meme" | "ios";
const LIM: Record<Cap, [number, number]> = { deck: [22, 5], meme: [15, 3], ios: [24, 5] };
export const Caps: React.FC<{ id: string; kind: Cap; y: (t: number) => number; hide?: [number, number][]; tone?: (t: number) => "ink" | "cream" }> = ({ id, kind, y, hide = [], tone }) => {
  const t = useT(), gs = React.useMemo(() => { const g = P[id].segs.flatMap(([, a, b]) => groupWords(P[id].words.filter((w) => w[1] >= a - 0.001 && w[1] < b - 0.001), ...LIM[kind]).map((q) => ({ ...q, b: Math.min(q.b + 0.12, b) }))); g.forEach((x, i) => { if (g[i + 1]) x.b = Math.min(x.b, g[i + 1].a - 0.03); }); return g; }, [id, kind]);
  const g = gs.find((x) => t >= x.a - 0.03 && t < x.b); if (!g || hide.some(([a, b]) => t >= a - 0.004 && t < b - 0.004)) return null;
  const now = g.w.reduce((k, w, i) => (t >= w[1] - 0.03 ? i : k), 0), n = g.w.map((w) => w[0]).join(" ").length, p = pop(t, g.a - 0.03, 0.16);
  const row = (s: React.CSSProperties, c: React.ReactNode) => <div style={{ position: "absolute", left: 50, width: 930, top: y(t), display: "flex", justifyContent: "center", transform: "translateY(-50%)", ...s }}>{c}</div>;
  const sp = (i: number) => (i < g.w.length - 1 ? " " : "");
  if (kind === "deck") { const ink = (tone?.(t) ?? "ink") === "ink"; return row({}, <div style={{ font: `800 ${n > 19 ? 70 : 78}px/1.1 ${BRI}`, letterSpacing: -2.6, color: ink ? "#fff8ea" : C.ink, background: ink ? "#15110f" : "#fff8ea", padding: "14px 34px 24px", borderRadius: 24, whiteSpace: "nowrap", boxShadow: "0 14px 34px rgba(20,8,4,.28)" }}>{g.w.map((w, i) => <span key={i} style={{ opacity: i <= now ? 1 : 0.38 }}>{w[0]}{sp(i)}</span>)}</div>); }
  if (kind === "meme") return row({ gap: "0 24px", flexWrap: "wrap", transform: `translateY(-50%) scale(${0.9 + 0.1 * p})` }, g.w.map((w, i) => <span key={i} style={{ font: `400 ${n > 13 ? 100 : 116}px/1.16 ${BIG}`, textTransform: w[0].includes("LockIn") ? "none" : "uppercase", color: i === now ? "#ffe03a" : "#fff", WebkitTextStroke: "16px #0d0b09", paintOrder: "stroke fill" }}>{w[0].replace(/[.,]$/, "")}</span>));
  return row({}, <div style={{ font: `800 ${n > 20 ? 62 : 70}px/1.12 ${SANS}`, letterSpacing: -1.8, color: "#fff", background: "rgba(12,10,9,.82)", padding: "18px 34px 24px", borderRadius: 40, whiteSpace: "nowrap" }}>{g.w.map((w, i) => <span key={i} style={{ color: i === now ? "#fff" : i < now ? "rgba(255,255,255,.82)" : "rgba(255,255,255,.42)" }}>{w[0]}{sp(i)}</span>)}</div>);
};

// ───────── product screens, redrawn sharp from the real captures (public/ugc3/hiw-2.webp, public/ugc/select-apps.webp)
export const Icon: React.FC<{ s: number; sh?: boolean }> = ({ s, sh = true }) => <Img src={g1("logo-mascot.png")} style={{ width: s, height: s, borderRadius: s * 0.225, display: "block", boxShadow: sh ? "0 24px 60px rgba(30,10,5,.35)" : undefined }} />;
export const APPS: Record<string, [string, string, string]> = { instagram: ["Instagram", "#fff", "#111"], reddit: ["Reddit", "#ff4500", "#fff"], tiktok: ["TikTok", "#0c0c0c", "#fff"], x: ["X", "#fff", "#111"], facebook: ["Facebook", "#1877f2", "#fff"], snapchat: ["Snapchat", "#fffc00", "#111"], twitch: ["Twitch", "#9146ff", "#fff"], netflix: ["Netflix", "#111", "#e50914"], youtube: ["YouTube", "#fff", "#ff0000"], discord: ["Discord", "#5865f2", "#fff"], gmail: ["Gmail", "#fff", "#ea4335"], notion: ["Notion", "#fff", "#111"], spotify: ["Spotify", "#1db954", "#fff"], whatsapp: ["WhatsApp", "#25d366", "#fff"], googlemaps: ["Maps", "#fff", "#1a73e8"], googlecalendar: ["Calendar", "#fff", "#1a73e8"] };
/** App tile: the glyph is used as a mask, coloured as in the store icon. */
export const Tile: React.FC<{ n: string; s: number; r?: number; sh?: boolean; lock?: number }> = ({ n, s, r = 0.23, sh, lock = 0 }) => { const [, bg, fg] = APPS[n], u = `url(${pub(`icons/${n}.svg`)}) center/contain no-repeat`; return (
  <div style={{ position: "relative", width: s, height: s, borderRadius: s * r, background: bg, boxShadow: `${sh ? `0 ${s * 0.12}px ${s * 0.26}px rgba(30,15,5,.28), ` : ""}inset 0 0 0 ${Math.max(1, s * 0.012)}px rgba(0,0,0,.08)`, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: `${s * 0.21}px`, background: fg, WebkitMask: u, mask: u }} />
    {lock > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(20,14,12,${0.78 * lock})`, display: "grid", placeItems: "center" }}><div style={{ transform: `scale(${lock})` }}><Padlock s={s * 0.36} c="#fff" hole="#1a1412" /></div></div>}
  </div>); };
const Tog: React.FC<{ k: number; p: number }> = ({ k, p }) => <div style={{ position: "relative", width: 43 * k, height: 25 * k, borderRadius: 14 * k, background: p > 0.5 ? "#1a1714" : "#bdb6a8", flex: "none" }}><div style={{ position: "absolute", top: 3 * k, left: mix(3, 21, p) * k, width: 19 * k, height: 19 * k, borderRadius: "50%", background: "#fff" }} /></div>;
/** "Lock in" panel. h = hours rolled in (0 to 2), hard = switch 0..1, go = start button pressed 0..1. w is the width of the 556 px design. */
export const Panel: React.FC<{ w: number; roll: number; hard: number; go?: number; tall?: boolean; short?: boolean }> = ({ w, roll, hard, go = 0, tall, short }) => {
  const k = w / (tall ? 372 : 556), small = "#8d8579", row = (n: string, sub: string, on: boolean, ic: string[]) => (
    <div key={n} style={{ display: "flex", alignItems: "center", height: 51 * k, marginTop: 9 * k, padding: `0 ${17 * k}px`, borderRadius: 13 * k, background: "#fffdf8", boxShadow: `inset 0 0 0 ${(on ? 1.6 : 1) * k}px ${on ? "#1a1714" : "#ddd5c6"}` }}><span style={{ font: `600 ${15.5 * k}px ${SANS}`, color: C.ink }}>{n}</span><span style={{ font: `500 ${12.5 * k}px ${SANS}`, color: small, marginLeft: 8 * k, flex: 1 }}>{tall ? "" : sub}</span><div style={{ display: "flex", marginRight: on ? 16 * k : 0 }}>{ic.map((q, i) => <div key={q} style={{ marginLeft: i ? -5 * k : 0, borderRadius: "50%", boxShadow: `0 0 0 ${1.5 * k}px #fffdf8` }}><Tile n={q} s={23 * k} r={0.5} /></div>)}</div>{on && <svg width={17 * k} height={17 * k} viewBox="0 0 20 20"><path d="M2 11l5 5L18 4" fill="none" stroke="#1a1714" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}</div>);
  const dig = (v: number, pad = 2) => { const f = Math.floor(v + 1e-6), r = v - f; return <div style={{ position: "relative", height: 48 * k, width: 100 * k, overflow: "hidden" }}>{[f, f + 1].map((q, i) => <div key={i} style={{ position: "absolute", left: 0, width: "100%", textAlign: "center", top: (i - r) * 48 * k, font: `800 ${46 * k}px/${48 * k}px ${SANS}`, letterSpacing: -1 * k, color: C.ink }}>{String(q).padStart(pad, "0")}</div>)}</div>; };
  return (
    <div style={{ position: "relative", width: w, height: tall ? "100%" : (short ? 552 : 612) * k, background: "#f1ece1", boxSizing: "border-box", padding: `${36 * k}px ${(tall ? 18 : 30) * k}px`, display: "flex", flexDirection: "column", justifyContent: tall ? "center" : undefined }}>
      <div style={{ textAlign: "center", font: `600 ${12.5 * k}px ${SANS}`, letterSpacing: 1.1 * k, color: small }}>DURATION</div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 8 * k, marginTop: 14 * k, marginBottom: 20 * k }}>{[dig(roll), dig(0)].map((d, i) => <React.Fragment key={i}><div>{d}<div style={{ height: (i ? 1 : 2.4) * k, background: i ? "#cfc7b8" : "#1a1714", marginTop: 7 * k }} /></div><span style={{ font: `600 ${17 * k}px ${SANS}`, color: small, paddingBottom: 12 * k }}>{"hm"[i]}</span></React.Fragment>)}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", font: `600 ${15.5 * k}px ${SANS}`, color: C.ink }}>Allow breaks<Tog k={k} p={0} /></div>
      <div style={{ font: `600 ${12.5 * k}px ${SANS}`, letterSpacing: 1.1 * k, color: small, marginTop: 22 * k, marginBottom: 6 * k }}>BLOCKLIST</div>
      {row("Deep Work", "6 sites & apps blocked", true, ["instagram", "tiktok", "youtube", "x"])}{row("Night Mode", "3 apps blocked", false, ["youtube", "netflix", "discord"])}
      {!short && !tall && row("Reading Time", "4 apps blocked", false, ["instagram", "x", "tiktok"])}
      <div style={{ marginTop: 22 * k, borderRadius: 15 * k, background: "#e7e1d2", boxShadow: `inset 0 0 0 ${(1 + hard) * k}px ${hard > 0.5 ? "#1a1714" : "#cfc7b8"}`, padding: `${17 * k}px ${20 * k}px ${18 * k}px` }}><div style={{ display: "flex", alignItems: "center", gap: 14 * k }}><Padlock s={16 * k} c="#1a1714" hole="#e7e1d2" /><span style={{ font: `700 ${16.5 * k}px ${SANS}`, color: C.ink, flex: 1 }}>Hard lock-in</span><Tog k={k} p={hard} /></div><div style={{ font: `500 ${13.5 * k}px ${SANS}`, color: "#776f62", lineHeight: 1.25, marginTop: 11 * k }}>Locked in. There’s no way out until your timer ends.</div></div>
      <div style={{ marginTop: 20 * k, height: 48 * k, borderRadius: 13 * k, background: go > 0 ? `rgb(${mix(26, 196, go)},${mix(23, 25, go)},${mix(20, 25, go)})` : "#1a1714", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 * k, font: `700 ${16.5 * k}px ${SANS}`, transform: `scale(${1 - 0.03 * go})` }}><i style={{ width: 9 * k, height: 9 * k, borderRadius: "50%", background: go > 0.5 ? "#fff" : "#c8402f" }} />Start Focus</div>
    </div>);
};
/** "Select apps" screen: w = width of the 450 px design; sel(i) = 0..1 for each tile. */
export const PICK = ["instagram", "tiktok", "youtube", "x", "reddit", "snapchat", "twitch", "gmail", "netflix", "discord", "notion", "googlemaps"];
export const Picker: React.FC<{ w: number; sel: (i: number) => number }> = ({ w, sel }) => { const k = w / 450, n = PICK.filter((_, i) => sel(i) > 0.5).length; return (
  <div style={{ position: "absolute", inset: 0, background: "#fffefb", padding: `${74 * k}px ${22 * k}px 0`, boxSizing: "border-box" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", font: `500 ${19 * k}px ${SANS}`, color: "#c8562f" }}><svg width={17 * k} height={17 * k} viewBox="0 0 20 20" style={{ marginLeft: 6 * k }}><path d="M3 3l14 14M17 3L3 17" stroke="#1a1714" strokeWidth="2.4" strokeLinecap="round" /></svg><span style={{ font: `700 ${21 * k}px ${SANS}`, color: C.ink }}>Select apps</span>Done</div>
    <div style={{ marginTop: 22 * k, height: 48 * k, borderRadius: 13 * k, boxShadow: `inset 0 0 0 ${1.5 * k}px #ddd8cf`, display: "flex", alignItems: "center", gap: 12 * k, padding: `0 ${16 * k}px`, font: `500 ${17 * k}px ${SANS}`, color: "#a19a8e" }}><svg width={18 * k} height={18 * k} viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="#7d766b" strokeWidth="2" /><path d="M13 13l5 5" stroke="#7d766b" strokeWidth="2" strokeLinecap="round" /></svg>Search apps</div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 * k, font: `700 ${18 * k}px ${SANS}`, color: C.ink }}>Suggested<span style={{ font: `500 ${17 * k}px ${SANS}`, color: "#8d8579" }}>{n} selected</span></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", rowGap: 17 * k, marginTop: 18 * k }}>{PICK.map((a, i) => { const p = sel(i); return <div key={a} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><div style={{ position: "relative", width: 80 * k, height: 80 * k, borderRadius: "50%", display: "grid", placeItems: "center", boxShadow: `inset 0 0 0 ${2.6 * k * p}px #d8643c` }}><Tile n={a} s={(54 - 4 * p) * k} r={0.24} />{p > 0 && <div style={{ position: "absolute", right: -2 * k, bottom: -1 * k, width: 25 * k, height: 25 * k, borderRadius: "50%", background: "#d8643c", boxShadow: `0 0 0 ${2 * k}px #fffefb`, display: "grid", placeItems: "center", transform: `scale(${p})` }}><svg width={14 * k} height={14 * k} viewBox="0 0 20 20"><path d="M3 11l5 5L17 5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}</div><span style={{ font: `${p > 0.5 ? 700 : 500} ${14.5 * k}px ${SANS}`, color: p > 0.5 ? C.ink : "#6f6759", marginTop: 6 * k }}>{APPS[a][0]}</span></div>; })}</div>
  </div>); };
/** Home screen grid; `lock(i)` closes the social apps. The WeLockIn icon sits in the last place. */
export const HOME = ["tiktok", "instagram", "whatsapp", "googlemaps", "youtube", "gmail", "spotify", "snapchat", "reddit", "googlecalendar", "notion", "x"];
export const SOCIAL = ["tiktok", "instagram", "youtube", "snapchat", "reddit", "x"];
export const Home: React.FC<{ w: number; lock?: (n: string) => number; own?: boolean; ownScale?: number; shake?: (n: string) => number; bg?: string }> = ({ w, lock = () => 0, own = true, ownScale = 1, shake = () => 0, bg = "linear-gradient(170deg,#e9dcc6,#cdb79a)" }) => { const k = w / 378; return (
  <div style={{ position: "absolute", inset: 0, background: bg, padding: `${92 * k}px ${24 * k}px 0`, boxSizing: "border-box" }}><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", rowGap: 20 * k }}>
    {(own ? [...HOME.slice(0, 6), "own", ...HOME.slice(6)] : HOME).map((n) => <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `translateX(${shake(n)}px) scale(${n === "own" ? ownScale : 1})` }}>{n === "own" ? <Icon s={82 * k} sh={false} /> : <Tile n={n} s={82 * k} lock={lock(n)} />}<span style={{ font: `600 ${14.5 * k}px ${SANS}`, color: "#2a2018", marginTop: 6 * k }}>{n === "own" ? "WeLockIn" : APPS[n][0]}</span></div>)}</div></div>); };
/** What a blocked app shows. p closes the padlock. */
export const Locked: React.FC<{ w: number; p?: number; app?: string; left?: string }> = ({ w, p = 1, app = "TikTok is blocked", left = "1:43:12" }) => { const k = w / 378; return (
  <div style={{ position: "absolute", inset: 0, background: "#12100d", color: "#f6efe3", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", paddingBottom: 40 * k, boxSizing: "border-box" }}>
    <div style={{ transform: `scale(${mix(1.25, 1, p)})` }}><Padlock s={84 * k} c="#c8402f" p={p} /></div><div style={{ font: `800 ${34 * k}px/1.08 ${SANS}`, letterSpacing: -0.9 * k, marginTop: 24 * k }}>{app}</div><div style={{ font: `600 ${54 * k}px/1.1 ${SERIF}`, fontVariantNumeric: "lining-nums tabular-nums", marginTop: 12 * k }}>{left}</div><div style={{ font: `500 ${18 * k}px ${SANS}`, color: "#b9ad9b", marginTop: 2 * k }}>until your timer ends</div><div style={{ font: `800 ${18 * k}px ${SANS}`, marginTop: 26 * k }}>welock<span style={{ color: "#e0463b" }}>.in</span></div>
  </div>); };
/** One post of a feed: a photo, a like counter, nothing else. */
export const Post: React.FC<{ src: string; pos?: string; cap?: string; s?: React.CSSProperties; k?: number }> = ({ src, pos = "50% 50%", cap, s, k = 1 }) => <div style={{ position: "absolute", overflow: "hidden", background: "#222", ...s }}><Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />{cap && <><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,.6))" }} /><div style={{ position: "absolute", left: 26 * k, right: 26 * k, bottom: 26 * k, font: `700 ${34 * k}px/1.15 ${SANS}`, color: "#fff" }}>{cap}</div></>}</div>;
export const PICS: [string, string][] = [["lemur", "46% 40%"], ["owl", "56% 50%"], ["judge", "50% 40%"], ["emu", "62% 50%"], ["yawn", "44% 50%"], ["tilt", "50% 40%"], ["ostrich", "50% 50%"], ["panda", "50% 40%"], ["beg", "50% 60%"], ["lemur2", "62% 40%"], ["meerkat", "45% 20%"], ["orang", "55% 50%"]];
/** Feed inside a phone: `pos` = post index, fractional while it is being swiped. */
export const MiniFeed: React.FC<{ pos: number; seed?: number }> = ({ pos, seed = 0 }) => { const f = Math.floor(pos); return <>{[f, f + 1].map((i) => { const [n, o] = PICS[(((i + seed) % PICS.length) + PICS.length) % PICS.length]; return <Post key={i} src={pub(`${n}.webp`)} pos={o} s={{ left: 0, width: "100%", height: "100%", top: `${(i - pos) * 100}%` }} />; })}</>; };
/** Laptop: screen content is laid out on 1000x640. */
export const Laptop: React.FC<{ w: number; children?: React.ReactNode }> = ({ w, children }) => { const k = w / 1100; return (
  <div style={{ position: "relative", width: w, height: 740 * k }}><div style={{ position: "absolute", left: 50 * k, width: 1000 * k, height: 660 * k, background: "#0d0b0a", borderRadius: `${30 * k}px ${30 * k}px 0 0`, boxShadow: `0 0 0 ${3 * k}px #7c756c`, padding: 20 * k, boxSizing: "border-box" }}><div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 14 * k, background: "#efeadf" }}>{children}</div></div>
    <div style={{ position: "absolute", top: 660 * k, width: w, height: 36 * k, background: "linear-gradient(180deg,#d9d2c6,#a49c8f)", borderRadius: `${6 * k}px ${6 * k}px ${26 * k}px ${26 * k}px` }} /><div style={{ position: "absolute", top: 660 * k, left: 470 * k, width: 160 * k, height: 14 * k, background: "#8f877b", borderRadius: `0 0 ${10 * k}px ${10 * k}px` }} /></div>); };
/** Browser page on the laptop: a feed, then the block page. */
export const Page: React.FC<{ k: number; lock: number; scroll: number; site?: string }> = ({ k, lock, scroll, site = "tiktok.com" }) => <>
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 66 * k, background: "#e2dccf", display: "flex", alignItems: "center", gap: 12 * k, padding: `0 ${22 * k}px`, zIndex: 3 }}>{["#ec6a5e", "#f4bf4f", "#61c554"].map((c) => <i key={c} style={{ width: 18 * k, height: 18 * k, borderRadius: "50%", background: c }} />)}<div style={{ marginLeft: 24 * k, flex: 1, height: 42 * k, borderRadius: 21 * k, background: "#fffdf8", font: `600 ${25 * k}px/${42 * k}px ${SANS}`, color: "#4a433b", paddingLeft: 24 * k }}>{site}</div></div>
  <div style={{ position: "absolute", inset: `${66 * k}px 0 0 0`, overflow: "hidden", background: "#191512" }}>{[0, 1, 2].map((c) => <div key={c} style={{ position: "absolute", left: `${2 + c * 32.6}%`, width: "31%", top: 0, bottom: 0 }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => { const [n, o] = PICS[(r + c * 4) % PICS.length]; return <Post key={r} src={pub(`${n}.webp`)} pos={o} s={{ left: 0, width: "100%", height: 400 * k, top: (r * 420 - 130 * c - scroll * 420) * k + 40 * k, borderRadius: 18 * k }} />; })}</div>)}</div>
  {lock > 0 && <div style={{ position: "absolute", inset: `${66 * k}px 0 0 0`, background: "#efeadf", opacity: Math.min(1, lock * 1.6), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><div style={{ transform: `scale(${mix(1.3, 1, lock)})` }}><Padlock s={130 * k} c="#c41919" hole="#efeadf" p={lock} /></div><div style={{ font: `900 ${70 * k}px ${SANS}`, letterSpacing: -3 * k, color: C.ink, marginTop: 24 * k }}>TikTok is blocked</div><div style={{ font: `600 ${34 * k}px ${SANS}`, color: "#7a7265" }}>by welock.in</div></div>}
</>;
export const Touch: React.FC<{ x: number; y: number; o?: number; s?: number; press?: number }> = ({ x, y, o = 1, s = 130, press = 1 }) => o > 0 ? <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", background: "rgba(255,255,255,.55)", boxShadow: "0 0 0 6px rgba(255,255,255,.85), 0 12px 34px rgba(0,0,0,.45)", opacity: o, transform: `scale(${press})` }} /> : null;
export const Badge: React.FC<{ a: number; x?: number; y: number; w?: number; ring?: boolean }> = ({ a, x = 505, y, w = 620, ring }) => { const t = useT(); if (t < a - 1e-4) return null; return <Img src={g1("app-store-badge.svg")} style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${pop(t, a, 0.3) * (1 + 0.015 * Math.sin((t - a) * 6))})`, borderRadius: w * 0.05, boxShadow: `${ring ? "0 0 0 3px #6a6058, " : ""}0 22px 50px rgba(10,5,2,.35)` }} />; };
export const BLKF = BLK;
export { BIG, BRI, C, INS, MONO, Padlock, SANS, SERIF, Shell, ease, fmt, lin, mix, pop, useT };
