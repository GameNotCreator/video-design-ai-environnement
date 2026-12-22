// The seven UGC edits of 22/12 (video-153 to video-159). Times = seconds of the finished cut (see video/video-N/TREATMENT.md).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import WORDS from "./words.json";
import CUTS from "./cuts.json";
import {
  At, Badge, BIG, Box, Bubble, C, Cam, CamKey, Captions, CapStyle, Demo, EndCard, Face, Feed, Flash, Footage, Hook, ImgCard, Impact, Lock, LogoPop, Meme, Notif,
  Paper, Peek, Ring, SANS, SelectApps, SERIF, Shade, SlideTitle, Sprite, Stamp, Sticker, Word, ease, fmt, lin, mix, pop, useT,
} from "./kit";

type Def = { src?: string; id: string; lang: "fr" | "en"; end: number; tail: number; cam: CamKey[]; face: Face; style: CapStyle; grade?: (t: number) => string; shake?: number[]; flash?: number[]; capHide?: [number, number][]; capFull?: number; darkPip?: [number, number][]; Under: React.FC; Over: React.FC; endLine: string };
export const END: Record<string, number> = CUTS.dur as Record<string, number>;

// Captions sit on the chest in full frame, lower when a slide takes the top half, under the round portrait on full slides.
const capY = (cam: CamKey[], full = 1290) => (t: number) => {
  let c: Cam = "full";
  for (const k of cam) if (t >= k[0] - 0.02) c = k[1];
  return c === "pip" ? 1412 : c === "bot" ? 1425 : c === "top" ? 1010 : full;
};
const None: React.FC = () => null;
const DEMO = { time: [360, 212, 606, 300], hard: [322, 150, 640, 392], lock: [450, 0, 380, 562], devices: [410, 60, 400, 440] } as Record<string, [number, number, number, number]>;

// ───────── 153 · Partiels de janvier (FR) : meme-heavy, fast
const Clock: React.FC<{ a: number; b: number; from: number; to: number; x: number; y: number; size?: number; color?: string }> = ({ a, b, from, to, x, y, size = 150, color = C.ink }) => {
  const t = useT(), m = Math.round(mix(from, to, lin(t, a, b)));
  return <div style={{ position: "absolute", left: x, top: y, font: `900 ${size}px ${SANS}`, letterSpacing: -size * 0.04, fontVariantNumeric: "tabular-nums", color }}>{String(Math.floor(m / 60) % 24).padStart(2, "0")}:{String(m % 60).padStart(2, "0")}</div>;
};
const U153: React.FC = () => (
  <>
    <Paper a={2.62} b={4.28} h={860}>
      <Feed x={90} y={200} w={330} h={620} speed={3.4} t0={2.62} />
      <Box x={480} y={250} s={{ font: `800 58px ${SANS}`, color: C.grey, letterSpacing: -1.5 }}>« juste 5 min »</Box>
      <Clock a={2.75} b={4.0} from={19 * 60} to={23 * 60 + 48} x={474} y={330} size={176} color={C.red} />
      <Sticker n="scream" a={3.35} b={4.28} x={720} y={690} size={220} />
    </Paper>
    <Paper a={8.0} b={9.86}><SlideTitle a={8.0} n="1" size={82}>{"Tu choisis\nle temps"}</SlideTitle><Demo a={8.08} b={9.86} from={6.3} rate={1} crop={DEMO.time} x={60} y={450} w={900} /></Paper>
    <Paper a={11.86} b={13.62}><SlideTitle a={11.86} n="2" size={82}>{"TikTok ?\nVerrouillé."}</SlideTitle><Demo a={11.92} b={13.62} from={25.75} hold={27.25} crop={[470, 0, 340, 380]} x={275} y={440} w={530} /></Paper>
  </>
);
const O153: React.FC = () => (
  <>
    <Hook a={0} b={2.5} lines={["PARTIELS EN", "JANVIER"]} size={112} />
    <Sticker n="skull" a={1.84} b={2.55} x={830} y={640} size={250} rot={10} />
    <Peek a={4.42} b={5.5} text={"toi aussi,\nhein ?"} y={240} x={60} size={430} />
    <LogoPop a={7.12} b={8.0} y={260} size={330} />
    <Meme a={10.26} b={11.32} text={"Moi à 22h :\n« allez, juste un TikTok »"} y={215} />
    <Stamp a={11.32} b={11.9} text="NON." y={410} size={230} />
    <Notif a={14.4} b={15.84} y={224} title="WeLockIn" body={"Rose essaie de quitter 👀"} when="22:04" />
    <Notif a={14.72} b={15.84} y={392} title="Léa" body="on t'a vue." when="22:04" icon="flushed" />
    <Notif a={15.04} b={15.84} y={560} title="Sam" body="RETOURNE BOSSER" when="22:05" icon="huff" />
    <Sticker n="100" a={16.3} b={17.34} x={500} y={390} size={360} rot={-6} />
    <Badge a={17.84} b={19} y={290} w={640} />
  </>
);

// ───────── 154 · Temps d'écran (FR) : numbered slides
const Report: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), days = ["L", "M", "M", "J", "V", "S", "D"], v = [0.62, 0.74, 0.55, 0.83, 0.9, 1, 0.94];
  return (
    <div style={{ position: "absolute", left: 70, top: 220, width: 860, height: 590, background: "#fff", borderRadius: 44, boxShadow: "0 24px 60px rgba(26,23,20,.2)" }}>
      <div style={{ position: "absolute", left: 44, top: 34, font: `900 62px ${SANS}`, letterSpacing: -2, color: C.ink }}>Temps d'écran</div>
      <div style={{ position: "absolute", left: 44, top: 108, font: `600 40px ${SANS}`, color: C.grey }}>cette semaine</div>
      {days.map((d, i) => { const p = ease(t, a + 0.15 + i * 0.09, 0.35); return (
        <React.Fragment key={i}><div style={{ position: "absolute", left: 60 + i * 110, bottom: 90, width: 76, height: 300 * v[i] * p, borderRadius: 16, background: C.red, opacity: 0.55 + 0.45 * v[i] }} /><div style={{ position: "absolute", left: 60 + i * 110, bottom: 30, width: 76, textAlign: "center", font: `700 40px ${SANS}`, color: C.grey }}>{d}</div></React.Fragment>); })}
    </div>
  );
};
const Donut: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), p = ease(t, a + 0.1, 0.7), R = 190, L = 2 * Math.PI * R;
  return (
    <>
      <svg style={{ position: "absolute", left: 60, top: 330 }} width="480" height="480" viewBox="-240 -240 480 480"><circle r={R} fill="none" stroke="#dfd5c3" strokeWidth="92" /><circle r={R} fill="none" stroke={C.red} strokeWidth="92" strokeDasharray={L} strokeDashoffset={L * (1 - 0.93 * p)} transform="rotate(-90)" /></svg>
      <Box x={590} y={410} s={{ font: `800 58px ${SANS}`, letterSpacing: -1.5, color: C.ink, display: "flex", gap: 20, alignItems: "center" }}><i style={{ width: 46, height: 46, borderRadius: 12, background: C.red }} />TikTok</Box>
      <Box x={590} y={540} s={{ font: `800 58px ${SANS}`, letterSpacing: -1.5, color: C.ink, display: "flex", gap: 20, alignItems: "center" }}><i style={{ width: 46, height: 46, borderRadius: 12, background: "#dfd5c3", boxShadow: "inset 0 0 0 3px #b9ad97" }} />réviser</Box>
    </>
  );
};
const Tries: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), rows = ["10:05", "10:10", "10:15", "10:20"];
  return <>{rows.map((r, i) => { const at = a + 0.35 + i * 0.52, p = pop(t, at, 0.24); return t < at ? null : (
    <div key={r} style={{ position: "absolute", left: 70, top: 340 + i * 120, width: 860, height: 104, borderRadius: 30, background: "#fff", boxShadow: "0 10px 26px rgba(26,23,20,.14)", display: "flex", alignItems: "center", gap: 28, padding: "0 34px", boxSizing: "border-box", transform: `scale(${p})`, font: `800 54px ${SANS}`, letterSpacing: -1.4, color: C.ink }}><span style={{ color: C.grey, fontVariantNumeric: "tabular-nums" }}>{r}</span><span style={{ flex: 1 }}>j'ouvre TikTok</span><Lock size={52} p={ease(t, at + 0.18, 0.15)} /></div>); })}</>;
};
const U154: React.FC = () => (
  <>
    <Paper a={3.5} b={4.86} h={860}><Report a={3.5} /></Paper>
    <Paper a={5.2} b={6.5} h={860}><SlideTitle a={5.2} size={78}>Mon temps libre</SlideTitle><Donut a={5.2} /></Paper>
    <Paper a={9.04} b={11.8}><SlideTitle a={9.04} n="1" size={82}>{"Tu choisis\nles applis"}</SlideTitle><SelectApps a={9.14} x={245} y={430} w={580} /></Paper>
    <Paper a={11.8} b={13.9}><SlideTitle a={11.8} n="2" size={82}>{"Tu mets\nle temps"}</SlideTitle><Demo a={11.86} b={13.9} from={6.2} hold={7.75} crop={DEMO.time} x={60} y={450} w={900} /></Paper>
    <Paper a={13.9} b={15.7}><SlideTitle a={13.9} n="3" size={82}>{"Impossible\nde débloquer"}</SlideTitle><Demo a={13.96} b={15.7} from={9.35} hold={10.75} crop={DEMO.hard} x={60} y={445} w={900} /></Paper>
    <Paper a={16.44} b={18.9} h={860}><SlideTitle a={16.44} y={222} size={82}>Toutes les 5 minutes</SlideTitle><Tries a={16.44} /></Paper>
  </>
);
const O154: React.FC = () => (
  <>
    <Hook a={0} b={2.72} lines={["« J'ai pas le temps", "de réviser »"]} size={88} />
    <Sticker n="roll" a={0.6} b={2.7} x={820} y={640} size={210} rot={8} />
    <Stamp a={4.38} b={4.86} text="AÏE." x={720} y={420} size={190} />
    <LogoPop a={8.06} b={9.04} y={250} size={330} />
    <Meme a={19.02} b={20.5} text={"Mon cerveau\nqui lâche l'affaire :"} y={204} h={280} w={720} />
    <Sticker n="pray" a={21.1} b={21.95} x={500} y={390} size={280} />
    <Notif a={22.3} b={24.8} y={260} title="Et toi ?" body={"Combien d'heures\nsur ton tel par jour ?"} when="réponds" icon="flushed" />
  </>
);

// ───────── 155 · Stop scrolling (EN) : kinetic type + the cage
const Cage: React.FC<{ a: number; drop: number }> = ({ a, drop }) => {
  const t = useT();
  const apps = [[115, 313], [220, 313], [326, 313], [430, 313], [115, 434], [220, 434], [326, 434], [115, 556]];
  const p = ease(t, drop, 0.16), hit = lin(t, drop + 0.16, drop + 0.4), sh = t > drop + 0.16 ? Math.sin(t * 90) * 10 * (1 - hit) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${sh}px)` }}>
      {apps.map(([cx, cy], i) => { const q = pop(t, a + 0.1 + i * 0.07); const col = i % 4, row = Math.floor(i / 4); return (
        <div key={i} style={{ position: "absolute", left: 130 + col * 210, top: 500 + row * 215 + Math.sin(t * 5 + i) * 6 * (1 - p), width: 172, height: 172, transform: `scale(${q})` }}>
          <ImgCard src="select-apps.webp" iw={540} ih={720} crop={[cx - 33, cy - 33, 66, 66]} x={0} y={0} w={172} rad={42} style={{ boxShadow: "0 12px 30px rgba(26,23,20,.18)", background: "#fff" }} />
        </div>); })}
      <div style={{ position: "absolute", left: 80, top: 450, width: 880, height: 500, transform: `translateY(${(1 - p) * -1050}px)` }}>
        <div style={{ position: "absolute", left: -20, top: -34, width: 920, height: 40, borderRadius: 20, background: C.ink }} /><div style={{ position: "absolute", left: -20, bottom: -30, width: 920, height: 40, borderRadius: 20, background: C.ink }} />
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 107, top: 0, width: 24, height: 500, background: "linear-gradient(90deg,#3a332d,#1a1714 60%,#0c0a09)" }} />)}
        <div style={{ position: "absolute", left: 360, top: 170 }}><Lock size={160} p={ease(t, drop + 0.3, 0.15)} /></div>
      </div>
    </div>
  );
};
const T155: React.FC = () => {
  const t = useT();
  const strike = ease(t, 5.04, 0.25);
  return (
    <>
      <At a={-1} b={3.95}><Box x={60} y={236} w={900} s={{ textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "rgba(18,15,13,.92)", borderRadius: 40, padding: "16px 50px 18px", font: `900 180px ${SANS}`, letterSpacing: -9, fontVariantNumeric: "tabular-nums", color: t > 2.5 ? "#ff4a41" : "#fff", transform: `scale(${(1 + 0.08 * (lin(t, 2.55, 2.62) - lin(t, 2.62, 2.8)))})` }}><div style={{ font: `800 74px ${SANS}`, letterSpacing: -2.5, color: C.cream, lineHeight: 1 }}>{t < 2.55 ? "“just 5 minutes”" : "on TikTok."}</div><div style={{ lineHeight: 0.98 }}>{t < 1.3 ? "0:05:00" : fmt(300 + 6900 * Math.pow(lin(t, 1.3, 2.6), 1.6))}</div></div></Box></At>
      <At a={4.1} b={6.95}>
        <Box x={60} y={240} w={900} s={{ textAlign: "center", font: `400 150px ${BIG}`, lineHeight: 1.12, color: "#fff", WebkitTextStroke: `18px ${C.ink}`, paintOrder: "stroke fill" }}>
          <div style={{ position: "relative", height: 172 }}>
            <div style={{ position: "absolute", width: "100%", opacity: ease(t, 4.68, 0.15) * (1 - lin(t, 5.95, 6.05)) }}>DISCIPLINE<div style={{ position: "absolute", left: 110, top: 78, width: 680 * strike, height: 26, background: C.red, borderRadius: 13, transform: "rotate(-3deg)" }} /></div>
            <div style={{ position: "absolute", width: "100%", color: "#fff", WebkitTextStroke: `22px ${C.red}`, transform: `scale(${mix(1.8, 1.12, lin(t, 6.02, 6.14))})`, opacity: lin(t, 6.0, 6.08) }}>ACCESS</div>
          </div>
          <div style={{ opacity: ease(t, 5.0, 0.15) }}>PROBLEM</div>
        </Box>
      </At>
    </>
  );
};
const U155: React.FC = () => {
  const t = useT();
  return (
    <>
      <Paper a={8.9} b={11.55}><SlideTitle a={8.9} size={92}>{"Digital cage"}</SlideTitle><Box x={72} y={340} s={{ font: `600 50px ${SANS}`, color: C.grey, letterSpacing: -1 }}>your apps go in</Box><Cage a={8.96} drop={10.12} /></Paper>
      <Paper a={11.55} b={13.7} dark><Ring x={510} y={610} d={690} left={mix(7200, 0, Math.pow(lin(t, 11.8, 13.15), 1.3))} total={7200} label="Deep Work" sub={t > 13.15 ? "done" : "remaining"} /></Paper>
      <Paper a={13.7} b={14.74}><SlideTitle a={13.7} size={92}>{"Can't open them"}</SlideTitle><Demo a={13.72} b={14.74} from={26.0} rate={1.3} hold={27.25} crop={[470, 0, 340, 380]} x={260} y={390} w={560} /></Paper>
      <Paper a={14.74} b={16.22}><SlideTitle a={14.74} size={92}>{"Can't switch it off"}</SlideTitle><Demo a={14.78} b={16.22} from={9.5} rate={1} hold={10.8} crop={DEMO.hard} x={60} y={400} w={900} /></Paper>
    </>
  );
};
const O155: React.FC = () => (
  <>
    <T155 />
    <Sticker n="skull" a={3.18} b={4.0} x={850} y={620} size={210} />
    <LogoPop a={7.9} b={8.92} y={240} size={330} />
    <Sticker n="cool" a={16.4} b={17.8} x={850} y={420} size={260} rot={8} />
    <Badge a={18.56} b={20} y={270} w={640} />
  </>
);

// ───────── 156 · Plan your week (EN) : the plan vs reality
const PLAN = [["#dce7f5", "#4c74b9"], ["#ece2f1", "#83609a"], ["#fbf5cf", "#a3903f"], ["#fbe2dd", "#b06a5e"], ["#dcefdc", "#4d9d6e"]];
const MyPlan: React.FC<{ a: number; fall: number }> = ({ a, fall }) => {
  const t = useT(), days = ["Mon", "Tue", "Wed", "Thu", "Fri"], sub = ["Maths", "Physics", "Essay", "Maths", "Review"];
  return (
    <div style={{ position: "absolute", left: 60, top: 330, width: 880, height: 500, background: "#fffefb", borderRadius: 34, boxShadow: "0 20px 50px rgba(26,23,20,.18)", overflow: "hidden" }}>
      {days.map((d, i) => <React.Fragment key={d}><div style={{ position: "absolute", left: 20 + i * 170, top: 22, width: 160, textAlign: "center", font: `800 42px ${SANS}`, color: C.ink }}>{d}</div>
        {[0, 1].map((k) => { const p = pop(t, a + 0.12 + (i + k * 2) * 0.05), g = Math.pow(lin(t, fall + (i * 0.05 + k * 0.03), fall + 0.75), 2); return (
          <div key={k} style={{ position: "absolute", left: 24 + i * 170, top: 92 + k * 195 + (i % 2) * 14, width: 152, height: 172, borderRadius: 20, background: PLAN[(i + k) % 5][0], color: PLAN[(i + k) % 5][1], font: `800 36px ${SANS}`, letterSpacing: -0.8, padding: 16, boxSizing: "border-box", transform: `translateY(${g * 700}px) rotate(${g * (i % 2 ? 40 : -34)}deg) scale(${p})` }}>{sub[(i + k) % 5]}</div>); })}</React.Fragment>)}
    </div>
  );
};
const Week: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), k = 1.32, x0 = mix(566, 850, ease(t, a + 0.5, 1.7));
  // blocks of the site's own "Focus week" screen, uncovered one after the other (px of the 2x still)
  const B = [[580, 380, 282, 120], [890, 316, 282, 120], [580, 638, 282, 246], [890, 766, 282, 182], [1202, 446, 282, 182], [1202, 1088, 282, 118]];
  return (
    <div style={{ position: "absolute", left: 50, top: 440, width: 920, height: 570, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 70px rgba(26,23,20,.28)", background: "#fffefb" }}>
      <div style={{ position: "absolute", left: -x0 * k, top: -232 * k, transformOrigin: "0 0", transform: `scale(${k})` }}>
        <Img src={staticFile("ugc/focus-week.png")} style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1440, maxWidth: "none" }} />
        {B.map((b, i) => { const p = ease(t, a + 0.35 + i * 0.16, 0.2); return <div key={i} style={{ position: "absolute", left: b[0] - 4, top: b[1] - 4 + (b[3] + 8) * p, width: b[2] + 8, height: (b[3] + 8) * (1 - p), background: "#fffefb" }} />; })}
      </div>
    </div>
  );
};
const U156: React.FC = () => (
  <>
    <Paper a={1.96} b={4.02} h={860}><SlideTitle a={1.96} size={84}>My study plan</SlideTitle><MyPlan a={1.98} fall={3.05} /></Paper>
    <Paper a={4.86} b={6.95} h={860}>
      <Feed x={90} y={200} w={330} h={620} speed={3.2} seed={3} t0={4.86} />
      <Box x={480} y={240} s={{ font: `800 58px ${SANS}`, color: C.grey, letterSpacing: -1.5 }}>“just 5 minutes”</Box>
      <Clock a={5.3} b={6.7} from={8 * 60} to={11 * 60 + 47} x={474} y={320} size={176} color={C.red} />
      <Sticker n="alarm" a={5.1} b={6.95} x={700} y={680} size={230} />
    </Paper>
    <Paper a={7.86} b={10.3}><SlideTitle a={7.86} size={86}>{"Study blocks,\nscheduled"}</SlideTitle><Week a={7.9} /></Paper>
    <Paper a={11.28} b={13.12}><SlideTitle a={11.28} size={86}>{"14:00.\nIt locks itself."}</SlideTitle><Demo a={11.32} b={13.12} from={25.95} hold={27.25} crop={[470, 0, 340, 380]} x={275} y={440} w={530} /></Paper>
  </>
);
const O156: React.FC = () => (
  <>
    <Hook a={0} b={1.96} lines={["FINALS IN", "2 WEEKS"]} size={120} />
    <Sticker n="anxious" a={0.9} b={1.96} x={830} y={640} size={230} rot={8} />
    <Stamp a={3.3} b={4.02} text="NEVER DONE" x={510} y={600} size={130} />
    <Impact a={7.22} b={7.86} text="LIES." y={300} size={330} />
    <Sticker n="clown" a={7.32} b={7.86} x={830} y={1210} size={280} />
    <Notif a={10.36} b={11.28} y={250} title="WeLockIn" body={"Study block starts now"} when="14:00" />
    <Meme a={13.16} b={14.28} text={"Me: 2 more minutes?\nThe lock:"} y={204} h={280} w={720} />
    <Badge a={14.9} b={17} y={270} w={640} />
  </>
);

// ───────── 157 · Break bad habits (EN) : sober, night, chat
const Drop: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), p = lin(t, a + 0.1, a + 1.25), L = 1500;
  return <svg style={{ position: "absolute", left: 60, top: 300 }} width="900" height="480" viewBox="0 0 900 480">{[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2="900" y1={60 + i * 120} y2={60 + i * 120} stroke="#3a322b" strokeWidth="3" />)}<path d="M10 70 L120 110 L190 85 L300 190 L380 165 L500 300 L570 270 L690 395 L770 380 L880 455" fill="none" stroke={C.red} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} /></svg>;
};
const Code: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), n = Math.min(4, Math.floor(lin(t, a + 0.1, a + 0.6) * 4.99)), bad = t > a + 0.72, sh = bad ? Math.sin((t - a) * 70) * 26 * (1 - lin(t, a + 0.72, a + 1.15)) : 0;
  return (
    <div style={{ position: "absolute", left: 130, top: 250, width: 760, borderRadius: 50, background: "rgba(20,17,15,.94)", padding: "40px 0 50px", textAlign: "center", transform: `translateX(${sh}px) scale(${pop(t, a, 0.25)})`, boxShadow: "0 24px 60px rgba(0,0,0,.5)" }}>
      <div style={{ font: `800 60px ${SANS}`, letterSpacing: -1.5, color: bad ? "#ff6a5f" : C.cream }}>{bad ? "Wrong code" : "Enter code to unlock"}</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 46, marginTop: 40 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 54, height: 54, borderRadius: 27, border: `6px solid ${bad ? C.red : C.cream}`, background: i < n ? (bad ? C.red : C.cream) : "transparent", boxSizing: "border-box" }} />)}</div>
    </div>
  );
};
const Exam: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(), n = Math.floor(lin(t, a + 0.15, a + 0.85) * 14.99);
  return (
    <div style={{ position: "absolute", left: 90, top: 340, width: 840, height: 460 }}>
      {Array.from({ length: 15 }, (_, i) => { const last = i === 14, on = i < n || (last && n >= 14); return (
        <div key={i} style={{ position: "absolute", left: (i % 5) * 170, top: Math.floor(i / 5) * 156, width: 152, height: 138, borderRadius: 26, background: last ? C.red : on ? "#3b2a26" : "#221d19", display: "grid", placeItems: "center", font: `900 ${last ? 46 : 56}px ${SANS}`, color: last ? "#fff" : "#8d8071", letterSpacing: -1 }}>{last ? "EXAM" : on ? <Lock size={62} /> : i + 1}</div>); })}
    </div>
  );
};
const U157: React.FC = () => (
  <>
    <Paper a={5.16} b={6.62} h={860} dark><Box x={70} y={218} s={{ font: `900 84px ${SANS}`, letterSpacing: -3, color: C.cream }}>money. sleep.</Box><Drop a={5.16} /></Paper>
    <Paper a={11.3} b={12.98} h={860} dark><SlideTitle a={11.3} dark size={76} y={222}>Blocked until the exam</SlideTitle><Exam a={11.3} /></Paper>
    <Paper a={12.98} b={16.1} h={860}>
      <Box x={0} y={0} w={1080} h={860} s={{ background: C.cream }} />
      <Bubble a={13.1} me y={225} text="what's the code??" /><Bubble a={13.65} y={355} text="no." who="best friend" /><Bubble a={14.3} me y={520} text="pleaaase" /><Bubble a={15.0} y={650} text="go study 😌" />
    </Paper>
  </>
);
const O157: React.FC = () => (
  <>
    <Hook a={0} b={2.86} lines={["“tonight,", "no betting app”"]} size={104} rot={0} />
    <At a={2.94} b={5.1}><Box x={0} y={250} w={1020} s={{ textAlign: "center" }}><Clock a={3.0} b={3.6} from={23 * 60} to={23 * 60 + 10} x={270} y={0} size={210} color="#fff" /></Box></At>
    <LogoPop a={10.62} b={11.3} y={250} size={320} />
    <At a={16.16} b={18.2}><Code a={16.16} /></At>
    <Badge a={19.6} b={22} y={270} w={640} />
  </>
);

// ───────── 158 · University ranking (EN) : sports broadcast
const Rank: React.FC<{ a: number; mode: "lead" | "climb" | "swap"; y?: number }> = ({ a, mode, y = 0 }) => {
  const t = useT();
  const gap = mode === "lead" ? 0.62 : mode === "climb" ? 0.62 + 0.1 * ease(t, 13.65, 0.3) + 0.09 * ease(t, 14.62, 0.2) + 0.08 * ease(t, 15.04, 0.2) : 0.89 + 0.09 * ease(t, 16.7, 0.8);
  const sw = mode === "swap" ? ease(t, 17.12, 0.35) : 0;
  const row = (name: string, v: number, pos: number, hi: boolean) => (
    <div style={{ position: "absolute", left: 40, top: 150 + pos * 178, width: 820, height: 156, borderRadius: 28, background: hi ? "#fff" : "#2a231e", boxShadow: hi ? "0 14px 40px rgba(0,0,0,.35)" : undefined, zIndex: hi ? 2 : 1 }}>
      <div style={{ position: "absolute", left: 28, top: 20, font: `400 100px ${BIG}`, lineHeight: 1.1, color: hi ? C.red : "#8d8071" }}>{Math.round(pos) + 1}</div>
      <div style={{ position: "absolute", left: 124, top: 20, font: `900 54px ${SANS}`, letterSpacing: -1.8, color: hi ? C.ink : C.cream, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ position: "absolute", left: 126, top: 102, width: 660, height: 26, borderRadius: 13, background: hi ? "#eadfce" : "#40362e" }}><div style={{ width: `${v * 100 * ease(t, a + 0.15, 0.5)}%`, height: "100%", borderRadius: 13, background: hi ? C.red : "#a89a87" }} /></div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 60, top: 212 + y, width: 900, height: 540, borderRadius: 44, background: "rgba(20,17,15,.95)", boxShadow: "0 26px 70px rgba(0,0,0,.45)", transform: `translateY(${(1 - ease(t, a, 0.3)) * -120}px)`, opacity: ease(t, a, 0.2) }}>
      <div style={{ position: "absolute", left: 44, top: 34, font: `400 72px ${BIG}`, letterSpacing: 1, color: C.cream }}>FOCUS LEADERBOARD</div>
      {row("EPFL", 0.92, 0 + sw, false)}
      {row("Polytechnique Paris", gap, 1 - sw, true)}
    </div>
  );
};
const U158: React.FC = () => {
  const t = useT();
  return (
    <>
      <Paper a={6.3} b={7.9} h={860} dark><Ring x={510} y={520} d={560} left={mix(3000, 0, Math.pow(lin(t, 6.5, 7.6), 1.2))} total={3000} label="Study session" sub={t > 7.6 ? "finished" : "remaining"} /></Paper>
      <Paper a={8.62} b={10.72}><SlideTitle a={8.62} size={86}>{"My session feeds\nmy school"}</SlideTitle><Demo a={8.68} b={10.72} from={17.0} hold={19.6} crop={[465, 132, 350, 300]} x={175} y={445} w={670} /></Paper>
    </>
  );
};
const O158: React.FC = () => {
  const t = useT();
  return (
    <>
      <Hook a={0} b={2.0} lines={["my school is", "NOT first."]} size={112} />
      <At a={2.04} b={4.92}><Rank a={2.04} mode="lead" /></At>
      <Impact a={4.96} b={6.28} text={"AND I TOOK THAT\nPERSONALLY"} y={270} size={138} rot={-3} />
      <Sticker n="huff" a={5.3} b={6.28} x={510} y={700} size={240} />
      <LogoPop a={7.94} b={8.62} y={250} size={320} />
      <At a={10.78} b={12.3}>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 110 + i * 270, top: 290, font: `400 ${140}px ${BIG}`, color: "#fff", WebkitTextStroke: `16px ${C.red}`, paintOrder: "stroke fill", transform: `scale(${pop(t, 10.8 + i * 0.3)})` }}>+1h</div>)}</At>
      <At a={12.66} b={15.7} out={0}><Rank a={12.66} mode="climb" /></At>
      <At a={15.7} b={18.2}><Rank a={15.4} mode="swap" /></At>
      <Sticker n="trophy" a={17.3} b={18.2} x={860} y={250} size={250} rot={10} />
      <Badge a={18.9} b={20.8} y={270} w={640} />
      <Hook a={20.9} b={22.4} lines={["HELP YOUR", "UNIVERSITY WIN"]} size={104} />
    </>
  );
};

// ───────── 159 · Lock in together (EN) : the group chat
const PEOPLE = [["Me", "cool"], ["Leo", "joy"], ["Mia", "partyface"], ["Sam", "flushed"]];
const Four: React.FC<{ a: number; mode: "feed" | "timer" }> = ({ a, mode }) => {
  const t = useT();
  return <>{PEOPLE.map(([n, e], i) => {
    const p = pop(t, a + i * 0.07), x = mode === "feed" ? 60 + i * 226 : 70 + (i % 2) * 440, y = mode === "feed" ? 330 : 446 + Math.floor(i / 2) * 290, lk = ease(t, 10.42 + i * 0.2, 0.15);
    if (mode === "feed") return <div key={n} style={{ transform: `scale(${p})`, transformOrigin: `${x + 100}px ${y + 220}px` }}><Feed x={x} y={y} w={208} h={420} speed={2.6} seed={i * 2} rad={34} t0={a} /><Box x={x} y={y + 428} w={208} s={{ textAlign: "center", font: `800 46px ${SANS}`, color: C.ink }}>{n}</Box></div>;
    return (
      <div key={n} style={{ position: "absolute", left: x, top: y, width: 415, height: 268, borderRadius: 40, background: lk > 0.5 ? "#15120f" : "#fff", boxShadow: "0 16px 40px rgba(26,23,20,.18)", transform: `scale(${p * (1 + 0.05 * Math.sin(lk * Math.PI))})` }}>
        <Box x={26} y={22} s={{ display: "flex", alignItems: "center", gap: 16, font: `800 50px ${SANS}`, letterSpacing: -1, color: lk > 0.5 ? C.cream : C.ink }}><Sprite n={`e-${e}`} size={76} t0={a} />{n}</Box>
        <Box x={28} y={130} s={{ font: `900 92px ${SANS}`, letterSpacing: -4, fontVariantNumeric: "tabular-nums", color: lk > 0.5 ? C.cream : C.ink }}>{fmt(7200 - Math.max(0, Math.floor((t - 9.8) * 1.0)))}</Box>
        <Box x={318} y={18} s={{ opacity: lk }}><Lock size={68} p={lk} /></Box>
      </div>
    );
  })}</>;
};
const U159: React.FC = () => {
  const t = useT();
  return (
    <>
      <Paper a={2.7} b={5.8} h={860}><SlideTitle a={2.7} size={84}>18:05 at the library</SlideTitle><Four a={2.74} mode="feed" /></Paper>
      <Paper a={8.6} b={11.9}><SlideTitle a={8.6} size={90}>{"Same timer.\nEveryone."}</SlideTitle><Four a={8.66} mode="timer" /></Paper>
      <Paper a={15.32} b={17.9} dark><Ring x={510} y={600} d={680} left={mix(7200, 0, Math.pow(lin(t, 15.55, 17.2), 1.15))} total={7200} label="Group session" sub={t > 17.2 ? "finished" : "remaining"} /></Paper>
    </>
  );
};
const O159: React.FC = () => (
  <>
    <At a={0} b={2.7}>
      <Box x={0} y={0} s={{}}><Notif a={-1} b={2.7} y={225} title="Leo" body="library at 6? 📚" when="17:12" icon="joy" /><Notif a={0.55} b={2.7} y={392} title="Mia" body="yesss, we focus today" when="17:12" icon="partyface" /><Notif a={1.5} b={2.7} y={560} title="Sam" body="for real this time" when="17:13" icon="flushed" /></Box>
    </At>
    <LogoPop a={7.34} b={8.6} y={250} size={330} />
    <Impact a={12.64} b={13.36} text="LEO." y={270} size={330} />
    <Notif a={13.4} b={15.3} y={240} title="WeLockIn" body={"Leo is trying to quit"} when="19:20" />
    <Notif a={14.18} b={15.3} y={410} title="Mia" body="LEO. SIT DOWN." when="19:20" icon="huff" />
    <Sticker n="siren" a={14.46} b={15.3} x={510} y={690} size={220} />
    <Sticker n="party" a={17.24} b={17.95} x={840} y={330} size={280} />
    <Badge a={18.4} b={20.1} y={270} w={640} />
    <Hook a={20.16} b={21.4} lines={["LOCK IN", "TOGETHER"]} size={124} />
  </>
);

const bw = (a: number, b: number, base = "none") => (t: number) => (t >= a && t < b ? "grayscale(1) contrast(1.35)" : base);
export const DEFS: Record<string, Def> = {
  "153": { id: "153", lang: "fr", end: END["153"], tail: 3.1, style: "pill", face: { x: 0.6, y: 0.4, pip: 0.5 }, Under: U153, Over: O153, endLine: "Gratuit · iPhone, Mac, Windows",
    cam: [[0, "full"], [1.84, "full", 1.16], [2.62, "bot"], [4.28, "full"], [7.12, "full", 1.08], [8.0, "pip"], [9.86, "full"], [11.3, "full", 1.22], [11.86, "pip"], [13.62, "full"], [16.5, "full", 1.14], [17.34, "full"]], shake: [1.84, 11.32], flash: [7.12] },
  "154": { id: "154", lang: "fr", end: END["154"], tail: 3.1, style: "pill", face: { x: 0.5, y: 0.47, pip: 0.5 }, Under: U154, Over: O154, endLine: "Gratuit · iPhone, Mac, Windows",
    cam: [[0, "full"], [1.24, "full", 1.1], [2.72, "full"], [3.5, "bot"], [4.86, "full", 1.12], [5.2, "bot"], [6.5, "full"], [8.06, "full", 1.1], [9.04, "pip"], [15.7, "full"], [16.44, "bot"], [18.9, "full", 1.2], [20.5, "full", 1.1], [22.26, "full"]], shake: [4.38], flash: [8.06] },
  "155": { id: "155", lang: "en", end: END["155"], tail: 3.0, style: "pill", face: { x: 0.5, y: 0.3, pip: 0.72 }, Under: U155, Over: O155, endLine: "Free on iPhone, Mac & Windows",
    cam: [[0, "full", 1.28], [2.58, "full", 1.34], [3.18, "full", 1.5], [4.05, "full", 1.26], [6.02, "full", 1.38], [7.1, "full", 1.26], [8.9, "pip"], [16.22, "full", 1.28], [17.9, "full", 1.22]], shake: [2.6, 6.02, 10.28], flash: [7.9], grade: bw(3.18, 4.02), darkPip: [[11.55, 13.7]] },
  "156": { id: "156", lang: "en", end: END["156"], tail: 3.0, style: "pill", face: { x: 0.5, y: 0.37, pip: 0.5 }, Under: U156, Over: O156, endLine: "Free on iPhone, Mac & Windows",
    cam: [[0, "full"], [1.96, "bot"], [4.02, "full"], [4.86, "bot"], [6.95, "full"], [7.2, "full", 1.4], [7.86, "pip"], [10.3, "full"], [11.28, "pip"], [13.12, "full", 1.18], [14.3, "full", 1.05]], shake: [7.22, 3.3], flash: [9.5], capHide: [[7.1, 7.86]], grade: bw(7.2, 7.86) },
  "157": { id: "157", lang: "en", end: END["157"], tail: 3.0, style: "serif", face: { x: 0.52, y: 0.45, pip: 0.5 }, Under: U157, Over: O157, endLine: "Free on iPhone, Mac & Windows",
    cam: [[0, "full"], [2.9, "full", 1.08], [5.16, "bot"], [6.62, "full", 1.05], [9.1, "full", 1.12], [11.3, "bot"], [16.1, "full"], [18.2, "full", 1.06]], flash: [10.62], capFull: 1385,
    grade: (t) => (t < 9.1 ? "saturate(.55) brightness(.8) contrast(1.08)" : t < 10.62 ? "saturate(.75) brightness(.9)" : "none") },
  "158": { id: "158", lang: "en", end: END["158"], tail: 3.0, style: "anton", face: { x: 0.5, y: 0.44, pip: 0.5 }, Under: U158, Over: O158, endLine: "Free on iPhone, Mac & Windows",
    cam: [[0, "full"], [2.04, "full", 1.0], [4.28, "full", 1.2], [4.94, "full", 1.38], [6.3, "bot"], [7.9, "full"], [8.62, "pip"], [10.72, "full"], [12.6, "full"], [15.7, "full", 1.06], [18.2, "full"], [20.88, "full", 1.1]], shake: [4.96, 17.3], flash: [4.96, 7.94], capHide: [[4.9, 6.28]], grade: bw(4.96, 6.28) },
  "159": { id: "159", lang: "en", end: END["159"], tail: 3.0, style: "pill", face: { x: 0.48, y: 0.42, pip: 0.6 }, Under: U159, Over: O159, endLine: "Free on iPhone, Mac & Windows",
    cam: [[0, "full"], [2.7, "bot"], [5.8, "full"], [7.34, "full", 1.1], [8.6, "pip"], [11.9, "full"], [12.62, "full", 1.4], [13.38, "full"], [15.32, "pip"], [17.95, "full"], [20.1, "full", 1.12]], shake: [12.64], flash: [7.34], capHide: [[12.6, 12.84]], grade: bw(12.62, 13.36), darkPip: [[15.32, 17.95]] },
};

const camAt = (cam: CamKey[], t: number) => cam.reduce((c, k) => (t >= k[0] - 0.02 ? k[1] : c), "full" as Cam);
const shadeAt = (cam: CamKey[], t: number) => { let i = 0; while (i + 1 < cam.length && t >= cam[i + 1][0]) i++; if (cam[i][1] === "pip") return 0; return i > 0 && cam[i][1] === "full" && cam[i - 1][1] !== "full" ? lin(t, cam[i][0] + 0.12, cam[i][0] + 0.34) : 1; };
const onPaper = (d: Def, t: number) => camAt(d.cam, t - 0.1) === "pip" && camAt(d.cam, t) === "pip" && !(d.darkPip ?? []).some(([a, b]) => t >= a && t < b);
export const UgcEdit: React.FC<{ id: string; badge?: string; footage?: string }> = ({ id, badge, footage }) => {
  const d = { ...DEFS[id], ...(footage ? { src: footage } : {}) }, t = useT();
  const fr = d.lang === "fr";
  return (
    <AbsoluteFill style={{ background: "#110e0c" }}>
      <At a={0} b={d.end} out={0}>
        <Backdrop d={d} />
        {/* full-frame picture first, then slides, then the portrait again when it sits on a slide */}
        <Footage src={`work/ugc/${d.src ?? id}.mp4`} cam={d.cam} cuts={CUTS.cuts[id as "153"]} face={d.face} grade={d.grade} shake={d.shake} end={d.end} />
        <Shade o={shadeAt(d.cam, t)} />
      </At>
      <At a={0} b={d.end} out={0}><d.Under /></At>
      <Pip d={d} />
      <At a={0} b={d.end} out={0}>
        <d.Over />
        <Captions words={WORDS[id as "153"] as unknown as Word[]} style={d.style} y={capY(d.cam, d.capFull)} hide={d.capHide} paper={(t) => onPaper(d, t)} />
      </At>
      <EndCard a={d.end} cta={fr ? "Télécharge maintenant" : "Download now"} line={d.endLine} badge={badge ?? "app-store-badge.svg"} />
      <Flash at={[...(d.flash ?? []), d.end]} />
      {t < 0 ? <None /> : null}
    </AbsoluteFill>
  );
};
/** When a slide covers the whole frame, the portrait is drawn again above it. */
const Pip: React.FC<{ d: Def }> = ({ d }) => {
  const t = useT();
  let i = 0;
  while (i + 1 < d.cam.length && t >= d.cam[i + 1][0]) i++;
  if (d.cam[i][1] !== "pip" || t >= d.end) return null;
  return <Footage src={`work/ugc/${d.src ?? d.id}.mp4`} cam={d.cam} cuts={CUTS.cuts[d.id as "153"]} face={d.face} grade={d.grade} end={d.end} />;
};
/** Slide colour behind the picture while it shrinks into or grows out of a slide, so no black shows for a few frames. */
const DARK: Record<string, [number, number][]> = { "157": [[5.16, 6.62], [11.3, 12.98]], "158": [[6.3, 7.9]] };
const Backdrop: React.FC<{ d: Def }> = ({ d }) => {
  const t = useT();
  let i = 0;
  while (i + 1 < d.cam.length && t >= d.cam[i + 1][0]) i++;
  const cur = d.cam[i], prev = d.cam[Math.max(0, i - 1)], moving = i > 0 && t < cur[0] + 0.3;
  const slide = cur[1] !== "full", from = prev[1] !== "full";
  if (t >= d.end || !(slide || (moving && from))) return null;
  const at = slide ? t + 0.02 : cur[0] - 0.05;
  const dark = [...(d.darkPip ?? []), ...(DARK[d.id] ?? [])].some(([a, b]) => at >= a && at < b);
  return <AbsoluteFill style={{ background: dark ? "#1b1612" : C.cream }} />;
};
export const durationOf = (id: string) => Math.round((DEFS[id].end + DEFS[id].tail) * 30);
