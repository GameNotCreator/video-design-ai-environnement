// video-180 « le diaporama »: he presents, cut out, in front of a full-screen deck. One idea a slide, slides pushed sideways.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { A, Abs, B, BRI, Badge, C, Caps, Him, Home, INS, Icon, Laptop, Locked, MONO, MiniFeed, On, P, PICK, PICS, Page, Panel, Picker, Pops, Post, SANS, SERIF, Shell, Shot, Touch, W, ease, g3, io, lin, mix, pop, pub, track, useT } from "./kit";
import { End3 } from "../ugc3/kit3";

const I = "180", a = (n: string) => A(I, n), w = (x: string, k = 0) => W(I, x, k);
const CREAM = "#f6ecdc", INK = "#15110f", RED = C.red;
const big = (s: number): React.CSSProperties => ({ font: `800 ${s}px/0.92 ${BRI}`, letterSpacing: -s * 0.055 });
const T = { pop: w("popcorn") - 0.12, feed: w("so") - 0.3, slow: w("real") - 0.12, focus: a("focus") - 0.12, book: a("book") - 0.12, will: a("will") - 0.12, app: a("app"), set: a("set") - 0.1, pick: w("select") - 0.2, lap: a("laptop") - 0.1, wont: a("wont") - 0.1, keep: a("keep") - 0.1, cta: a("cta") - 0.1 };

// 1 — the word scrolls like a feed
const S1: React.FC = () => { const t = useT(), y = -(t * 260) % 176; return <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
  {Array.from({ length: 13 }, (_, i) => <Abs key={i} x={-30} y={y + i * 176 - 60} w={1200} s={{ ...big(186), lineHeight: "176px", color: "#e6d6bd", whiteSpace: "nowrap" }}>doomscrolling</Abs>)}
  <Abs x={64} y={232} s={{ font: `italic 400 112px/1 ${INS}`, color: INK, letterSpacing: -3 }}>what</Abs>
  <Abs x={50} y={346} s={{ background: RED, padding: "0 26px 24px 20px", borderRadius: 22 }}><div style={{ ...big(139), lineHeight: "136px", color: "#fff8ea", whiteSpace: "nowrap" }}>doomscrolling</div></Abs>
  <Abs x={64} y={518} s={{ font: `italic 400 112px/1 ${INS}`, color: INK, letterSpacing: -3 }}>does to your brain</Abs>
</AbsoluteFill>; };
// 2 — popcorn brain
const S2: React.FC = () => { const t = useT(), p = pop(t, T.pop + 0.1, 0.25), q = pop(t, w("brain") - 0.05, 0.25); return <AbsoluteFill style={{ background: RED, overflow: "hidden" }}>
  <Pops a={T.pop + 0.18} b={T.feed + 0.2} x={540} y={1010} n={30} pow={1.12} s={1.15} />
  <Abs y={250} w={1010} s={{ ...big(262), textAlign: "center", color: "#fff4d2", WebkitTextStroke: `30px ${RED}`, paintOrder: "stroke fill" }}><div style={{ transform: `scale(${0.7 + 0.3 * p})` }}>popcorn</div><div style={{ transform: `scale(${0.7 + 0.3 * q})`, opacity: q > 0 ? 1 : 0 }}>brain</div></Abs>
</AbsoluteFill>; };
// 3 — the feed wall
const S3: React.FC = () => { const t = useT(), d = t - T.feed; return <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
  {[0, 1, 2].map((c) => { const sp = [2.1, 2.8, 2.4][c], u = d * sp + c * 0.37, pos = Math.floor(u) + io(u % 1, 0.25, 0.7); return <React.Fragment key={c}>{[0, 1, 2, 3, 4].map((r) => { const i = r + Math.floor(pos), [n, o] = PICS[(i * 5 + c * 4) % PICS.length]; return <Post key={i} src={pub(`${n}.webp`)} pos={o} s={{ left: 20 + c * 350, width: 334, height: 560, top: (r - (pos % 1)) * 580 - 120, borderRadius: 30 }} />; })}</React.Fragment>; })}
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(21,17,15,.72) 0%, rgba(21,17,15,.12) 40%, rgba(21,17,15,.5) 100%)" }} />
  <Abs x={60} y={232} s={{ font: `italic 400 84px/1 ${INS}`, color: "#fff8ea" }}>reel number</Abs><Abs x={52} y={316} s={{ ...big(290), color: "#fff8ea", fontVariantNumeric: "tabular-nums" }}>{Math.round(3 + 211 * io(t, T.feed + 0.1, T.slow - T.feed - 0.2))}</Abs></AbsoluteFill>; };
// 4 — real life at half speed
const S4: React.FC = () => { const t = useT(), d = t - T.slow, k = pop(t, w("slow") - 0.1, 0.25); return <AbsoluteFill style={{ background: "#b9b1a3", overflow: "hidden" }}>
  <Img src={g3("turtle.webp")} style={{ position: "absolute", maxWidth: "none", height: 1250, left: -300 - d * 26, top: 60, filter: "grayscale(1) contrast(1.15) brightness(1.12)" }} /><AbsoluteFill style={{ background: "#d9cdb8", mixBlendMode: "multiply" }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(185,177,163,.92) 0%, rgba(185,177,163,0) 26%, rgba(185,177,163,0) 50%, #8d8577 72%)" }} />
  <Abs x={56} y={226} s={{ ...big(196), color: INK }}>real life</Abs>
  <Abs x={64} y={430} s={{ display: "flex", gap: 14, background: "rgba(21,17,15,.9)", borderRadius: 40, padding: 12 }}>{["2×", "1×", "0.5×"].map((s, i) => { const on = i === 2 ? k > 0.4 : i === 1 ? k <= 0.4 : false; return <div key={s} style={{ font: `800 56px/1 ${SANS}`, padding: "18px 34px 22px", borderRadius: 30, color: on ? INK : "#cfc4b4", background: on ? "#fff8ea" : "transparent" }}>{s}</div>; })}</Abs></AbsoluteFill>; };
// 5 — the to-do list gets buried
const S5: React.FC = () => { const t = useT(), it: [string, number][] = [["check one notif", T.focus + 0.75], ["reply real quick", T.focus + 1.1], ["one video", T.focus + 1.45], ["ok, one more", T.focus + 1.8]], n = it.reduce((s, x) => s + io(t, x[1], 0.3), 0); return <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
  <Abs x={60} y={226} s={{ ...big(150), color: INK }}>to do</Abs>
  {([...it].reverse().concat([["study chapter 3", -9]]) as [string, number][]).map(([s, at], i) => { const p = io(t, at, 0.3), main = at < 0, k = main ? n : it.slice(it.findIndex((x) => x[0] === s) + 1).reduce((q, x) => q + io(t, x[1], 0.3), 0); return p > 0 ? <Abs key={s} x={60} y={420 + k * 138} w={880} h={118} s={{ borderRadius: 30, background: main ? INK : "#fffdf8", color: main ? "#fff8ea" : INK, boxShadow: main ? undefined : "inset 0 0 0 3px #d9cbb4, 0 14px 30px rgba(90,60,20,.12)", display: "flex", alignItems: "center", gap: 28, padding: "0 34px", boxSizing: "border-box", transform: `translateX(${main ? 0 : (1 - p) * 1000}px)`, font: `800 62px/1 ${BRI}`, letterSpacing: -2.4, zIndex: 9 - i }}><i style={{ width: 50, height: 50, borderRadius: 14, boxShadow: `inset 0 0 0 6px ${main ? "#fff8ea" : RED}`, background: main ? undefined : RED, display: "grid", placeItems: "center" }}>{!main && <svg width="34" height="34" viewBox="0 0 20 20"><path d="M3 11l5 5L17 5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}</i>{s}</Abs> : null; })}</AbsoluteFill>; };
// 6 — the page turns into scroll
const TXT = "It was a quiet morning and for once nobody was looking at a screen. The light moved slowly across the desk, the coffee went cold, and he turned the page".split(" ");
const S6: React.FC = () => { const t = useT(), f = lin(t, w("read") - 0.1, B(I, "book") - 0.25) * (TXT.length + 1); return <AbsoluteFill style={{ background: "#2a211b", overflow: "hidden" }}>
  <Abs x={40} y={216} w={920} h={1100} s={{ background: "#fbf4e6", borderRadius: "10px 26px 26px 10px", boxShadow: "-26px 10px 0 -8px #e4d8c2, 0 30px 80px rgba(0,0,0,.45)", padding: "44px 56px", boxSizing: "border-box" }}>
    <div style={{ font: `italic 500 44px/1 ${SERIF}`, color: "#8a7d6a", display: "flex", justifyContent: "space-between" }}><span>chapter one</span><span>1</span></div>
    <div style={{ font: `500 78px/1.18 ${SERIF}`, color: INK, marginTop: 34, letterSpacing: -1 }}>{TXT.map((x, i) => { const hit = i < f - 0.5, cur = i >= f - 1.4 && i < f - 0.4; return <span key={i} style={{ color: hit ? RED : INK, fontWeight: hit ? 800 : 500, background: cur && f > 0.6 ? "rgba(196,25,25,.18)" : undefined }}>{hit ? (i % 6 === 0 ? "Scroll" : "scroll") : x}{" "}</span>; })}</div>
  </Abs></AbsoluteFill>; };
// 7 — willpower falls apart
const S7: React.FC = () => { const t = useT(), go = w("not", 0) - 0.05; return <AbsoluteFill style={{ background: RED, overflow: "hidden" }}><Abs x={62} y={242} s={{ font: `italic 400 104px/1 ${INS}`, color: "#ffd9cf" }}>only using</Abs>
  <Abs x={40} y={372} w={960} s={{ display: "flex", justifyContent: "center" }}>{"willpower".split("").map((c, i) => { const s = [4, 1, 6, 8, 2, 5, 0, 7, 3][i], d = Math.max(0, t - go - s * 0.075), sh = t < go ? Math.sin(t * 60 + i * 2) * 4 * lin(t, go - 0.7, go) : 0; return <span key={i} style={{ ...big(214), lineHeight: "214px", color: "#fff8ea", display: "inline-block", transform: `translate(${sh + (i - 4) * 26 * d}px, ${1500 * d * d}px) rotate(${(i % 2 ? 1 : -1) * (30 + i * 9) * d * 2.4}deg)` }}>{c}</span>; })}</Abs></AbsoluteFill>; };
// 8 — WeLockIn
const S8: React.FC = () => { const t = useT(), q = lin(t, T.app, T.app + 0.7), p = pop(t, w("welockin") - 0.08, 0.28); return <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
  {[0, 1, 2].map((i) => { const r = lin(t, T.app + i * 0.12, T.app + 0.9 + i * 0.12); return <Abs key={i} x={540 - 230} y={470 - 230} w={460} h={460} s={{ borderRadius: 104, border: `${14 * (1 - r)}px solid ${RED}`, boxSizing: "border-box", opacity: r > 0 && r < 1 ? 1 : 0, transform: `scale(${0.9 + r * 1.9})` }} />; })}
  <Abs x={540 - 210} y={236 + 130 * (1 - p) * (q >= 0 ? 1 : 0)} s={{ transform: `scale(${pop(t, T.app - 0.02, 0.3)})` }}><Icon s={420} /></Abs>
  <Abs y={690} w={1080} s={{ ...big(196), textAlign: "center", color: INK, opacity: p > 0 ? 1 : 0, transform: `scale(${0.8 + 0.2 * p})` }}>WeLockIn</Abs></AbsoluteFill>; };
// 9 — timer, then the apps
const S9: React.FC = () => { const t = useT(), q = io(t, T.pick, 0.45), roll = 2 * io(t, w("set") - 0.1, 0.75), hard = io(t, w("timer") + 0.15, 0.2); return <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
  {q < 1 && <Abs x={135 - 1100 * q} y={214} s={{ borderRadius: 50, overflow: "hidden", boxShadow: "0 40px 90px rgba(80,50,20,.3), 0 0 0 3px #d9cbb4" }}><Panel short w={800} roll={roll} hard={hard} /></Abs>}
  {q > 0 && <Abs x={455 + 900 * (1 - q)} y={214}><Shell w={500} bg="#fffefb"><Picker w={474} sel={(i) => ([0, 1, 2, 4, 5].includes(i) ? pop(t, w("which") - 0.12 + [0, 1, 2, 0, 3, 4][i] * 0.22, 0.2) : 0)} /></Shell></Abs>}
  {q > 0 && <Abs x={60 - 700 * (1 - q)} y={236} s={{ ...big(116), color: INK }}>pick<br />the<br />apps</Abs>}</AbsoluteFill>; };
// 10 — phone, then laptop
const S10: React.FC = () => { const t = useT(), lp = io(t, w("block", 1) + 0.12, 0.3), ll = io(t, w("blocked") + 0.02, 0.3), s = Math.max(0, t - T.lap) * 1.3; return <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
  <Abs x={252} y={330} s={{ transform: `translateX(${(1 - ease(t, T.lap + 0.1, 0.6)) * 500}px)` }}><Laptop w={800}><Page k={0.7} lock={ll} scroll={Math.min(s, (w("blocked") - T.lap) * 1.3)} /></Laptop></Abs>
  <Abs x={58} y={226}><Shell w={300}>{lp < 1 && <MiniFeed pos={2 + Math.floor(s) + io(s % 1, 0.4, 0.5)} />}<div style={{ position: "absolute", inset: 0, opacity: lp }}><Locked w={284} p={lp} /></div></Shell></Abs></AbsoluteFill>; };
// 11 — tap, tap, no
const S11: React.FC = () => { const t = useT(), t1 = w("try") + 0.1, op = io(t, w("doom", 1) + 0.12, 0.22), jig = (n: string) => (n === "tiktok" && t > t1 && t < t1 + 0.4 ? Math.sin((t - t1) * 60) * 7 * (1 - (t - t1) / 0.4) : 0), hit = [w("simply"), w("won't") + 0.05, w("let") + 0.05], sh = hit.reduce((s, h) => s + (t > h && t < h + 0.25 ? Math.sin((t - h) * 70) * 16 * (1 - (t - h) / 0.25) : 0), 0); return <AbsoluteFill style={{ background: RED, overflow: "hidden" }}>
  <Abs x={455} y={214} s={{ transform: `translateX(${sh}px)` }}><Shell w={500}><Home w={474} own={false} shake={jig} />{op > 0 && <div style={{ position: "absolute", inset: 0, transform: `scale(${mix(0.24, 1, op)})`, transformOrigin: "17% 17%", borderRadius: 60, overflow: "hidden" }}><Locked w={474} p={io(t, w("doom", 1) + 0.25, 0.25)} /></div>}</Shell></Abs>
  {[t1, ...hit].map((h, i) => <Touch key={i} x={i ? 760 : 545} y={i ? 940 : 395} o={lin(t, h - 0.12, h - 0.02) * (1 - lin(t, h + 0.12, h + 0.22))} press={t > h ? 0.82 : 1} s={120} />)}
  <Abs x={60} y={236} s={{ ...big(132), color: "#fff8ea" }}>{t >= w("won't") - 0.05 ? <>nope.</> : <>just<br />one?</>}</Abs></AbsoluteFill>; };
// 12 — two switches
const Sw: React.FC<{ y: number; l: string; p: number; at: number }> = ({ y, l, p, at }) => { const t = useT(), q = ease(t, at, 0.35); return <Abs x={60} y={y} w={890} s={{ display: "flex", alignItems: "center", justifyContent: "space-between", opacity: q, transform: `translateX(${(1 - q) * 120}px)` }}><span style={{ ...big(128), color: INK, opacity: mix(0.32, 1, p) }}>{l}</span><div style={{ position: "relative", width: 262, height: 146, borderRadius: 73, background: p > 0.5 ? RED : "#cbbca2" }}><div style={{ position: "absolute", top: 13, left: mix(13, 129, p), width: 120, height: 120, borderRadius: 60, background: "#fff", boxShadow: "0 6px 14px rgba(0,0,0,.25)" }} /></div></Abs>; };
const S12: React.FC = () => { const t = useT(); return <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}><Sw y={262} l="your apps" p={1} at={T.keep + 0.25} /><Abs x={62} y={436} w={900} s={{ display: "flex", gap: 18 }}>{["instagram", "tiktok", "youtube", "x", "reddit", "snapchat", "spotify"].map((n, i) => <div key={n} style={{ transform: `scale(${pop(t, w("all") - 0.2 + i * 0.06, 0.2)})` }}><Img src={pub(`icons/${n}.svg`)} style={{ width: 0, height: 0 }} /><TileX n={n} /></div>)}</Abs><Sw y={620} l="brain rot" p={1 - io(t, w("quit") + 0.05, 0.25)} at={T.keep + 0.25} /></AbsoluteFill>; };
import { Tile } from "./kit";
const TileX: React.FC<{ n: string }> = ({ n }) => <Tile n={n} s={108} sh />;
// 13 — App Store
const S13: React.FC = () => { const t = useT(); return <AbsoluteFill style={{ background: RED, overflow: "hidden" }}><Abs x={540 - 150} y={236} s={{ transform: `scale(${pop(t, T.cta + 0.3, 0.3)})` }}><Icon s={300} /></Abs><Badge a={w("off") - 0.1} x={540} y={600} w={720} ring /></AbsoluteFill>; };

const SL: [number, React.FC][] = [[-1, S1], [T.pop, S2], [T.feed, S3], [T.slow, S4], [T.focus, S5], [T.book, S6], [T.will, S7], [T.app - 0.1, S8], [T.set, S9], [T.lap, S10], [T.wont, S11], [T.keep, S12], [T.cta, S13]];
const D = 0.4;
export const DARK180 = (t: number) => [T.feed, T.lap].some((x) => t >= x && t < SL[SL.findIndex((s) => s[0] === x) + 1][0]);
export const Film180: React.FC = () => {
  const t = useT(), end = P[I].end; let i = 0; while (i + 1 < SL.length && t >= SL[i + 1][0]) i++;
  const p = i ? io(t, SL[i][0], D) : 1, Cur = SL[i][1], Prev = i ? SL[i - 1][1] : null;
  const c: Shot = { x: 540, top: 930, z: 1.27 }, side: Shot = { x: 258, top: 985, z: 1.08 };
  const s = track(t, [[-1, c], [T.book, { x: 540, top: 962, z: 1.17 }], [T.will, c], [T.set, { x: 540, top: 1004, z: 1.05 }], [T.pick, side], [T.lap, { x: 600, top: 962, z: 1.17 }], [T.wont, side], [T.keep, c]], 0.45);
  if (t >= end - 1e-4) return <End3 a={end} bg={CREAM} fg={INK} sub="#6f6455" font={`800 118px ${BRI}`} glow="rgba(196,25,25,.22)" />;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {Prev && p < 1 && <AbsoluteFill style={{ transform: `translateX(${-1080 * p}px)` }}><Prev /></AbsoluteFill>}
      <AbsoluteFill style={{ transform: p < 1 ? `translateX(${1080 * (1 - p)}px)` : undefined }}><Cur /></AbsoluteFill>
      <On a={T.pop} b={T.feed + 1.2}><Pops a={T.pop + 0.2} b={T.feed + 0.1} x={540} y={1120} n={9} pow={0.72} s={1.25} seed={40} /></On>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(20,8,4,.28) 100%)" }} />
      {/* his table: only in frame when he is small */}
      <Abs y={s.top + 752 * s.z} w={1080} h={900} s={{ background: "linear-gradient(180deg, #8a5a38, #6d4327)", boxShadow: "0 -3px 0 #a87650" }} />
      <Him id={I} cut shot={s} />
      <Caps id={I} kind="deck" y={() => 1424} />
    </AbsoluteFill>
  );
};
void MONO; void PICK; void B; void a;
