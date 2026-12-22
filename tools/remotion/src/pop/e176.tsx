// video-176 « Keep your apps »: the app demonstrated on one phone, from the evening scroll to the evening lock.
import React from "react";
import { AbsoluteFill, App, AppIcon, BRI, Badge, Behind, Box, C, Caps, Desk, End, FeedLock, FeedScreen, Floor, Icon, Img, LockedScreen, Man, On, QD, Quad, SANS, SetupScreen, SiteScreen, Still, TL, ease, g1, io, jolt, lin, mix, pop, px, say, seg, shake, swipes, useT } from "./kit";
const id = "176", S = (n: string) => seg(id, n), W = (w: string, k = 0) => say(id, w, k);
const ARC: App[] = ["tiktok", "instagram", "youtube", "snapchat", "reddit", "x", "netflix", "discord", "twitch", "facebook"];
const Wall: React.FC<{ y: number; size: number; c?: string; o?: number; dx?: number; font?: string; children: React.ReactNode; ls?: number }> = ({ y, size, c = C.ink, o = 1, dx = 0, font = SANS, children, ls = -0.045 }) => <Box x={0} y={y} w={1080} s={{ textAlign: "center", font: `900 ${size}px/1 ${font}`, letterSpacing: size * ls, color: c, opacity: o, transform: `translateY(${dx}px)`, whiteSpace: "nowrap" }}>{children}</Box>;
const SELF: [string, string, string][] = [["22:04", "ok, 10 minutes max", "willpower"], ["23:31", "last one", "alone"], ["01:12", "LAST last one", "will"]];
export const E176: React.FC = () => {
  const t = useT(), end = TL[id].end, q0 = S("quit")[0], n0 = S("name")[0], dm = W("doomscrolling") - 0.06, c0 = S("called")[0], r0 = S("read")[0], rm = W("read") - 0.05, w0 = S("will")[0], y0 = S("why")[0], lk = W("welockin"), t0 = S("timer")[0], sel = W("select"), l0 = S("laptop")[0], s0 = S("scroll")[0], v0 = S("let")[0], wt = W("won"), m0 = S("made")[0], k0 = S("cta")[0], st = W("app", 3), sk = shake(t, wt, 0.7);
  const pL = W("phone", 0), lL = W("laptop") - 0.02;
  return (
    <AbsoluteFill style={{ background: "#120d09" }}>
      {/* hook: every app stays, then every distracting app gets its lock */}
      <On a={0} b={n0}><Behind id={id} z={1.0 + 0.012 * t}>
        {ARC.map((n, i) => { const a = ((i / ARC.length) * 360 + 14 * t - 90) * (Math.PI / 180), p = mix(0.6, 1, pop(t + 0.7, i * 0.035, 0.3)); return <Box key={n} x={527 + 432 * Math.cos(a) - 62} y={812 + 224 * Math.sin(a) - 62} s={{ transform: `scale(${p})` }}><AppIcon n={n} s={124} lock={ease(t, W("rotting") - 0.1 + i * 0.06, 0.24)} /></Box>; })}
        <Wall y={222} size={136}>Keep your apps.</Wall>
        {t >= q0 && <Wall y={372} size={136} c={C.red} o={ease(t, q0, 0.22)} dx={(1 - ease(t, q0, 0.3)) * 26}>Lose the rot.</Wall>}
      </Behind><Floor /></On>
      <On a={n0} b={dm}><Man id={id} z={1.26 + 0.02 * (t - n0)} y={420} /><Floor /></On>
      {/* the same phone, in the evening */}
      <On a={dm} b={c0}><Desk img="r-eve.jpg" cam={[mix(1.02, 1.1, lin(t, dm, c0)), 0.505, 0.45]} at={[540, 815]}><Quad w={378} h={824} q={QD.eve} W={1080} H={1674} r={44}><FeedScreen w={378} h={824} p={swipes(t, [dm + 0.12, dm + 0.68], 0.46)} /></Quad></Desk></On>
      <On a={c0} b={r0}><Behind id={id} z={1.06 + 0.015 * (t - c0)} y={640}>
        <Box x={0} y={232} w={1080} s={{ display: "flex", justifyContent: "center" }}>{"popcorn".split("").map((ch, i) => { const a = W("popcorn") - 0.06 + i * 0.05, p = pop(t, a, 0.3), h = Math.sin(Math.PI * lin(t, a, a + 0.42)) * (i % 2 ? 46 : 74); return <span key={i} style={{ font: `800 232px/1 ${BRI}`, letterSpacing: -8, color: C.red, display: "inline-block", opacity: t >= a ? 1 : 0, transform: `translateY(${-h}px) rotate(${(i % 2 ? 1 : -1) * (1 - p) * 26}deg) scale(${mix(0.4, 1, p)})` }}>{ch}</span>; })}</Box>
        <Box x={0} y={440} w={1080} s={{ textAlign: "center", font: `800 232px/1 ${BRI}`, letterSpacing: -8, color: C.ink, opacity: lin(t, W("brain", 1) - 0.06, W("brain", 1)), transform: `scale(${mix(1.25, 1, ease(t, W("brain", 1) - 0.06, 0.2))})` }}>brain</Box>
      </Behind><Floor /></On>
      <On a={r0} b={rm}><Man id={id} z={1.3} y={430} /><Floor /></On>
      <Seal a={rm} b={w0} />
      {/* willpower, in three messages to yourself */}
      <On a={w0} b={y0}><Behind id={id} z={1.25 + 0.02 * (t - w0)} y={745}><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(40,24,12,.18), rgba(40,24,12,0) 45%)" }} />{SELF.map(([h, m, w], i) => { const a = W(w, w === "will" ? 1 : 0) - 0.06, p = pop(t, a, 0.3); return t < a ? null : <Box key={i} x={0} y={206 + i * 116} w={1000} s={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 22, transform: `translateY(${(1 - p) * 60}px) scale(${mix(0.8, 1, p)})`, transformOrigin: "100% 100%" }}><span style={{ font: `700 40px ${SANS}`, color: "#6d5f50" }}>{h}</span><span style={{ font: `700 54px/1.1 ${SANS}`, letterSpacing: -1.6, background: i === 2 ? C.red : "#fffdf8", color: i === 2 ? "#fff" : C.ink, borderRadius: "46px 46px 12px 46px", padding: "15px 38px 22px", boxShadow: "0 12px 28px rgba(50,25,8,.24)" }}>{m}</span></Box>; })}</Behind><Floor /></On>
      {/* drop: the app */}
      <On a={y0} b={t0}><Behind id={id} z={1.12 + 0.03 * (t - y0)} y={716}>{t >= lk - 0.12 && <><Box x={390} y={236} w={300} h={300} s={{ borderRadius: 66, border: `12px solid ${C.red}`, boxSizing: "border-box", transform: `scale(${1 + 0.9 * lin(t, lk - 0.1, lk + 0.5)})`, opacity: 1 - lin(t, lk - 0.1, lk + 0.5) }} /><Box x={390} y={236} s={{ transform: `scale(${pop(t, lk - 0.12, 0.34)})` }}><Icon s={300} /></Box></>}</Behind><Floor /></On>
      {/* the phone by day: timer, then apps */}
      <On a={t0} b={l0}><Desk img="r-day.jpg" cam={[mix(1.5, 1.34, io(t, sel - 0.1, 0.6)) + 0.03 * (t - t0), 0.498, mix(0.36, 0.4, io(t, sel - 0.1, 0.6))]} at={[540, mix(800, 790, io(t, sel - 0.1, 0.6))]}><Quad w={378} h={824} q={QD.day} W={1080} H={1674} r={46}><SetupScreen w={378} set={W("timer") - 0.18} pick={sel - 0.08} tap={W("app", 2) - 0.12} on={W("timer") + 0.36} /></Quad></Desk></On>
      {/* phone and laptop */}
      <On a={l0} b={s0}><Desk img="r-laptop.jpg" cam={[mix(1.92, 1.0, io(t, W("can", 1) - 0.2, 0.75)), mix(0.79, 0.5, io(t, W("can", 1) - 0.2, 0.75)), mix(0.64, 0.56, io(t, W("can", 1) - 0.2, 0.75))]} at={[540, mix(820, 880, io(t, W("can", 1) - 0.2, 0.75))]}>
        <Quad w={960} h={640} q={QD.lap} W={1080} H={1674} r={10}><SiteScreen w={960} h={640} lock={lL} p={swipes(t, [l0 + 0.5, W("also") + 0.1])} /></Quad>
        <Quad w={378} h={824} q={QD.lphone} W={1080} H={1674} r={46}><FeedLock w={378} h={824} p={swipes(t, [l0 + 0.12])} lock={pL} start={5} /></Quad></Desk></On>
      {/* the same evening, now locked */}
      <On a={s0} b={m0}><AbsoluteFill style={{ transform: jolt(sk) }}><Desk img="r-eve.jpg" cam={[mix(1.02, 1.12, lin(t, s0, m0)), 0.505, 0.45]} at={[540, 815]}><Quad w={378} h={824} q={QD.eve} W={1080} H={1674} r={44}><FeedLock w={378} h={824} p={swipes(t, [W("try") + 0.05]) + 0.32 * Math.sin(Math.PI * lin(t, v0 + 0.05, wt + 0.1))} lock={wt} start={2} left="1:42 left." /></Quad></Desk></AbsoluteFill></On>
      {/* the week, in the app */}
      <On a={m0} b={k0}><Behind id={id} z={1.02 + 0.012 * (t - m0)} y={700}>{(() => { const a = m0 + 0.35, p = ease(t, a, 0.5), q = io(t, a + 0.5, k0 - a - 0.5); return t < a ? null : <Box x={36} y={206 + (1 - p) * 60} w={1008} h={600} s={{ opacity: Math.min(1, p * 1.6), borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 70px rgba(50,25,8,.34)", background: "#edeae0" }}><Img src={g1("focus-week.png")} style={{ position: "absolute", width: 1760, maxWidth: "none", left: mix(-20, -700, q), top: -20 }} /></Box>; })()}</Behind><Floor /></On>
      <On a={k0} b={end}><Behind id={id} z={1.12 + 0.02 * (t - k0)} y={736}>{(() => { const a = W("download") - 0.05, p = ease(t, a, 0.34); return t < a ? null : <><Box x={64} y={236 + (1 - p) * 40} s={{ opacity: p }}><Icon s={330} /></Box><Box x={436} y={232 + (1 - p) * 40} s={{ opacity: p, font: `900 128px/1 ${SANS}`, letterSpacing: -6.5, color: C.ink }}>WeLockIn</Box><Box x={440} y={366 + (1 - p) * 40} s={{ opacity: p, font: `700 45px/1.2 ${SANS}`, letterSpacing: -1.2, color: "#6d5f50" }}>iPhone, Mac & Windows</Box></>; })()}<Badge a={st - 0.12} x={686} y={440} w={500} /></Behind><Floor o={0.6} /></On>
      <Caps id={id} look="clean" y={(q) => (q >= dm && q < c0 ? 1420 : q >= t0 && q < m0 ? 1410 : 1352)} hide={[[W("popcorn") - 0.1, r0]]} brk={["timer", "store", "welockin"]} box={(q) => (q >= dm && q < c0) || (q >= t0 && q < m0) || (q >= rm && q < w0)} />
      <End a={end} bg="radial-gradient(90% 60% at 50% 34%, #2a1512 0%, #120c09 70%)" />
    </AbsoluteFill>
  );
};
const Seal: React.FC<{ a: number; b: number }> = ({ a, b }) => { const t = useT(); if (t < a || t >= b) return null; const p = lin(t, a, b); return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><Img src={px("seal-v.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${mix(1.16, 1.04, ease(t, a, 0.4)) + 0.05 * p}) translateY(${mix(3, 1, p)}%)` }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 62%, rgba(0,0,0,.5) 100%)" }} /><Box x={0} y={236} w={1080} s={{ textAlign: "center", font: `900 104px/1.08 ${SANS}`, letterSpacing: -4.5, color: "#fff", textShadow: "0 4px 26px rgba(0,0,0,.55)" }}>me, page 1<br />of chapter 1</Box></AbsoluteFill>; };
