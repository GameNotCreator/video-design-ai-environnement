// video-167 « Popcorn brain »: a podcast clip (H, the why) cut against the student of video-156 (S, real life).
// Frames baked by tools/mix167: work/mix167/f%05d.jpg (speaker, film order), p%05d.webp (his cut-out), l%05d.jpg (him listening).
import React from "react";
import { AbsoluteFill, Easing, Freeze, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import TL from "./tl.json";
import { C, Demo, Feed, ImgCard, Lock, SANS, Sprite, Word, ease, groupWords, lin, mix, pop, useT } from "../ugc/kit";
import { Abs, AppBadge, BLK, BRI, End2, INS, Logo, On, Photo, Slap, io } from "../ugc2/kit2";

type Seg = [string, "H" | "S", number, number];
export const D = TL as unknown as { end: number; frames: number; segs: Seg[]; words: Word[] };
const A = (n: string) => D.segs.find((s) => s[0] === n)![2], B = (n: string) => D.segs.find((s) => s[0] === n)![3];
const W = (w: string, k = 0) => D.words.filter((x) => x[0].toLowerCase().startsWith(w))[k][1];
const pad = (n: number) => String(n).padStart(5, "0"), src = (p: string, i: number, e = "jpg") => staticFile(`work/mix167/${p}${pad(i)}.${e}`);
const u = (f: string) => staticFile(`ugc/${f}`);
const FACE = { H: [0.5, 0.47, 0.11], S: [0.485, 0.345, 0.17] } as const; // x, y of the face in the picture, half height

/** One speaker in a box: zoom z, face centred at (fx, fy) of the box, slow push. */
const Shot: React.FC<{ who: "H" | "S"; box?: [number, number, number, number]; z: number; fx?: number; fy?: number; cut?: boolean; listen?: number; since?: number; style?: React.CSSProperties; rad?: number }> = ({ who, box = [0, 0, 1080, 1920], z, fx = 0.5, fy = 0.45, cut, listen, since = 0, style, rad = 0 }) => {
  const t = useT(), now = useCurrentFrame(), i = Math.max(0, Math.min(D.frames - 1, now)), [x, y, w, h] = box, k = z * (1 + 0.012 * (t - since)), [a, b] = FACE[who];
  const L = Math.min(0, Math.max(w - 1080 * k, fx * w - a * 1080 * k)), T = Math.min(0, Math.max(h - 1920 * k, fy * h - b * 1920 * k));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: rad }}>
      <Img src={listen !== undefined ? src("l", listen) : cut ? src("p", i, "webp") : src("f", i)} style={{ position: "absolute", maxWidth: "none", left: L, top: T, width: 1080 * k, height: 1920 * k, ...style }} />
    </div>
  );
};
const Shade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,12,6,.30) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(12,8,4,.55) 84%, rgba(12,8,4,.62) 100%)" }} />;
/** Who is talking, always in the same corner: the thread that ties both clips. */
const Tag: React.FC<{ who: "H" | "S"; a: number; y?: number }> = ({ who, a, y = 1424 }) => { const t = useT(), p = ease(t, a, 0.25); return <Abs x={60} y={y} s={{ display: "flex", alignItems: "center", gap: 18, opacity: p, transform: `translateX(${(1 - p) * -60}px)` }}><i style={{ width: 14, height: 52, borderRadius: 7, background: who === "H" ? C.red : C.cream }} /><span style={{ font: `800 44px ${SANS}`, letterSpacing: -1, color: C.cream, textShadow: "0 2px 14px rgba(0,0,0,.8)" }}>{who === "H" ? "the why" : "real life"}</span></Abs>; };

const Kernel: React.FC<{ s: number; k?: number }> = ({ s, k = 0 }) => <svg width={s} height={s} viewBox="0 0 100 100"><g transform={`rotate(${k * 67} 50 50)`}><path d="M50 12c14-6 27 4 25 18 14 0 20 16 11 26 6 13-6 26-19 21-6 12-25 12-31 0-14 4-25-9-19-21-9-11-2-27 12-26-2-13 9-23 21-18z" fill="#fff6dc" stroke="#d9b66a" strokeWidth="3" /><path d="M36 40c6-8 16-7 19 0M52 58c7-6 16-3 17 5M33 62c4-6 12-5 15 1" fill="none" stroke="#e6cd8f" strokeWidth="5" strokeLinecap="round" /><circle cx="50" cy="50" r="6" fill="#b9752c" /></g></svg>;
/** Popcorn going off: every kernel is thrown up from one point and falls (closed form, no state). */
const Pops: React.FC<{ a: number; b: number; x: number; y: number; n?: number; rate?: number; pow?: number }> = ({ a, b, x, y, n = 26, rate = 14, pow = 1 }) => { const t = useT(); if (t < a || t >= b + 1.2) return null; return <>{Array.from({ length: n }, (_, i) => { const t0 = a + i / rate, d = t - t0; if (d < 0 || d > 1.3 || t0 > b) return null; const r = Math.sin(i * 91.7) , q = Math.cos(i * 47.3), vx = 620 * r * pow, vy = -1050 * (0.75 + 0.35 * Math.abs(q)) * pow; return <Abs key={i} x={x + vx * d - 45} y={y + vy * d + 1500 * d * d - 45} s={{ transform: `rotate(${d * 400 * r}deg) scale(${pop(t, t0, 0.12)})`, filter: "drop-shadow(0 8px 10px rgba(60,30,0,.25))" }}><Kernel s={78 + 40 * Math.abs(q)} k={i} /></Abs>; })}</>; };

const Caption: React.FC<{ y: (t: number) => number; hide: [number, number][]; bar: (t: number) => boolean }> = ({ y, hide, bar }) => {
  const t = useT(), gs = React.useMemo(() => D.segs.flatMap(([, , a, b]) => groupWords(D.words.filter((w) => w[1] >= a - 0.001 && w[1] < b - 0.001), 20, 4).map((q) => ({ ...q, b: Math.min(q.b, b) }))), []), g = gs.find((x) => t >= x.a - 0.001 && t < x.b);
  if (!g || hide.some(([a, b]) => t >= a && t < b)) return null;
  const B0 = bar(t), who = D.segs.find((s) => t < s[3])?.[1] ?? "S", n = g.w.reduce((k, w) => k + w[0].length + 1, 0), now = g.w.reduce((k, w, i) => (t >= w[1] - 0.03 ? i : k), 0);
  return <div style={{ position: "absolute", left: 40, width: 940, top: y(t), display: "flex", justifyContent: "center", transform: `translateY(-50%) scale(${0.9 + 0.1 * pop(t, g.a - 0.03, 0.14)})` }}><div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "4px 8px", ...(B0 ? { background: "rgba(17,14,12,.94)", borderRadius: 32, padding: "14px 18px", boxShadow: "0 12px 34px rgba(0,0,0,.3)" } : {}) }}>{g.w.map((w, i) => <span key={i} style={{ font: `900 ${B0 ? (n > 18 ? 70 : 80) : n > 18 ? 78 : 88}px ${SANS}`, letterSpacing: -2, lineHeight: 1.12, padding: "0 14px 8px", borderRadius: 18, color: i === now && who === "S" ? C.ink : "#fff", background: i === now ? (who === "H" ? C.red : C.cream) : "transparent", textShadow: i === now ? "none" : "0 0 16px rgba(0,0,0,.75), 0 5px 0 rgba(0,0,0,.5)" }}>{w[0]}</span>)}</div></div>;
};

const Slide: React.FC<{ a: number; h?: number; bg?: string; children: React.ReactNode }> = ({ a, h = 850, bg = C.cream, children }) => { const t = useT(), p = ease(t, a, 0.28); return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: h, overflow: "hidden", clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`, background: bg }}>{children}</div>; };
const HALF: [number, number, number, number] = [0, 850, 1080, 1070];

const Body: React.FC = () => {
  const t = useT(), now = useCurrentFrame();
  const s = [...D.segs].reverse().find((q) => t >= q[2] - 0.001) ?? D.segs[0], [seg, who, a] = s, pc = W("popcorn"), slow = W("that"), week = A("sched") + 1.0;
  const lap = 1 + Math.floor(lin(t, A("book") + 0.35, B("book") - 0.1) * 6.99), ln = (lin(t, A("book") + 0.35, B("book") - 0.1) * 7) % 1, wp = Math.round(mix(100, 3, io(t, W("willpower"), 0.7)));
  const half = seg === "used" || seg === "book" || seg === "delete";
  const duo = seg === "finals" && t >= W("and", 3) - 0.05;
  return (
    <>
      {/* ── pictures ── */}
      {seg === "name" && <>{t < pc ? <Shot who="H" z={1.32} fy={0.47} since={a} /> : <Shot who="H" z={1.62} fy={0.52} since={pc} />}</>}
      {half && <><AbsoluteFill style={{ background: seg === "used" && t >= slow ? "#1a1210" : C.cream }} /><Shot who="H" box={HALF} z={1.42} fy={0.4} since={a} /></>}
      {seg === "grab" && <Shot who="H" z={1.75} fx={0.36} fy={0.43} since={a} />}
      {seg === "every" && <Shot who="S" z={t < W("then") ? 1.0 : 1.14} fy={0.52} since={a} />}
      {seg === "lies" && <Shot who="S" z={1.35} fy={0.5} since={a} style={{ filter: "grayscale(1) contrast(1.35) brightness(.8)" }} />}
      {(seg === "focus" || seg === "will") && <Shot who="H" z={seg === "focus" ? 1.35 : 1.5} fy={0.55} since={a} />}
      {seg === "finals" && !duo && <Shot who="S" z={1.12} fy={0.5} since={a} />}
      {duo && <><Shot who="S" box={[0, 0, 1080, 956]} z={1.08} fy={0.5} since={a} /><Shot who="H" box={[0, 964, 1080, 956]} z={1.55} fy={0.42} listen={Math.min(47, Math.max(0, now - Math.round((W("and", 3) - 0.05) * 30)))} since={a} style={{ filter: "brightness(.82) saturate(.8)" }} /><Abs y={956} w={1080} h={8} s={{ background: "#fff" }} /></>}
      {who === "S" && ["sched", "time", "nego", "cta"].includes(seg) && !(seg === "sched" && t >= week) && seg !== "time" && <Shot who="S" z={seg === "nego" ? 1.2 : 1.06} fy={0.52} since={a} />}
      {((seg === "sched" && t >= week) || seg === "time") && <><AbsoluteFill style={{ background: C.cream }} /><Shot who="S" box={HALF} z={1.05} fy={0.38} since={a} /></>}
      {!half && !duo && seg !== "time" && !(seg === "sched" && t >= week) && <Shade />}
      {(half || duo || seg === "time" || (seg === "sched" && t >= week)) && <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 62%, rgba(12,8,4,.6) 88%)" }} />}

      {/* ── words behind his head ── */}
      <Pops a={pc} b={pc + 0.75} x={520} y={700} n={18} rate={22} pow={1.12} />
      <On a={pc} b={B("name")}><Abs y={222} w={1010} s={{ textAlign: "center", font: `400 206px/0.9 ${BLK}`, letterSpacing: -12, color: "#fff6dc", WebkitTextStroke: "14px #b9752c", paintOrder: "stroke fill", transform: `scale(${mix(1.4, 1, lin(t, pc, pc + 0.12))}) rotate(-2deg)` }}>popcorn<br />{t >= W("brain") - 0.03 && "brain"}</Abs></On>
      <On a={A("focus")} b={B("focus")}><Abs y={250} w={1010} s={{ textAlign: "center", font: `400 290px/1 ${BLK}`, letterSpacing: -20, color: "#fff", filter: `blur(${mix(0, 26, io(t, W("focus") - 0.15, 0.8))}px)`, opacity: mix(1, 0.75, io(t, W("focus"), 0.8)) }}>focus</Abs></On>
      {(seg === "focus" || (seg === "name" && t >= pc)) && <Shot who="H" z={seg === "focus" ? 1.35 : 1.62} fy={seg === "focus" ? 0.55 : 0.52} since={seg === "focus" ? a : pc} cut />}

      {/* ── name ── */}
      <On a={0} b={pc}><Slap a={-1} x={70} y={232} r={-2}><div style={{ font: `900 100px/0.98 ${SANS}`, letterSpacing: -5, color: C.ink, background: "#fff", padding: "14px 34px 24px", borderRadius: 28, boxShadow: "0 16px 40px rgba(60,35,10,.28)" }}>your brain on</div></Slap><Slap a={-1} x={250} y={372} r={-2}><div style={{ font: `900 112px/0.98 ${SANS}`, letterSpacing: -6, color: "#fff", background: C.red, padding: "10px 36px 26px", borderRadius: 28, boxShadow: "0 16px 40px rgba(60,35,10,.3)" }}>doomscrolling</div></Slap></On>
      {/* ── used to instant / real life is slow ── */}
      {seg === "used" && (t < slow ? <Slide a={a} bg="#1a1210">{[0, 1, 2].map((i) => <Feed key={i} x={44 + i * 340} y={214} w={312} h={570} speed={3.4 + i * 0.7} seed={i * 3} rad={36} t0={a} />)}<Pops a={W("instant") - 0.2} b={slow} x={540} y={860} n={40} rate={16} pow={0.95} /></Slide>
        : <Slide a={slow} bg="#c9c6bf"><Abs x={70} y={226} s={{ font: `900 92px ${SANS}`, letterSpacing: -4, color: "#55524c" }}>real life</Abs><Abs x={74} y={400} w={866} h={92} s={{ border: "7px solid #55524c", borderRadius: 26, padding: 9, boxSizing: "border-box" }}><div style={{ width: `${2 + 5 * lin(t, slow, B("used"))}%`, height: "100%", background: "#55524c", borderRadius: 12 }} /></Abs><Abs x={74} y={516} s={{ font: `700 52px ${SANS}`, letterSpacing: -1.5, color: "#77736b" }}>loading… 3 %</Abs><Abs x={640} y={545} s={{ filter: "grayscale(1)" }}><Sprite n="e-yawn" size={270} t0={slow} fps={5} /></Abs></Slide>)}
      {/* ── grab the phone ── */}
      <On a={A("grab")} b={B("grab")}><Abs x={600} y={1920 - 1330 * ease(t, W("grab") - 0.05, 0.3)} s={{ transform: "rotate(9deg)" }}><Feed x={0} y={0} w={350} h={640} speed={3.2} seed={5} rad={52} t0={a} /></Abs><Slap a={W("again", 0)} x={90} y={250} r={-6}><div style={{ font: `400 190px ${BLK}`, letterSpacing: -11, color: "#fff", background: C.red, padding: "0 36px 26px", borderRadius: 24, boxShadow: "0 16px 44px rgba(0,0,0,.35)" }}>again.</div></Slap></On>
      {/* ── her mornings ── */}
      <On a={A("every")} b={B("every")}>{([["8:00", "study", a], ["8:05", "“5 min of TikTok”", W("minutes") - 0.1], ["11:40", "ok NOW I start", W("then")]] as [string, string, number][]).map(([h, l, at], i) => { const p = ease(t, at, 0.2); return <Abs key={h} x={60} y={226 + i * 148 + (1 - p) * -70} w={880} h={130} s={{ opacity: p, background: "rgba(255,250,240,.96)", borderRadius: 36, boxShadow: "0 12px 30px rgba(50,30,10,.3)", display: "flex", alignItems: "center", gap: 28, padding: "0 34px", boxSizing: "border-box" }}><span style={{ font: `italic 400 112px/1 ${INS}`, letterSpacing: -4, color: C.ink }}>{h}</span><span style={{ font: `700 48px ${SANS}`, letterSpacing: -1.4, color: i === 2 ? C.red : C.grey }}>{l}</span></Abs>; })}</On>
      <On a={A("lies")} b={B("lies")}><Abs y={250} w={1010} s={{ textAlign: "center", font: `400 380px/1 ${BLK}`, letterSpacing: -24, color: "#fff", textShadow: "0 12px 0 #000", transform: `rotate(-4deg) scale(${mix(1.5, 1, lin(t, A("lies"), A("lies") + 0.1))})` }}>lies</Abs></On>
      {/* ── finals ── */}
      <On a={A("finals")} b={W("and", 3) - 0.05}><Slap a={A("finals") + 0.15} x={70} y={224} r={-4}><div style={{ width: 300, background: "#fffaf0", boxShadow: "0 18px 44px rgba(50,30,10,.4)", textAlign: "center" }}><div style={{ background: C.red, color: "#fff", font: `800 44px ${SANS}`, padding: "6px 0 12px" }}>finals in</div><div style={{ font: `italic 400 210px/0.95 ${INS}`, letterSpacing: -10, color: C.ink }}>14</div><div style={{ font: `800 48px ${SANS}`, paddingBottom: 20, color: C.ink }}>days</div></div></Slap></On>
      {duo && <Slap a={W("study", 0)} x={70} y={222} r={-4}><Photo w={330} h={250} cap={t >= W("never") ? "never opened" : "the plan"} font={INS}>{Array.from({ length: 12 }, (_, i) => <Abs key={i} x={12 + (i % 4) * 79} y={12 + Math.floor(i / 4) * 78 + (t >= W("never") ? 260 * Math.pow(lin(t, W("never") + i * 0.03, W("never") + 0.5 + i * 0.03), 2) : 0)} w={70} h={68} s={{ borderRadius: 8, background: ["#f3c9bd", "#cfe0c4", "#f6e3a4", "#c9d7ea"][(i * 3) % 4] }} />)}</Photo></Slap>}
      {/* ── the same line, again ── */}
      {seg === "book" && <Slide a={a - 1} bg={C.cream}><Abs x={70} y={214} w={940} h={580} s={{ background: "#fffdf6", boxShadow: "0 18px 50px rgba(80,55,20,.25)", borderRadius: 10 }}>{Array.from({ length: 8 }, (_, i) => <Abs key={i} x={50} y={64 + i * 66} w={i === 7 ? 420 : 800 - (i % 3) * 40} h={22} s={{ borderRadius: 11, background: i === 2 ? "#d9b9a9" : "#ddd3bf" }} />)}<Abs x={44} y={180} w={760 * ln} h={52} s={{ background: "rgba(196,25,25,.28)", borderRadius: 10 }} /></Abs><Slap a={a + 0.3} x={500} y={640} r={-5}><div style={{ font: `900 66px ${SANS}`, letterSpacing: -2.5, color: "#fff", background: C.red, padding: "10px 32px 18px", borderRadius: 24 }}>same line, ×{lap}</div></Slap></Slide>}
      {/* ── willpower ── */}
      <On a={A("will")} b={B("will")}><Abs x={150} y={250} w={700} h={270} s={{ border: "16px solid #fff", borderRadius: 60, boxSizing: "border-box", padding: 18, boxShadow: "0 16px 50px rgba(0,0,0,.35)", background: "rgba(20,12,8,.45)" }}><div style={{ width: `${wp}%`, height: "100%", borderRadius: 28, background: wp < 25 ? "#ff4a3d" : "#fff" }} /><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", font: `900 100px ${SANS}`, letterSpacing: -5, color: wp > 45 ? C.ink : "#fff" }}>{wp} %</div></Abs><Abs x={856} y={332} w={34} h={106} s={{ background: "#fff", borderRadius: "0 20px 20px 0" }} /><Abs y={536} w={1000} s={{ textAlign: "center", font: `800 70px ${BRI}`, letterSpacing: -3, color: "#fff", textShadow: "0 4px 20px rgba(0,0,0,.7)" }}>willpower, 11 pm</Abs></On>
      {/* ── delete, download, repeat ── */}
      {seg === "delete" && (() => { const dl = W("download") - 0.1, gone = lin(t, W("apps") + 0.1, W("apps") + 0.35), back = lin(t, dl, dl + 0.55); return <Slide a={a}><Abs x={70} y={222} s={{ font: `900 88px/1 ${SANS}`, letterSpacing: -4, color: C.ink }}>{t < dl ? "Delete app" : "3 minutes later"}</Abs><Abs x={390} y={410} w={300} h={300} s={{ transform: t < dl ? `rotate(${Math.sin(t * 38) * 3 * (1 - gone)}deg) scale(${1 - gone})` : undefined }}>{(t < dl || back > 0) && <div style={{ position: "relative", width: 300, height: 300, borderRadius: 70, overflow: "hidden", boxShadow: "0 18px 44px rgba(26,23,20,.25)" }}><Img src={u("ic-tiktok.png")} style={{ width: 300, height: 300 }} />{t >= dl && <div style={{ position: "absolute", inset: 0, background: `conic-gradient(transparent ${back * 360}deg, rgba(20,16,14,.72) 0)` }} />}</div>}{t < dl && <div style={{ position: "absolute", left: -34, top: -34, width: 96, height: 96, borderRadius: 48, background: "#8d8579", color: "#fff", font: `800 84px/84px ${SANS}`, textAlign: "center" }}>−</div>}</Abs>{t < dl ? gone >= 1 && <Abs y={520} w={1080} s={{ textAlign: "center", font: `900 110px ${SANS}`, letterSpacing: -5, color: "#b5ab98" }}>gone.</Abs> : <Abs y={736} w={1080} s={{ textAlign: "center", font: `800 62px ${SANS}`, letterSpacing: -2, color: C.red, transform: `scale(${pop(t, W("again", 1), 0.2) || 0})` }}>downloaded again</Abs>}</Slide>; })()}
      {/* ── the answer: hers ── */}
      <Logo a={W("welockin", 0) - 0.12} b={B("sched")} x={t >= week ? 850 : 505} y={t >= week ? 270 : 400} s={t >= week ? 180 : 320} />
      {seg === "sched" && t >= week && <Slide a={week}><Abs x={70} y={214} s={{ font: `900 84px/1 ${SANS}`, letterSpacing: -4, color: C.ink }}>study blocks,<br />scheduled</Abs><ImgCard src="focus-week.png" iw={2560} ih={1440} crop={[566 + 200 * lin(t, week, B("sched")), 232, 760, 300]} x={70} y={410} w={930} rad={28} style={{ boxShadow: "0 22px 60px rgba(26,23,20,.25)" }} /></Slide>}
      {seg === "time" && <Slide a={a}><Abs x={70} y={230} w={400} s={{ font: `italic 400 210px/0.9 ${INS}`, letterSpacing: -10, color: C.ink }}>14:00</Abs><Abs x={74} y={470} w={420} s={{ font: `900 66px/1.04 ${SANS}`, letterSpacing: -3, color: t > W("block", 1) ? C.red : "#b5ab98" }}>{t > W("block", 1) ? "locked by itself" : "study block starts"}</Abs><Demo a={a + 0.1} b={B("time")} from={25.7} hold={27.2} crop={[470, 0, 340, 380]} x={520} y={222} w={470} rad={36} />{t > W("block", 1) && <Abs x={80} y={622} s={{ transform: `scale(${pop(t, W("block", 1), 0.2)})` }}><Lock size={120} /></Abs>}</Slide>}
      <On a={A("nego")} b={B("nego")}><Abs x={60} y={240} s={{ background: "#fffaf0", borderRadius: "46px 46px 46px 8px", font: `700 68px ${SANS}`, letterSpacing: -2.4, padding: "16px 38px 26px", color: C.ink }}>5 more min?</Abs><Abs x={620} y={396} s={{ background: C.red, borderRadius: "46px 46px 8px 46px", font: `700 68px ${SANS}`, letterSpacing: -2.4, padding: "16px 44px 26px", color: "#fff", transform: `scale(${pop(t, A("nego") + 0.22, 0.18)})`, transformOrigin: "100% 100%" }}>nope.</Abs></On>
      <AppBadge a={W("welockin", 1) - 0.1} b={D.end + 0.3} y={280} />
      {t < D.end && <Tag who={who} a={-1} y={duo ? 812 : 1424} />}{duo && <Tag who="H" a={-1} />}
    </>
  );
};
const SW = ["every", "focus", "finals", "book", "sched"]; // speaker changes: the picture is swiped away like a feed
export const Film: React.FC = () => {
  const t = useT(), n = SW.find((k) => t >= A(k) - 0.001 && t < A(k) + 0.2), p = n ? ease(t, A(n) - 1 / 30, 0.22) : 1;
  const duo = t >= W("and", 3) - 0.05 && t < B("finals"), seam = ["used", "book", "delete", "time"].some((k) => t >= A(k) && t < B(k)) || (t >= A("sched") + 1 && t < B("sched"));
  return (
    <>
      {n && <AbsoluteFill style={{ transform: `translateY(${-1920 * p}px)`, filter: "blur(3px)" }}><Freeze frame={Math.round(A(n) * 30) - 1}><Body /></Freeze></AbsoluteFill>}
      <AbsoluteFill style={{ transform: n ? `translateY(${1920 * (1 - p)}px)` : undefined }}><Body /></AbsoluteFill>
      <Caption bar={() => duo || seam} y={() => (duo ? 960 : seam ? 850 : 1330)} hide={[[A("lies") - 0.02, B("lies")], [D.end, 99]]} />
    </>
  );
};
export const TAIL = 3.2;
export const Mix167: React.FC = () => { const t = useT(); void Easing; void interpolate; return <AbsoluteFill style={{ background: "#110e0c" }}>{t < D.end + 0.3 && <Film />}<End2 a={D.end} cta={"Download\nnow"} line={"free on iPhone,\nMac and Windows"} tone="red" /></AbsoluteFill>; };
