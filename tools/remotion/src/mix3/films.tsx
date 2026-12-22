// video-169, 170, 171: today's clips (153-166) mixed together. Pure function of the frame; cut lists in tools/mix3/tl.py.
//   169 a relay: eight speakers finish one story      170 four clips on screen at once: a study group on a call
//   171 two clips that answer each other, in French
// Frames: public/work/src/<id>/f%04d.jpg (1080x1920) and s%04d.jpg (432x768), see tools/mix3/README.md.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import TL from "./tl.json";
import FACES from "./faces.json";
import { C, Feed, Lock, Notif, Ring, SANS, SelectApps, Word, ease, fmt, groupWords, lin, mix, pop, useT } from "../ugc/kit";
import { F180, F181 } from "./relays";
import { Abs, AppBadge, BLK, Emo, End2, INS, Logo, On, Slap, io } from "../ugc2/kit2";

type Seg = [string, string, number, number, number]; // name, clip, first film frame, last + 1, first clip frame
export type Film = { end: number; segs: Seg[]; words: [string, number, number, string][] };
type Box = [number, number, number, number];
export const T = TL as unknown as Record<string, Film>, F = FACES as unknown as Record<string, { n: number; k: number[][] }>;
export const TAIL3 = 3;
export const len3 = (v: string) => Math.round((T[v].end + TAIL3) * 30);
export const api = (v: string) => { const f = T[v], s = (n: string) => f.segs.find((q) => q[0] === n)!; const A = (n: string) => s(n)[2] / 30, B = (n: string) => s(n)[3] / 30; return { f, A, B, W: (n: string, w: string, k = 0) => f.words.filter((q) => q[1] >= A(n) - 0.1 && q[1] < B(n) && q[0].toLowerCase().startsWith(w))[k][1], at: (now: number) => f.segs.find((q) => now < q[3]) ?? f.segs[f.segs.length - 1] }; };

// ───────── pictures
const med = Object.fromEntries(Object.entries(F).map(([n, { k }]) => [n, [0, 1, 2].map((j) => [...k.map((q) => q[j])].sort((a, b) => a - b)[k.length >> 1])]));
const URL_ = (id: string, i: number, big: boolean) => staticFile(`work/src/${id}/${big ? "f" : "s"}${String(i).padStart(4, "0")}.jpg`);
/** One clip in a box. fh = half height of the face in px, (cx, cy) = where the face sits in the box. `i` may be fractional (slow motion blends two frames). */
export const Shot: React.FC<{ id: string; i: number; box?: Box; fh?: number; cx?: number; cy?: number; big?: boolean; flt?: string; children?: React.ReactNode; border?: number; dx?: number }> = ({ id, i, box = [0, 0, 1080, 1920], fh = 205, cx, cy, big = true, flt = "", children, border = 0, dx = 0 }) => {
  const [x, y, w, h] = box, { n, k } = F[id], q = Math.max(0, Math.min(n - 1, i)), j = Math.min(k.length - 2, Math.floor(q / 5)), p = Math.min(1, q / 5 - j);
  const f = [0, 1].map((m) => mix(k[j][m], k[j + 1][m], p)), s = Math.max(fh / (1920 * med[id][2]), w / 1080, h / 1920), a = cx ?? w / 2, b = cy ?? h * 0.48;
  const st: React.CSSProperties = { position: "absolute", maxWidth: "none", left: Math.min(0, Math.max(w - 1080 * s, a - f[0] * 1080 * s)), top: Math.min(0, Math.max(h - 1920 * s, b - f[1] * 1920 * s)), width: 1080 * s, height: 1920 * s, filter: `contrast(1.05) saturate(1.06) ${flt}` };
  const i0 = Math.floor(q), r = q - i0;
  return <div style={{ position: "absolute", left: x + dx, top: y, width: w, height: h, overflow: "hidden", background: "#15110e" }}><Img src={URL_(id, i0, big)} style={st} />{r > 0.02 && i0 + 1 < n && <Img src={URL_(id, i0 + 1, big)} style={{ ...st, opacity: r }} />}{children}{border > 0 && <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 ${border}px ${C.red}` }} />}</div>;
};
/** Someone listening: a moment between two words, mouth at rest, breathing back and forth in slow motion. */
const REST: Record<string, [number, number]> = { "159": [162, 172], "161": [328, 337], "156": [227, 235], "164": [558, 567], "153": [233, 240], "154": [261, 267] };
const rest = (id: string, t: number) => { const [a, b] = REST[id]; return mix(a, b, 0.5 - 0.5 * Math.cos((t + Number(id) * 0.37) * 1.9)); };
export const Shade: React.FC<{ o?: number }> = ({ o = 1 }) => <AbsoluteFill style={{ opacity: o, background: "linear-gradient(180deg, rgba(12,8,5,.5) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 58%, rgba(12,8,5,.62) 84%)" }} />;

// ───────── type
export const Cap: React.FC<{ v: string; x?: number; y: number; w?: number; size?: number; bar?: boolean; chars?: number; hide?: [number, number][] }> = ({ v, x = 500, y, w = 880, size = 84, bar, chars = 18, hide = [] }) => {
  const t = useT(), f = T[v], gs = React.useMemo(() => f.segs.flatMap(([, , a, b]) => groupWords(f.words.filter((q) => q[1] >= a / 30 - 0.08 && q[1] < b / 30 - 0.02).map((q) => [q[0], q[1], q[2]] as Word), chars, 4).map((g) => ({ ...g, b: Math.min(g.b, b / 30) }))), [f, chars]);
  const g = gs.find((q) => t >= q.a - 0.001 && t < q.b); if (!g || t >= f.end || hide.some(([a, b]) => t >= a && t < b)) return null;
  const now = g.w.reduce((k, q, i) => (t >= q[1] - 0.03 ? i : k), 0), n = g.w.reduce((k, q) => k + q[0].length + 1, 0), s = size * (n > chars - 1 ? 0.9 : 1);
  return <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, display: "flex", justifyContent: "center", transform: `translateY(-50%) scale(${0.92 + 0.08 * pop(t, g.a, 0.14)})` }}><div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 6px", ...(bar ? { background: "rgba(17,14,12,.95)", borderRadius: 34, padding: "12px 18px 14px", boxShadow: "0 14px 40px rgba(0,0,0,.4)" } : {}) }}>{g.w.map((q, i) => <span key={i} style={{ font: `900 ${s}px ${SANS}`, letterSpacing: -s * 0.024, lineHeight: 1.12, padding: `0 ${s * 0.16}px ${s * 0.09}px`, borderRadius: s * 0.22, whiteSpace: "nowrap", color: "#fff", background: i === now ? C.red : "transparent", textShadow: i === now ? "none" : "0 0 16px rgba(0,0,0,.8), 0 5px 0 rgba(0,0,0,.5)" }}>{q[0]}</span>)}</div></div>;
};
export const Tab: React.FC<{ children: React.ReactNode; red?: boolean; size?: number; strike?: number }> = ({ children, red, size = 100, strike = 0 }) => <div style={{ position: "relative", font: `900 ${size}px/1 ${SANS}`, letterSpacing: -size * 0.05, whiteSpace: "nowrap", color: red ? "#fff" : C.ink, background: red ? C.red : "#fff", padding: `${size * 0.12}px ${size * 0.32}px ${size * 0.22}px`, borderRadius: size * 0.27, boxShadow: "0 16px 40px rgba(20,10,5,.35)" }}>{children}{strike > 0 && <i style={{ position: "absolute", left: size * 0.18, top: "50%", height: size * 0.13, width: `calc(${strike * 100}% - ${size * 0.36}px)`, background: C.red, borderRadius: 9 }} />}</div>;
export const Huge: React.FC<{ a: number; b: number; y: number; size: number; children: React.ReactNode; x?: number; w?: number }> = ({ a, b, y, size, children, x = 0, w = 1000 }) => { const t = useT(); return t < a || t >= b ? null : <Abs x={x} y={y} w={w} s={{ textAlign: "center", font: `400 ${size}px/1 ${BLK}`, letterSpacing: -size * 0.06, color: "#fff", textShadow: `0 ${size * 0.035}px 0 #000, 0 0 50px rgba(0,0,0,.5)`, transform: `rotate(-4deg) scale(${mix(1.5, 1, lin(t, a, a + 0.1))})` }}>{children}</Abs>; };

// ───────────────────────── 169 · the relay
const GRID9 = ["155", "162", "157", "163", "161", "160", "165", "156", "164"], OFF9: Record<string, number> = { "155": 20, "162": 230, "157": 90, "163": 120, "160": 180, "165": 60, "156": 130, "164": 110 };
/** Nine clips at once around the speaker (middle tile); z = 1 fills the frame with the middle one; lock = time the others shut. */
export const Wall: React.FC<{ z: number; lock?: number; v?: string; grid?: string[] }> = ({ z, lock, v = "169", grid = GRID9 }) => {
  const t = useT(), now = useCurrentFrame(), s = api(v).at(now);
  return <AbsoluteFill style={{ background: "#110e0c", transform: `scale(${mix(1, 3, z)})` }}>{grid.map((id, k) => { const c = k % 3, r = Math.floor(k / 3), mid = k === 4, order = [0, 5, 2, 7, 9, 1, 6, 3, 8][k], a = lock === undefined || mid ? 99 : lock + 0.05 + order * 0.05, on = lin(t, a, a + 0.08), g = mix(6, 0, z);
    return <Shot key={id} id={id} i={mid ? s[4] + now - s[2] : (OFF9[id] ?? 40) + (t < a ? now % 100 : (a * 30) % 100)} box={[c * 360 + g / 2, r * 640 + g / 2, 360 - g, 640 - g]} fh={205 / 3} big={mid} flt={on ? `grayscale(${on}) brightness(${1 - 0.5 * on})` : ""}>{on > 0 && <><AbsoluteFill style={{ background: "rgba(196,25,25,.38)" }} /><Abs x={120} y={236} s={{ transform: `scale(${mix(1.8, 1, on)})` }}><Lock size={120} p={lin(t, a, a + 0.12)} color="#fff" /></Abs></>}</Shot>; })}</AbsoluteFill>;
};
const F169: React.FC = () => {
  const t = useT(), now = useCurrentFrame(), { A, B, W, at } = api("169"), [seg, id, a0, , c0] = at(now), i = c0 + now - a0, a = a0 / 30, cut = W("cut", "cut"), half = seg === "tuition" || seg === "cage", lies = W("morning", "lies");
  const FH: Record<string, number> = { five: 200, morning: 215, truck: 225, access: 215, cheat: 225, nego: 235, mine: 190, win: 235, cta: 210 }, punch = seg === "truck" ? 90 * io(t, W("truck", "hit"), 0.45) : seg === "win" ? 30 * lin(t, a, B("win")) : 0;
  const big = (FH[seg] ?? 205) + punch + 7 * (t - a) + 14 * (1 - ease(t, a, 0.14)), sec = mix(300, 7200, io(t, W("five", "it") - 0.05, 1.0));
  const shake = seg === "truck" ? Math.max(0, 1 - (t - W("truck", "truck")) / 0.35) * (t >= W("truck", "truck") ? 1 : 0) : 0;
  return <>
    {seg === "toxic" && (t < 2.1 ? <Wall z={io(t, 1.62, 0.46)} /> : <Shot id={id} i={i} fh={205 + 9 * (t - 2.1)} />)}
    {seg === "cut" && (t < cut - 0.02 ? <Shot id={id} i={i} fh={205 + 9 * Math.max(0, cut - 0.02 - t)} /> : <Wall z={1 - ease(t, cut - 0.02, 0.26)} lock={cut} />)}
    {half && <><AbsoluteFill style={{ background: seg === "cage" ? C.cream : "#2a1d12" }} /><Shot id={id} i={i} box={[0, 850, 1080, 1070]} fh={200 + 5 * (t - a)} cy={390} /></>}
    {!half && seg !== "toxic" && seg !== "cut" && <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 95) * 26 * shake}px, ${Math.cos(t * 80) * 22 * shake}px) scale(${1 + 0.05 * shake})` }}><Shot id={id} i={i} fh={big} flt={seg === "morning" && t >= lies ? "grayscale(1) contrast(1.25) brightness(.8)" : seg === "truck" ? "brightness(.86)" : ""} /></AbsoluteFill>}
    {!half && <Shade o={seg === "toxic" ? 0.6 : 1} />}
    {/* 1 the wall */}
    <Slap a={-1} b={1.72} x={90} y={222} r={-2}><Tab size={106}>we’re all dating</Tab></Slap><Slap a={-1} b={1.72} x={150} y={362} r={-2}><Tab red size={106}>the same toxic ex</Tab></Slap>
    {/* 2 five minutes */}
    <On a={A("five")} b={B("five")}><Abs x={190} y={226} w={620} s={{ background: "rgba(17,14,12,.92)", borderRadius: 40, padding: "18px 0 26px", textAlign: "center", color: "#fff" }}><div style={{ font: `700 46px ${SANS}`, letterSpacing: -1, opacity: 0.75 }}>“just 5 minutes”</div><div style={{ font: `900 138px/1 ${SANS}`, letterSpacing: -6, fontVariantNumeric: "tabular-nums", color: sec > 6000 ? "#ff5146" : "#fff" }}>{fmt(sec)}</div></Abs></On>
    {/* 3 every morning */}
    <On a={A("morning")} b={lies}>{([["8:00", "study", a], ["8:05", "“5 min of TikTok”", W("morning", "minutes") - 0.1]] as [string, string, number][]).map(([h, l, at0], k) => { const p = ease(t, at0, 0.2); return <Abs key={h} x={70} y={226 + k * 146 + (1 - p) * -60} w={860} h={128} s={{ opacity: p, background: "rgba(255,250,240,.96)", borderRadius: 36, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", boxSizing: "border-box", boxShadow: "0 12px 30px rgba(40,25,10,.3)" }}><span style={{ font: `italic 400 110px/1 ${INS}`, letterSpacing: -4, color: C.ink }}>{h}</span><span style={{ font: `700 52px ${SANS}`, letterSpacing: -1.5, color: C.grey }}>{l}</span></Abs>; })}</On>
    <Huge a={lies} b={B("morning")} y={230} size={330}>lies</Huge>
    {/* 4 tuition */}
    <On a={A("tuition")} b={B("tuition")}><Abs w={1080} h={850} s={{ overflow: "hidden" }}><Img src={staticFile("ugc3/bruegel.webp")} style={{ position: "absolute", height: 1000, maxWidth: "none", left: -120 - 60 * (t - a), top: -60, transform: `rotate(${Math.sin(t * 9) * 0.7}deg) scale(1.08)` }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,10,5,.55), rgba(0,0,0,0) 60%)" }} /></Abs><Slap a={a} x={80} y={226} r={-2}><Tab size={92}>what I pay for:</Tab></Slap><Slap a={W("tuition", "strangers")} x={330} y={352} r={-2}><Tab red size={92}>front row seats</Tab></Slap></On>
    {/* 6 discipline / access */}
    <On a={W("access", "discipline") - 0.05} b={W("access", "access") - 0.05}><Slap a={W("access", "discipline") - 0.05} x={215} y={250} r={-3}><Tab size={136} strike={io(t, W("access", "problem"), 0.25)}>discipline</Tab></Slap></On>
    <On a={W("access", "access") - 0.05} b={B("access")}><Slap a={W("access", "access") - 0.05} x={235} y={236} r={-3}><Tab red size={176}>access</Tab></Slap></On>
    {/* 7 cut */}
    <Slap a={W("cut", "toxic") - 0.05} b={cut} x={190} y={250} r={3}><Tab size={128}>toxic ex → </Tab></Slap>
    <Slap a={cut + 0.35} b={B("cut")} x={215} y={232} r={-3}><Tab red size={150}>blocked.</Tab></Slap>
    {/* 8 cage */}
    <On a={A("cage")} b={B("cage")}><Abs w={1080} h={850} s={{ overflow: "hidden", background: C.cream }}><SelectApps a={a} x={250} y={176} w={580} />{t >= W("cage", "timer") - 0.05 && <><AbsoluteFill style={{ background: `rgba(245,240,232,${0.86 * lin(t, W("cage", "timer") - 0.05, W("cage", "timer") + 0.1)})` }} /><Ring x={540} y={500} d={500} left={7200 - (t - W("cage", "timer")) * 1} total={7200} label="locked" sub="no way out" dark={false} /></>}</Abs></On>
    <Logo a={W("cage", "welockin") - 0.08} b={W("cage", "timer") - 0.05} x={860} y={330} s={210} r={6} />
    {/* 9-13 */}
    <Slap a={W("cheat", "cannot") - 0.03} b={B("cheat")} x={110} y={250} r={-3}><Tab size={114}>cheat codes: 0</Tab></Slap>
    <Slap a={A("nego") + 0.05} b={B("nego")} x={80} y={270} r={3}><Tab red size={94}>“5 more min?” no.</Tab></Slap>
    <Slap a={A("mine") + 0.05} b={B("mine")} x={120} y={240} r={-2}><Tab size={118}>evenings: back</Tab></Slap>
    <Emo n="trophy" a={W("win", "focused")} b={B("win")} x={510} y={340} s={260} />
    <AppBadge a={W("cta", "welockin") - 0.1} b={T["169"].end + 0.3} y={260} />
    <Cap v="169" y={half ? 850 : 1350} bar={half} size={half ? 78 : 90} hide={[[lies - 0.03, B("morning")]]} />
  </>;
};

// ───────────────────────── 170 · four at once
const WHO = [["159", "Maya"], ["161", "Leo"], ["156", "Emma"], ["164", "Lou"]] as const;
const EVEN = new Set(["group", "same", "cta"]);
const F170: React.FC = () => {
  const t = useT(), now = useCurrentFrame(), f = T["170"], { A, B, W, at } = api("170"), s = at(now), [seg, id, a0, , c0] = s, a = a0 / 30, k = f.segs.indexOf(s), pv = f.segs[Math.max(0, k - 1)], p = k ? io(t, a - 0.04, 0.32) : 1;
  const lay = (q: Seg): [number, number] => { if (EVEN.has(q[0])) return [0.5, 0.5]; const n = WHO.findIndex((w) => w[0] === q[1]); return [n % 2 ? 0.34 : 0.66, n > 1 ? 0.385 : 0.615]; };
  const [l0, r0] = lay(pv), [l1, r1] = lay(s), X = 1080 * mix(l0, l1, p), Y = 1920 * mix(r0, r1, p), even = EVEN.has(seg), act = WHO.findIndex((w) => w[0] === id), g = 5;
  const lies = W("morning", "lies"), quit = W("leo", "quit"), warned = W("leo", "warned"), fin = W("hours", "finished"), lockT = W("same", "distractions"), locked = t >= A("same") && t < fin, left = seg === "hours" ? mix(5200, 0, io(t, a + 0.1, fin - a - 0.1)) : 7200 - (t - A("same")) * (t < A("leo") ? 1 : 1) - (t > A("leo") ? 1900 : 0);
  return <>
    <AbsoluteFill style={{ background: "#0d0b09" }} />
    {WHO.map(([cid, name], n) => { const c = n % 2, r = n >> 1, box: Box = [c ? X + g : 0, r ? Y + g : 0, c ? 1080 - X - g : X - g, r ? 1920 - Y - g : Y - g], on = n === act && t < f.end, big = Math.min(1, Math.max(0, (box[2] / 1080 - 0.34) / 0.32)) * Math.min(1, Math.max(0, (box[3] / 1920 - 0.385) / 0.23)), leo = cid === "161" && seg === "leo" && t >= quit;
      const lk = locked && t < A("leo") ? pop(t, lockT + n * 0.13, 0.2) : 0, sh = leo && t < quit + 0.6 ? Math.sin(t * 90) * 14 * (1 - lin(t, quit, quit + 0.6)) : 0;
      return <Shot key={cid} id={cid} i={on ? c0 + now - a0 : rest(cid, t)} box={box} dx={sh} fh={mix(even ? 122 : 104, 178, big) + 2 * Math.sin(t * 0.8 + n)} cy={box[3] * (r ? mix(even ? 0.42 : 0.62, 0.34, big) : mix(even ? 0.6 : 0.74, 0.55, big))} border={on ? 10 : leo && t >= warned - 0.35 && Math.sin(t * 22) > 0 ? 14 : 0} flt={leo ? "grayscale(.9) brightness(.6)" : on && seg === "morning" && t >= lies ? "grayscale(1) contrast(1.2) brightness(.8)" : on ? "" : "brightness(.72) saturate(.85)"}>
        {seg === "repeat" && !on && t >= a + n * 0.1 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - ease(t, a + n * 0.1, 0.2)) * 100}%)`, background: "#0c0a09" }}><Feed x={-6} y={-6} w={box[2] + 12} h={box[3] + 12} speed={3.1 + n * 0.5} seed={n * 3} rad={0} t0={a} /></div>}
        {lk > 0 && <Abs x={c ? box[2] - 150 : 40} y={r ? 560 : 310} s={{ transform: `scale(${lk})`, filter: "drop-shadow(0 8px 18px rgba(0,0,0,.5))" }}><Lock size={104} p={lin(t, lockT + n * 0.13, lockT + n * 0.13 + 0.15)} /></Abs>}
        <div style={{ position: "absolute", left: 22, ...(r ? { top: even ? 96 : 22 } : { bottom: even ? 96 : 22 }), background: on ? C.red : "rgba(12,10,8,.78)", color: "#fff", font: `800 38px ${SANS}`, letterSpacing: -0.8, padding: "5px 20px 10px", borderRadius: 18 }}>{leo ? `${name} · leaving…` : name}</div>
      </Shot>; })}
    {/* call header */}
    {t < f.end && <Abs x={60} y={214} s={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(12,10,8,.86)", borderRadius: 30, padding: "10px 28px 15px 22px", color: "#fff", font: `800 46px ${SANS}`, letterSpacing: -1.2, fontVariantNumeric: "tabular-nums" }}>{locked ? <Lock size={36} /> : <i style={{ width: 22, height: 22, borderRadius: 11, background: t >= fin ? "#58c26a" : C.red, opacity: t >= fin || Math.sin(t * 6) > -0.4 ? 1 : 0.3 }} />}{locked ? fmt(left) : t >= fin ? "session done" : "study group"}</Abs>}
    {/* overlays */}
    <Slap a={-1} b={B("six")} x={70} y={1232} r={-2}><Tab size={104}>our study group,</Tab></Slap><Slap a={-1} b={B("six")} x={330} y={1372} r={-2}><Tab red size={104}>in theory</Tab></Slap>
    <Slap a={W("toxic", "toxic")} b={B("toxic")} x={70} y={1262} r={-3}><Tab size={88}>it’s complicated:</Tab></Slap><Slap a={W("toxic", "relationship")} b={B("toxic")} x={250} y={1384} r={-3}><Tab red size={88}>me &amp; my phone</Tab></Slap>
    <Slap a={W("morning", "minutes")} b={lies} x={90} y={318} r={-3}><Tab size={104}>“5 minutes”</Tab></Slap><Huge a={lies} b={B("morning")} y={300} size={260}>lies</Huge>
    <Slap a={W("dopa", "dopamine") - 0.05} b={B("dopa")} x={90} y={318} r={3}><Tab red size={104}>dopamine pls</Tab></Slap>
    <Logo a={W("group", "welockin") - 0.1} b={A("same")} x={540} y={700} s={270} />
    {seg === "same" && <Abs s={{ transform: `scale(${mix(1.25, 1, ease(t, a, 0.2))})`, transformOrigin: "540px 960px", filter: "drop-shadow(0 20px 50px rgba(0,0,0,.55))" }}><Ring x={540} y={960} d={430} left={left} total={7200} label="same timer" sub="4 locked in" /></Abs>}
    <Notif a={warned - 0.55} b={B("leo") + 0.05} y={1250} title="WeLockIn" body="Leo tried to quit early" />
    <Slap a={W("unbox", "no") + 0.05} b={B("unbox")} x={110} y={318} r={-4}><Tab size={122}>nice try, Leo</Tab></Slap>
    {seg === "hours" && (t < fin ? <Ring x={500} y={1415} d={390} left={left} total={7200} label="same timer" /> : <Slap a={fin} x={190} y={1290} r={-3}><Tab red size={150}>finished.</Tab></Slap>)}
    <Slap a={W("best", "breakup") - 0.05} b={B("best")} x={70} y={1270} r={-3}><Tab size={96}>me &amp; my phone:</Tab></Slap><Slap a={W("best", "life") - 0.1} b={B("best")} x={420} y={1398} r={-3}><Tab red size={96}>it’s over</Tab></Slap>
    <AppBadge a={W("cta", "app") - 0.35} b={f.end + 0.3} x={500} y={1066} w={600} />
    <Cap v="170" x={even ? 500 : act % 2 ? 668 : 357} w={even ? 880 : act % 2 ? 580 : 640} y={seg === "same" ? 1290 : even ? 960 : act > 1 ? 1390 : 1010} size={even ? 80 : 70} chars={even ? 18 : 14} bar={even} hide={[[lies - 0.03, B("morning")]]} />
  </>;
};

// ───────────────────────── 171 · two that answer each other (French)
const F171: React.FC = () => {
  const t = useT(), now = useCurrentFrame(), f = T["171"], { A, B, W, at } = api("171"), s = at(now), [seg, id, a0, , c0] = s, a = a0 / 30, k = f.segs.indexOf(s), pv = f.segs[Math.max(0, k - 1)], up = id === "153";
  const Y0 = (q: Seg) => (q[1] === "153" ? 1170 : 740), Y = mix(Y0(pv), Y0(s), k ? io(t, a - 0.04, 0.3) : 1), g = 5, welock = W("seule", "welockin"), ben = W("craques", "ben"), lock = W("craques", "rouvrir"), large = W("ecran", "largement"), mets = W("gros", "mets"), n = Math.min(6, 1 + Math.floor((t - A("reflexe") - 0.35) / 0.42)), stop = W("arrete", "arr"), notif = W("notif", "notif");
  const row = (cid: "153" | "154", box: Box, r: number) => { const on = cid === id && t < f.end, big = Math.min(1, Math.max(0, (box[3] - 740) / 430)); return <Shot id={cid} i={on ? c0 + now - a0 : rest(cid, t)} box={box} fh={mix(128, 218, big) + (on ? 5 * (t - a) : 0)} cy={box[3] * (r ? mix(0.66, 0.34, big) : mix(0.8, 0.56, big))} flt={on ? "" : "brightness(.66) saturate(.8)"} border={0} />; };
  // the listener's half carries the graphics
  return <>
    <AbsoluteFill style={{ background: "#fff" }} />
    {row("153", [0, 0, 1080, Y - g], 0)}{row("154", [0, Y + g, 1080, 1920 - Y - g], 1)}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(12,8,5,.35) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 74%, rgba(12,8,5,.55) 92%)" }} />
    {/* hook */}
    <Slap a={-1} b={B("merde")} x={70} y={1220} r={-2}><Tab size={104}>partiels en janvier</Tab></Slap><Slap a={-1} b={B("merde")} x={270} y={1358} r={-2}><Tab red size={104}>révisions : 0</Tab></Slap>
    <Slap a={W("plains", "pas")} b={B("plains")} x={90} y={250} r={-3}><Tab size={108}>« pas le temps »</Tab></Slap>
    {seg === "bouffe" && <Abs y={Y + g + (1 - ease(t, a, 0.25)) * 760} w={1080} h={1920 - Y} s={{ background: "#0d0b09", overflow: "hidden" }}>{[0, 1, 2].map((i) => <Feed key={i} x={36 + i * 342} y={40} w={320} h={600} speed={3 + i * 0.7} seed={i * 3} rad={38} t0={a} />)}</Abs>}
    {/* screen time */}
    {seg === "ecran" && t >= W("ecran", "regard") && <Abs w={1080} h={Y - g} s={{ overflow: "hidden", background: C.cream, clipPath: `inset(0 0 ${(1 - ease(t, W("ecran", "regard"), 0.28)) * 100}% 0)` }}><Abs x={80} y={222} s={{ font: `900 78px ${SANS}`, letterSpacing: -3.4, color: C.ink }}>mon temps d’écran</Abs>{["L", "M", "M", "J", "V", "S", "D"].map((d, i) => { const h = [190, 235, 170, 260, 285, 320, 300][i] * ease(t, W("ecran", "regard") + 0.15 + i * 0.05, 0.4); return <React.Fragment key={i}><Abs x={90 + i * 124} y={660 - h} w={92} h={h} s={{ background: i > 3 ? C.red : "#d99a8f", borderRadius: 18 }} /><Abs x={90 + i * 124} y={666} w={92} s={{ textAlign: "center", font: `700 36px ${SANS}`, color: C.grey }}>{d}</Abs></React.Fragment>; })}<Slap a={large} x={120} y={410} r={-4}><Tab red size={112}>oups, j’ai le temps</Tab></Slap></Abs>}
    {/* app */}
    <Slap a={W("seule", "hein")} b={W("seule", "du")} x={330} y={1240} r={-4}><Tab size={130}>…non.</Tab></Slap>
    <Logo a={welock - 0.08} b={B("seule")} x={510} y={1360} s={290} />
    {seg === "gros" && <Abs w={1080} h={Y - g} s={{ overflow: "hidden", background: C.cream, clipPath: `inset(0 0 ${(1 - ease(t, a, 0.28)) * 100}% 0)` }}>{t < mets ? <SelectApps a={a} x={255} y={140} w={570} /> : <Ring x={500} y={450} d={470} left={1800 + 5400 * io(t, mets, 1.0)} total={7200} label="je bosse" dark={false} />}</Abs>}
    {seg === "craques" && <Abs y={Y + g} w={1080} h={1920 - Y} s={{ overflow: "hidden", background: "#15110e", transform: `translateY(${(1 - ease(t, a, 0.25)) * 760}px)` }}><Abs x={350 + (t >= ben && t < ben + 0.4 ? Math.sin(t * 95) * 16 : 0)} y={34} s={{ filter: t >= ben ? "grayscale(1) brightness(.45)" : undefined }}><Feed x={0} y={0} w={340} h={620} speed={t < ben ? 2.6 : 0.0001} rad={48} t0={a} /></Abs>{t >= lock && <Abs x={440} y={110} s={{ transform: `scale(${pop(t, lock, 0.2)})` }}><Lock size={160} p={lin(t, lock, lock + 0.15)} /></Abs>}<Slap a={ben} x={60} y={60} r={-6}><Tab red size={88}>ben non</Tab></Slap></Abs>}
    {/* reflex counter */}
    {seg === "reflexe" && n >= 1 && <Slap key={n} a={A("reflexe") + 0.35 + (n - 1) * 0.42} x={90} y={236} r={-3}><Tab size={150}>téléphone ×{n}</Tab></Slap>}
    <Emo n="eyes" a={W("reflexe", "par") - 0.05} b={B("reflexe")} x={820} y={560} s={210} />
    <Notif a={notif - 0.75} b={B("notif") + 0.05} y={1240} title="WeLockIn" body="Léa a essayé d’ouvrir TikTok" when="à l’instant" />
    <Slap a={stop} b={B("arrete")} x={90} y={236} r={-3}><Tab red size={150}>téléphone ×0</Tab></Slap>
    <Emo n="partyface" a={W("aidee", "trop")} b={W("aidee", "allez")} x={500} y={1370} s={250} />
    <AppBadge a={W("aidee", "checker")} b={f.end + 0.3} x={505} y={1270} w={620} />
    <Cap v="171" y={up ? 1020 : 1390} size={82} chars={19} bar={false} />
  </>;
};
const FILMS = (): Record<string, [React.FC, string, string, "red" | "ink" | "cream"]> => ({ "169": [F169, "Download\nnow", "free to download,\niPhone, Mac, Windows", "red"], "170": [F170, "Download\nnow", "free to download,\niPhone, Mac, Windows", "ink"], "171": [F171, "Télécharge\nmaintenant", "sur iPhone,\nMac et Windows", "red"], "180": [F180, "Download\nnow", "free to download,\niPhone, Mac, Windows", "ink"], "181": [F181, "Download\nnow", "free to download,\niPhone, Mac, Windows", "cream"] });
export const Mix3: React.FC<{ v: string }> = ({ v }) => { const t = useT(), [Body, cta, line, tone] = FILMS()[v], e = T[v].end; return <AbsoluteFill style={{ background: "#110e0c", overflow: "hidden" }}>{t < e + 0.3 && <Body />}<End2 a={e} cta={cta} line={line} tone={tone} /></AbsoluteFill>; };
