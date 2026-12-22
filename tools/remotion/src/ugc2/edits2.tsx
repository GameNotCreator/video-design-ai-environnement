// The seven "v2" edits: same clips, new order of the lines, new sets, new light, new memes, new voices.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, Demo, DubCtx, Feed, Lock, SANS, SelectApps, Sprite, ease, fmt, lin, mix, pop, useT } from "../ugc/kit";
import { Abs, AppBadge, BEB, BLK, BRI, Cap2, Captions2, Dialog, Emo, End2, INS, Key, Logo, MARK, MONO, Me, Note, On, PhoneMonster, Photo, PopOut, Slap, T2, Tape, camera, io } from "./kit2";

const u = (f: string) => staticFile(`ugc/${f}`);
const DEMO = { time: [360, 212, 606, 300], hard: [322, 150, 640, 392], lock: [470, 0, 340, 380] } as Record<string, [number, number, number, number]>;
const S = (id: string, k: string) => T2[id].segs.find((s) => s[0] === k)![1];
export type Def = { id: string; lang: "fr" | "en"; tail: number; cap: Cap2; capY: (t: number) => number; hide?: [number, number][]; tone?: "cream" | "red" | "ink"; cta?: string; line?: string; Film: React.FC };

// ═════════ 153 · collage on school paper
const Sheet: React.FC<{ c: string; line: string; children?: React.ReactNode }> = ({ c, line }) => <AbsoluteFill style={{ background: c, backgroundImage: `linear-gradient(${line} 2.5px, transparent 2.5px), linear-gradient(90deg, ${line} 2.5px, transparent 2.5px)`, backgroundSize: "68px 68px" }} />;
const CUT = { filter: "drop-shadow(9px 0 0 #fff) drop-shadow(-9px 0 0 #fff) drop-shadow(0 -9px 0 #fff) drop-shadow(0 14px 22px rgba(0,0,0,.35))" };
const cam153: Key[] = [[0, { z: 1.02, x: 640, y: 955 }], [1.57, { z: 1.18, x: 420, y: 945, r: -2 }], [2.67, { z: 1.0, x: 600, y: 965 }], [4.38, { z: 1.45, x: 560, y: 845, r: 3 }], [5.13, { z: 1.0, x: 430, y: 1005 }], [7.43, { z: 0.94, x: 640, y: 1125 }], [9.03, { z: 1.1, x: 430, y: 985 }], [10.52, { z: 1.4, x: 540, y: 925, r: -3 }], [11.02, { z: 0.96, x: 420, y: 1135 }], [12.63, { z: 1.04, x: 560, y: 1025 }], [14.37, { z: 1.12, x: 540, y: 1000 }], [15.73, { z: 1.0, x: 540, y: 985 }]];
const Jan: React.FC<{ a: number }> = ({ a }) => { const t = useT(), ex = [11, 13, 14, 18, 20]; return (
  <div style={{ width: 600, background: "#fffdf7", boxShadow: "0 20px 44px rgba(0,0,0,.34)" }}><div style={{ background: C.red, color: "#fff", font: `400 84px ${MARK}`, textAlign: "center", padding: "4px 0 12px" }}>JANVIER</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", padding: "12px 14px 18px", gap: 4 }}>{Array.from({ length: 28 }, (_, i) => { const k = ex.indexOf(i), p = k < 0 ? 0 : ease(t, a + 0.35 + k * 0.16, 0.14); return <div key={i} style={{ position: "relative", height: 74, font: `700 42px ${SANS}`, color: p > 0.5 ? C.red : "#8a8172", display: "grid", placeItems: "center" }}>{i + 1}{p > 0 && <svg viewBox="0 0 80 74" style={{ position: "absolute", inset: 0 }}><ellipse cx="40" cy="37" rx="33" ry="29" fill="none" stroke={C.red} strokeWidth="6" strokeDasharray="200" strokeDashoffset={200 * (1 - p)} transform="rotate(-12 40 37)" /></svg>}</div>; })}</div></div>); };
const Film153: React.FC = () => {
  const t = useT(), bg = t < 1.57 ? ["#C41919", "rgba(255,255,255,.13)"] : t < 2.67 ? ["#F5F0E8", "#d8cdb9"] : t < 5.13 ? ["#1d1916", "rgba(255,255,255,.08)"] : t < 9.03 ? ["#F5F0E8", "#d8cdb9"] : t < 11.02 ? ["#C41919", "rgba(255,255,255,.13)"] : t < 14.37 ? ["#dfe7ee", "#c2cfdb"] : ["#F5F0E8", "#d8cdb9"];
  return (
    <>
      <Sheet c={bg[0]} line={bg[1]} />
      <On a={10.52} b={11.02}>{Array.from({ length: 7 }, (_, i) => <Abs key={i} x={(i % 2) * -160 - 60} y={i * 270 - 30} s={{ font: `400 270px ${BLK}`, color: "rgba(255,255,255,.2)", whiteSpace: "nowrap", letterSpacing: -10 }}>NON NON NON</Abs>)}</On>
      <Me id="153" shot={camera(cam153, t)} style={CUT} />
      <On a={0} b={1.57}><PhoneMonster a={-0.3} x={40} y={330} w={330} eats={["maths", "droit", "éco"]} /><Slap a={-1} x={420} y={236} r={3}><div style={{ font: `400 96px ${MARK}`, lineHeight: 0.98, color: "#fff", textShadow: "0 6px 0 rgba(0,0,0,.45)" }}>il bouffe<br />mes révisions</div></Slap></On>
      <Slap a={1.62} b={2.67} x={520} y={232} r={5}><Photo src="raccoon.webp" w={370} h={360} pos="40% 20%" zoom={1.15} cap="toi, à 2h du mat" /></Slap><On a={1.62} b={2.67}><Tape x={630} y={214} r={8} /></On>
      <Slap a={2.72} b={4.38} x={70} y={222} r={-3}><Jan a={2.72} /></Slap>
      <Slap a={4.42} b={5.13} x={96} y={236} r={-5}><div style={{ font: `400 120px ${MARK}`, whiteSpace: "nowrap", color: "#fff", background: C.red, padding: "0 36px 12px", boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}>AU SECOURS</div></Slap>
      <Slap a={5.5} b={7.43} x={560} y={240} r={5}><Photo w={350} h={360} cap="la team"><AbsoluteFill style={{ background: "#efd9b8" }} /><Abs x={0} y={150}><Sprite n="mascot" size={280} t0={5} fps={6} /></Abs>{[["cool", 40, 20], ["joy", 200, 40], ["flushed", 220, 210]].map(([n, x, y], i) => <Abs key={i} x={x as number} y={y as number}><Sprite n={`e-${n}`} size={120} t0={5} /></Abs>)}</Photo></Slap><On a={5.5} b={7.43}><Tape x={690} y={216} r={-6} /></On>
      <Logo a={6.75} b={7.43} x={250} y={430} s={300} r={-6} />
      <On a={7.43} b={9.03}><Abs x={66} y={214} s={{ transform: "rotate(-2deg)" }}><div style={{ font: `400 84px ${MARK}`, color: C.ink, marginBottom: 8 }}>tu règles, tu bosses</div></Abs><Demo a={7.47} b={9.03} from={6.3} crop={DEMO.time} x={70} y={385} w={850} rad={8} /><Tape x={-6} y={376} r={-36} /><Tape x={800} y={372} r={34} /></On>
      {/* two-choice meme, drawn with our own faces */}
      <Slap a={9.2} b={10.52} x={480} y={224} r={2}><div style={{ width: 450, background: "#fff", boxShadow: "0 18px 44px rgba(0,0,0,.4)", font: `800 50px ${SANS}`, color: C.ink, letterSpacing: -1.4, lineHeight: 1.05 }}>{[["huff", "réviser"], ["partyface", "« juste un TikTok »"]].map(([e, x], i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: 16, borderTop: i ? "6px solid #111" : 0 }}><Sprite n={`e-${e}`} size={140} t0={9} /><span>{x}</span></div>)}</div></Slap>
      <On a={11.02} b={12.63}><Demo a={11.04} b={12.63} from={25.8} hold={27.2} crop={DEMO.lock} x={480} y={230} w={440} rad={8} /><Tape x={440} y={210} r={-30} /><Tape x={800} y={206} r={26} /><Slap a={11.5} x={70} y={290} r={-8}><div style={{ font: `400 92px ${MARK}`, color: C.red, lineHeight: 1 }}>c'est<br />fermé,<br />reviens<br />après</div></Slap></On>
      <Slap a={12.8} b={14.37} x={70} y={232} r={-4}><Note c="#ffd9d2" w={430} who="22:04 · WeLockIn">Rose veut sortir…</Note></Slap><Slap a={13.3} b={14.37} x={520} y={250} r={5}><Note w={400} who="Léa">on t'a vue Rose</Note></Slap><Slap a={13.76} b={14.37} x={290} y={500} r={-2}><Note c="#cfe6d2" w={470} who="Sam">retourne à ta place</Note></Slap>
      <On a={14.37} b={15.73}><Abs x={70} y={240} w={860} s={{ textAlign: "center", whiteSpace: "nowrap", font: `400 104px ${MARK}`, color: C.ink }}>merci la team<svg width="640" height="40" viewBox="0 0 640 40" style={{ display: "block", margin: "0 auto" }}><path d="M8 24 Q160 4 320 22 T632 14" fill="none" stroke={C.red} strokeWidth="13" strokeLinecap="round" strokeDasharray="660" strokeDashoffset={660 * (1 - ease(t, 14.7, 0.4))} /></svg></Abs><Emo n="clap" a={15.0} x={170} y={520} s={210} r={-10} /></On>
      <AppBadge a={16.2} b={18} y={290} r={-3} />
    </>
  );
};

// ═════════ 154 · in front of a giant phone
const Wall: React.FC<{ v?: number; blur?: number }> = ({ v = 1, blur = 7 }) => { const t = useT(); return <AbsoluteFill style={{ background: "#0d1420", filter: `blur(${blur}px)`, transform: "scale(1.06)" }}>{[0, 1, 2].map((i) => <Feed key={i} x={-10 + i * 368} y={-60 + (i % 2) * -190} w={350} h={760} speed={(1.6 + i * 0.35) * v} seed={i * 3} rad={40} />)}{[0, 1, 2].map((i) => <Feed key={i + 9} x={-10 + i * 368} y={720 + (i % 2) * -190} w={350} h={760} speed={(1.9 - i * 0.2) * v} seed={i * 3 + 7} rad={40} />)}{[0, 1, 2].map((i) => <Feed key={i + 19} x={-10 + i * 368} y={1500 + (i % 2) * -190} w={350} h={760} speed={1.4 * v} seed={i + 2} rad={40} />)}<AbsoluteFill style={{ background: `rgba(9,20,38,${mix(0.5, 0.42, Math.sin(t) * 0.5 + 0.5)})` }} /></AbsoluteFill>; };
const Sky: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg,#cfe0f4 0%,#eef4fb 60%,#dbe6f2 100%)" }} />;
const cam154: Key[] = [[0, { z: 1.12, x: 560, y: 960 }], [1.97, { z: 1.05, x: 560, y: 1050 }], [3.5, { z: 1.32, x: 560, y: 960 }], [4.47, { z: 1.12, x: 600, y: 1130 }], [6.4, { z: 1.05, x: 550, y: 1130 }], [7.93, { z: 1.12, x: 560, y: 1000 }], [9.4, { z: 1.05, x: 560, y: 1080 }, 0.3], [16.07, { z: 1.16, x: 560, y: 960 }]];
const Violin: React.FC = () => { const t = useT(), b = Math.sin(t * 9) * 26; return <svg width="330" height="300" viewBox="0 0 330 300"><g transform="rotate(-32 165 150)"><rect x="152" y="-8" width="24" height="130" rx="8" fill="#3b2415" /><path d="M164 100 C215 95 225 140 200 160 C190 170 196 180 208 192 C240 225 210 280 164 280 C118 280 88 225 120 192 C132 180 138 170 128 160 C103 140 113 95 164 100Z" fill="#b8622a" stroke="#6b3413" strokeWidth="7" /><path d="M157 10 V240 M171 10 V240" stroke="#f3e6cf" strokeWidth="3" /><rect x="142" y="196" width="44" height="10" fill="#3b2415" /></g><g transform={`translate(${b} ${b * 0.5}) rotate(28 165 170)`}><rect x="10" y="166" width="310" height="9" rx="4" fill="#5c3a22" /><rect x="22" y="177" width="286" height="4" fill="#efe6d4" /></g></svg>; };
const Film154: React.FC = () => {
  const t = useT(), p = lin(t, 0.1, 1.5);
  const apps: [string, number, string][] = [["TikTok", 1, "#C41919"], ["Insta", 0.62, "#d96a5a"], ["Messages", 0.3, "#93a7bf"], ["Notes de cours", 0.05, "#93a7bf"]];
  const pop3 = t >= 10.23 && t < 16.07;
  return (
    <>
      {t < 4.47 ? <Wall v={t < 1.97 ? 1.3 : 0.7} /> : <Sky />}
      <On a={7.93} b={10.23}><Img src={u("logo-mascot.png")} style={{ position: "absolute", left: 130, top: 210 - 40 * ease(t, 9.36, 0.4), width: 820, height: 820, borderRadius: 180, transform: `scale(${mix(0.3, 1, io(t, 9.36, 0.45))})`, opacity: lin(t, 9.36, 9.45), boxShadow: "0 40px 90px rgba(20,40,70,.35)" }} /></On>
      <On a={6.4} b={7.93}><Abs x={70} y={225} s={{ font: `800 80px ${BRI}`, letterSpacing: -3, color: C.ink }}>Ma journée</Abs><Abs x={70} y={420} w={880} s={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 12 }}>{Array.from({ length: 24 }, (_, i) => { const k = i >= 17 || i === 13 || i === 9, q = k ? pop(t, 6.6 + (i - 8) * 0.045, 0.2) : 1; return <div key={i} style={{ height: 104, borderRadius: 22, background: k ? C.red : "#fff", transform: `scale(${q})`, display: "grid", placeItems: "center", font: `800 42px ${BRI}`, color: k ? "#fff" : "#9fb0c4" }}>{i}h</div>; })}</Abs></On>
      <On a={4.47} b={6.4}><Abs x={60} y={225 + (1 - ease(t, 4.5, 0.35)) * 500} w={820} h={900} s={{ background: "#fff", borderRadius: 60, boxShadow: "0 30px 80px rgba(20,40,70,.28)" }}><Abs x={44} y={34} s={{ font: `800 74px ${BRI}`, letterSpacing: -3, color: C.ink }}>Les plus utilisées</Abs>{apps.map(([n, v, c], i) => <Abs key={n} x={44} y={150 + i * 118} w={740}><div style={{ font: `700 46px ${SANS}`, color: "#40382f" }}>{n}</div><div style={{ marginTop: 8, height: 36, borderRadius: 18, width: 720 * v * ease(t, 4.75 + i * 0.13, 0.5), background: c }} /></Abs>)}</Abs></On>
      {!pop3 && <Me id="154" shot={camera(cam154, t)} style={{ filter: "drop-shadow(0 0 40px rgba(10,25,50,.45))" }} />}
      <On a={0} b={1.97}><Abs x={60} y={222} w={890} s={{ textAlign: "center", color: "#fff", textShadow: "0 6px 26px rgba(0,0,0,.7)" }}><div style={{ font: `800 78px ${BRI}`, letterSpacing: -3 }}>ton temps d'écran hier :</div><div style={{ font: `800 250px/1 ${BRI}`, letterSpacing: -12, fontVariantNumeric: "tabular-nums", color: t > 1.5 ? "#ff5148" : "#fff" }}>{t > 1.5 ? "?? h" : `${Math.floor(p * 23) % 10} h ${String(Math.floor(p * 777) % 60).padStart(2, "0")}`}</div></Abs></On>
      <On a={1.97} b={3.5}>{["pas le temps", "trop de cours", "demain promis"].map((x, i) => <Slap key={x} a={2.1 + i * 0.4} x={[70, 470, 180][i]} y={[230, 330, 450][i]} r={[-3, 3, -1][i]}><div style={{ font: `800 74px ${BRI}`, letterSpacing: -2.5, background: "#fff", color: C.ink, borderRadius: 24, padding: "8px 30px 18px", boxShadow: "0 14px 34px rgba(0,0,0,.35)" }}>{x}</div></Slap>)}</On>
      <On a={3.5} b={4.47}><Abs x={350} y={215} s={{ transform: `scale(${pop(t, 3.5, 0.2)})` }}><Violin /></Abs><Abs x={70} y={520} w={880} s={{ textAlign: "center", font: `800 62px ${BRI}`, letterSpacing: -2, color: "#fff", textShadow: "0 4px 18px #000" }}>le plus petit violon du monde</Abs></On>
      <Slap a={7.04} b={7.93} x={330} y={690} r={-6}><div style={{ font: `800 124px ${BRI}`, letterSpacing: -6, color: "#fff", background: C.red, padding: "0 40px 22px", borderRadius: 24, boxShadow: "0 20px 44px rgba(0,0,0,.3)" }}>largement.</div></Slap>
      <Slap a={8.1} b={9.32} x={170} y={330} r={-3}><div style={{ font: `800 84px ${BRI}`, letterSpacing: -3.5, background: "#fff", color: C.ink, borderRadius: 28, padding: "10px 36px 22px", boxShadow: "0 14px 34px rgba(20,40,70,.25)" }}>« encore une app… »</div></Slap>
      {/* three steps: the real screens fill the page, the speaker pops out of a disc */}
      <On a={10.23} b={12.73}><Abs x={70} y={216} s={{ font: `800 84px ${BRI}`, letterSpacing: -3.5, color: C.ink }}>1 · coche les coupables</Abs><SelectApps a={10.3} x={90} y={330} w={720} /></On>
      <On a={12.73} b={14.0}><Abs x={70} y={216} s={{ font: `800 84px ${BRI}`, letterSpacing: -3.5, color: C.ink }}>2 · règle la durée</Abs><Demo a={12.77} b={14} from={6.6} crop={DEMO.time} x={70} y={360} w={880} rad={46} /></On>
      <On a={14.0} b={16.07}><Abs x={70} y={216} s={{ font: `800 84px ${BRI}`, letterSpacing: -3.5, color: C.ink }}>3 · et c'est verrouillé</Abs><Demo a={14.04} b={16.07} from={9.5} hold={11} crop={DEMO.hard} x={70} y={360} w={880} rad={46} /></On>
      {pop3 && <PopOut id="154" cx={690} cy={1140} R={225} z={0.62} a={10.23} />}
      {/* barrier tape across the picture on "impossible" */}
      <On a={14.5} b={16.07}>{[[-9, 720, 1], [6, 830, -1]].map(([r, y, d], i) => <Abs key={i} x={-120} y={y} w={1320} h={92} s={{ background: C.red, transform: `rotate(${r}deg) translateX(${(1 - ease(t, 14.52 + i * 0.12, 0.25)) * 1300 * d}px)`, font: `800 64px ${BRI}`, letterSpacing: -1, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", lineHeight: "80px", boxShadow: "0 10px 26px rgba(0,0,0,.25)" }}>{"  VERROUILLÉ   ×   REVIENS À LA FIN   ×   VERROUILLÉ   ×"}</Abs>)}</On>
      <AppBadge a={16.2} b={18} x={510} y={270} />
    </>
  );
};

// ═════════ 155 · night corridor, words behind him
const Behind: React.FC<{ a: number; b: number; y: number; size: number; c?: string; children: React.ReactNode; x?: number; o?: number }> = ({ a, b, y, size, c = "#fff", children, x = 540, o = 1 }) => { const t = useT(); return t < a || t >= b ? null : <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${mix(1.25, 1, ease(t, a, 0.25)) + 0.015 * (t - a)})`, font: `400 ${size}px ${BLK}`, letterSpacing: -size * 0.055, color: c, whiteSpace: "nowrap", opacity: o * lin(t, a, a + 0.08), lineHeight: 0.92, textAlign: "center" }}>{children}</div>; };
const cam155: Key[] = [[0, { z: 1.5, x: 540, y: 960 }], [1.4, { z: 1.7, x: 540, y: 990 }], [2.63, { z: 1.4, x: 540, y: 900 }], [4.6, { z: 1.5, x: 680, y: 1040 }], [6.33, { z: 1.35, x: 540, y: 840 }], [7.97, { z: 1.0, x: 540, y: 900 }], [12.37, { z: 1.75, x: 540, y: 980 }], [13.42, { z: 1.45, x: 540, y: 900 }], [14.73, { z: 1.3, x: 540, y: 860 }], [15.97, { z: 1.55, x: 540, y: 950 }]];
const ICON = [["TIKTOK", 326, 313], ["INSTAGRAM", 115, 313], ["REDDIT", 220, 313], ["SNAPCHAT", 220, 434]] as const;
const Mug: React.FC<{ i: number; a: number }> = ({ i, a }) => { const t = useT(), [n, cx, cy] = ICON[i], s = 190 / 66, p = ease(t, a, 0.2); return (
  <Abs x={70 + (i % 2) * 450} y={330 + Math.floor(i / 2) * 440 + (1 - p) * 120} w={410} s={{ opacity: p }}><div style={{ position: "relative", margin: "0 auto", width: 190, height: 190, borderRadius: 46, overflow: "hidden", boxShadow: "0 14px 30px rgba(0,0,0,.4)" }}><Img src={u("select-apps.webp")} style={{ position: "absolute", maxWidth: "none", width: 540 * s, left: -(cx - 33) * s, top: -(cy - 33) * s }} /></div><div style={{ margin: "-8px auto 0", width: 380, background: "#15120f", color: "#fff", font: `700 48px ${MONO}`, letterSpacing: -2, textAlign: "center", padding: "10px 0 16px", border: "5px solid #fff", boxSizing: "border-box" }}>{n}<div style={{ fontSize: 34, color: "#ff8b80" }}>stole my evening</div></div></Abs>); };
const Film155: React.FC = () => {
  const t = useT(), sh = camera(cam155, t), jail = t >= 7.97 && t < 12.37, bars = ease(t, 9.62, 0.18);
  const clock = 23 * 60 + mix(0, 120, Math.pow(lin(t, 3.3, 5.5), 1.4));
  return (
    <>
      {!jail && <><Me id="155" shot={sh} room blur={5} /><AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 45%, rgba(0,0,0,0) 30%, rgba(0,0,10,.55) 100%)" }} /></>}
      <Behind a={1.4} b={2.63} y={256} size={204} c="#ff3b30">ACCESS</Behind>
      <On a={2.63} b={6.33}><Abs x={0} y={250} w={1080} s={{ textAlign: "center", font: `400 330px ${BLK}`, letterSpacing: -20, fontVariantNumeric: "tabular-nums", color: t > 5.4 ? "#ff4a41" : "#e9f0ff", textShadow: "0 0 70px rgba(90,150,255,.6)" }}>{String(Math.floor(clock / 60) % 24).padStart(2, "0")}:{String(Math.floor(clock % 60)).padStart(2, "0")}</Abs></On>
      <Behind a={12.37} b={13.42} y={270} size={300} c={C.red}>NOPE</Behind><Behind a={13.42} b={14.73} y={236} size={158}>NOT EVEN<br />THE LOCK</Behind>
      <On a={14.73} b={15.97}><Abs x={0} y={250} w={1080} s={{ textAlign: "center", font: `italic 400 330px/0.8 ${INS}`, letterSpacing: -12, color: "#ffe6bd", textShadow: "0 0 60px rgba(255,170,80,.6)" }}>my<br />evenings</Abs></On>
      {!jail && <Me id="155" shot={sh} style={{ filter: "drop-shadow(0 0 30px rgba(0,0,0,.5))" }} />}
      <Dialog a={0} b={1.4} x={110} y={232} title="discipline.exe" text={"discipline.exe is\nnot the problem."} btn={["Blame me", "OK"]} /><Dialog a={0.62} b={1.4} x={180} y={330} title="access.exe" text={"TikTok has full access\nto your evening."} btn={["Allow", "Fix it"]} />
      <Slap a={4.72} b={6.33} x={64} y={600} r={-5}><Photo src="raccoon.webp" w={310} h={280} pos="40% 20%" zoom={1.1 + 0.2 * lin(t, 4.7, 6.3)} cap={"last one\nI swear"} font={BLK} /></Slap>
      <Logo a={7.12} b={7.97} x={540} y={420} s={330} />
      {jail && <><AbsoluteFill style={{ background: "#cfc6b8" }} />{Array.from({ length: 12 }, (_, i) => <Abs key={i} y={250 + i * 120} w={1080} h={i % 2 ? 4 : 9} s={{ background: "rgba(40,30,24,.32)" }} />)}
        <Abs x={70} y={214} s={{ font: `400 92px ${BLK}`, letterSpacing: -5, color: C.ink }}>{t < 10.56 ? "the suspects" : "time to serve"}</Abs>
        {t < 10.56 ? ICON.map((_, i) => <Mug key={i} i={i} a={8.05 + i * 0.28} />) : <Abs x={70} y={360} w={870} h={520} s={{ background: "#15120f", display: "grid", placeItems: "center" }}><div style={{ textAlign: "center" }}><div style={{ font: `700 190px ${MONO}`, letterSpacing: -14, color: t > 11.95 ? "#8fe3a0" : "#ff5a50" }}>{fmt(mix(7200, 0, Math.pow(lin(t, 10.7, 11.95), 1.4)))}</div><div style={{ font: `700 56px ${MONO}`, letterSpacing: -2, color: "#fff" }}>{t > 11.95 ? "free to go" : "no early release"}</div></div></Abs>}
        {t < 10.56 && Array.from({ length: 8 }, (_, i) => <Abs key={i} x={26 + i * 138} y={-1920 + 1920 * bars} w={34} h={1200} s={{ background: "linear-gradient(90deg,#5b534b,#221d19 55%,#0d0b0a)", boxShadow: "10px 0 18px rgba(0,0,0,.25)" }} />)}
        <PopOut id="155" cx={540} cy={1200} R={215} z={1.1} a={7.97} /></>}
      <Slap a={13.42} b={14.73} x={630} y={600} r={8}><Lock size={210} /></Slap>
      <AppBadge a={16.5} b={18} y={290} />
    </>
  );
};

// ═════════ 156 · sunlit wall calendar
const Blind: React.FC = () => <AbsoluteFill style={{ background: "repeating-linear-gradient(161deg, rgba(110,66,18,.34) 0 78px, rgba(110,66,18,.10) 100px 176px, rgba(110,66,18,.34) 194px)", mixBlendMode: "multiply" }} />;
const cam156: Key[] = [[0, { z: 1.0, x: 640, y: 1080 }], [1.5, { z: 1.08, x: 640, y: 1070 }, 0.4], [3.43, { z: 1.0, x: 420, y: 1060 }], [5.3, { z: 0.98, x: 540, y: 1180 }], [7.2, { z: 1.0, x: 540, y: 1150 }], [9.43, { z: 1.0, x: 400, y: 1100 }], [11.8, { z: 1.4, x: 540, y: 900 }], [12.63, { z: 1.08, x: 540, y: 980 }]];
const Alarm: React.FC<{ i: number; a: number; h: string; l: string }> = ({ i, a, h, l }) => { const t = useT(), p = ease(t, a, 0.2); return <Abs x={70} y={232 + i * 176 + (1 - p) * -90} w={840} h={156} s={{ opacity: p, background: "#fffaf0", borderRadius: 40, boxShadow: "0 14px 34px rgba(90,50,10,.28)", display: "flex", alignItems: "center", padding: "0 36px", boxSizing: "border-box", gap: 30 }}><span style={{ font: `italic 400 132px/1 ${INS}`, letterSpacing: -4, color: C.ink }}>{h}</span><span style={{ flex: 1, font: `700 44px ${SANS}`, letterSpacing: -1, color: C.grey }}>{l}</span><i style={{ width: 110, height: 62, borderRadius: 31, background: C.red, position: "relative" }}><i style={{ position: "absolute", right: 6, top: 6, width: 50, height: 50, borderRadius: 25, background: "#fff" }} /></i></Abs>; };
const Film156: React.FC = () => {
  const t = useT(), B = [["Maths", 0, 0, "#f3c9bd"], ["Physics", 1, 1, "#cfe0c4"], ["Essay", 2, 0, "#f6e3a4"], ["Maths", 3, 1, "#f3c9bd"], ["Review", 4, 0, "#c9d7ea"], ["Essay", 0, 2, "#f6e3a4"], ["Review", 2, 2, "#c9d7ea"], ["Physics", 4, 2, "#cfe0c4"]] as [string, number, number, string][];
  const h = mix(11, 14, io(t, 9.5, 0.7));
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(115deg,#fbe6bd 0%,#efc98d 60%,#d9a566 100%)" }} />
      <On a={7.2} b={9.43}><Abs x={50} y={218} w={900} h={860} s={{ background: "#fffaf0", borderRadius: 14, boxShadow: "0 30px 70px rgba(90,50,10,.35)", transform: "rotate(-1.5deg)" }}>{["M", "T", "W", "T", "F"].map((d, i) => <Abs key={i} x={20 + i * 173} y={14} w={168} s={{ textAlign: "center", font: `italic 400 92px ${INS}`, color: C.red }}>{d}</Abs>)}{B.map(([n, c, r, col], i) => { const p = lin(t, 7.4 + i * 0.13, 7.55 + i * 0.13); return p <= 0 ? null : <Abs key={i} x={22 + c * 173} y={130 + r * 235 - (1 - p) * 400} w={162} h={215} s={{ background: col, borderRadius: 16, font: `700 40px ${SANS}`, letterSpacing: -1.4, color: "#4a3a22", padding: 14, boxSizing: "border-box" }}>{n}<div style={{ position: "absolute", right: 12, bottom: 12, opacity: ease(t, 8.7 + i * 0.05, 0.1) }}><Lock size={50} /></div></Abs>; })}</Abs></On>
      <Blind />
      <On a={9.43} b={11.8}><Abs x={560} y={230}><svg width="380" height="380" viewBox="-100 -100 200 200" style={{ filter: "drop-shadow(0 16px 30px rgba(90,50,10,.4))" }}><circle r="96" fill="#fffaf0" stroke={C.ink} strokeWidth="6" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1="0" y1="-84" x2="0" y2={i % 3 ? -76 : -68} stroke={C.ink} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30})`} />)}<line y2="-46" stroke={C.ink} strokeWidth="9" strokeLinecap="round" transform={`rotate(${h * 30})`} /><line y2="-68" stroke={C.red} strokeWidth="6" strokeLinecap="round" transform={`rotate(${h * 360})`} /><circle r="7" fill={C.ink} /></svg></Abs></On>
      <Me id="156" shot={camera(cam156, t)} style={{ filter: "drop-shadow(-26px 20px 26px rgba(110,60,15,.45))" }} />
      <On a={0} b={2.93}><Alarm i={0} a={-1} h="8:00" l="study" /><Alarm i={1} a={0.95} h="8:05" l="“5 min of TikTok”" /><Alarm i={2} a={2.2} h="11:40" l="ok NOW I start" /></On>
      <On a={2.93} b={3.43}><Img src={u("raccoon.webp")} style={{ position: "absolute", width: 1920, height: 1920, left: -700, top: -120, maxWidth: "none", transform: `scale(${1 + 0.35 * lin(t, 2.93, 3.43)})`, transformOrigin: "60% 38%" }} /><Abs x={0} y={1190} w={1080} s={{ textAlign: "center", font: `400 300px ${BLK}`, letterSpacing: -18, color: "#fff", textShadow: "0 10px 0 #000, 0 0 60px #000" }}>LIES</Abs></On>
      <On a={3.43} b={5.3}><Abs x={520} y={236} w={420} s={{ background: "#fffaf0", boxShadow: "0 18px 44px rgba(90,50,10,.4)", textAlign: "center", transform: "rotate(3deg)" }}><div style={{ background: C.red, color: "#fff", font: `800 50px ${SANS}`, padding: "10px 0 14px" }}>finals in</div><div style={{ font: `italic 400 300px/0.95 ${INS}`, letterSpacing: -14, color: C.ink }}>{Math.max(14, 17 - Math.floor((t - 3.6) * 5))}</div><div style={{ font: `800 50px ${SANS}`, color: C.ink, paddingBottom: 22 }}>days</div></Abs></On>
      {/* expectation / reality */}
      <Slap a={5.34} b={7.2} x={60} y={236} r={-3}><Photo w={390} h={400} cap="the plan" font={INS}>{Array.from({ length: 12 }, (_, i) => <Abs key={i} x={14 + (i % 3) * 124} y={14 + Math.floor(i / 3) * 95} w={114} h={85} s={{ borderRadius: 10, background: ["#f3c9bd", "#cfe0c4", "#f6e3a4", "#c9d7ea"][(i * 3) % 4] }} />)}</Photo></Slap>
      <Slap a={6.2} b={7.2} x={500} y={270} r={4}><Photo src="raccoon.webp" w={390} h={400} pos="40% 20%" zoom={1.1} cap="me, day 2" font={INS} /></Slap>
      <Logo a={8.72} b={9.43} x={830} y={960} s={240} r={8} />
      <On a={10.4} b={11.8}><Demo a={10.42} b={11.8} from={26.45} hold={27.2} crop={DEMO.lock} x={540} y={650} w={390} rad={40} /></On>
      <On a={11.8} b={12.63}><Abs x={60} y={240} s={{ background: "#fffaf0", borderRadius: "46px 46px 46px 8px", font: `700 64px ${SANS}`, letterSpacing: -2, padding: "16px 36px 24px", color: C.ink }}>5 more min?</Abs><Abs x={560} y={390} s={{ background: C.red, borderRadius: "46px 46px 8px 46px", font: `700 64px ${SANS}`, letterSpacing: -2, padding: "16px 36px 24px", color: "#fff", transform: `scale(${pop(t, 12.05, 0.18)})`, transformOrigin: "100% 100%" }}>it's 14:01.</Abs></On>
      <AppBadge a={13.15} b={15} y={280} />
    </>
  );
};

// ═════════ 157 · black and white confession, typed
const cam157: Key[] = [[0, { z: 1.14, x: 540, y: 1040 }], [2.03, { z: 1.05, x: 540, y: 1110 }], [4.8, { z: 1.2, x: 520, y: 1090 }], [7.0, { z: 1.06, x: 540, y: 1100 }], [8.37, { z: 1.18, x: 540, y: 1090 }], [10.6, { z: 1.42, x: 540, y: 980 }], [12.05, { z: 1.08, x: 540, y: 1130 }], [14.4, { z: 1.05, x: 540, y: 1150 }], [17.27, { z: 1.22, x: 540, y: 1000 }]];
const Term: React.FC<{ lines: [number, string, string?][]; y?: number }> = ({ lines, y = 226 }) => { const t = useT(); return <Abs x={70} y={y} w={870} s={{ font: `700 58px/1.3 ${MONO}`, letterSpacing: -3 }}>{lines.map(([a, s, c], i) => t < a ? null : <div key={i} style={{ color: c ?? "#e9e4da", textShadow: "0 2px 16px #000" }}>{s.slice(0, Math.ceil((t - a) * 38))}</div>)}</Abs>; };
const Film157: React.FC = () => {
  const t = useT(), sh = camera(cam157, t, 0.02), n = Math.floor(lin(t, 5.0, 6.6) * 600), f = Math.floor(t * 30), hold = lin(t, 14.6, 15.2);
  return (
    <>
      <Me id="157" shot={{ ...sh, z: sh.z * 1.7, y: 900 }} room blur={38} /><AbsoluteFill style={{ background: "radial-gradient(80% 55% at 50% 48%, rgba(0,0,0,0) 25%, rgba(0,0,0,.7) 100%)" }} />
      <On a={0} b={2.03}><Abs x={0} y={236} w={1010} s={{ textAlign: "center", font: `400 206px/0.9 ${BLK}`, letterSpacing: -12, color: C.red }}>DENIED</Abs></On>
      <On a={8.74} b={10.6}><Abs x={0} y={222} w={1010} s={{ textAlign: "center", font: `400 300px/0.9 ${BLK}`, letterSpacing: -20, color: "#e9e4da", opacity: 0.9 * lin(t, 8.74, 9.1) }}>done.</Abs></On>
      <Me id="157" shot={sh} />
      <On a={0} b={2.03}><Term y={470} lines={[[-1, "> open betting app"], [0.75, "> please", "#a8a196"], [1.4, "> no.", "#ff6a5f"]]} /></On>
      <On a={2.03} b={4.8}><Term lines={[[2.1, "monday: no betting"], [2.6, "tuesday: no betting"], [3.2, "tonight: no betting.", "#fff"], [4.05, "(i mean it)", "#a8a196"]]} /></On>
      <On a={4.8} b={7.0}><Abs x={530} y={240} w={420} s={{ textAlign: "right", font: `700 170px/1 ${MONO}`, letterSpacing: -14, color: n >= 600 ? "#ff6a5f" : "#e9e4da" }}>{String(Math.floor(n / 60)).padStart(2, "0")}:{String(n % 60).padStart(2, "0")}<div style={{ fontSize: 46, letterSpacing: -3, whiteSpace: "nowrap", color: "#a8a196" }}>since "never again"</div></Abs></On>
      <On a={7.0} b={8.37}><Abs x={70} y={236} w={870} s={{ font: `700 64px/1 ${MONO}`, letterSpacing: -3, color: "#e9e4da" }}>{([["money", 7.15, 0.08], ["sleep", 7.75, 0.2]] as [string, number, number][]).map(([n, a, v]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 26 }}><span style={{ width: 200 }}>{n}</span><div style={{ flex: 1, height: 62, border: "5px solid #e9e4da", padding: 6 }}><div style={{ height: "100%", width: `${100 * mix(0.92, v, io(t, a, 0.6))}%`, background: t > a + 0.45 ? "#ff5a50" : "#e9e4da" }} /></div></div>)}</Abs></On>
      <Logo a={12.12} b={12.78} x={505} y={380} s={300} />
      <On a={12.78} b={14.4}><Abs x={80} y={240 + (1 - ease(t, 12.8, 0.35)) * -500} w={840} s={{ background: "#f1ebe0", color: C.ink, font: `700 50px/1.35 ${MONO}`, letterSpacing: -2, padding: "28px 38px 36px", boxSizing: "border-box", boxShadow: "0 26px 60px rgba(0,0,0,.6)", clipPath: "polygon(0 0,100% 0,100% 100%,95% 97%,90% 100%,85% 97%,80% 100%,75% 97%,70% 100%,65% 97%,60% 100%,55% 97%,50% 100%,45% 97%,40% 100%,35% 97%,30% 100%,25% 97%,20% 100%,15% 97%,10% 100%,5% 97%,0 100%)" }}><div style={{ textAlign: "center", borderBottom: "5px dashed #b9ae9c", paddingBottom: 12, marginBottom: 14 }}>BLOCK RECEIPT</div>item: betting app<br />until: <span style={{ color: C.red }}>exam day</span><br />refund: none</Abs></On>
      <On a={14.4} b={17.27}><Abs x={80} y={230} w={840} s={{ textAlign: "center" }}><div style={{ display: "flex", justifyContent: "center", gap: 24 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 176, height: 216, background: "#151517", border: "5px solid #4d4a46", borderRadius: 26, font: `700 150px/200px ${MONO}`, color: hold > (i + 1) / 5 ? C.red : "#e9e4da" }}>{hold > (i + 1) / 5 ? "•" : (f * 7 + i * 3) % 10}</div>)}</div><div style={{ marginTop: 26, font: `700 54px ${MONO}`, letterSpacing: -3, color: "#e9e4da", opacity: ease(t, 16.0, 0.2) }}>held by: my best friend</div></Abs></On>
      <AppBadge a={18.55} b={20.3} y={270} />
      <AbsoluteFill style={{ opacity: 0.035, backgroundImage: "repeating-linear-gradient(0deg, #fff 0 2px, transparent 2px 6px)" }} />
    </>
  );
};

// ═════════ 158 · match night
const cam158: Key[] = [[0, { z: 1.12, x: 540, y: 1070 }], [2.13, { z: 1.0, x: 540, y: 1000 }], [4.05, { z: 1.12, x: 540, y: 1010 }], [6.2, { z: 1.7, x: 540, y: 860 }], [7.6, { z: 1.05, x: 540, y: 1000 }], [11.73, { z: 1.2, x: 540, y: 1010 }], [14.5, { z: 1.4, x: 540, y: 960 }], [16.07, { z: 1.15, x: 540, y: 960 }], [17.23, { z: 1.3, x: 540, y: 930 }]];
const Arena: React.FC = () => { const t = useT(); return <AbsoluteFill style={{ background: "radial-gradient(100% 60% at 50% 30%, #2b2228 0%, #0d0a0d 80%)" }}>{[-1, 1].map((d) => [0, 1, 2].map((i) => <div key={`${d}${i}`} style={{ position: "absolute", left: 540 + d * 560 - 90, top: -120, width: 180, height: 1700, background: `linear-gradient(180deg, ${d < 0 ? "rgba(255,255,255,.34)" : "rgba(255,70,60,.42)"}, transparent 85%)`, clipPath: "polygon(42% 0,58% 0,100% 100%,0 100%)", transformOrigin: "50% 0", transform: `rotate(${d * (14 + i * 15 + 5 * Math.sin(t * 1.3 + i))}deg)`, filter: "blur(10px)" }} />))}{Array.from({ length: 60 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i * 191) % 1080, top: 1010 + ((i * 73) % 330), width: 26, height: 26, borderRadius: 13, background: i % 3 ? "#241c21" : "#3a2a2e" }} />)}</AbsoluteFill>; };
const Desk: React.FC<{ text: string }> = ({ text }) => { const t = useT(); return <Abs y={1500} w={1080} h={420} s={{ background: "linear-gradient(180deg,#8e1010,#4a0909)", borderTop: "12px solid #fff", boxShadow: "0 -20px 60px rgba(0,0,0,.6)" }}><Abs y={34} s={{ font: `400 92px ${BEB}`, color: "#fff", letterSpacing: 2, whiteSpace: "nowrap", transform: `translateX(${-((t * 230) % 1100)}px)` }}>{Array(5).fill(text).join("   •   ") + "   •   "}</Abs></Abs>; };
const Team: React.FC<{ n: string; x: number; a: number; red?: boolean; size?: number }> = ({ n, x, a, red, size = 112 }) => { const t = useT(), p = ease(t, a, 0.25); return <Abs x={x + (1 - p) * (red ? -600 : 600)} y={250} w={430} h={330} s={{ background: red ? C.red : "#f4f1ec", color: red ? "#fff" : "#111", transform: "skewX(-8deg)", display: "grid", placeItems: "center", boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}><div style={{ transform: "skewX(8deg)", font: `400 ${size}px/0.92 ${BEB}`, textAlign: "center", whiteSpace: "pre-line" }}>{n}</div></Abs>; };
const Film158: React.FC = () => {
  const t = useT(), run = 0.12 + 0.18 * ease(t, 11.9, 0.7) + 0.22 * ease(t, 13.66, 0.3) + 0.2 * ease(t, 14.06, 0.3);
  return (
    <>
      <Arena />
      <On a={0} b={2.13}><Abs y={222} w={1010} s={{ textAlign: "center", font: `400 ${270}px/0.88 ${BEB}`, color: "#fff" }}>TOP SPOT<div style={{ color: C.red, WebkitTextStroke: "3px #ff5a50", transform: `scale(${mix(1.6, 1, lin(t, 1.5, 1.65))})`, opacity: lin(t, 1.5, 1.6) }}>CHANGES</div></Abs></On>
      <On a={11.73} b={14.5}><Abs x={60} y={240} w={890} s={{ font: `400 78px ${BEB}`, color: "#fff" }}>{[["EPFL", 0.86, "#f4f1ec"], ["POLYTECHNIQUE PARIS", run, C.red]].map(([n, v, c], i) => <div key={i} style={{ marginBottom: 26 }}><div style={{ lineHeight: 1 }}>{n as string}</div><div style={{ position: "relative", height: 108, background: "repeating-linear-gradient(90deg,#332a30 0 70px,#2a2227 70px 140px)", borderRadius: 10 }}><div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(v as number) * 100}%`, background: c as string, borderRadius: 10 }} /><div style={{ position: "absolute", left: `calc(${(v as number) * 100}% - 60px)`, top: 0, transform: `translateY(${-10 * Math.abs(Math.sin(t * 12 + i))}px)` }}><Sprite n={i ? "e-fire" : "e-cool"} size={104} t0={11} /></div></div></div>)}</Abs></On>
      <Me id="158" shot={camera(cam158, t)} />
      <Desk text={t < 2.13 ? "BREAKING" : t < 7.6 ? "FOCUS LEADERBOARD" : t < 14.5 ? "EVERY SESSION COUNTS FOR YOUR SCHOOL" : "LOCK IN FOR YOUR UNIVERSITY"} />
      <On a={2.13} b={6.2}><Team n={"POLYTECHNIQUE\nPARIS"} x={50} a={2.4} red size={76} /><Team n="EPFL" x={530} a={4.05} size={190} /><Abs x={405} y={500} s={{ font: `400 150px/1 ${BEB}`, color: "#fff", WebkitTextStroke: "16px #0d0a0d", paintOrder: "stroke fill", transform: `scale(${pop(t, 3.4, 0.2)})`, width: 200, textAlign: "center" }}>VS</Abs>{t > 4.7 && <Abs x={730} y={560} s={{ font: `400 96px/1 ${BEB}`, color: "#111", background: "#fff", padding: "14px 34px 4px", transform: `scale(${pop(t, 4.7, 0.2)})` }}>1ST</Abs>}</On>
      <Slap a={6.62} b={7.6} x={70} y={236} r={-4}><div style={{ background: "#111", padding: 20, border: "6px solid #fff" }}><div style={{ position: "relative", width: 400, height: 370, overflow: "hidden" }}><Img src={u("raccoon.webp")} style={{ position: "absolute", width: 640, height: 640, left: -190, top: -40, maxWidth: "none" }} /></div><div style={{ font: `400 74px/0.95 ${BEB}`, color: "#fff", textAlign: "center", paddingTop: 14 }}>PLAYER 2<br />HAS JOINED</div></div></Slap>
      <On a={7.6} b={11.73}><Abs x={60} y={236} w={890} s={{ font: `400 92px/1 ${BEB}`, color: "#fff" }}>SCHOOL XP<div style={{ marginTop: 8, height: 74, border: "7px solid #fff", borderRadius: 14, overflow: "hidden" }}><div style={{ height: "100%", width: `${100 * (0.2 + 0.25 * ease(t, 9.8, 0.4) + 0.25 * ease(t, 10.4, 0.4) + 0.24 * ease(t, 11.2, 0.4))}%`, background: `linear-gradient(90deg,${C.red},#ff7a4a)` }} /></div></Abs><Demo a={7.9} b={9.8} from={17.0} hold={19} crop={[465, 132, 350, 300]} x={600} y={450} w={350} rad={18} /><Logo a={9.2} b={11.73} x={200} y={600} s={220} /></On>
      <On a={14.5} b={16.07}><Abs x={90} y={240} w={830} s={{ display: "flex", gap: 20, justifyContent: "center" }}>{["+", "1", "H"].map((x, i) => { const p = lin(t, 14.6 + i * 0.13, 14.8 + i * 0.13); return <div key={i} style={{ width: 230, height: 320, background: "linear-gradient(180deg,#26211f 0 49.5%,#000 49.5% 50.5%,#1a1614 50.5%)", borderRadius: 24, display: "grid", placeItems: "center", font: `400 340px/1 ${BEB}`, paddingTop: 30, boxSizing: "border-box", color: i ? "#fff" : C.red, transform: `perspective(700px) rotateX(${(1 - p) * -90}deg)` }}>{x}</div>; })}</Abs></On>
      <On a={16.07} b={17.23}><Abs y={250} w={1010} s={{ textAlign: "center", font: `400 190px/0.88 ${BEB}`, color: "#fff", transform: "rotate(-3deg)" }}>AND YOUR<br /><span style={{ background: C.red, padding: "10px 30px 0" }}>UNIVERSITY?</span></Abs></On>
      <AppBadge a={17.8} b={19.6} y={270} />
    </>
  );
};

// ═════════ 159 · the group call
const PEOPLE = [["Leo", "joy", "#3b4f8f"], ["Mia", "partyface", "#8a3f63"], ["Sam", "flushed", "#2f7063"]] as const;
const Tile: React.FC<{ x: number; y: number; w: number; h: number; name: string; ring?: string; sh?: number; children: React.ReactNode }> = ({ x, y, w, h, name, ring, sh = 0, children }) => { const t = useT(); return <div style={{ position: "absolute", left: x + Math.sin(t * 60) * sh, top: y, width: w, height: h, borderRadius: 44, overflow: "hidden", background: "#222b38", boxShadow: ring ? `0 0 0 9px ${ring}` : undefined }}>{children}<div style={{ position: "absolute", left: 20, bottom: 18, font: `700 44px ${SANS}`, letterSpacing: -1, color: "#fff", background: "rgba(0,0,0,.55)", borderRadius: 18, padding: "4px 20px 9px" }}>{name}</div></div>; };
const Friend: React.FC<{ i: number; w: number; h: number; mode: "face" | "feed" | "timer"; em?: string }> = ({ i, w, h, mode, em }) => { const t = useT(), [, e, c] = PEOPLE[i]; return <AbsoluteFill style={{ background: mode === "timer" ? "#14110f" : `radial-gradient(circle at 50% 40%, ${c}, #151b26 130%)` }}>{mode === "face" && <Abs x={w / 2 - w * 0.27} y={h * 0.42 - w * 0.27 + 8 * Math.sin(t * 3 + i)}><Sprite n={`e-${em ?? e}`} size={w * 0.54} /></Abs>}{mode === "feed" && <><Abs x={w * 0.08} y={h * 0.18}><Sprite n={`e-${em ?? "melt"}`} size={w * 0.44} /></Abs><Feed x={w * 0.55} y={h * 0.1} w={w * 0.36} h={h * 0.66} seed={i * 2} speed={2.6} rad={24} /></>}{mode === "timer" && <Clocky w={w} h={h} />}</AbsoluteFill>; };
const Clocky: React.FC<{ w: number; h: number }> = ({ w, h }) => { const t = useT(), q = w * 0.62, k = 7200 - Math.max(0, t - 10.7); return <Abs x={w / 2 - q / 2} y={h * 0.42 - q / 2} w={q} h={q}><svg viewBox="0 0 100 100" width={q} height={q}><circle cx="50" cy="50" r="44" fill="none" stroke="#3b332d" strokeWidth="5" /><circle cx="50" cy="50" r="44" fill="none" stroke={C.red} strokeWidth="5" strokeDasharray="276.5" strokeDashoffset={276.5 * (1 - ease(t, 10.4, 0.6))} transform="rotate(-90 50 50)" /></svg><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", font: `800 ${q * 0.21}px ${SANS}`, letterSpacing: -2, fontVariantNumeric: "tabular-nums", color: "#fff" }}>{fmt(k)}</div></Abs>; };
const Film159: React.FC = () => {
  const t = useT(), grid = t < 1.75 || (t >= 10.33 && t < 12.47), W = 435, H = 520, X = [55, 510], Y = [215, 755];
  const small = !grid && t < 14.87, full = camera([[1.75, { z: 1.1, x: 540, y: 1060 }], [3.1, { z: 1.06, x: 540, y: 990 }], [5.7, { z: 1.25, x: 540, y: 1000 }], [6.63, { z: 1.12, x: 540, y: 1010 }], [8.07, { z: 1.07, x: 540, y: 990 }], [9.5, { z: 1.14, x: 540, y: 1000 }, 0.3], [12.47, { z: 1.07, x: 540, y: 1040 }], [14.87, { z: 1.2, x: 540, y: 920 }]], t);
  const mode = t >= 6.0 && t < 8.07 ? "feed" : t >= 10.33 && t < 14.87 ? "timer" : "face", me = { z: 0.62, x: W / 2, y: 235 };
  const names = PEOPLE.map((p) => p[0]), day = io(t, 12.6, 1.6);
  return (
    <>
      <AbsoluteFill style={{ background: "#10151e" }} />
      {grid ? <>
        <Tile x={X[0]} y={Y[0]} w={W} h={H} name="Me" ring={t < 2 ? undefined : C.red}>{t < 10.33 ? <><Me id="159" shot={me} room /><Me id="159" shot={me} /></> : <Friend i={0} w={W} h={H} mode="timer" />}</Tile>
        {names.map((n, i) => { const leo = i === 0 && t < 3; const k = i + 1; return <Tile key={n} x={X[k % 2]} y={Y[Math.floor(k / 2)]} w={W} h={H} name={n} ring={leo && t > 0.7 ? C.red : undefined} sh={leo && t > 0.8 ? 7 : 0}><Friend i={i} w={W} h={H} mode={t >= 10.33 ? "timer" : "face"} em={t > 1.0 && t < 3 ? (i ? "huff" : "anxious") : undefined} /></Tile>; })}
        <Abs x={0} y={1530} w={1000} s={{ display: "flex", justifyContent: "center", gap: 44 }}>{["#2a3444", "#2a3444", "#2a3444", C.red].map((c, i) => <div key={i} style={{ width: 120, height: 120, borderRadius: 60, background: c, display: "grid", placeItems: "center" }}><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{[<g key="m"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></g>, <path key="v" d="M3 7h12v10H3zM15 11l6-3v8l-6-3" />, <path key="c" d="M4 5h16v11H9l-5 4z" />, <path key="h" d="M3 14c5-5 13-5 18 0l-3 3-3-2v-2a10 10 0 0 0-6 0v2l-3 2z" fill="#fff" />][i]}</svg></div>)}</Abs>
      </> : <>
        <Me id="159" shot={full} room blur={4} />
        {t >= 12.47 && t < 14.87 && <AbsoluteFill style={{ background: `linear-gradient(180deg, ${day < 0.5 ? "rgba(255,170,90,.38)" : "rgba(30,50,130,.5)"}, transparent 60%)` }} />}
        <Me id="159" shot={full} />
      </>}
      {small && t >= 3.1 && names.map((n, i) => <Tile key={n} x={55 + i * 302} y={215} w={284} h={330} name={n}><Friend i={i} w={284} h={330} mode={mode as "face"} em={t >= 14.3 ? "partyface" : undefined} /></Tile>)}
      <On a={0} b={1.75}><Slap a={-1} x={150} y={640} r={-4}><div style={{ font: `900 100px ${SANS}`, letterSpacing: -4.5, color: "#fff", background: C.red, padding: "8px 36px 20px", borderRadius: 28, boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}>{t < 1.26 ? "Leo is typing…" : "Leo tried to quit"}</div></Slap></On>
      <Slap a={1.8} b={3.1} x={270} y={206} r={-3} s={{ transformOrigin: "50% 0" }}><div style={{ width: 520, background: "#ecd9ae", padding: "22px 26px 28px", textAlign: "center", color: "#3a2412", boxShadow: "0 24px 60px rgba(0,0,0,.55)", clipPath: "polygon(0 2%,6% 0,40% 1.5%,72% 0,100% 2%,98.5% 40%,100% 98%,62% 100%,30% 98.5%,0 100%,1.5% 55%)" }}><div style={{ font: `400 112px/1 ${BEB}`, letterSpacing: 6 }}>WANTED</div><div style={{ display: "grid", placeItems: "center", background: "#d9bf88", padding: "14px 0", border: "6px solid #3a2412" }}><Sprite n="e-anxious" size={170} t0={1.8} /></div><div style={{ font: `400 92px/1.05 ${BEB}`, marginTop: 12 }}>LEO</div><div style={{ font: `700 40px ${SANS}`, letterSpacing: -1 }}>last seen near TikTok</div></div></Slap>
      <On a={3.1} b={5.7}>{["library at 6?", "in!", "in!!"].map((x, i) => t < [4.5, 4.95, 5.25][i] ? null : <Abs key={i} x={[80, 440, 700][i]} y={570} s={{ font: `700 60px ${SANS}`, letterSpacing: -2, background: i ? "#fff" : C.red, color: i ? C.ink : "#fff", borderRadius: 34, padding: "10px 28px 18px", transform: `scale(${pop(t, [4.5, 4.95, 5.25][i], 0.2)})` }}>{x}</Abs>)}</On>
      <On a={5.7} b={8.07}><Abs x={60} y={565} w={890} s={{ textAlign: "center", font: `900 84px ${SANS}`, letterSpacing: -4, color: "#fff", textShadow: "0 6px 24px #000" }}>{t < 6.63 ? "focus level: 0 %" : "“studying”"}</Abs></On>
      <On a={8.6} b={10.33}><Abs x={150} y={575} w={720} h={130} s={{ borderRadius: 65, background: t > 9.53 ? C.red : "#fff", color: t > 9.53 ? "#fff" : C.ink, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, font: `900 60px ${SANS}`, letterSpacing: -2, transform: `scale(${pop(t, 8.6, 0.25) * (1 - 0.06 * (lin(t, 9.45, 9.53) - lin(t, 9.53, 9.65)))})`, boxShadow: "0 18px 44px rgba(0,0,0,.45)" }}><Img src={u("logo-mascot.png")} style={{ width: 92, height: 92, borderRadius: 24 }} />{t > 9.53 ? "Session started" : "Start together"}</Abs></On>
      <On a={10.9} b={12.47}><Slap a={11.2} x={210} y={650} r={-3}><div style={{ font: `900 104px ${SANS}`, letterSpacing: -5, color: C.ink, background: "#fff", padding: "4px 40px 20px", borderRadius: 28, boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}>all blocked</div></Slap></On>
      <On a={12.47} b={14.87}><Abs x={90 + 760 * day} y={600 - 60 * Math.sin(day * Math.PI)} w={110} h={110} s={{ borderRadius: 55, background: day < 0.5 ? "#ffc46b" : "#e8edff", boxShadow: `0 0 70px ${day < 0.5 ? "#ffb04a" : "#9db4ff"}` }} /></On>
      <AppBadge a={15.4} b={16.9} y={270} /><On a={16.9} b={17.8}><Abs y={250} w={1010} s={{ textAlign: "center", font: `900 170px/0.92 ${SANS}`, letterSpacing: -9, color: "#fff", textShadow: "0 8px 30px rgba(0,0,0,.6)" }}>who's in<br />your call?</Abs></On>
    </>
  );
};

export const DEFS2: Record<string, Def> = {
  "153": { id: "153", lang: "fr", tail: 3.2, cap: "strip", capY: (t) => (t >= 7.43 && t < 9.03) || (t >= 11.02 && t < 12.63) ? 1445 : 1435, Film: Film153, tone: "red", line: "gratuit, à plusieurs c'est mieux", cta: "Télécharge\nmaintenant" },
  "154": { id: "154", lang: "fr", tail: 3.2, cap: "chip", capY: () => 1425, Film: Film154, tone: "cream", line: "gratuit sur iPhone,\nMac et Windows", cta: "Télécharge\nmaintenant" },
  "155": { id: "155", lang: "en", tail: 3.1, cap: "one", capY: (t) => (t >= 7.97 && t < 12.37 ? 1535 - 90 : 1390), Film: Film155, tone: "ink", line: "free on iPhone,\nMac and Windows" },
  "156": { id: "156", lang: "en", tail: 3.1, cap: "sweep", capY: () => 1400, hide: [[2.9, 3.43]], Film: Film156, tone: "cream", line: "free on iPhone,\nMac and Windows" },
  "157": { id: "157", lang: "en", tail: 3.1, cap: "mono", capY: () => 1450, Film: Film157, tone: "ink", line: "free on iPhone,\nMac and Windows" },
  "158": { id: "158", lang: "en", tail: 3.1, cap: "bar", capY: () => 1395, Film: Film158, tone: "red", line: "free on iPhone,\nMac and Windows" },
  "159": { id: "159", lang: "en", tail: 3.1, cap: "cc", capY: () => 1385, Film: Film159, tone: "cream", line: "free on iPhone,\nMac and Windows" },
};
/** Same edit, another language: its own words and film clock (dubs.json), translated copy of this file. */
export const DubEdit: React.FC<{ id: string; lang: string; def: Def }> = ({ id, lang, def: d }) => {
  const k = `${id}_${lang}`, D = T2[k], end = D.end;
  return <DubCtx.Provider value={{ lang, knots: D.knots! }}><Shell d={d} words={D.words} end={end} /></DubCtx.Provider>;
};
export const durationDub = (id: string, lang: string, tail: number) => T2[`${id}_${lang}`].frames + Math.round(tail * 30);
export const duration2 = (id: string) => Math.round((T2[id].end + DEFS2[id].tail) * 30);
export const Edit2: React.FC<{ id: string }> = ({ id }) => <Shell d={DEFS2[id]} words={T2[id].words} end={T2[id].end} />;
const Shell: React.FC<{ d: Def; words: (typeof T2)[string]["words"]; end: number }> = ({ d, words, end }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: "#110e0c" }}>
      <On a={-1} b={end + 0.3}><d.Film /><Captions2 words={words} kind={d.cap} y={d.capY} hide={[...(d.hide ?? []), [end, 999]]} /></On>
      <End2 a={end} cta={d.cta ?? "Download\nnow"} line={d.line ?? ""} tone={d.tone} />
      {t < -1 ? S(d.id, "cta") : null}
    </AbsoluteFill>
  );
};
