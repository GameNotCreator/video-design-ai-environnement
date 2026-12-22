// video-160 rival · video-161 toxic relationship · video-162 tuition · video-163 parents
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { BAR, BIG, BLK, Badge3, Box, C, Captions3, Check, End3, Flash, HardLock, INS, LockedScreen, LogoIn, Low, MONO, PopCard, jolt, Meme, Notif3, On, Padlock, PickApps, SANS, SERIF, Shell, Shot, Still, T3, Take, Tilt, TimerScreen, Deep, Vig, beat, cam, ease, fmt, g3, headOf, io, lin, mix, pop, say, seg, shake, useT } from "./kit3";
import { Sprite } from "../ugc/kit";

const AMB = "#ffc24b", ICE = "#7fb8ff";
type Sh = Record<string, Shot & { push?: number }>;

// ════════ 160 — you / them: split lane, two clocks
const Clock: React.FC<{ x: number; y: number; w: number; label: string; val: string; c: string; hot?: boolean }> = ({ x, y, w, label, val, c, hot }) => (
  <Box x={x} y={y} w={w} s={{ background: "#0f0c09", border: `5px solid ${hot ? c : "#3b342c"}`, borderRadius: 20, textAlign: "center", padding: "10px 0 18px", boxSizing: "border-box", boxShadow: "0 18px 44px rgba(0,0,0,.55)" }}><div style={{ font: `700 54px ${BAR}`, letterSpacing: 6, color: c }}>{label}</div><div style={{ font: `700 ${val.length > 7 ? 88 : 104}px/1.1 ${BAR}`, whiteSpace: "nowrap", color: "#fff", fontVariantNumeric: "tabular-nums" }}>{val}</div></Box>
);
export const E160: React.FC = () => {
  const t = useT(), id = "160", w = (x: string, k = 0) => say(id, x, k), D = 11.97, bp = beat(t, D, 140.3, 2);
  const sh: Sh = { right: { z: 1.24, ty: 2000, push: 0.02 }, tiktok: { z: 1.3 }, deep: { z: 1.12 }, diff: { z: 1.16, push: 0.05 }, win: { z: 1.06, push: 0.03 }, cta: { z: 1.0 } };
  const s = cam(id, t, sh), [s0, s1] = seg(id, "same"), wt = w("watching"), th = w("third"), bt = w("between"), lk = seg(id, "lock")[0], hw = w("weLockin".toLowerCase()), br = seg(id, "break")[0], wn = seg(id, "win")[0], ct = seg(id, "cta")[0], end = T3[id].end;
  const st = [w("same", 1), w("same", 2), w("same", 3)], si = st.filter((q) => t >= q - 0.02).length - 1, [hx, , hy] = headOf(id, "same");
  const n = Math.min(14, 1 + Math.floor(lin(t, wt, wt + 0.95) * 13.2)), sk = shake(t, D, 0.8);
  return (
    <AbsoluteFill style={{ background: "#0b0907", transform: jolt(sk) }}>
      <On a={0} b={s0}><Deep id={id} o={0.55} shot={s}>
        <Box x={40} y={206} w={920} s={{ textAlign: "center", font: `400 146px ${BIG}`, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "14px #0d0b09", paintOrder: "stroke fill" }}>SOMEONE WANTS</Box>
        <Box x={52} y={404} s={{ font: `400 176px ${BIG}`, lineHeight: 1.1, color: AMB, textShadow: "0 10px 40px rgba(0,0,0,.6)" }}>YOUR</Box>
        <Box x={700} y={404} s={{ font: `400 176px ${BIG}`, lineHeight: 1.1, color: AMB, textShadow: "0 10px 40px rgba(0,0,0,.6)" }}>SPOT</Box>
      </Deep></On>

      <On a={s0} b={s1}>
        <Box w={540} h={1920} s={{ overflow: "hidden" }}><Take id={id} shot={{ z: 1.1 + 0.05 * si, cx: hx, cy: hy, tx: 270, ty: Math.min(800, hy * 1.1), free: true }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,40,.10), rgba(60,25,0,.45))" }} /></Box>
        <Box x={540} w={540} h={1920} s={{ overflow: "hidden", isolation: "isolate" }}><Take id={id} shot={{ z: 1.1 + 0.05 * si, cx: hx, cy: hy, tx: 270, ty: Math.min(800, hy * 1.1), flip: true, free: true }} style={{ filter: "grayscale(1) contrast(1.15) brightness(1.05)" }} /><AbsoluteFill style={{ background: "#86b0f5", mixBlendMode: "multiply" }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(40,90,255,.10), rgba(0,8,40,.55))" }} /></Box>
        <Box x={534} w={12} h={1920} s={{ background: "#fff", boxShadow: "0 0 30px rgba(255,255,255,.8)" }} />
        <Box x={60} y={230} w={440} s={{ font: `400 150px ${BIG}`, lineHeight: 1.1, color: AMB, WebkitTextStroke: "14px #0d0b09", paintOrder: "stroke fill", textAlign: "center" }}>YOU</Box><Box x={570} y={230} w={400} s={{ font: `400 150px ${BIG}`, lineHeight: 1.1, color: ICE, WebkitTextStroke: "14px #0d0b09", paintOrder: "stroke fill", textAlign: "center" }}>THEM</Box>
        {st.map((a, i) => t >= a - 0.02 ? <Box key={i} x={-40} y={1040 + i * 158} w={1160} s={{ height: 140, background: i === si ? "#fff" : "#17130f", transform: `rotate(${[-2.4, 1.6, -1.2][i]}deg) scaleX(${ease(t, a - 0.02, 0.14)})`, boxShadow: "0 14px 34px rgba(0,0,0,.5)", textAlign: "center", font: `400 118px/134px ${BIG}`, color: i === si ? "#0d0b09" : "#fff" }}>{["SAME EXAM", "SAME GRADE", "SAME FUTURE"][i]}</Box> : null)}
      </On>

      <On a={s1} b={wt}><Take id={id} shot={s} /><Vig /></On>
      <Still src="turtle-v.webp" a={wt} b={seg(id, "tiktok")[1]} from={[1.12, 5, 1]} to={[1.3, 8, 4]}><Meme y={226} size={176}>You</Meme><Meme y={438} size={112} a={w("14th")}>{"on your 14th\nTikTok break"}</Meme><Box x={300} y={1290} s={{ background: C.red, color: "#fff", font: `700 124px/1.15 ${BAR}`, padding: "4px 40px 16px", borderRadius: 24, whiteSpace: "nowrap", transform: `rotate(-4deg) scale(${1 + 0.12 * (1 - (((t - wt) * 14) % 1)) * (n < 14 ? 1 : 0)})` }}>BREAK #{n}</Box></Still>
      <On a={seg(id, "deep")[0]} b={th}><Take id={id} shot={s} /><Vig /></On>
      <Still src="cat-stare-v.webp" a={th} b={seg(id, "deep")[1]} from={[1.0, 0, 0]} to={[1.24, 0, 4]}><Meme y={226} size={176}>Them</Meme><Box x={120} y={1120} w={780} s={{ textAlign: "center", font: `700 250px/1 ${BAR}`, color: AMB, fontVariantNumeric: "tabular-nums", textShadow: "0 0 60px rgba(255,170,40,.7), 0 6px 20px #000" }}>{fmt(10798 + Math.min(2, Math.max(0, t - w("hour")) * 2.4))}</Box><Meme y={1362} size={92} a={w("deep")}>of deep work</Meme></Still>

      <On a={seg(id, "diff")[0]} b={bt}><Take id={id} shot={s} /><Vig o={0.6} /><Clock x={60} y={228} w={420} label="YOU" val="14 BREAKS" c={AMB} /><Clock x={510} y={228} w={420} label="THEM" val="3:00:00" c={ICE} hot /></On>
      <Still src="boilly-v.webp" a={bt} b={D} from={[1.02, 0, 0]} to={[1.14, -2, 2]}><Meme y={226} size={150}>Them</Meme><Meme y={1250} size={120} a={bt + 0.12}>on results day</Meme></Still>

      <On a={D} b={br}>
        <AbsoluteFill style={{ background: `radial-gradient(70% 45% at 50% 32%, #6b4312 0%, #1c1209 60%, #0b0805 100%)` }} />
        <Box x={-60} y={330 + 14 * bp} w={1200} s={{ textAlign: "center", font: `400 420px/1 ${BIG}`, color: AMB, opacity: 0.16, letterSpacing: 6 }}>LOCK</Box>
        <On a={D} b={hw}><Tilt x={270 + 500 * (1 - ease(t, D, 0.3))} y={214} w={490} ry={mix(-24, -8, lin(t, D, hw))} rx={5} rz={2}><PickApps w={490} a={D + 0.2} step={0.14} /></Tilt></On>
        <On a={hw} b={br}><Tilt x={225} y={214} w={560} ry={mix(16, 4, ease(t, hw, 0.5))} rx={4} s={0.86 + 0.14 * pop(t, hw, 0.25)}><HardLock w={560} on={hw + 0.2} go={hw + 0.5} /></Tilt></On>
        <PopCard id={id} a={D} b={br} x={205} y={990} w={600} h={430} z={0.62} up={150} r="12px" edge={`9px ${AMB}`} rot={-1.5} />
      </On>
      <On a={br} b={wn}>
        <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 32%, #6b4312 0%, #1c1209 60%, #0b0805 100%)" }} />
        <Tilt x={44} y={216} w={400} ry={14} rx={3} rz={-3} s={0.9 + 0.1 * pop(t, br, 0.25)}><Shell w={400}><LockedScreen w={378} p={ease(t, br + 0.05, 0.25)} /></Shell></Tilt>
        <Box x={480} y={280} w={470} s={{ textAlign: "center" }}><div style={{ font: `700 76px ${BAR}`, letterSpacing: 5, color: "#fff" }}>BREAKS TODAY</div><div style={{ font: `700 400px/0.9 ${BAR}`, color: t < w("never") ? "#fff" : AMB, transform: `scale(${1 + 0.18 * (1 - lin(t, w("never"), w("never") + 0.16)) * (t >= w("never") ? 1 : 0)})` }}>{t < w("never") ? 14 : 0}</div></Box>
        <PopCard id={id} a={br} b={wn} x={205} y={990} w={600} h={430} z={0.56} up={150} r="12px" edge={`9px ${AMB}`} rot={-1.5} still />
      </On>

      <On a={wn} b={end}><Take id={id} shot={{ ...s, z: s.z! * (1 + 0.012 * bp) }} /><Vig o={0.62} c="24,12,2" /><On a={w("win")} b={ct}><Box x={760} y={1000} s={{ transform: `scale(${pop(t, w("win"), 0.22)}) rotate(8deg)` }}><Sprite n="e-trophy" size={230} t0={w("win")} /></Box></On><Badge3 a={ct + 0.1} b={end} y={1070} w={620} /></On>

      <Captions3 id={id} kind="duel" y={(q) => (q < s0 ? 1290 : q >= D && q < wn ? 1462 : q >= ct ? 1380 : 1330)} hide={[[s0, s1], [wt, seg(id, "tiktok")[1]], [th, seg(id, "deep")[1]], [bt + 0.1, D]]} accent={AMB} />
      <Flash at={[D, th, wt]} c="#ffdf9e" o={0.42} />
      <End3 a={end} bg="linear-gradient(90deg,#1b1208 0 50%,#0a1222 50% 100%)" font={`400 128px ${BIG}`} glow="rgba(255,170,40,.45)" ring><Box x={536} w={8} h={1920} s={{ background: "linear-gradient(180deg,#fff0,#fff 20%,#fff 24%,#fff0 26%)" }} /><Box x={40} y={236} w={460} s={{ textAlign: "center", font: `400 104px ${BIG}`, color: AMB }}>YOU</Box><Box x={580} y={236} w={460} s={{ textAlign: "center", font: `400 104px ${BIG}`, color: ICE, opacity: 0.55 }}>THEM</Box></End3>
    </AbsoluteFill>
  );
};

// ════════ 161 — a breakup by text
const RED = "#d3202c", CREAM = "#fff3e6";
const FlagI: React.FC<{ s: number; t: number }> = ({ s, t }) => { const k = Math.sin(t * 7) * 5; return <svg width={s} height={s * 1.15} viewBox="0 0 100 115" style={{ filter: "drop-shadow(0 8px 14px rgba(40,0,5,.45))" }}><rect x="12" y="4" width="9" height="108" rx="4" fill="#fff3e6" /><path d={`M21 10 C45 ${2 + k} 60 ${22 - k} 92 ${10 + k} L88 58 C62 ${70 - k} 46 ${50 + k} 21 60 Z`} fill={RED} stroke="#fff3e6" strokeWidth="3" /></svg>; };
const Bub: React.FC<{ a: number; b?: number; x?: number; y: number; me?: boolean; children: React.ReactNode; size?: number; head?: boolean }> = ({ a, b = 999, x = 60, y, me, children, size = 60, head }) => { const t = useT(); if (t < a || t >= b) return null; const p = pop(t, a, 0.22); return (
  <Box y={y} s={{ ...(me ? { left: undefined, right: 1080 - 940 } : { left: x }), maxWidth: 800, transformOrigin: me ? "100% 100%" : "0 100%", transform: `scale(${p})` }}>{head && <div style={{ font: `700 38px ${SANS}`, color: CREAM, margin: "0 0 8px 24px", textShadow: "0 2px 10px rgba(0,0,0,.7)" }}>My phone</div>}<div style={{ display: "inline-block", font: `600 ${size}px ${SANS}`, letterSpacing: -1.2, lineHeight: 1.12, padding: "20px 36px 26px", borderRadius: me ? "48px 48px 14px 48px" : "48px 48px 48px 14px", background: me ? C.red : "#f1ece6", color: me ? "#fff" : C.ink, boxShadow: "0 16px 40px rgba(30,0,8,.4)", whiteSpace: "pre-line" }}>{children}</div></Box>); };
const PolHalf: React.FC<{ side: 0 | 1; p: number; children: React.ReactNode }> = ({ side, p, children }) => { const z = [0, 6, -5, 7, -6, 5, -4, 6, 0].map((d, i) => [50 + d, i * 12.5]), pts = side ? [...z.map(([x, y]) => `${x}% ${y}%`), "100% 100%", "100% 0"] : ["0 0", ...z.map(([x, y]) => `${x}% ${y}%`), "0 100%"]; return <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${pts.join(",")})`, transform: `translate(${(side ? 1 : -1) * p * 900}px, ${p * p * 700}px) rotate(${(side ? 1 : -1) * p * 24}deg)` }}>{children}</div>; };
export const E161: React.FC = () => {
  const t = useT(), id = "161", w = (x: string, k = 0) => say(id, x, k), D = seg(id, "cut")[0], lo = seg(id, "locks")[0], lt = seg(id, "late")[0], be = seg(id, "best")[0], ct = seg(id, "cta")[0], end = T3[id].end;
  const [wk] = seg(id, "wakes"), [lv] = seg(id, "love"), [no] = seg(id, "nothing"), so = seg(id, "so")[0], un = w("until"), bp = beat(t, D, 84, 1);
  const s = cam(id, t, { toxic: { z: 1.0, push: 0.03 }, wakes: { z: 1.14, ty: 1090 }, love: { z: 1.0 }, nothing: { z: 1.2, ty: 1120 }, so: { z: 1.0, ty: 900 }, ex: { z: 1.34, ty: 860, push: 0.06 }, best: { z: 1.04, push: 0.03 }, cta: { z: 1.16, ty: 900 } });
  const flags = [w("toxic"), w("wakes"), w("sleeps"), w("interrupts"), w("nothing")], nf = flags.filter((a) => t >= a).length, cutAt = w("cut"), tp = io(t, cutAt + 0.05, 0.55), frz = Math.round((seg(id, "ex")[1] - 0.25) * 30);
  const pol = <div style={{ width: 760, height: 900, background: "#fffaf2", padding: 34, boxSizing: "border-box", boxShadow: "0 40px 90px rgba(40,0,6,.5)" }}><div style={{ position: "relative", width: 692, height: 690, overflow: "hidden", background: "#e9ddd0" }}><div style={{ position: "absolute", left: -250, top: 0, width: 1080, height: 1920, transform: "scale(.92)", transformOrigin: "0 0" }}><Take id={id} f={frz} shot={{ z: 1.12, cx: headOf(id, "ex")[0], cy: headOf(id, "ex")[2], tx: 430, ty: 360, free: true }} /></div><div style={{ position: "absolute", right: 30, top: 170, transform: "rotate(7deg)" }}><Shell w={245} bg="linear-gradient(170deg,#ff5d73,#a3123a)"><div style={{ position: "absolute", top: 160, width: "100%", textAlign: "center" }}><Sprite n="e-money" size={1} /><svg width="150" height="140" viewBox="0 0 100 92"><path d="M50 88 C-20 40 18 -8 50 22 C82 -8 120 40 50 88Z" fill="#fff" /></svg></div></Shell></div></div><div style={{ font: `italic 400 104px ${INS}`, textAlign: "center", color: C.ink, lineHeight: 1.5 }}>me & my phone</div></div>;
  return (
    <AbsoluteFill style={{ background: "#2b0710" }}>
      <On a={0} b={D}><Deep id={id} o={0.5} c="50,4,16" shot={s} dim={0.28 * io(t, so, 0.6)}>
        <On a={0} b={so}><Box x={40} y={214} w={920} s={{ textAlign: "center", font: `italic 400 158px ${INS}`, letterSpacing: -5, lineHeight: 0.95, color: CREAM, textShadow: "0 6px 34px rgba(50,5,15,.75)" }}>dating my phone</Box>
          <Box x={60} y={392} w={880} s={{ display: "flex", justifyContent: "center", gap: 22 }}>{flags.map((a, i) => <div key={i} style={{ transform: `scale(${t < 0.3 && i === 0 ? 1 : pop(t, i === 0 ? 0 : a, 0.24)})`, transformOrigin: "20% 100%" }}><FlagI s={128} t={t + i * 0.3} /></div>)}</Box></On>
      </Deep>
        <Bub a={w("wakes") + 0.12} b={w("sleeps") - 0.05} y={530} head>{"good morning 07:00\n47 notifications"}</Bub>
        <Bub a={w("sleeps") + 0.12} b={lv} y={530} head>{"just one more video?\n02:13"}</Bub>
        <On a={w("everyone")} b={no}><Box x={594} y={536} s={{ transform: `rotate(6deg) scale(${pop(t, w("everyone"), 0.2)})`, background: "#fffaf2", padding: "20px 20px 14px", boxShadow: "0 26px 60px rgba(30,0,8,.5)" }}><div style={{ width: 310, height: 280, overflow: "hidden" }}><Img src={g3("shih.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%", transform: `scale(${1.05 + 0.1 * lin(t, w("everyone"), no)})` }} /></div><div style={{ font: `italic 400 54px ${INS}`, textAlign: "center", color: C.ink }}>everyone I love</div></Box></On>
        <Bub a={no + 0.08} b={so} y={548} me size={56}>{"I gave you my evenings,\nmy sleep, my grades"}</Bub>
        <Bub a={w("nothing") + 0.06} b={so} y={800} size={84}>k.</Bub>
        <Bub a={w("did")} b={D} y={300} me size={76}>we need to talk</Bub>
        <On a={w("toxic", 1)} b={D}><Box x={60} y={480} s={{ background: "#f1ece6", borderRadius: "48px 48px 48px 14px", padding: "34px 40px", display: "flex", gap: 16, transform: `scale(${pop(t, w("toxic", 1), 0.2)})`, transformOrigin: "0 100%" }}>{[0, 1, 2].map((i) => <i key={i} style={{ width: 28, height: 28, borderRadius: 14, background: "#9b9188", transform: `translateY(${-10 * Math.max(0, Math.sin(t * 9 - i * 0.9))}px)` }} />)}</Box></On>
      </On>
      <On a={D} b={lt}>
        <AbsoluteFill style={{ background: "radial-gradient(80% 55% at 50% 35%, #c51f35 0%, #6e0c1f 70%, #3d0512 100%)" }} />
        <On a={cutAt + 0.38}>
          <On a={0} b={un}><Tilt x={270} y={206 + 700 * (1 - ease(t, cutAt + 0.38, 0.35))} w={500} ry={mix(-14, -2, lin(t, lo, un))} rx={4}><PickApps w={500} a={lo + 0.25} step={0.17} /></Tilt></On>
          <On a={un}><Tilt x={300} y={214} w={440} ry={mix(20, 6, ease(t, un, 0.6))} rx={3} s={0.85 + 0.15 * pop(t, un, 0.25)}><Shell w={440}><TimerScreen w={416} left={7200 - Math.floor((t - un) * 1.0)} bar={false} /></Shell></Tilt></On>
          <Low id={id} a={lo} b={lt} top={870} z={1.12} />
        </On>
        <On a={D} b={lo + 0.45}><Box x={150} y={290} w={760} h={900} s={{ transform: `rotate(${-4 + 2 * bp}deg) scale(${mix(1.25, 1, ease(t, D, 0.16))})` }}><PolHalf side={0} p={tp}>{pol}</PolHalf><PolHalf side={1} p={tp}>{pol}</PolHalf></Box></On>
      </On>
      <On a={lt} b={be}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg,#0a0f24 0%,#1a1230 60%,#2b0a18 100%)" }} />
        <Box y={228} w={1010} s={{ textAlign: "center", font: `600 250px/1 ${SANS}`, letterSpacing: -10, color: "#f4ecff", opacity: 0.95 }}>02:13</Box>
        <Notif3 a={seg(id, "late")[0] + 0.62} y={560} title="My phone" body="u up?" icon={<div style={{ width: 112, height: 112, borderRadius: 30, background: "linear-gradient(170deg,#ff5d73,#a3123a)", display: "grid", placeItems: "center" }}><svg width="64" height="60" viewBox="0 0 100 92"><path d="M50 88 C-20 40 18 -8 50 22 C82 -8 120 40 50 88Z" fill="#fff" /></svg></div>} />
        <On a={lt + 1.02}><Box x={250} y={770} w={510} s={{ textAlign: "center", transform: `scale(${mix(1.7, 1, lin(t, lt + 1.02, lt + 1.12))}) rotate(-5deg)`, font: `900 84px ${SANS}`, letterSpacing: -3, color: "#fff", background: C.red, borderRadius: 26, padding: "12px 0 22px", boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}>blocked</Box></On>
        <Box x={390} y={960} s={{ opacity: 0.9 }}><Padlock s={230} c="#f4ecff" hole="#1a1230" p={ease(t, lt + 1.0, 0.15)} /></Box>
      </On>
      <On a={be} b={end}><Deep id={id} o={0.5} c="50,4,16" shot={{ ...s, z: s.z! * (1 + 0.01 * bp) }}><On a={be} b={ct}><Box x={30} y={222} w={940} s={{ textAlign: "center", font: `italic 400 236px ${INS}`, letterSpacing: -9, lineHeight: 0.86, color: CREAM, textShadow: "0 8px 40px rgba(50,5,15,.8)", opacity: ease(t, be, 0.2), transform: `translateY(${40 * (1 - ease(t, be, 0.3))}px)` }}>best<br />breakup</Box></On></Deep><LogoIn a={ct + 0.05} b={end} y={250} s={260} /><Badge3 a={w("app", 1)} b={end} y={550} w={580} /></On>
      <Captions3 id={id} kind="sms" y={(q) => (q >= lo && q < lt ? 1390 : q >= lt && q < be ? 1340 : 1370)} />
      <Flash at={[D, be]} c="#ffd9d0" o={0.7} />
      <End3 a={end} bg="radial-gradient(80% 55% at 50% 35%, #b41c31 0%, #5f0a1b 75%, #3d0512 100%)" font={`italic 400 178px ${INS}`} sub="rgba(255,243,230,.85)" fg={CREAM} glow="rgba(20,0,6,.55)"><Bub a={end + 0.5} y={226} size={64}>new phone, who dis</Bub></End3>
    </AbsoluteFill>
  );
};

// ════════ 162 — the tuition receipt
const G = "#0f5a3c", PAPER = "#fbf8ee";
const Line: React.FC<{ a: number; l: string; r: string; red?: boolean }> = ({ a, l, r, red }) => { const t = useT(), p = lin(t, a, a + 0.22); return p <= 0 ? null : <div style={{ display: "flex", justifyContent: "space-between", font: `700 56px ${MONO}`, letterSpacing: -3, color: red ? C.red : "#1b1a17", padding: "9px 0", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, borderBottom: "4px dashed #cfc9b8" }}><span>{l}</span><span>{r}</span></div>; };
const Bars: React.FC<{ a: number; h: number }> = ({ a, h }) => { const t = useT(); return <>{[0, 1, 2, 3, 4, 5].map((i) => { const p = ease(t, a + i * 0.07, 0.13); return <div key={i} style={{ position: "absolute", left: 178 + i * 132, top: -h + h * p - 20, width: 34, height: h + 20, borderRadius: 12, background: "linear-gradient(90deg,#3c3a38,#c9c4bb 38%,#7d7871 62%,#262422)", boxShadow: "0 14px 26px rgba(0,0,0,.45)" }} />; })}{[0.16, 0.8].map((q, i) => <div key={i} style={{ position: "absolute", left: 140, top: 210 + h * q * 0.9, width: 800 * ease(t, a + 0.42, 0.14), height: 34, borderRadius: 12, background: "linear-gradient(180deg,#c9c4bb,#5b5752 70%,#262422)" }} />)}</>; };
export const E162: React.FC = () => {
  const t = useT(), id = "162", w = (x: string, k = 0) => say(id, x, k), D = seg(id, "cage")[0], end = T3[id].end, th = seg(id, "thousands")[0], so = seg(id, "some")[0], da = seg(id, "dance")[0], tu = w("tuition"), fu = seg(id, "furious")[0], fr = w("furious"), cg = w("cage"), un = w("until"), fut = seg(id, "future")[0], ct = seg(id, "cta")[0], bp = beat(t, D, 140.3, 2), b2 = beat(t, tu, 140.3, 1);
  const s = cam(id, t, { pay: { z: 1.0, ty: 2000, push: 0.02 }, thousands: { z: 1.24, ty: 440, push: 0.05 }, dance: { z: 1.2 }, furious: { z: 1.22, push: 0.14 }, future: { z: 1.06, push: 0.03 }, cta: { z: 1.2 } });
  const k1 = shake(t, th + 0.06, 1.1), k2 = shake(t, fr, 1.6, 0.6), k3 = shake(t, cg + 0.1, 0.7), sk = [k1[0] + k2[0] + k3[0], k1[1] + k2[1] + k3[1]];
  const fan = (x: number, y: number, r: number, i: number, sc = 1) => <Img key={i} src={g3("euros.webp")} style={{ position: "absolute", left: x - 310 * sc, top: y - 223 * sc, width: 620 * sc, transform: `rotate(${r + 5 * Math.sin(t * 3 + i)}deg) scale(${t < 0.02 ? 1 : 0.92 + 0.08 * ease(t, 0, 0.3)})`, filter: "drop-shadow(0 18px 30px rgba(0,0,0,.4))" }} />;
  return (
    <AbsoluteFill style={{ background: "#0b0a09", transform: jolt(sk) }}>
      <On a={0} b={so}><Deep id={id} o={0.4} shot={s}>
        <On a={0} b={th}>{fan(190, 640, -34, 0)}{fan(890, 640, 30, 1)}{fan(540, 420, -4, 2, 1.1)}</On>
      </Deep>
        <On a={th} b={so}><Box x={-60} y={1300} w={1130} s={{ textAlign: "center", font: `400 134px/1 ${BLK}`, letterSpacing: -8, color: "#f5d13d", WebkitTextStroke: "18px #14110c", paintOrder: "stroke fill", transform: `rotate(-4deg) scale(${mix(1.6, 1, ease(t, th + 0.04, 0.14))})` }}>THOUSANDS</Box></On>
        <On a={0} b={th}><Box x={62} y={1120} w={880} s={{ textAlign: "center", transform: "rotate(-2.5deg)" }}><span style={{ font: `400 88px/1.25 ${BLK}`, letterSpacing: -4, color: "#14110c", background: "#f5d13d", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "4px 26px 12px" }}>I pay thousands<br />to watch TikTok</span></Box></On></On>
      <On a={so} b={da}>
        <AbsoluteFill style={{ background: `radial-gradient(circle, rgba(255,255,255,.10) 3px, transparent 3.5px) 0 0/48px 48px, ${G}` }} />
        <Box x={90} y={-60 + -760 * (1 - io(t, so, 0.45))} w={840} h={1000} s={{ background: PAPER, boxShadow: "0 30px 80px rgba(0,0,0,.45)", padding: "268px 54px 0", boxSizing: "border-box", clipPath: `polygon(0 0,100% 0,100% 97%,${Array.from({ length: 21 }, (_, i) => `${100 - i * 5}% ${i % 2 ? 100 : 97}%`).join(",")},0 97%)` }}>
          <div style={{ font: `400 82px/1 ${BLK}`, letterSpacing: -4, color: "#1b1a17", textAlign: "center" }}>TUITION RECEIPT</div><div style={{ height: 26 }} />
          <Line a={so + 0.3} l="1 x degree" r="thousands" /><Line a={w("tiktok")} l="TikTok" r="most days" red /><Line a={w("actual")} l="lectures" r="some" /><Line a={w("lectures") + 0.28} l="refund" r="lol no" red />
        </Box>
        <PopCard id={id} a={so} b={da} x={215} y={1010} w={580} h={420} z={0.60} up={170} r="8px" edge="20px #fbf8ee" rot={2} />
      </On>
      <On a={da} b={tu}><Take id={id} shot={s} /><Vig /></On>
      <On a={tu} b={fu}>
        <AbsoluteFill style={{ overflow: "hidden", background: "#120d06" }}><Img src={g3("bruegel.webp")} style={{ position: "absolute", height: 2250, left: mix(-120, -1750, io(t, tu, fu - tu)), top: -250, transform: `scale(${1.04 + 0.05 * b2})`, transformOrigin: `${mix(20, 70, lin(t, tu, fu))}% 45%`, maxWidth: "none" }} /></AbsoluteFill>
        <Vig o={0.55} /><Meme y={222} size={112}>{"My €€€€\nlecture today:"}</Meme><Meme y={1130} size={150} a={w("strangers")}>strangers</Meme><Meme y={1290} size={150} a={w("dance")}>dancing</Meme>
        <Box x={60} y={530} s={{ display: "flex", gap: 18, alignItems: "center", font: `800 46px ${SANS}`, color: "#fff" }}><span style={{ background: C.red, borderRadius: 14, padding: "6px 20px 12px" }}>LIVE</span><span style={{ background: "rgba(0,0,0,.6)", borderRadius: 14, padding: "6px 20px 12px" }}>since 1566</span></Box>
      </On>
      <On a={fu} b={fr}><Take id={id} shot={s} style={{ filter: `saturate(${1 + 0.6 * lin(t, fu, fr)}) contrast(1.1)` }} /><AbsoluteFill style={{ background: "#d0140c", mixBlendMode: "multiply", opacity: 0.75 * lin(t, fu, fr) }} /><Vig o={0.7} c="50,0,0" /></On>
      <Still src="cat-scream-v.webp" a={fr} b={D} from={[1.2, 0, -2]} to={[1.75, 4, 4]}><AbsoluteFill style={{ background: "#ff2a1a", mixBlendMode: "multiply", opacity: 0.35 }} /><Meme y={224} size={170} a={fr}>FURIOUS</Meme></Still>
      <On a={D} b={fut}>
        <AbsoluteFill style={{ background: `radial-gradient(circle, rgba(255,255,255,.10) 3px, transparent 3.5px) 0 0/48px 48px, radial-gradient(80% 50% at 50% 30%, #1b8a5c, ${G} 70%)` }} />
        <On a={D} b={un}><Tilt x={278} y={204 + 600 * (1 - ease(t, D, 0.32))} w={500} ry={0} rx={4} s={1 + 0.015 * bp}><PickApps w={500} a={D + 0.35} step={0.15} /></Tilt><Bars a={cg} h={740} /><On a={cg + 0.45}><Box x={420} y={330} s={{ transform: `scale(${pop(t, cg + 0.45, 0.2)})`, filter: "drop-shadow(0 20px 40px rgba(0,0,0,.5))" }}><Padlock s={230} c={C.red} hole="#fff" p={ease(t, cg + 0.55, 0.14)} /></Box></On></On>
        <On a={un} b={fut}><Tilt x={300} y={208} w={440} ry={mix(-18, -5, ease(t, un, 0.6))} rx={3} s={0.85 + 0.15 * pop(t, un, 0.25)}><Shell w={440}><TimerScreen w={416} left={Math.round(mix(7200, 0, io(t, un + 0.25, 0.95)))} bar={false} /></Shell></Tilt></On>
        <PopCard id={id} a={D} b={fut} x={215} y={1040} w={580} h={400} z={0.56} up={170} r="8px" edge="20px #fbf8ee" rot={-2} />
      </On>
      <On a={fut} b={end}><Deep id={id} o={0.4} shot={{ ...s, z: s.z! * (1 + 0.012 * bp) }}><On a={w("show")} b={ct}><Box x={-40} y={206} w={1100} s={{ textAlign: "center", font: `400 208px/1 ${BLK}`, letterSpacing: -13, color: "#f5d13d", WebkitTextStroke: "14px #14110c", paintOrder: "stroke fill", transform: `scale(${mix(1.4, 1, ease(t, w("show"), 0.14))})` }}>SHOW UP</Box></On></Deep>
        <On a={fut + 0.1} b={ct}><Box x={90} y={1010} w={800} s={{ background: PAPER, padding: "20px 40px 26px", boxSizing: "border-box", boxShadow: "0 24px 60px rgba(0,0,0,.45)", transform: `rotate(-2deg) scale(${pop(t, fut + 0.1, 0.24)})`, font: `700 58px ${MONO}`, letterSpacing: -3, color: "#1b1a17" }}>{[["paid", w("paying", 2)], ["present", w("show")]].map(([l, a]) => <div key={l as string} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0" }}><span>{l}</span><span style={{ width: 74, height: 74, border: "7px solid #1b1a17", boxSizing: "border-box", position: "relative" }}><span style={{ position: "absolute", left: -4, top: -18 }}><Check s={82} p={lin(t, a as number, (a as number) + 0.18)} /></span></span></div>)}</Box></On>
        <LogoIn a={ct} b={end} y={236} s={300} /></On>
      <Captions3 id={id} kind="dymo" y={(q) => (q < so ? 1435 : (q >= so && q < da) || (q >= D && q < fut) ? 1470 : q >= fut && q < ct ? 1400 : 1400)} hide={[[th, so], [tu, fu], [fr - 0.03, D]]} />
      <Flash at={[th, tu, D, fut]} o={0.6} />
      <End3 a={end} bg={`radial-gradient(circle, rgba(255,255,255,.10) 3px, transparent 3.5px) 0 0/48px 48px, radial-gradient(80% 50% at 50% 35%, #1b8a5c, ${G} 70%)`} font={`400 116px ${BLK}`} sub="rgba(255,255,255,.85)" glow="rgba(0,0,0,.4)" />
    </AbsoluteFill>
  );
};

// ════════ 163 — twelve hours
const WARM = "#f6e7cb";
const Dial: React.FC<{ n: number; c?: string; R: number; x: number; y: number }> = ({ n, c = WARM, R, x, y }) => <svg width={R * 2.2} height={R * 2.2} viewBox="-110 -110 220 220" style={{ position: "absolute", left: x - R * 1.1, top: y - R * 1.1 }}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-19 -92 A94 94 0 0 1 19 -92" transform={`rotate(${i * 30 + 15})`} fill="none" stroke={i < n ? c : "#40382d"} strokeWidth="11" />)}</svg>;
export const E163: React.FC = () => {
  const t = useT(), id = "163", w = (x: string, k = 0) => say(id, x, k), end = T3[id].end, tw = seg(id, "twelve")[0], wa = seg(id, "waste")[0], vi = w("watching"), gu = seg(id, "guilt")[0], tr = w("truck"), nw = seg(id, "now")[0], sit = seg(id, "sit")[0], lk = seg(id, "locked")[0], lkw = w("locked"), un = w("until"), ho = seg(id, "hour")[0], bo = seg(id, "bought")[0], so = w("someone"), ct = seg(id, "cta")[0], shift = w("12");
  const s = cam(id, t, { mum: { z: 1.08, push: 0.02 }, waste: { z: 1.2 }, guilt: { z: 1.1, push: 0.09 }, now: { z: 1.3 }, sit: { z: 1.05, push: 0.03 }, locked: { z: 1.2 }, bought: { z: 1.28, push: 0.03 }, cta: { z: 1.08 } });
  const sk = shake(t, tr, 1.4, 0.55), n12 = Math.floor(lin(t, tw + 0.05, tw + 0.72) * 12.01), gone = io(t, w("forget"), 0.9), feed = ["ostrich-v", "frenchie-v", "cat-box-v", "squirrel-v", "monkey-v", "orang-v"], fi = Math.floor((t - vi) / 0.21), fp = ease(t, vi + fi * 0.21, 0.13), hrs = Math.min(12, Math.max(0, Math.floor(lin(t, w("focused") - 0.05, w("back") + 0.05) * 12.2)));
  const dark = "radial-gradient(75% 50% at 50% 34%, #4a3519 0%, #1b130a 65%, #0d0905 100%)";
  return (
    <AbsoluteFill style={{ background: "#0b0805", transform: jolt(sk) }}>
      <On a={0} b={shift}><Deep id={id} o={0.6} shot={s}><Box x={20} y={214} w={960} s={{ textAlign: "center", font: `italic 600 176px/0.95 ${SERIF}`, letterSpacing: -6, color: WARM, textShadow: "0 6px 40px rgba(0,0,0,.75)" }}>12-hour shifts</Box></Deep></On>
      <Still src="bus-v.webp" a={shift} b={w("so")} from={[1.04, 0, 0]} to={[1.16, 2, -2]}><Vig o={0.5} /><Box y={250} w={1010} s={{ textAlign: "center", font: `italic 600 230px/1 ${SERIF}`, letterSpacing: -6, color: WARM, textShadow: "0 0 60px rgba(0,0,0,.8)" }}>5:12 am</Box></Still>
      <On a={w("so")} b={tw}><Deep id={id} o={0.6} shot={{ ...s, z: 1.24 }} /></On>
      <On a={tw} b={wa}><AbsoluteFill style={{ background: "#0d0905" }} /><Dial n={n12} R={360} x={505} y={760} /><Box y={600} w={1010} s={{ textAlign: "center", font: `italic 600 320px/1 ${SERIF}`, letterSpacing: -12, color: WARM, fontVariantNumeric: "lining-nums" }}>{Math.max(1, n12)}</Box></On>
      <On a={wa} b={vi}><Take id={id} shot={s} /><Vig o={0.6} /></On>
      <On a={vi} b={gu}><AbsoluteFill style={{ background: "radial-gradient(75% 50% at 50% 38%, #26303a 0%, #0f1318 70%, #07090b 100%)" }} />
        <Tilt x={270} y={214} w={470} rx={2} ry={mix(-9, 9, lin(t, vi, gu))}><Shell w={470} bg="#0c0c0d">{[0, 1].map((k) => <Img key={k} src={g3(`${feed[(fi + k + 5) % 6]}.webp`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `translateY(${(k - fp) * 100}%)`, filter: `grayscale(${gone}) brightness(${1 - 0.55 * gone}) blur(${gone * 16}px)` }} />)}{[0, 1, 2].map((i) => <i key={i} style={{ position: "absolute", right: 22, bottom: 190 + i * 92, width: 58, height: 58, borderRadius: 40, background: "rgba(255,255,255,.88)", opacity: 1 - gone }} />)}</Shell></Tilt>
        <Box x={60} y={1236} w={890} s={{ display: "flex", justifyContent: "center", gap: 20 }}>{["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => { const on = t >= w("forget") + i * 0.17; return <span key={d} style={{ font: `600 52px ${SERIF}`, color: on ? (i === 4 ? "#ff8a78" : "#7d8790") : "#dfe5ea", textDecoration: on && i < 4 ? "line-through" : "none" }}>{d}</span>; })}</Box></On>
      <On a={gu} b={nw}><Take id={id} shot={s} /><AbsoluteFill style={{ background: "#000", opacity: 0.02 + 0.32 * lin(t, gu, tr) - 0.24 * lin(t, tr, tr + 0.1) }} /><Vig o={0.7} /></On>
      <On a={nw} b={lkw}><On a={nw} b={sit}><Take id={id} shot={s} /><AbsoluteFill style={{ background: "#000", opacity: 0.5 }} /></On><On a={sit}><Take id={id} shot={s} /><Vig o={0.4} c="40,20,4" /></On></On>
      <On a={lkw} b={ho}><AbsoluteFill style={{ background: dark }} />
        <On a={lkw} b={un}><Tilt x={205} y={210 + 500 * (1 - ease(t, lkw, 0.35))} w={600} rx={3} ry={mix(7, 0, lin(t, lkw, un))}><HardLock w={600} on={lkw + 0.55} go={lkw + 1.0} /></Tilt></On>
        <On a={un} b={ho}><Tilt x={290} y={214} w={440} ry={mix(-16, -4, ease(t, un, 0.7))} rx={3}><Shell w={440}><LockedScreen w={416} p={ease(t, un + 0.1, 0.3)} /></Shell></Tilt></On>
        <PopCard id={id} a={lkw} b={ho} x={225} y={1020} w={560} h={400} z={0.62} up={130} r="200px / 28px" />
      </On>
      <On a={ho} b={bo}><AbsoluteFill style={{ background: dark }} />
        {[["Mum's hours", 12, WARM, 250], ["Mine", hrs, "#d8432f", 560]].map(([l, n, c, y], r) => <Box key={r} x={74} y={y as number} w={870}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", font: `italic 600 92px/1 ${SERIF}`, color: c as string }}><span>{l}</span><span style={{ fontVariantNumeric: "lining-nums" }}>{n}</span></div><div style={{ display: "flex", gap: 14, marginTop: 22 }}>{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ flex: 1, height: 116, borderRadius: 8, background: i < (n as number) ? (c as string) : "rgba(255,240,215,.10)", transform: r && i === (n as number) - 1 ? "scaleY(1.14)" : undefined }} />)}</div></Box>)}
        <PopCard id={id} a={ho} b={bo} x={225} y={1020} w={560} h={400} z={0.62} up={110} r="200px / 28px" still />
      </On>
      <Still src="sunrise-v.webp" a={bo} b={so} from={[1.02, 0, 0]} to={[1.12, 0, -2]}><Vig o={0.45} c="40,18,4" /></Still>
      <On a={so} b={end}><Take id={id} shot={s} /><Vig o={0.5} c="40,20,4" /><Badge3 a={ct + 0.1} b={end} y={1150} w={580} /></On>
      <Captions3 id={id} kind="film" y={(q) => (q >= tw && q < wa ? 1240 : q >= vi && q < gu ? 1400 : q >= lkw && q < bo ? 1470 : q >= bo && q < so ? 1040 : q >= ct ? 1420 : 1380)} brk={["works", "shifts", "mine", "videos", "me:0", "down", "locked", "WeLockIn", "is", "hours", "else"]} />
      <On a={sit} b={sit + 0.25}><AbsoluteFill style={{ background: "#ffdca0", opacity: 0.45 * (1 - lin(t, sit, sit + 0.25)) }} /></On>
      <End3 a={end} bg={dark} font={`italic 600 158px ${SERIF}`} fg={WARM} sub="rgba(246,231,203,.8)" glow="rgba(255,180,80,.35)" ring />
    </AbsoluteFill>
  );
};
