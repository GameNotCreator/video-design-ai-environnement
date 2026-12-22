// video-172 « Buried in popcorn »: the metaphor taken literally. His brain pops, the room fills up, the phone swallows it all.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { APPS, AppIcon, Badge, Blocked, Box, C, Cam, Feed, Finger, INT, LIL, LockChip, Padlock, On, Post, SANS, Shell, T4, Take, clean, g1, g4, groupAt, io, lin, mix, nowOf, pop, say, seg, shake, soft, useGroups, useT } from "./kit4";

const ID = "172", S = (n: string) => seg(ID, n), W = (w: string, k = 0) => say(ID, w, k);
const YEL = "#ffd95a", DARK = "#2a1410", CREAM = "#fff6e3";
const POP = W("popcorn"), INST = W("instant"), SLOW = W("real") - 0.4, BORE = W("slow") - 0.06, GRAB = S("grab"), FOC = S("focus"), WHY = S("why"), NAME = W("welockin"), TRY = S("try"), STOP = W("it", 0) > 0 ? T4[ID].words.filter((q) => q[0] === "it" && q[1] > S("try"))[0][1] : 0, KEEP = S("keep"), QUIT = W("but", 1) , CTA = S("cta"), END = T4[ID].end;
const p5 = (n: number) => String(n).padStart(5, "0"), LASTPOP = Math.round((WHY + 1.45) * 30);
const Corn: React.FC<{ l: "a" | "b" }> = ({ l }) => { const n = Math.round(useT() * 30); return n > LASTPOP ? null : <Img src={staticFile(`work/ugc4/pop/${l}${p5(n)}.webp`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />; };
const out = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${DARK}`, paintOrder: "stroke fill", strokeLinejoin: "round" });

/** Popcorn-box lettering, each letter pops open like a kernel, then drops. */
const Big: React.FC<{ word: string; a: number; y: number; size: number; fall: number; seed: number; fill: string; edge: string }> = ({ word, a, y, size, fall, seed, fill, edge }) => {
  const t = useT(); if (t < a || t > fall + 1) return null;
  return <Box x={0} y={y} w={1080} s={{ display: "flex", justifyContent: "center" }}>{[...word].map((ch, i) => { const at = a + i * 0.045, p = pop(t, at, 0.26), f = Math.max(0, t - fall - ((i * 7 + seed) % 5) * 0.035), r = Math.sin(i * 2.3 + seed) * 5 + f * (i % 2 ? 90 : -80); return <span key={i} style={{ display: "inline-block", font: `400 ${size}px/1 ${LIL}`, letterSpacing: 2, color: fill, WebkitTextStroke: `${size * 0.13}px ${edge}`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.05}px 0 #7d0f0f, 0 ${size * 0.09}px ${size * 0.1}px rgba(40,10,0,.45)`, transform: `translate(${f * (i - word.length / 2) * 70}px,${Math.sin(i * 1.7 + seed) * 9 + 0.5 * 4200 * f * f}px) rotate(${r}deg) scale(${p})`, opacity: t < at ? 0 : 1 }}>{ch}</span>; })}</Box>;
};
const Meme: React.FC<{ src: string; a: number; b: number; from: [number, number]; text: string; sub?: string; filter?: string; children?: React.ReactNode }> = ({ src, a, b, from, text, sub, filter, children }) => { const t = useT(); if (t < a - 1e-4 || t >= b - 1e-4) return null; const p = lin(t, a, b), q = pop(t, a + 0.02, 0.24); return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><Img src={g4(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${mix(from[0], from[1], p) + 0.06 * (1 - soft(t, a, 0.3))})`, filter }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.42) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 60%, rgba(0,0,0,.4) 100%)" }} />{children}<Box x={40} y={236} w={1000} s={{ textAlign: "center", font: `400 118px/1.02 ${LIL}`, color: "#fff", ...out(20), transform: `scale(${mix(0.85, 1, q)})` }}>{text}{sub && <div style={{ font: `400 70px/1.15 ${LIL}`, color: YEL, ...out(14), marginTop: 8 }}>{sub}</div>}</Box></AbsoluteFill>; };

const FEED: Post[] = [
  { img: g4("monkeys.webp"), user: "just.one.more", text: "wait for it…" }, { img: g4("tanuki.webp"), user: "brain.off", text: "part 1 of 48", pos: "50% 20%" }, { img: g4("cats.webp"), user: "chaos.daily", text: "why am I still watching" }, { img: g4("raccoon.webp"), user: "3am.club", text: "you should be asleep" }, { img: g4("pandayawn.webp"), user: "no.thoughts", text: "again again again" },
];
const PH = { w: 700, h: 700 * 2.115 };
const Phone: React.FC<{ x: number; y: number; w: number; r?: number; children: React.ReactNode; s?: number }> = ({ x, y, w, r = 0, children, s = 1 }) => <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `rotate(${r}deg) scale(${s})`, transformOrigin: "50% 60%" }}><Shell w={w} bg="#0b0a09">{children}</Shell></div>;

const Captions: React.FC = () => {
  const t = useT(), g = groupAt(useGroups(ID, 16, 3), t); if (!g || t >= END - 0.01) return null;
  const now = nowOf(g, t), txt = g.w.map((w) => clean(w[0])).join(" "), p = pop(t, g.a - 0.04, 0.16), q = Math.max(t, g.a + 0.03), yy = q >= WHY && q < TRY ? 712 : q >= TRY && q < QUIT ? 1452 : 1330, sz = txt.length > 14 ? 92 : txt.length > 10 ? 104 : 118;
  return <Box x={50} y={yy} w={940} s={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 24px", transform: `translateY(-50%) scale(${mix(0.88, 1, p)})` }}>{g.w.map((w, i) => <span key={i} style={{ font: `400 ${sz}px/1.1 ${LIL}`, color: i === now ? YEL : "#fff", ...out(sz * 0.17), filter: "drop-shadow(0 7px 10px rgba(30,10,0,.4))" }}>{clean(w[0])}</span>)}</Box>;
};

const Room: React.FC = () => {
  const t = useT(), calm = io(t, SLOW, 0.35) * (1 - io(t, GRAB - 0.05, 0.2));
  let z = 1 + 0.012 * t, cy = 985, ty = 985;
  if (t >= POP && t < INST) z = 1.07 + 0.02 * (t - POP);
  if (t >= SLOW && t < GRAB) z = 1.02 + 0.055 * (t - SLOW);
  if (t >= GRAB && t < FOC) z = 1.0 + 0.012 * (t - GRAB);
  if (t >= FOC && t < WHY) z = 1.0 + 0.035 * (t - FOC);
  if (t >= WHY) z = 1.0;
  if (t >= CTA) { z = 1.2 + 0.012 * (t - CTA); cy = 985; ty = 1010; }
  if (t >= QUIT && t < CTA) z = 1.06 + 0.012 * (t - QUIT);
  const [sx, sy] = shake(t, POP, 0.9), [s2x, s2y] = shake(t, FOC, 0.7, 0.9), [s3x, s3y] = shake(t, WHY + 1.36, 1);
  const ph = pop(t, GRAB + 0.02, 0.4) * (1 - io(t, FOC + 0.1, 0.4)), lk = soft(t, WHY - 0.02, 0.4) * (1 - 0), locked = WHY + 1.36;
  return (
    <Cam z={z * (sx || s2x || s3x ? 1.02 : 1)} cy={cy} ty={ty} dx={sx + s2x + s3x} dy={sy + s2y + s3y} filter={calm > 0 ? `saturate(${1 - 0.8 * calm}) brightness(${1 - 0.08 * calm})` : undefined}>
      <Take id={ID} />
      <On a={WHY + 1.3} b={TRY}><Box x={340} y={232} s={{ transform: `scale(${pop(t, NAME - 0.05, 0.34)})` }}><Img src={g1("logo-mascot.png")} style={{ width: 400, height: 400, borderRadius: 92, display: "block", boxShadow: "0 30px 60px rgba(60,30,10,.35)" }} /></Box></On>
      <Corn l="b" />
      <On a={POP} b={INST}><Big word="POPCORN" a={POP} y={276} size={196} fall={INST - 0.55} seed={1} fill="#c41919" edge={CREAM} /><Big word="BRAIN" a={W("brain")} y={494} size={236} fall={INST - 0.5} seed={4} fill="#c41919" edge={CREAM} /></On>
      <On a={QUIT} b={CTA}><Big word="JUST" a={QUIT + 0.16} y={330} size={140} fall={CTA - 0.42} seed={3} fill="#fff6e3" edge="#c41919" /><Big word="BRAIN" a={W("brain", 1) - 0.42} y={482} size={236} fall={CTA - 0.4} seed={4} fill="#c41919" edge={CREAM} /></On>
      <Take id={ID} cut />
      {ph > 0.01 && t < WHY && <Phone x={800} y={mix(1960, 1010, ph)} w={330} r={5}><Feed w={318} h={680} posts={FEED} swipes={[GRAB + 0.42, W("swipe"), W("again") + 0.12]} d={0.26} top={44} /></Phone>}
      <On a={WHY - 0.02} b={TRY}><Phone x={540} y={mix(1990, 1196, lk)} w={372} s={1 + 0.05 * lin(t, locked - 0.25, locked) * (1 - lin(t, locked, locked + 0.12))}><div style={{ position: "absolute", inset: 0, background: `radial-gradient(60% 34% at 50% 38%, ${t < locked ? "rgba(255,190,90,.55)" : "rgba(196,25,25,.5)"}, #12110d 80%)` }} /><div style={{ position: "absolute", top: 178, width: "100%", display: "flex", justifyContent: "center" }}><Padlock s={130} c={CREAM} hole="#2a1712" p={lin(t, locked - 0.1, locked)} /></div></Phone></On>
      <Corn l="a" />
    </Cam>
  );
};

/** The phone up close: the feed runs, then WeLockIn slams shut; then every app is still there. */
const Close: React.FC = () => {
  const t = useT(); if (t < TRY - 1e-4 || t >= QUIT - 1e-4) return null;
  const inn = soft(t, TRY, 0.42), k = PH.w / 400, scr = PH.w * 0.945, [sx] = shake(t, STOP, 1), home = t >= KEEP, x0 = 540;
  const sw = [TRY + 0.42, W("doomscroll$") + 0.02], pops = sw.flatMap((a, j) => [0, 1, 2, 3, 4].map((i) => [a + 0.1 + i * 0.02, i, j] as const));
  const grid = ["tiktok", "instagram", "youtube", "snapchat", "whatsapp", "spotify", "googlemaps", "googlecalendar", "notion", "gmail", "duolingo", "netflix", "x", "reddit", "googlechrome", "telegram"], soc = new Set(["tiktok", "instagram", "youtube", "snapchat", "netflix", "x", "reddit"]);
  return (
    <AbsoluteFill style={{ background: "#b9a68e", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: "blur(26px) brightness(.8) saturate(1.05)", transform: "scale(1.08)" }}><Take id={ID} /></AbsoluteFill>
      {pops.map(([a, i, j]) => { const q = t - a; if (q < 0 || t >= STOP + 0.02 && q > 0.9 || q > 1.2) return null; const ang = -Math.PI / 2 + (i - 2) * 0.52, v = 1250 + i * 70, X = x0 + Math.cos(ang) * v * q * 0.62 + (i - 2) * 80, Y = 420 + Math.sin(ang) * v * q + 1500 * q * q; return <Img key={`${j}${i}`} src={g4(`pop/k0${(i * 3 + j) % 10}.png`)} style={{ position: "absolute", left: X - 75, top: Y - 75, width: 150, transform: `rotate(${(i - 2) * 60 + q * 300}deg) scale(${Math.min(1, 0.3 + q * 8)})`, filter: "drop-shadow(0 12px 12px rgba(40,20,0,.35))" }} />; })}
      <div style={{ position: "absolute", left: x0 - PH.w / 2 + sx, top: mix(1950, 236, inn), width: PH.w, transform: `scale(${1 + 0.008 * (t - TRY)})` }}>
        <Shell w={PH.w} bg="#000">
          {!home ? <><Feed w={scr} h={PH.h * 0.974} posts={FEED.slice(1)} swipes={sw} d={0.34} top={62 * k} pull={t > STOP - 0.18 ? 0.12 * Math.sin(Math.PI * lin(t, STOP - 0.18, STOP + 0.2)) : 0} /><Blocked w={scr} h={PH.h * 0.974} a={STOP} nudge={W("let")} />{sw.map((a) => <Finger key={a} a={a} x={scr * 0.6} y={PH.h * 0.62} dy={-300} d={0.34} />)}<Finger a={W("let") - 0.02} x={scr * 0.5} y={PH.h * 0.62} dy={-70} d={0.18} /></>
            : <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg,#ffcf8f 0%,#f08a63 42%,#8c3b5a 100%)" }}><div style={{ position: "absolute", top: 24 * k, left: 34 * k, right: 30 * k, display: "flex", justifyContent: "space-between", color: "#fff", font: `650 ${17 * k}px ${INT}` }}><span>9:41</span><span>●●●</span></div>
              {grid.map((a, i) => { const at = KEEP + 0.06 + (i % 4) * 0.045 + Math.floor(i / 4) * 0.07, p = pop(t, at, 0.3), L = soc.has(a), hop = Math.max(0, Math.sin(Math.PI * lin(t, W("all") + i * 0.035, W("all") + 0.3 + i * 0.035))) * 0.1; return <div key={a} style={{ position: "absolute", left: (22 + (i % 4) * 90) * k, top: (92 + Math.floor(i / 4) * 104) * k, width: 66 * k, transform: `scale(${p * (1 + hop)})` }}><AppIcon id={a} s={66 * k} />{L && <div style={{ position: "absolute", right: -9 * k, top: -9 * k }}><LockChip s={27 * k} p={pop(t, W("apps") + 0.02 + i * 0.03, 0.24)} /></div>}<div style={{ font: `550 ${11.5 * k}px ${INT}`, color: "#fff", textAlign: "center", marginTop: 5 * k, whiteSpace: "nowrap", textShadow: "0 1px 4px rgba(0,0,0,.35)" }}>{APPS[a].n}</div></div>; })}</div>}
        </Shell>
      </div>
    </AbsoluteFill>
  );
};

const End: React.FC = () => { const t = useT(); if (t < END - 1e-4) return null; const a = END, p = pop(t, a, 0.36), q = soft(t, a + 0.1, 0.35), fall = 1 - soft(t, a, 0.5); return (
  <AbsoluteFill style={{ background: `repeating-linear-gradient(90deg, #c41919 0 108px, #fff3dc 108px 216px)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(60,0,0,.28) 0%, rgba(60,0,0,0) 22%, rgba(60,0,0,0) 78%, rgba(60,0,0,.28) 100%), radial-gradient(70% 45% at 50% 42%, rgba(255,250,240,.25), rgba(90,10,0,.22) 100%)" }} />
    <Box x={110} y={330} w={860} h={1010} s={{ borderRadius: 430, background: "#fff6e3", boxShadow: "0 0 0 16px #c41919, 0 0 0 30px #fff6e3, 0 40px 90px rgba(70,0,0,.45)", transform: `scale(${mix(0.9, 1, p)})` }} />
    <Box x={390} y={430} s={{ transform: `scale(${p})` }}><Img src={g1("logo-mascot.png")} style={{ width: 300, height: 300, borderRadius: 68, display: "block", boxShadow: "0 22px 50px rgba(80,30,10,.35)" }} /></Box>
    <Box x={110} y={768} w={860} s={{ textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}><div style={{ font: `400 120px/1.0 ${LIL}`, color: "#c41919" }}>Download now</div><div style={{ font: `700 48px/1.25 ${SANS}`, color: "#4a2a1e", marginTop: 18, letterSpacing: -0.5 }}>Free on iPhone, Mac & Windows</div></Box>
    <Badge a={a + 0.22} y={1040} w={590} />
    {Array.from({ length: 16 }, (_, i) => { const r1 = ((i * 61) % 97) / 97, r2 = ((i * 37) % 89) / 89, u = t - a - 0.25 - i * 0.17; if (u < 0) return null; const y = -160 + 500 * u + 1500 * u * u, s = 96 + 50 * r2; return y > 1700 ? null : <Img key={i} src={g4(`pop/k0${i % 10}.png`)} style={{ position: "absolute", left: (r1 < 0.5 ? r1 * 300 : 1080 - (1 - r1) * 300) - s / 2, top: y, width: s, transform: `rotate(${i * 47 + u * (r1 - 0.5) * 500}deg)`, filter: "drop-shadow(0 12px 12px rgba(60,0,0,.35))" }} />; })}
    <Img src={staticFile("work/ugc4/pop/pile.webp")} style={{ position: "absolute", left: 0, top: 0, width: 1080, transform: `translateY(${60 + fall * 560}px)` }} />
  </AbsoluteFill>); };

export const E172: React.FC = () => {
  const t = useT(), h = lin(t, POP - 0.12, POP);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Room />
      <Meme src="panda.webp" a={INST} b={SLOW} from={[1.02, 1.12]} text="my brain:" sub="“ANOTHER ONE”"><Corn l="a" /></Meme>
      <Meme src="pug.webp" a={BORE} b={GRAB} from={[1.0, 1.06]} text="real life" filter="saturate(.75)"><Corn l="a" /></Meme>
      {t < POP && <Box x={40} y={232} w={1000} s={{ textAlign: "center", opacity: 1 - h, transform: `scale(${1 - 0.1 * h})` }}><div style={{ font: `400 100px/1.06 ${LIL}`, color: "#fff", ...out(18), filter: "drop-shadow(0 8px 12px rgba(40,15,0,.35))" }}>“5 more minutes”</div><div style={{ font: `400 100px/1.1 ${LIL}`, color: YEL, ...out(18), filter: "drop-shadow(0 8px 12px rgba(40,15,0,.35))" }}>does this to you</div></Box>}
      <On a={W("can't")} b={WHY}><Box x={40} y={300} w={1000} s={{ textAlign: "center", font: `400 104px/1.06 ${LIL}`, color: "#fff", ...out(18), transform: `scale(${mix(0.8, 1, pop(t, W("can't"), 0.26))})` }}>you, trying<br /><span style={{ color: YEL }}>to study</span></Box></On>
      <Close />
      <Badge a={W("off")} b={END} x={520} y={1452} w={560} />
      <Captions />
      <End />
    </AbsoluteFill>
  );
};
export const TAIL172 = 3.0;
