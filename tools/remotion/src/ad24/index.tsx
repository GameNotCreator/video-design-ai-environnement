// Meta ad versions of video-155 and video-162 (24/12): same edits as ../ugc and ../ugc3, texts lifted above Meta's buttons (y <= 1248),
// « Free to download », no euro notes (UK). The cuts and the sound are made after the render: tools/ad24/finish.py.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import WORDS from "../ugc/words.json";
import CUTS from "../ugc/cuts.json";
import { DEFS, durationOf } from "../ugc/edits";
import { At, C, Captions, Flash as Flash1, Footage, SANS, Shade, Word, ease, lin, pop, useT } from "../ugc/kit";
import { BLK, Box, Captions3, Check, Deep, Flash, LogoIn, MONO, Meme, On, Padlock, PickApps, PopCard, Shell, Still, T3, Take, Tilt, TimerScreen, Vig, beat, cam, g3, io, jolt, mix, say, seg, shake } from "../ugc3/kit3";
import { duration3 } from "../ugc3/index";

const CAP = 1184;                                             // caption centre in full-frame shots
const Fit: React.FC<{ k: number; y: number; children: React.ReactNode }> = ({ k, y, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 0", transform: `translateY(${y}px) scale(${k})` }}>{children}</div>;
const AI_LABEL = false;                                      // off since 24/12: the client declares the AI content in Meta, not on the picture
const AiLabel: React.FC<{ b: number }> = ({ b }) => { const t = useT(); return !AI_LABEL || t >= b ? null : <div style={{ position: "absolute", left: 0, width: 1080, top: 200, textAlign: "center" }}><span style={{ display: "inline-block", font: `600 32px/1 ${SANS}`, color: "#fff", background: "rgba(15,12,10,.72)", borderRadius: 30, padding: "9px 22px 12px" }}>AI-generated actor</span></div>; };
const EndAd: React.FC<{ a: number; bg: string; glow: string; font?: string }> = ({ a, bg, glow, font = `900 96px ${SANS}` }) => {
  const t = useT(); if (t < a - 1e-4) return null; const p = 0.6 + 0.4 * pop(t, a - 0.03, 0.26), q = ease(t, a + 0.06, 0.24), r = pop(t, a + 0.18, 0.28);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: "absolute", left: 300, top: 600, width: 480, height: 190, borderRadius: "50%", background: glow, filter: "blur(80px)" }} />
      <Img src={staticFile("ugc/logo-mascot.png")} style={{ position: "absolute", left: 380, top: 370, width: 320, height: 320, borderRadius: 70, transform: `scale(${p})`, boxShadow: "0 24px 60px rgba(0,0,0,.4)" }} />
      <div style={{ position: "absolute", left: 40, width: 1000, top: 736, textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}><div style={{ font, letterSpacing: -4, lineHeight: 1.12, color: "#fff" }}>Download now</div><div style={{ font: `600 50px/1.2 ${SANS}`, letterSpacing: -1, color: "rgba(255,255,255,.85)", marginTop: 8 }}>Free to download</div></div>
      <Img src={staticFile("ugc/app-store-badge.svg")} style={{ position: "absolute", left: 260, top: 960, width: 560, transform: `scale(${r})` }} />
    </AbsoluteFill>
  );
};

// ════════ 155 — « An access problem »
const Ad155: React.FC = () => {
  const d = DEFS["155"], t = useT(), P0 = 8.9, P1 = 16.22, slide = t >= P0 - 1e-4 && t < P1 - 1e-4, words = WORDS["155"] as unknown as Word[];
  const dark = t >= 11.55 && t < 13.7, foot = <Footage src="work/ugc/155.mp4" cam={d.cam} cuts={CUTS.cuts["155" as "153"]} face={d.face} grade={d.grade} shake={d.shake} end={d.end} />;
  return (
    <AbsoluteFill style={{ background: "#110e0c" }}>
      {!slide && <At a={0} b={d.end} out={0}>{foot}<Shade o={1} /><div style={{ position: "absolute", inset: 0, transform: "translateY(36px)" }}><d.Over /></div><Captions words={words} style={d.style} y={() => CAP} /></At>}
      {slide && <><AbsoluteFill style={{ background: dark ? "#1b1612" : C.cream }} /><Fit k={0.805} y={80}><d.Under />{foot}<Captions words={words} style={d.style} y={() => 1412} paper={() => !dark && t > P0 + 0.1} /></Fit></>}
      <AiLabel b={d.end} />
      <EndAd a={d.end} bg="radial-gradient(70% 45% at 50% 32%, #2a211c 0%, #110e0c 75%)" glow="rgba(196,25,25,.42)" />
      <Flash1 at={[...(d.flash ?? []), d.end]} />
    </AbsoluteFill>
  );
};

// ════════ 162 — the tuition receipt
const G = "#0f5a3c", PAPER = "#fbf8ee", K = 0.754, Y = 105;
const Line: React.FC<{ a: number; l: string; r: string; red?: boolean }> = ({ a, l, r, red }) => { const t = useT(), p = lin(t, a, a + 0.22); return p <= 0 ? null : <div style={{ display: "flex", justifyContent: "space-between", font: `700 56px ${MONO}`, letterSpacing: -3, color: red ? C.red : "#1b1a17", padding: "9px 0", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, borderBottom: "4px dashed #cfc9b8" }}><span>{l}</span><span>{r}</span></div>; };
const Bars: React.FC<{ a: number; h: number }> = ({ a, h }) => { const t = useT(); return <>{[0, 1, 2, 3, 4, 5].map((i) => { const p = ease(t, a + i * 0.07, 0.13); return <div key={i} style={{ position: "absolute", left: 178 + i * 132, top: -h + h * p - 20, width: 34, height: h + 20, borderRadius: 12, background: "linear-gradient(90deg,#3c3a38,#c9c4bb 38%,#7d7871 62%,#262422)", boxShadow: "0 14px 26px rgba(0,0,0,.45)" }} />; })}{[0.16, 0.8].map((q, i) => <div key={i} style={{ position: "absolute", left: 140, top: 210 + h * q * 0.9, width: 800 * ease(t, a + 0.42, 0.14), height: 34, borderRadius: 12, background: "linear-gradient(180deg,#c9c4bb,#5b5752 70%,#262422)" }} />)}</>; };
/** A drawn note with a pound sign: no real banknote is reproduced. */
const Note: React.FC<{ x: number; y: number; r: number; i: number; s?: number }> = ({ x, y, r, i, s = 1 }) => { const t = useT(); return <div style={{ position: "absolute", left: x - 290, top: y - 145, width: 580, height: 290, borderRadius: 24, background: "linear-gradient(120deg,#bfe3c8,#86c39a 55%,#5fa67b)", boxShadow: "inset 0 0 0 12px rgba(255,255,255,.55), 0 18px 30px rgba(0,0,0,.4)", transform: `rotate(${r + 5 * Math.sin(t * 3 + i)}deg) scale(${s})`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 44px", boxSizing: "border-box", font: `900 120px/1 ${SANS}`, color: "#1f5a3a" }}><span>£</span><span style={{ width: 170, height: 170, borderRadius: "50%", background: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 130 }}>£</span><span>£</span></div>; };
const Ad162: React.FC = () => {
  const t = useT(), id = "162", w = (x: string, k = 0) => say(id, x, k), D = seg(id, "cage")[0], end = T3[id].end, th = seg(id, "thousands")[0], so = seg(id, "some")[0], da = seg(id, "dance")[0], tu = w("tuition"), fu = seg(id, "furious")[0], fr = w("furious") - 0.1, cg = w("cage"), un = w("until"), fut = seg(id, "future")[0], ct = seg(id, "cta")[0], b2 = beat(t, tu, 140.3, 1);
  const s = cam(id, t, { pay: { z: 1.0, ty: 2000, push: 0.02 }, thousands: { z: 1.24, ty: 440, push: 0.05 }, dance: { z: 1.2, ty: 640 }, future: { z: 1.2, ty: 650, push: 0.02 }, cta: { z: 1.22, ty: 650 } });
  const k1 = shake(t, th + 0.06, 1.1), k2 = shake(t, fr, 1.6, 0.6), k3 = shake(t, cg + 0.1, 0.7), sk = [k1[0] + k2[0] + k3[0], k1[1] + k2[1] + k3[1]];
  const dots = "radial-gradient(circle, rgba(255,255,255,.10) 3px, transparent 3.5px) 0 0/48px 48px";
  const box = (on: boolean) => <span style={{ width: 70, height: 70, border: "7px solid #1b1a17", boxSizing: "border-box", position: "relative", marginLeft: 20 }}><span style={{ position: "absolute", left: -4, top: -18 }}><Check s={78} p={on ? 1 : 0} /></span></span>;
  return (
    <AbsoluteFill style={{ background: "#0b0a09", transform: jolt(sk) }}>
      <On a={0} b={so}><Deep id={id} o={0.4} shot={s}><On a={0} b={th}><Note x={170} y={660} r={-34} i={0} /><Note x={910} y={660} r={30} i={1} /><Note x={540} y={480} r={-4} i={2} s={1.1} /></On></Deep>
        <On a={th} b={so}><Box x={-60} y={1100} w={1130} s={{ textAlign: "center", font: `400 134px/1 ${BLK}`, letterSpacing: -8, color: "#f5d13d", WebkitTextStroke: "18px #14110c", paintOrder: "stroke fill", transform: `rotate(-4deg) scale(${mix(1.6, 1, ease(t, th + 0.04, 0.14))})` }}>THOUSANDS</Box></On>
        <On a={0} b={th}><Box x={100} y={272} w={880} s={{ textAlign: "center", transform: "rotate(-2deg)" }}><span style={{ font: `400 88px/1.25 ${BLK}`, letterSpacing: -4, color: "#14110c", background: "#f5d13d", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "4px 26px 12px" }}>I pay thousands<br />to watch TikTok</span></Box></On></On>
      <On a={so} b={da}><AbsoluteFill style={{ background: `${dots}, ${G}` }} /><Fit k={K} y={Y}>
        <Box x={90} y={-460 + -760 * (1 - io(t, so, 0.45))} w={840} h={1400} s={{ background: PAPER, boxShadow: "0 30px 80px rgba(0,0,0,.45)", padding: "668px 54px 0", boxSizing: "border-box", clipPath: `polygon(0 0,100% 0,100% 97.9%,${Array.from({ length: 21 }, (_, i) => `${100 - i * 5}% ${i % 2 ? 100 : 97.9}%`).join(",")},0 97.9%)` }}>
          <div style={{ font: `400 82px/1 ${BLK}`, letterSpacing: -4, color: "#1b1a17", textAlign: "center" }}>TUITION RECEIPT</div><div style={{ height: 26 }} />
          <Line a={so + 0.3} l="1 x degree" r="thousands" /><Line a={w("tiktok")} l="TikTok" r="most days" red /><Line a={w("actual")} l="lectures" r="some" /><Line a={w("lectures") + 0.28} l="refund" r="lol no" red />
        </Box><PopCard id={id} a={so} b={da} x={215} y={1010} w={580} h={420} z={0.60} up={170} r="8px" edge="20px #fbf8ee" rot={2} /></Fit></On>
      <On a={da} b={tu}><Take id={id} shot={s} /><Vig /></On>
      <On a={tu} b={fu}>
        <AbsoluteFill style={{ overflow: "hidden", background: "#120d06" }}><Img src={g3("bruegel.webp")} style={{ position: "absolute", height: 2250, left: mix(-120, -1750, io(t, tu, fu - tu)), top: -250, transform: `scale(${1.04 + 0.05 * b2})`, transformOrigin: `${mix(20, 70, lin(t, tu, fu))}% 45%`, maxWidth: "none" }} /></AbsoluteFill>
        <Vig o={0.55} /><Meme y={262} size={112}>{"My ££££\nlecture today:"}</Meme><Meme y={910} size={150} a={w("strangers")}>strangers</Meme><Meme y={1070} size={150} a={w("dance")}>dancing</Meme>
        <Box x={60} y={570} s={{ display: "flex", gap: 18, alignItems: "center", font: `800 46px ${SANS}`, color: "#fff" }}><span style={{ background: C.red, borderRadius: 14, padding: "6px 20px 12px" }}>LIVE</span><span style={{ background: "rgba(0,0,0,.6)", borderRadius: 14, padding: "6px 20px 12px" }}>since 1566</span></Box>
      </On>
      <On a={fu} b={fr}><Take id={id} shot={s} /></On>
      <Still src="cat-scream-v.webp" a={fr} b={D} from={[1.2, 0, -2]} to={[1.75, 4, 4]}><AbsoluteFill style={{ background: "#ff2a1a", mixBlendMode: "multiply", opacity: 0.35 }} /><Meme y={270} size={170} a={fr}>FURIOUS</Meme></Still>
      <On a={D} b={fut}><AbsoluteFill style={{ background: `${dots}, radial-gradient(80% 50% at 50% 30%, #1b8a5c, ${G} 70%)` }} /><Fit k={K} y={Y}>
        <On a={D} b={un}><Tilt x={278} y={204 + 600 * (1 - ease(t, D, 0.32))} w={500} ry={0} rx={4}><PickApps w={500} a={D + 0.35} step={0.15} /></Tilt><Bars a={cg} h={740} /><On a={cg + 0.45}><Box x={420} y={330} s={{ transform: `scale(${pop(t, cg + 0.45, 0.2)})`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.5))" }}><Padlock s={230} c={C.red} hole="#fff" p={ease(t, cg + 0.55, 0.14)} /></Box></On></On>
        <On a={un} b={fut}><Tilt x={300} y={208} w={440} ry={mix(-18, -5, ease(t, un, 0.6))} rx={3} s={0.85 + 0.15 * pop(t, un, 0.25)}><Shell w={440}><TimerScreen w={416} left={Math.round(mix(7200, 0, io(t, un + 0.25, 0.95)))} bar={false} /></Shell></Tilt></On>
        <PopCard id={id} a={D} b={fut} x={215} y={1040} w={580} h={400} z={0.56} up={170} r="8px" edge="20px #fbf8ee" rot={-2} /></Fit></On>
      <On a={fut} b={end}><Take id={id} shot={s} /><Vig o={0.4} />
        <On a={w("show")} b={ct}><Box x={-10} y={264} w={1100} s={{ textAlign: "center", font: `400 176px/1 ${BLK}`, letterSpacing: -11, color: "#f5d13d", WebkitTextStroke: "14px #14110c", paintOrder: "stroke fill", transform: `scale(${mix(1.4, 1, ease(t, w("show"), 0.14))})` }}>SHOW UP</Box></On>
        <On a={fut + 0.1} b={ct}><Box x={120} y={1010} w={840} h={112} s={{ background: PAPER, boxShadow: "0 24px 60px rgba(0,0,0,.45)", transform: `rotate(-1.5deg) scale(${pop(t, fut + 0.1, 0.24)})`, font: `700 56px ${MONO}`, letterSpacing: -3, color: "#1b1a17", display: "flex", justifyContent: "space-evenly", alignItems: "center" }}><span style={{ display: "flex", alignItems: "center" }}>paid{box(t >= w("paying", 2))}</span><span style={{ display: "flex", alignItems: "center" }}>present{box(t >= w("show"))}</span></Box></On>
        <LogoIn a={ct} b={end} x={540} y={262} s={280} /></On>
      <Captions3 id={id} kind="dymo" y={(q) => (q >= fut && q < ct ? 1192 : CAP)} hide={[[th, da], [tu, fut]]} />
      <Fit k={K} y={Y}><Captions3 id={id} kind="dymo" y={() => 1470} hide={[[0, so], [da, D], [fut, end]]} /></Fit>
      <AiLabel b={end} />
      <Flash at={[th, tu, D, fut]} o={0.6} />
      <EndAd a={end} bg={`${dots}, radial-gradient(80% 50% at 50% 30%, #1b8a5c, ${G} 70%)`} glow="rgba(0,0,0,.4)" font={`400 104px ${BLK}`} />
    </AbsoluteFill>
  );
};
export const ADS24: Record<string, [React.FC, number]> = { "155": [Ad155, durationOf("155")], "162": [Ad162, duration3("162")] };
