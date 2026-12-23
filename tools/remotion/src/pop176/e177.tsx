// video-177 « The deck »: he presents, the slide behind his head changes with every idea; real app screens as slides.
import React from "react";
import { AbsoluteFill, App, AppIcon, BRI, Badge, Box, C, Caps, End, FeedLock, Icon, Img, Man, Padlock, Panel, PickScreen, SANS, SERIF, Shell, SiteScreen, TL, ease, g1, io, lin, mix, pop, px, say, seg, swipes, useT } from "./kit";
const id = "177", S = (n: string) => seg(id, n)[0], W = (w: string, k = 0) => say(id, w, k), MK = "Marker, cursive", H = 970;
const Title: React.FC<{ y?: number; size?: number; c?: string; children: React.ReactNode }> = ({ y = 216, size = 92, c = C.ink, children }) => <Box x={64} y={y} w={960} s={{ font: `700 ${size}px/1.02 ${SERIF}`, letterSpacing: -2.6, color: c }}>{children}</Box>;
/** photo print with a hand-written line */
const Print: React.FC<{ src: string; a: number; x: number; y: number; w: number; h: number; r: number; note?: string; pos?: string; size?: number; z?: number }> = ({ src, a, x, y, w, h, r, note, pos = "50% 50%", size = 62, z = 1 }) => { const t = useT(), p = ease(t, a, 0.36); if (t < a) return null; return <Box x={x} y={y + (1 - p) * 70} w={w} s={{ transform: `rotate(${r * (0.4 + 0.6 * p)}deg) scale(${mix(0.9, 1, p)})`, opacity: Math.min(1, p * 2), background: "#fffefb", padding: 20, boxSizing: "border-box", boxShadow: "0 22px 54px rgba(60,35,12,.3)", zIndex: z }}><div style={{ width: "100%", height: h, overflow: "hidden" }}><Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${1.03 + 0.02 * (t - a)})` }} /></div>{note && <div style={{ font: `400 ${size}px/1.15 ${MK}`, color: C.ink, textAlign: "center", padding: "14px 0 4px", whiteSpace: "nowrap" }}>{note}</div>}</Box>; };

const Name: React.FC = () => { const t = useT(), a = W("popcorn") - 0.08, b = W("brain", 0) - 0.05, f = io(t, a - 0.06, 0.4); return <>
  <Title size={104}>What doomscrolling<br />does to your brain:</Title>
  <Box x={64} y={702} w={500} h={7} s={{ background: C.ink, opacity: 1 - lin(t, a, a + 0.16) }} />
  {t < a && <Box x={68} y={560} w={7} h={118} s={{ background: C.red, opacity: (t * 1.6) % 1 < 0.62 ? 1 : 0 }} />}
  <Box x={56} y={486} s={{ display: "flex", font: `800 136px/1 ${BRI}`, letterSpacing: -6, color: C.red }}>{"popcorn".split("").map((c, i) => { const q = a + i * 0.045, p = pop(t, q, 0.28); return <span key={i} style={{ opacity: t >= q ? 1 : 0, display: "inline-block", transform: `translateY(${-Math.sin(Math.PI * lin(t, q, q + 0.38)) * (i % 2 ? 34 : 56)}px) rotate(${(1 - p) * (i % 2 ? 24 : -24)}deg) scale(${mix(0.5, 1, p)})` }}>{c}</span>; })}</Box>
  <Box x={56} y={718} s={{ font: `800 136px/1 ${BRI}`, letterSpacing: -6, color: C.red, opacity: lin(t, b, b + 0.08), transform: `translateY(${(1 - ease(t, b, 0.2)) * 24}px)` }}>brain</Box>
  <Box x={606} y={470} w={410} h={456} s={{ perspective: 1400 }}><div style={{ width: 410, height: 456, borderRadius: 30, overflow: "hidden", transform: `rotate(3deg) rotateY(${(f < 0.5 ? f : f - 1) * 180}deg)`, boxShadow: "0 24px 56px rgba(60,35,12,.3)", background: C.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>{f < 0.5 ? <span style={{ font: `700 260px/1 ${SERIF}`, color: "#f5f0e8" }}>?</span> : <Img src={px("r-popbrain.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</div></Box>
</>; };

const SPIKES = (() => { let d = "M0 330", x = 0; const h = [250, 90, 300, 40, 270, 120, 320, 20, 290, 70, 310, 50, 300, 110, 330, 30]; h.forEach((v, i) => { x = 18 + i * 34; d += ` L${x} ${i % 2 ? 330 - v * 0.12 : 330 - v}`; }); return d + ` L${x + 24} 330`; })();
const Chart: React.FC = () => { const t = useT(), a = W("brain", 1) - 0.1, r = W("real") - 0.1, p = lin(t, a, W("scrolling", 0) + 0.45), q = lin(t, r, W("boring") + 0.4); return <>
  <Title>How it feels in there</Title>
  <svg width={960} height={420} viewBox="0 0 960 420" style={{ position: "absolute", left: 60, top: 430, overflow: "visible" }}><path d="M0 372H956" stroke="#cfc6b6" strokeWidth={5} /><path d={SPIKES} fill="none" stroke={C.red} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /><path d="M552 330 C600 330 640 322 700 326 S820 332 948 328" fill="none" stroke={C.ink} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} opacity={q > 0 ? 1 : 0} /></svg>
  {t >= a && <Box x={66} y={322} s={{ font: `800 60px/1 ${SANS}`, letterSpacing: -2, color: C.red, opacity: ease(t, a, 0.2) }}>scrolling</Box>}
  {t >= r && <><Box x={640} y={416} w={250} h={250} s={{ borderRadius: "50%", overflow: "hidden", border: "10px solid #fffefb", boxShadow: "0 16px 40px rgba(60,35,12,.28)", transform: `scale(${pop(t, r, 0.34)}) rotate(${Math.sin(t * 1.4) * 5}deg)` }}><Img src={px("sloth-v.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", transformOrigin: "24% 34%", transform: "scale(1.9)" }} /></Box><Box x={636} y={322} s={{ font: `800 60px/1 ${SANS}`, letterSpacing: -2, color: C.ink, opacity: ease(t, r, 0.2) }}>real life</Box></>}
  <Box x={66} y={826} s={{ font: `600 34px ${SANS}`, color: "#9a8f7f" }}>a drawing, not data</Box>
</>; };

const LINE = "It was the best of times, it was the worst of times,", REST = ["it was the age of wisdom, it was the age of", "foolishness, it was the epoch of belief, it", "was the epoch of incredulity, it was the"];
const Page: React.FC = () => { const t = useT(), at = [W("read") - 0.06, W("pages") + 0.2, W("book") + 0.12], i = at.filter((q) => t >= q).length - 1, p = i < 0 ? 0 : lin(t, at[i], at[i] + 0.42) * 0.62, words = LINE.split(" "); return <>
  <Box x={64} y={226} w={952} h={760} s={{ background: "#fffdf7", boxShadow: "0 22px 60px rgba(60,35,12,.24)", transform: "rotate(-1.2deg)", padding: "44px 60px", boxSizing: "border-box" }}>
    <div style={{ font: `700 46px ${SERIF}`, color: C.ink, textAlign: "center", letterSpacing: 1, marginBottom: 24 }}>Chapter 1</div>
    <div style={{ font: `500 62px/1.38 ${SERIF}`, color: "#2a231c", letterSpacing: -0.6 }}>{words.map((w, k) => <span key={k} style={{ background: k / words.length < p ? "#ffd9d2" : "transparent", color: k / words.length < p ? C.red : "#2a231c" }}>{w} </span>)}<span style={{ opacity: 0.45 }}>{REST.join(" ")}</span></div></Box>
  {i >= 0 && <Box x={690} y={188} s={{ font: `400 60px/1 ${MK}`, color: "#fff", background: C.red, padding: "18px 30px 22px", transform: `rotate(5deg) scale(${mix(1.3, 1, ease(t, at[i], 0.2))})`, boxShadow: "0 14px 34px rgba(120,10,10,.35)" }}>attempt {i + 1}</Box>}
</>; };

const BARS: [string, number][] = [["8 am", 400], ["noon", 330], ["4 pm", 235], ["8 pm", 130], ["11 pm", 46], ["1 am", 8]];
const Will: React.FC = () => { const t = useT(), a = W("willpower") - 0.1; return <>
  <Title>Willpower, by time of day</Title>
  {BARS.map(([l, h], i) => { const q = a + i * 0.24, p = ease(t, q, 0.4), x = 70 + i * 160; return <React.Fragment key={l}><Box x={x} y={772 - h * p} w={118} h={h * p} s={{ background: i > 3 ? C.red : C.ink, borderRadius: "14px 14px 0 0" }} /><Box x={x - 20} y={782} w={158} s={{ textAlign: "center", font: `700 40px ${SANS}`, letterSpacing: -1, color: i > 3 ? C.red : "#6f6759", opacity: i === 2 || i === 3 ? 1 : 1 }}>{l}</Box></React.Fragment>; })}
  {t >= W("not") - 0.06 && <Box x={560} y={420} s={{ font: `400 74px/1.05 ${MK}`, color: C.red, transform: `rotate(-6deg) scale(${mix(1.4, 1, ease(t, W("not") - 0.06, 0.2))})`, textAlign: "center" }}>exactly when<br />you scroll</Box>}
</>; };

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const Delete: React.FC = () => { const t = useT(), a = W("deleting"), d = W("download") - 0.04, at = [a + 0.1, d - 0.14, d + 0.08, d + 0.26, d + 0.42]; return <>
  <Title>The “I deleted it” week</Title>
  {DAYS.map((n, i) => { const on = t >= at[i], p = pop(t, at[i], 0.28), gone = i % 2 === 0, x = 60 + i * 194; return <Box key={n} x={x} y={436} w={184} s={{ textAlign: "center" }}><div style={{ font: `800 48px ${SANS}`, letterSpacing: -1.5, color: on ? C.ink : "#b9ae9d", marginBottom: 22 }}>{n}</div><div style={{ position: "relative", width: 164, height: 164, margin: "0 auto" }}><div style={{ position: "absolute", inset: 0, borderRadius: 40, border: "7px dashed #c3b8a6", boxSizing: "border-box" }} />{(i === 0 || (on && !gone)) && <div style={{ position: "absolute", inset: 0, transform: `scale(${i === 0 ? 1 - ease(t, at[0] + 0.3, 0.24) : p})` }}><AppIcon n="tiktok" s={164} /></div>}</div><div style={{ font: `400 38px/1 ${MK}`, marginTop: 26, color: gone ? C.ink : C.red, opacity: on ? 1 : 0, transform: `rotate(-5deg) scale(${mix(1.3, 1, ease(t, at[i], 0.2))})` }}>{gone ? "deleted" : "back."}</div></Box>; })}
</>; };

const Reveal: React.FC = () => { const t = useT(), a = S("why"), k = W("welockin") - 0.1, p = pop(t, a + 0.1, 0.4); return <AbsoluteFill style={{ background: C.red }}><Box x={375} y={216} s={{ transform: `scale(${p})` }}><Icon s={330} /></Box><Box x={0} y={584} w={1080} s={{ textAlign: "center", font: `900 178px/1 ${SANS}`, letterSpacing: -9, color: "#fff", opacity: ease(t, k, 0.16), transform: `scale(${mix(1.2, 1, ease(t, k, 0.24))})` }}>WeLockIn</Box><Box x={0} y={776} w={1080} s={{ textAlign: "center", font: `600 50px ${SANS}`, letterSpacing: -1, color: "rgba(255,255,255,.86)", opacity: ease(t, k + 0.16, 0.24) }}>by students, for students</Box></AbsoluteFill>; };
const Setup: React.FC = () => { const t = useT(), p = io(t, W("select") - 0.1, 0.46), a = S("timer"); return <><Box x={mix(196, -760, p)} y={204} s={{ borderRadius: 40, overflow: "hidden", boxShadow: "0 26px 70px rgba(60,35,12,.3)" }}><Panel w={688} set={W("timer") - 0.18} on={W("timer") + 0.36} go={999} /></Box><Box x={mix(1130, 290, p)} y={204} s={{ transform: `rotate(${(1 - p) * 6}deg)` }}><Shell w={500} bg="#fcfbfa"><PickScreen w={472} tap={W("app", 2) - 0.12} /></Shell></Box>{void a}</>; };
const Both: React.FC = () => { const t = useT(), a = S("laptop"), p = W("phone", 1), l = W("laptop"); return <>
  <Title size={84}>Block it once.<br /><span style={{ color: t >= l ? C.red : C.ink }}>Locked everywhere.</span></Title>
  <Box x={322} y={440} w={680} h={446} s={{ background: "#17130f", borderRadius: 26, padding: 14, boxSizing: "border-box", boxShadow: "0 26px 60px rgba(60,35,12,.3)" }}><div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 14 }}><SiteScreen w={652} h={418} lock={l} p={swipes(t, [a + 0.6, W("also") + 0.1])} /></div></Box><Box x={262} y={884} w={800} h={24} s={{ background: "linear-gradient(#d8d2c6,#a49c8e)", borderRadius: "4px 4px 26px 26px" }} />
  <Box x={66} y={440}><Shell w={230}><div style={{ position: "absolute", inset: 0 }}><FeedLock w={217} h={473} p={swipes(t, [a + 0.25])} lock={p} start={5} /></div></Shell></Box>
</>; };
const Nope: React.FC = () => { const t = useT(), lk = W("won"), v = S("let"); return <>
  <Box x={560} y={206}><Shell w={430}><FeedLock w={406} h={885} p={swipes(t, [W("try") + 0.02]) + 0.3 * Math.sin(Math.PI * lin(t, v + 0.02, lk + 0.1))} lock={lk} start={0} left="1:42 left." /></Shell></Box>
  {t < lk ? <Box x={64} y={300} w={480} s={{ font: `700 96px/1.02 ${SERIF}`, letterSpacing: -2.6, color: C.ink, opacity: ease(t, S("scroll") + 0.2, 0.3) }}>“Just one<br />video.”</Box> : null}
  <Print src={px("bars.webp")} a={lk + 0.04} x={40} y={232} w={500} h={430} r={-4} note="my apps rn" pos="50% 40%" /></>; };
const ALL: App[] = ["tiktok", "instagram", "youtube", "snapchat", "reddit", "x", "netflix", "discord", "twitch", "spotify", "whatsapp", "facebook"];
const Keep: React.FC = () => { const t = useT(), a = S("keep"); return <><Title>Every app stays.</Title>{ALL.map((n, i) => <Box key={n} x={70 + (i % 6) * 158} y={390 + Math.floor(i / 6) * 176} s={{ transform: `scale(${pop(t, a + 0.16 + i * 0.045, 0.28)})` }}><AppIcon n={n} s={138} /></Box>)}</>; };
const Quit: React.FC = () => { const t = useT(), a = W("quit"); return <AbsoluteFill style={{ background: "#f5f0e8", overflow: "hidden" }}><Box x={220} y={326} w={640} h={560} s={{ borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 60px rgba(60,35,12,.3)" }}><Img src={px("r-fez.jpg")} style={{ position: "absolute", width: 640, left: 0, top: -30, transform: `scale(${1.02 + 0.06 * (t - a)})` }} /></Box><Box x={0} y={212} w={1080} s={{ textAlign: "center", font: `700 96px/1 ${SERIF}`, letterSpacing: -2.6, color: C.ink }}>The rot goes.</Box></AbsoluteFill>; };
const Get: React.FC = () => { const t = useT(), a = S("cta"); return <><Box x={84} y={246} s={{ transform: `scale(${pop(t, a + 0.1, 0.34)})` }}><Icon s={360} /></Box><Box x={484} y={252} s={{ font: `900 116px/1 ${SANS}`, letterSpacing: -6, color: C.ink }}>WeLockIn</Box><Box x={488} y={378} s={{ font: `600 46px/1.25 ${SANS}`, letterSpacing: -1, color: C.grey }}>Free to download<br />iPhone, Mac & Windows</Box><Badge a={W("app", 4) - 0.1} x={743} y={512} w={510} /></>; };

type Sl = [number, React.FC];
export const E177: React.FC = () => {
  const t = useT(), end = TL[id].end, D = 0.44;
  const SL: Sl[] = [[-1, Name], [S("used"), Chart], [S("swipe"), () => <Print src={px("pug-fur.webp")} a={S("swipe") - 0.5} x={150} y={206} w={780} h={478} r={-2} note="you, 2:47 am" pos="60% 50%" size={76} />], [S("focus"), () => <><Print src={px("desk-dog.webp")} a={S("focus") - 0.5} x={150} y={206} w={780} h={478} r={1.6} note="“studying”" pos="50% 40%" size={76} /></>], [S("read"), Page], [S("will"), Will], [S("delete"), Delete], [S("why"), Reveal], [S("timer"), Setup], [S("laptop"), Both], [S("scroll"), Nope], [S("keep"), Keep], [S("quit"), Quit], [S("cta"), Get]];
  const red = (() => { const a = S("why"), b = S("timer"); return io(t, a - 0.1, D) * (1 - io(t, b - 0.1, D)); })();
  return (
    <AbsoluteFill style={{ background: "#f5f0e8" }}>
      <Box x={0} y={0} w={1080} h={H} s={{ overflow: "hidden", background: "#f5f0e8" }}>
        {SL.map(([a, Sc], i) => { const nx = i + 1 < SL.length ? SL[i + 1][0] : 999, p = i ? io(t, a - 0.1, D) : 1, q = io(t, nx - 0.1, D); if (p <= 0 || q >= 1) return null; return <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: H, overflow: "hidden", background: "#f5f0e8", transform: `translateX(${(1 - p) * 1080 - q * 1080}px)` }}><Sc /></div>; })}
      </Box>
      <div style={{ position: "absolute", left: 0, top: H, width: 1080, height: 1920 - H, overflow: "hidden", boxShadow: "0 -10px 40px rgba(40,20,5,.28)" }}><div style={{ position: "absolute", left: 0, top: -H, width: 1080, height: 1920 }}><Man id={id} z={1.3} x={500} y={838} full={false} /></div><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,3,0) 45%, rgba(10,6,3,.5) 100%)" }} /></div>
      <Box x={0} y={H - 5} w={1080} h={5} s={{ background: C.red, opacity: 1 - red }} />
      <Man id={id} z={1.3} x={500} y={838} full={false} cut />
      <Caps id={id} look="label" y={() => 1452} brk={["timer", "store", "welockin"]} />
      <End a={end} bg="radial-gradient(90% 60% at 50% 34%, #7d1212 0%, #3a0a0a 60%, #1c0606 100%)" glow="rgba(255,90,70,.28)" />
    </AbsoluteFill>
  );
};
void Padlock; void g1;
