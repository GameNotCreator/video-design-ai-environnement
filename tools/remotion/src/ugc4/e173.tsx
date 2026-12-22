// video-173 « The call »: a phone at 1:47 a.m. seen as a screen recording. He calls to explain popcorn brain; you keep scrolling
// while he talks, until the app he tells you to install shuts the feed. The self-view tile (a pug) is the viewer.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { APPS, AppIcon, Badge, Blocked, Box, C, Crop, Feed, Finger, INT, INK, Laptop, LockChip, LockIn, On, Post, SANS, SelectApps, SiteBlocked, T4, Take, clean, g1, g4, groupAt, io, isHot, lin, mix, nowOf, pop, say, seg, shake, soft, useGroups, useT } from "./kit4";

const ID = "173", S = (n: string) => seg(ID, n), W = (w: string, k = 0) => say(ID, w, k);
const DOC = S("doctors"), STIM = S("stim"), REAL = W("real") - 0.12, GRAB = S("grab"), WHY = S("why"), NAME = W("welockin"), SET = S("set"), SEL = W("select") - 0.1, LAP = S("laptop"), TRY = S("try"), STOP = W("simply") - 0.12, KEEP = S("keep"), QUIT = W("but", 0), CTA = S("cta"), END = T4[ID].end;
const K = 2.7, NIGHT = "radial-gradient(90% 60% at 25% 12%, #5a3f9e 0%, rgba(90,63,158,0) 60%), radial-gradient(90% 60% at 90% 45%, #b2476a 0%, rgba(178,71,106,0) 62%), linear-gradient(180deg,#1d1540 0%,#3a1f4e 48%,#120d22 100%)";
const POSTS: Post[] = [{ img: g4("tanuki.webp"), user: "brain.off", text: "part 1 of 48", pos: "50% 20%" }, { img: g4("cats.webp"), user: "chaos.daily", text: "why am I still watching" }, { img: g4("panda.webp"), user: "just.one.more", text: "wait for it…" }, { img: g4("monkeys.webp"), user: "no.thoughts", text: "again again again" }, { img: g4("seav.webp"), user: "real.life", text: "a normal afternoon" }, { img: g4("raccoon.webp"), user: "3am.club", text: "you should be asleep" }, { img: g4("laugherv.webp"), user: "1629.humor", text: "me at 2 a.m.", pos: "60% 40%" }];
const SWIPES = [STIM + 0.62, W("instant") - 0.02, W("stimulation") + 0.28, REAL - 0.1, W("swipe") - 0.04, W("again", 1) + 0.02];

const Status: React.FC<{ c?: string }> = ({ c = "#fff" }) => <Box x={0} y={104} w={1080} h={60} s={{ color: c, font: `650 46px/60px ${INT}` }}><span style={{ position: "absolute", left: 92 }}>1:47</span><div style={{ position: "absolute", left: 390, top: -14, width: 300, height: 88, borderRadius: 44, background: "#000" }}><i style={{ position: "absolute", right: 34, top: 34, width: 20, height: 20, borderRadius: 10, background: "#35d158" }} /></div><svg style={{ position: "absolute", right: 170, top: 13 }} width={52} height={34} viewBox="0 0 19 12"><rect x="0" y="8" width="3.200" height="4" rx=".8" fill={c} /><rect x="5" y="5.500" width="3.200" height="6.500" rx=".8" fill={c} /><rect x="10" y="3" width="3.200" height="9" rx=".8" fill={c} /><rect x="15" y="0" width="3.200" height="12" rx=".8" fill={c} opacity=".4" /></svg><svg style={{ position: "absolute", right: 84, top: 13 }} width={72} height={34} viewBox="0 0 27 13"><rect x=".5" y=".5" width="22" height="12" rx="3.600" fill="none" stroke={c} opacity=".5" /><rect x="2" y="2" width="4.500" height="9" rx="2" fill="#ff453a" /><rect x="24" y="4.300" width="1.600" height="4.400" rx=".8" fill={c} opacity=".5" /></svg></Box>;

const GRID = ["tiktok", "instagram", "youtube", "snapchat", "whatsapp", "spotify", "googlemaps", "googlecalendar", "notion", "gmail", "duolingo", "netflix"];
const SOC = new Set(["tiktok", "instagram", "youtube", "snapchat", "netflix"]);
const pos = (i: number) => [82 + (i % 4) * 244, 330 + Math.floor(i / 4) * 246] as const;
/** Home screen. mode: del = TikTok is deleted then downloaded again; try = it is tapped; keep = everything is still there, the social apps locked. */
const Home: React.FC<{ mode: "del" | "try" | "keep"; a: number }> = ({ mode, a }) => {
  const t = useT(), TAP = 0.52, GONE = 0.72, BACK = W("download") - 0.22, DONE = W("again") + 0.02, list = mode === "del" ? GRID : [...GRID.slice(0, 11), "welockin"];
  return <AbsoluteFill style={{ background: NIGHT }}><Status />
    {list.map((id, i) => { const [x, y] = pos(i), s = 172; let sc = 1, o = 1, lab: React.ReactNode = id === "welockin" ? "WeLockIn" : APPS[id].n, rot = 0, over: React.ReactNode = null;
      if (mode === "del") { if (t < GONE) rot = Math.sin(t * 26 + i * 1.9) * 1.6; if (id === "tiktok") { if (t < GONE) over = <div style={{ position: "absolute", left: -20, top: -20, width: 60, height: 60, borderRadius: 30, background: "rgba(235,235,240,.95)", font: `600 54px/50px ${INT}`, textAlign: "center", color: "#111" }}>–</div>; else if (t < BACK) { sc = 1 - io(t, GONE, 0.22); if (sc < 0.03) return null; } else { sc = pop(t, BACK, 0.28); if (t < DONE) { const q = lin(t, BACK + 0.1, DONE); lab = "Loading…"; over = <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "rgba(0,0,0,.62)" }}><svg width={172} height={172} viewBox="0 0 172 172"><circle cx="86" cy="86" r="46" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="6" /><path d={`M86 86 L86 44 A42 42 0 ${q > 0.5 ? 1 : 0} 1 ${86 + 42 * Math.sin(6.283 * Math.min(q, 0.999))} ${86 - 42 * Math.cos(6.283 * Math.min(q, 0.999))} Z`} fill="rgba(255,255,255,.85)" /></svg></div>; } else sc = 1 + 0.12 * Math.sin(Math.PI * lin(t, DONE, DONE + 0.24)); } } }
      if (mode === "try" && id === "tiktok") sc = 1 - 0.1 * Math.sin(Math.PI * lin(t, TRY + 0.5, TRY + 0.72));
      if (mode === "keep") { sc = 1 + 0.12 * Math.max(0, Math.sin(Math.PI * lin(t, W("all") + i * 0.04, W("all") + 0.32 + i * 0.04))); if (SOC.has(id)) over = <div style={{ position: "absolute", right: -22, top: -22 }}><LockChip s={70} p={pop(t, W("apps", 1) + 0.05 + i * 0.05, 0.26)} /></div>; }
      return <Box key={i} x={x} y={y} w={s} s={{ transform: `rotate(${rot}deg) scale(${sc})`, opacity: o }}><div style={{ position: "relative" }}><AppIcon id={id} s={s} />{over}</div><div style={{ font: `550 34px/1 ${INT}`, color: "#fff", textAlign: "center", marginTop: 16, whiteSpace: "nowrap", marginLeft: -30, marginRight: -30, textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>{lab}</div></Box>; })}
    {mode === "del" && t < GONE + 0.12 && (() => { const p = t < 0.02 ? 1 : 1 - io(t, TAP + 0.12, 0.2); return <AbsoluteFill style={{ background: `rgba(0,0,0,${0.36 * p})` }}><Box x={190} y={620} w={700} s={{ borderRadius: 64, background: "rgba(44,42,52,.97)", color: "#fff", padding: "52px 44px 40px", boxSizing: "border-box", opacity: p, transform: `scale(${mix(0.94, 1, p)})`, boxShadow: "0 40px 90px rgba(0,0,0,.5)" }}><div style={{ font: `700 50px/1.2 ${INT}` }}>Delete “TikTok”?</div><div style={{ font: `450 38px/1.35 ${INT}`, color: "rgba(255,255,255,.72)", marginTop: 14 }}>Deleting this app will also delete its data.</div><div style={{ display: "flex", gap: 20, marginTop: 40 }}>{[["Cancel", "rgba(255,255,255,.14)", "#fff"], ["Delete", t > TAP - 0.04 ? "rgba(255,69,58,.45)" : "rgba(255,255,255,.14)", "#ff5a50"]].map(([n, b, c]) => <div key={n} style={{ flex: 1, height: 108, borderRadius: 54, background: b, color: c, font: `600 42px/108px ${INT}`, textAlign: "center" }}>{n}</div>)}</div></Box><Finger a={TAP} x={716} y={978} d={0.1} s={120} /></AbsoluteFill>; })()}
    {mode === "try" && <Finger a={TRY + 0.52} x={pos(0)[0] + 86} y={pos(0)[1] + 86} d={0.1} s={130} />}
  </AbsoluteFill>;
};

const Notif: React.FC<{ a: number; b: number; icon: React.ReactNode; title: string; body: string }> = ({ a, b, icon, title, body }) => { const t = useT(); if (t < a || t > b) return null; const p = soft(t, a, 0.42) * (1 - io(t, b - 0.22, 0.22)); return <Box x={50} y={mix(-60, 196, p)} w={980} h={190} s={{ borderRadius: 60, background: "rgba(246,244,250,.95)", boxShadow: "0 26px 60px rgba(0,0,0,.42)", display: "flex", alignItems: "center", gap: 28, padding: "0 40px 0 34px", boxSizing: "border-box", opacity: Math.min(1, p * 3) }}>{icon}<div style={{ flex: 1 }}><div style={{ display: "flex", justifyContent: "space-between", font: `700 40px ${INT}`, color: "#16131c", letterSpacing: -0.6 }}>{title}<span style={{ font: `450 32px ${INT}`, color: "#8b8794" }}>now</span></div><div style={{ font: `480 42px/1.2 ${INT}`, color: "#2b2733", letterSpacing: -0.6, marginTop: 4 }}>{body}</div></div></Box>; };
const Face: React.FC<{ s: number }> = ({ s }) => <div style={{ position: "relative", width: s, height: s, borderRadius: "50%", overflow: "hidden", flex: "none" }}><Crop id={ID} w={s} h={s} z={0.42} t={1} /></div>;

/** The video call window: rect goes from full screen to a picture-in-picture tile and back. */
type R = [number, number, number, number, number]; // x y w h radius
const FULL: R = [0, 0, 1080, 1920, 0], PIP: R = [540, 1090, 420, 480, 54], PIPL: R = [60, 1010, 400, 520, 54], TILE: R = [76, 1068, 330, 410, 48], HALF: R = [0, 1262, 1080, 658, 0];
const KEYS: [number, R][] = [[0, PIP], [DOC - 0.02, FULL], [STIM + 0.3, PIPL], [WHY - 0.02, FULL], [SET - 0.05, HALF], [LAP - 0.1, [0, 1920, 1080, 0, 0]], [TRY + 0.1, TILE], [QUIT + 0.0, FULL]];
const rectAt = (t: number): R => { let i = 0; while (i + 1 < KEYS.length && t >= KEYS[i + 1][0]) i++; const p = i ? soft(t, KEYS[i][0], 0.46) : 1, a = KEYS[Math.max(0, i - 1)][1], b = KEYS[i][1]; return b.map((v, j) => mix(a[j], v, p)) as R; };
const Call: React.FC = () => {
  const t = useT(), [x, y, w, h, r] = rectAt(t); if (w < 40 || h < 8) return null;
  const f = Math.min(lin(w, 520, 1080), lin(h, 1450, 1910)), half = w > 900 && h < 1910, self: [number, string, string][] = [[0, "pug.webp", "50% 40%"], [CTA - 1.1, "panda.webp", "50% 45%"]], me = self.filter((q) => t >= q[0]).pop()!;
  const since = KEYS.filter((k) => k[1] === FULL && k[0] <= t).pop()?.[0] ?? t, push = 1 + 0.010 * Math.min(6, t - since), z = mix(0.9 * Math.max(w / 1080, h / 1920) * 1.75, 1.12 * push, f), ring = t > WHY && t < WHY + 0.6 ? 1 - lin(t, WHY, WHY + 0.6) : 0;
  const corn = t >= W("popcorn") && t < STIM + 0.5;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, overflow: "hidden", boxShadow: f < 0.98 ? "0 24px 60px rgba(0,0,0,.5), 0 0 0 3px rgba(255,255,255,.16)" : undefined, background: "#222" }}>
    {f > 0.98 ? <div style={{ position: "absolute", width: 1080, height: 1920, transformOrigin: "540px 1010px", transform: `scale(${z})` }}><Take id={ID} />{corn && <><PopFx /><Take id={ID} cut /></>}</div> : <Crop id={ID} w={w} h={h} z={half ? mix(1.0, 1.12, lin(h, 700, 1910)) : z} fx={w * 0.5} fy={h * (half ? mix(0.4, 0.526, lin(h, 660, 1910)) : mix(0.47, 0.526, lin(h, 600, 1910)))} />}
    {ring > 0 && <AbsoluteFill style={{ background: "#fff", opacity: ring * 0.35 }} />}
    {f > 0.5 && <div style={{ opacity: lin(f, 0.7, 1) }}><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,.6) 100%)" }} /><Status />
      <Box x={64} y={196} s={{ color: "#fff" }}><div style={{ font: `700 56px/1.1 ${INT}`, letterSpacing: -1.4 }}>future you</div><div style={{ font: `480 38px/1.3 ${INT}`, color: "rgba(255,255,255,.75)" }}>video call</div></Box>
      <Box x={764} y={196} w={236} h={330} s={{ borderRadius: 44, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,.4)" }}><Img src={g4(me[1])} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: me[2], transform: `scale(${1.04 + 0.02 * Math.sin(t * 1.3)})` }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", font: `650 32px ${INT}`, color: "#fff", textShadow: "0 1px 8px rgba(0,0,0,.8)" }}>you</div></Box></div>}
  </div>;
};
/** The call's "popcorn" reaction: kernels rise behind him. */
const PopFx: React.FC = () => { const t = useT() - W("popcorn"); return <>{Array.from({ length: 48 }, (_, i) => { const d = (i % 16) * 0.03 + Math.floor(i / 16) * 0.2, q = t - d; if (q < 0) return null; const r1 = ((i * 73) % 100) / 100, r2 = ((i * 37) % 100) / 100, x = 40 + r1 * 1000, v = 2100 + r2 * 900, y = 1560 - v * q + 1500 * q * q, s = 140 + r2 * 110; return <Img key={i} src={g4(`pop/k0${i % 10}.png`)} style={{ position: "absolute", left: x - s / 2, top: y, width: s, transform: `rotate(${q * (r1 - 0.5) * 420 + i * 40}deg)`, filter: "drop-shadow(0 14px 14px rgba(40,20,0,.3))" }} />; })}</>; };

/** Phone and laptop on the desk at night: the screen recording pulls back into the real device. */
const Desk: React.FC = () => {
  const t = useT(); if (t < LAP - 0.3 || t > TRY + 0.45) return null;
  const inn = io(t, LAP - 0.12, 0.75) * (1 - io(t, TRY - 0.2, 0.55)), z = mix(2.75, 1, inn), bl = W("blocked", 0), ph = W("block", 1) + 0.02;
  return <AbsoluteFill style={{ background: "#0e0b14", opacity: lin(t, LAP - 0.3, LAP - 0.1) * (1 - lin(t, TRY + 0.25, TRY + 0.45)) }}><div style={{ position: "absolute", inset: 0, transformOrigin: "238px 940px", transform: `scale(${z}) translate(${(1 - inn) * 110}px,${inn * 80}px)` }}>
    <AbsoluteFill style={{ background: "radial-gradient(60% 36% at 62% 40%, #3a2a55 0%, rgba(58,42,85,0) 100%), linear-gradient(180deg,#15101f 0%,#1b1428 62%,#4a3223 62.2%,#2a1a12 100%)" }} />
    <Box x={236} y={420} w={800}><Laptop w={800}><Feed w={674} h={392} posts={[POSTS[1], POSTS[0]]} swipes={[LAP + 0.95]} d={0.4} top={18} /><On a={bl}><SiteBlocked k={0.84} p={soft(t, bl, 0.24)} /></On></Laptop></Box>
    <Box x={70} y={610} w={336} h={716} s={{ borderRadius: 58, background: "#0b0a09", boxShadow: "0 0 0 4px #6b655d, 0 0 0 7px #1c1917, 0 50px 90px rgba(0,0,0,.6)", padding: 10, boxSizing: "border-box" }}><div style={{ position: "relative", width: 316, height: 696, borderRadius: 49, overflow: "hidden" }}><Feed w={316} h={696} posts={[POSTS[3]]} swipes={[]} top={56} /><Blocked w={316} h={696} a={ph} /><div style={{ position: "absolute", left: 108, top: 12, width: 100, height: 28, borderRadius: 14, background: "#000" }} /></div></Box>
    <Box x={0} y={250} w={1080} s={{ textAlign: "center", font: `800 72px/1.1 ${INT}`, letterSpacing: -2.5, color: "#fff", opacity: soft(t, bl + 0.05, 0.3) * inn }}>one session,<br />every device</Box>
  </div></AbsoluteFill>;
};

const Store: React.FC = () => { const t = useT(), a = NAME - 0.42; if (t < a || t > SET + 0.3) return null; const p = soft(t, a, 0.46) * (1 - io(t, SET - 0.1, 0.2)), got = NAME + 0.3; return (
  <Box x={40} y={mix(-320, 546, p)} w={1000} h={250} s={{ borderRadius: 66, background: "rgba(250,248,252,.98)", boxShadow: "0 26px 70px rgba(0,0,0,.42)", color: "#16131c" }}>
    <Box x={34} y={30}><Img src={g1("logo-mascot.png")} style={{ width: 190, height: 190, borderRadius: 44, display: "block", boxShadow: "0 10px 30px rgba(0,0,0,.18)" }} /></Box>
    <Box x={256} y={42} w={500}><div style={{ font: `750 68px/1.05 ${INT}`, letterSpacing: -2.6 }}>WeLockIn</div><div style={{ font: `480 36px/1.3 ${INT}`, color: "#77727f", marginTop: 4 }}>App & website blocker</div><div style={{ font: `600 32px/1.3 ${INT}`, color: "#77727f" }}>Free to download</div></Box>
    <Box x={764} y={82} w={200} h={86} s={{ borderRadius: 43, background: t < got ? "#0a7aff" : "#e8e6ee", color: t < got ? "#fff" : "#0a7aff", font: `700 42px/86px ${INT}`, textAlign: "center", transform: `scale(${1 - 0.08 * Math.sin(Math.PI * lin(t, got - 0.08, got + 0.12))})` }}>{t < got ? "Get" : "Open"}</Box>
    <Finger a={got - 0.06} x={880} y={130} d={0.08} s={120} />
  </Box>); };

/** Live-captions bubble, like the phone's own. */
const Captions: React.FC = () => {
  const real = useT(), g = groupAt(useGroups(ID, 25, 5), real); if (!g || real >= END - 0.01) return null;
  const t = Math.max(real, g.a + 0.03), now = nowOf(g, real), y = t < DOC ? 890 : t >= WHY && t < SET ? 1370 : t >= CTA + 1.2 ? 1290 : t >= LAP - 0.1 && t < TRY - 0.02 ? 1486 : 1400, full = t >= DOC && t < STIM + 0.3 || t >= WHY && t < SET || t >= QUIT;
  const yy = t < DOC ? 1640 : y, wide = g.w.map((w) => w[0]).join(" ").length;
  const left = t < DOC ? 60 : t >= STIM + 0.3 && t < WHY ? 60 : 60, top = t < DOC ? 1090 : t >= STIM + 0.3 && t < WHY ? 850 : t >= SET && t < LAP - 0.1 ? 1258 : t >= TRY - 0.02 && t < QUIT ? 392 : full ? y : yy;
  const lay = t < DOC ? { x: 40, w: 500, c: "left" as const, y: 1230 } : t >= STIM + 0.3 && t < WHY ? { x: 60, w: 900, c: "left" as const, y: 1580 } : (t >= KEEP && t < QUIT + 0.02) || (t >= TRY - 0.02 && t < STOP - 0.1) ? { x: 440, w: 520, c: "left" as const, y: 1270 } : { x: 60, w: 900, c: "center" as const, y: top };
  void left; void wide;
  return <Box x={lay.x} y={lay.y} w={lay.w} s={{ display: "flex", justifyContent: lay.c === "left" ? "flex-start" : "center", transform: "translateY(-50%)" }}><div style={{ background: "rgba(18,16,24,.82)", borderRadius: 40, padding: "20px 34px 26px", font: `650 ${lay.w < 600 ? 58 : 66}px/1.16 ${INT}`, letterSpacing: -2, color: "#fff", textAlign: lay.c, boxShadow: "0 14px 40px rgba(0,0,0,.35)" }}>{g.w.map((w, i) => <span key={i} style={{ opacity: i <= now ? 1 : 0.38, color: i <= now && isHot(w[0]) ? "#ffd45e" : "#fff" }}>{clean(w[0])}{i < g.w.length - 1 ? " " : ""}</span>)}</div></Box>;
};

const End: React.FC = () => { const t = useT(); if (t < END - 1e-4) return null; const a = END, p = pop(t, a, 0.36), q = soft(t, a + 0.1, 0.35); return (
  <AbsoluteFill style={{ background: NIGHT }}><AbsoluteFill style={{ background: "rgba(8,5,18,.35)" }} /><Status />
    <Box x={0} y={290} w={1080} s={{ textAlign: "center", color: "#fff", opacity: q }}><div style={{ font: `600 40px ${INT}`, color: "rgba(255,255,255,.7)" }}>call ended · feed closed</div></Box>
    <Box x={370} y={430} s={{ transform: `scale(${p})` }}><Img src={g1("logo-mascot.png")} style={{ width: 340, height: 340, borderRadius: 78, display: "block", boxShadow: "0 30px 80px rgba(0,0,0,.55)" }} /></Box>
    <Box x={40} y={836} w={1000} s={{ textAlign: "center", color: "#fff", opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}><div style={{ font: `800 122px/1.05 ${INT}`, letterSpacing: -6 }}>Download now</div><div style={{ font: `520 48px/1.3 ${INT}`, letterSpacing: -1, color: "rgba(255,255,255,.78)", marginTop: 16 }}>Free on iPhone, Mac & Windows</div></Box>
    <Badge a={a + 0.22} y={1120} w={620} />
  </AbsoluteFill>); };

export const E173: React.FC = () => {
  const t = useT(), [sx] = shake(t, STOP, 0.8), openA = TRY + 0.66, op = soft(t, openA, 0.34), taps = [SEL + 0.42, W("app$", 1) - 0.06, W("you$", 4) - 0.04, W("want") + 0.1];
  const mode = t < DOC + 0.5 ? "del" : t >= TRY - 0.1 && t < KEEP ? "try" : "keep";
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <On a={0} b={DOC + 0.5}><Home mode="del" a={0} /></On>
      <On a={STIM - 0.1} b={WHY + 0.5}><Feed w={1080} h={1920} posts={POSTS} swipes={SWIPES} d={0.36} top={226} live={(i) => i === 4 ? <><div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", font: `800 120px/1.05 ${INT}`, letterSpacing: -5, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,.4)" }}>real life<div style={{ font: `600 52px/1.4 ${INT}`, letterSpacing: -1.2, opacity: soft(t, W("slow") - 0.05, 0.3) }}>nothing pops up here</div></div></> : null} /><Status />{SWIPES.map((a, i) => <Finger key={i} a={a} x={720} y={900} dy={-420} d={0.34} s={130} />)}</On>
      <On a={SET - 0.1} b={SEL + 0.4}><AbsoluteFill style={{ background: "#f3eee3" }} /><div style={{ position: "absolute", left: 190, top: 72, width: 700, height: 1130 }}><LockIn w={700} roll={W("set") - 0.05} on={W("timer") + 0.12} go={99} bar={false} /></div><Status c={INK} /></On>
      <On a={SEL - 0.1} b={LAP + 0.2}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${(1 - soft(t, SEL - 0.1, 0.42)) * 1080}px)`, boxShadow: "-30px 0 80px rgba(0,0,0,.25)", background: "#fffefb" }}><div style={{ position: "absolute", left: 190, top: 72, width: 700, height: 1130 }}><SelectApps w={700} taps={taps} bar={false} /></div><Status c={INK} />{taps.map((a, i) => <Finger key={i} a={a} x={190 + (14 + (i % 4) * 93 + 46.5) * 1.75} y={72 + (232 + 38) * 1.75} d={0.06} s={110} />)}</div></On>
      <On a={TRY - 0.1} b={QUIT + 0.5}><Home mode={mode === "try" ? "try" : "keep"} a={TRY} /></On>
      <On a={openA} b={KEEP + 0.34}>{(() => { const cl = 1 - io(t, KEEP - 0.02, 0.34), k = op * cl, [ix, iy] = pos(0); return <div style={{ position: "absolute", left: mix(ix, 0, k) + sx, top: mix(iy, 0, k), width: mix(172, 1080, k), height: mix(172, 1920, k), borderRadius: mix(40, 0, k), overflow: "hidden", opacity: Math.min(1, k * 4) }}><Feed w={1080} h={1920} posts={[POSTS[1], POSTS[0]]} swipes={[W("doomscroll$") + 0.18]} d={0.36} top={226} pull={t > STOP - 0.2 ? 0.1 * Math.sin(Math.PI * lin(t, STOP - 0.2, STOP + 0.15)) : 0} /><Blocked w={1080} h={1920} a={STOP} nudge={W("let")} zoom={0.8} /><Status /></div>; })()}</On>
      <On a={W("doomscroll$") + 0.1} b={KEEP}><Finger a={W("doomscroll$") + 0.18} x={720} y={960} dy={-420} d={0.34} s={130} /><Finger a={W("let") - 0.02} x={620} y={1240} dy={-120} d={0.18} s={130} /></On>
      <Desk />
      <Call />
      <Store />
      <Notif a={W("again") + 0.12} b={DOC + 0.95} icon={<AppIcon id="tiktok" s={112} />} title="TikTok" body="Welcome back. We missed you." />
      <Notif a={GRAB - 0.3} b={WHY + 0.05} icon={<Face s={112} />} title="future you" body="are you scrolling while I talk?" />
      <On a={0} b={DOC}><Box x={50} y={0} w={980} s={{ display: "none" }} /></On>
      <Badge a={W("off")} b={END} x={540} y={1440} w={600} />
      <Captions />
      {t < DOC - 0.1 && <Hook />}
      <End />
    </AbsoluteFill>
  );
};
const Hook: React.FC = () => { const t = useT(), o = 1 - lin(t, DOC - 0.35, DOC - 0.12); void C; void SANS; return <Box x={0} y={0} w={1080} s={{ opacity: o }}><Box x={60} y={196} w={960} s={{ textAlign: "center" }}><span style={{ display: "inline", font: `800 64px/1.32 ${INT}`, letterSpacing: -2.6, color: "#111", background: "#fff", padding: "8px 30px 14px", borderRadius: 26, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>me deleting TikTok (5th time)</span></Box></Box>; };
