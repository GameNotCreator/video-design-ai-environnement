// video-181 « montage mèmes »: his real room, full-screen memes on the words, the classic white labels.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { A, Abs, B, BIG, Badge, C, Caps, Him, Icon, On, P, Padlock, Panel, Picker, Pops, SANS, Shell, Shot, Tile, Touch, W, ease, fmt, g3, io, lin, mix, pop, pub, useT } from "./kit";
import { End3 } from "../ugc3/kit3";

const I = "181", a = (n: string) => A(I, n), b = (n: string) => B(I, n), w = (x: string, k = 0) => W(I, x, k);
const RED = C.red, INK = "#15110f";
/** Classic label: one white box a line. */
const Label: React.FC<{ at?: number; y: number; lines: string[]; s?: number; red?: number }> = ({ at = -1, y, lines, s = 82, red = -1 }) => { const t = useT(); if (t < at) return null; const p = pop(t, at, 0.2); return <Abs y={y} w={1010} s={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${at < 0 ? 1 : 0.8 + 0.2 * p})` }}>{lines.map((l, i) => <div key={i} style={{ font: `800 ${s}px/1.08 ${SANS}`, letterSpacing: -s * 0.032, color: i === red ? "#fff" : INK, background: i === red ? RED : "#fff", padding: `${s * 0.13}px ${s * 0.34}px ${s * 0.24}px`, borderRadius: s * 0.26, marginTop: i ? -s * 0.08 : 0 }}>{l}</div>)}</Abs>; };
const AR: Record<string, number> = { yawn: 1.5, lemur: 1.5, flat: 1.333, meerkat: 0.663, panda: 0.662, facepalm: 0.662, beg: 0.75, judge: 1 };
/** Full-screen meme: slow push, white capitals. */
const Meme: React.FC<{ a: number; b: number; src: string; from: [number, number, number]; to: [number, number, number]; top?: string; low?: string; size?: number; filter?: string; children?: React.ReactNode; ls?: boolean; y?: number }> = ({ a: s, b: e, src, from, to, top, low, size = 128, filter, children, y = 236 }) => {
  const t = useT(); if (t < s - 1e-4 || t >= e - 1e-4) return null;
  const p = lin(t, s, e), ar = AR[src.split("/").pop()!.split(".")[0]], [z, x, yy] = from.map((v, i) => mix(v, to[i], p)), k = z * (1 + 0.1 * (1 - ease(t, s, 0.22)));
  const tx = (q: string, yp: number) => <Abs x={30} y={yp} w={960} s={{ textAlign: "center", font: `400 ${size}px/1.1 ${BIG}`, textTransform: "uppercase", color: "#fff", WebkitTextStroke: `${size * 0.14}px #0d0b09`, paintOrder: "stroke fill", whiteSpace: "pre-line", letterSpacing: 1 }}>{q}</Abs>;
  return <AbsoluteFill style={{ overflow: "hidden", background: "#111" }}><Img src={src} style={{ position: "absolute", height: 1920 * k, maxWidth: "none", left: Math.min(0, Math.max(1080 - 1920 * k * ar, 540 - x * 1920 * k * ar)), top: Math.min(0, Math.max(1920 - 1920 * k, 960 - yy * 1920 * k)), filter }} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.4) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,.4) 85%)" }} />{children}{top && tx(top, y)}{low && tx(low, 1130)}</AbsoluteFill>;
};
const Shade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,12,6,.22) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(12,8,4,.5) 80%, rgba(12,8,4,.62) 100%)" }} />;

const T = { yawn: w("pages") - 0.22, lem: w("instant") - 0.1, real: w("real") - 0.12, mee: a("grab"), him2: w("phone") + 0.2, pan: w("willpower") - 0.1, him3: w("not", 0) - 0.02, face: w("when") - 0.05, two: a("app"), beg: a("wont"), judge: w("simply") - 0.22 };
const CUTS: [number, Shot][] = [[0, { top: 640, z: 1.34 }], [a("name2"), { top: 780, z: 1.62 }], [a("used"), { top: 640, z: 1.34 }], [T.him2, { top: 600, z: 1.62 }], [a("will"), { top: 640, z: 1.34 }], [T.him3, { top: 560, z: 1.72 }], [a("delete"), { top: 740, z: 1.34 }], [a("set"), { x: 262, top: 720, z: 1.52 }], [a("keep"), { top: 720, z: 1.38 }], [a("cta"), { top: 760, z: 1.38 }]];
const Dialog: React.FC<{ at: number; hit: number }> = ({ at, hit }) => { const t = useT(), p = pop(t, at, 0.24), q = lin(t, hit, hit + 0.1); return t >= at && t < hit + 0.32 ? <Abs x={155} y={236} w={700} s={{ borderRadius: 54, background: "rgba(250,248,244,.98)", boxShadow: "0 30px 80px rgba(30,15,5,.4)", transform: `scale(${(0.8 + 0.2 * p) * (1 - 0.15 * lin(t, hit + 0.18, hit + 0.32))})`, opacity: 1 - lin(t, hit + 0.18, hit + 0.32), textAlign: "center", overflow: "hidden", color: INK }}><div style={{ display: "flex", justifyContent: "center", paddingTop: 38 }}><Tile n="tiktok" s={120} /></div><div style={{ font: `800 58px/1.12 ${SANS}`, letterSpacing: -1.6, padding: "20px 30px 6px" }}>Delete “TikTok”?</div><div style={{ font: `500 38px/1.2 ${SANS}`, color: "#6f6759", padding: "0 30px 30px" }}>For good this time. Promise.</div><div style={{ display: "flex", borderTop: "2px solid #ded8cd" }}>{["Cancel", "Delete"].map((s, i) => <div key={s} style={{ flex: 1, font: `${i ? 800 : 500} 50px/1 ${SANS}`, color: i ? RED : "#2b6fd6", padding: "32px 0 38px", borderLeft: i ? "2px solid #ded8cd" : undefined, background: i ? `rgba(196,25,25,${0.16 * q})` : undefined }}>{s}</div>)}</div></Abs> : null; };

export const Film181: React.FC = () => {
  const t = useT(), end = P[I].end; let i = 0; while (i + 1 < CUTS.length && t >= CUTS[i + 1][0] - 1e-4) i++;
  const shot = { x: 540, ...CUTS[i][1], z: CUTS[i][1].z! * (1 + 0.009 * (t - CUTS[i][0])) }, pcs = w("popcorn") - 0.1, brn = w("brain") - 0.05, sw = io(t, w("select") - 0.18, 0.4), rot = w("quit") + 0.1;
  if (t >= end - 1e-4) return <End3 a={end} bg={RED} fg="#fff" sub="#ffd9cf" font={`400 146px ${BIG}`} glow="rgba(60,0,0,.5)" />;
  const deep = t >= a("name2") && t < b("name2");
  return (
    <AbsoluteFill style={{ background: "#111" }}>
      <Him id={I} shot={shot} />
      <Shade />
      {/* popcorn brain: the words sit between the wall and his head */}
      <On a={pcs} b={T.lem}><Pops a={pcs} b={a("used") + 0.7} x={540} y={900} n={36} pow={1.08} s={1.1} /></On>
      <On a={pcs} b={a("used")}><Abs y={226} w={1080} s={{ textAlign: "center", font: `400 262px/1.02 ${BIG}`, textTransform: "uppercase", color: "#fff4d2", WebkitTextStroke: "24px #b8261c", paintOrder: "stroke fill" }}><div style={{ transform: `scale(${mix(1.3, 1, ease(t, pcs, 0.14))})` }}>popcorn</div>{t >= brn && <div style={{ transform: `scale(${mix(1.3, 1, ease(t, brn, 0.14))})` }}>brain</div>}</Abs></On>
      {(deep || (t >= a("used") && t < T.lem)) && <Him id={I} cut behind shot={shot} />}
      <On a={pcs} b={T.lem}><Pops a={pcs + 0.2} b={a("used") + 0.6} x={540} y={1500} n={9} pow={1.25} s={1.5} seed={60} /></On>

      <On a={0} b={T.yawn}><Label y={232} lines={["POV: you open a book", "after 4 hours of TikTok"]} s={80} red={1} /></On>
      <Meme a={T.yawn} b={a("name2")} src={pub("yawn.webp")} from={[1.02, 0.44, 0.52]} to={[1.16, 0.435, 0.46]} top={"me, one\npage in"} />
      <Meme a={T.lem} b={T.real} src={pub("lemur.webp")} from={[1.05, 0.44, 0.5]} to={[1.5, 0.46, 0.42]} top={"my brain on\nreel no. 214"} />
      <Meme a={T.real} b={T.mee} src={pub("flat.webp")} from={[1.0, 0.52, 0.52]} to={[1.05, 0.54, 0.52]} top="real life" filter={`grayscale(${lin(t, T.real, T.real + 1.2)}) brightness(1.05)`}><Abs x={390} y={400} s={{ font: `800 84px/1 ${SANS}`, color: "#fff", background: "rgba(15,12,10,.86)", borderRadius: 40, padding: "18px 40px 26px", opacity: lin(t, w("slow") - 0.1, w("slow")), letterSpacing: -2 }}>0.5×</Abs></Meme>
      <Meme a={T.mee} b={T.him2} src={pub("meerkat.webp")} from={[1.05, 0.44, 0.42]} to={[1.3, 0.44, 0.34]} low={"bzzz?"} size={210} />
      <On a={T.him2} b={a("will")}><Label at={T.him2 + 0.05} y={250} lines={["“just one more”", `swipe no. ${413 + Math.floor(lin(t, w("swipe"), a("will") - 0.1) * 4)}`]} s={88} red={1} /></On>
      <On a={a("will")} b={T.pan}><Label at={a("will") + 0.05} y={250} lines={["the plan:", "willpower"]} s={104} red={1} /></On>
      <Meme a={T.pan} b={T.him3} src={pub("panda.webp")} from={[1.12, 0.5, 0.42]} to={[1.28, 0.5, 0.38]} top={"my willpower\nat 11 pm"} />
      <On a={a("delete")} b={T.face}><Dialog at={a("delete") + 0.12} hit={w("apps") + 0.28} /></On>
      <On a={w("apps") + 0.6} b={T.face}><Label at={w("apps") + 0.62} y={300} lines={["problem solved"]} s={96} /></On>
      <Meme a={T.face} b={T.two} src={pub("facepalm.webp")} from={[1.3, 0.52, 0.34]} to={[1.42, 0.52, 0.32]} top={"downloads it\nagain at 1 am"} />
      {/* the two-panel reaction */}
      <On a={T.two} b={a("set")}>{(() => { const q = pop(t, w("designed") - 0.1, 0.28), z = 1.03 + 0.03 * (t - T.two), panel = (y: number, src: string, pos: string, txt: React.ReactNode) => <Abs y={y} w={1080} h={y ? 954 : 960} s={{ display: "flex", background: "#fffdf8" }}><div style={{ width: 540, height: "100%", overflow: "hidden", flex: "none" }}><Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})` }} /></div><div style={{ position: "relative", flex: 1 }}>{txt}</div></Abs>; return <AbsoluteFill style={{ background: "#0d0b09" }}>
        {panel(0, pub("tilt.webp"), "50% 40%", <Abs x={24} y={360} w={390} s={{ font: `800 82px/1.06 ${SANS}`, letterSpacing: -3, color: INK, textAlign: "center" }}>deleting TikTok, 9th time</Abs>)}
        {panel(966, g3("boilly.webp"), "46% 30%", <Abs x={24} y={90} w={390} s={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", transform: `scale(${q})` }}><Icon s={210} /><div style={{ font: `800 76px/1.06 ${SANS}`, letterSpacing: -2.8, color: INK, marginTop: 24 }}>locking it till I’m done</div></Abs>)}</AbsoluteFill>; })()}</On>
      {/* the app */}
      <On a={a("set")} b={a("keep")}><Abs x={446 + (1 - ease(t, a("set"), 0.35)) * 700} y={222}><Shell w={510} bg="#f1ece1"><div style={{ position: "absolute", inset: 0, transform: `translateX(${-100 * sw}%)` }}><Panel w={482} roll={2 * io(t, w("set") - 0.05, 0.7)} hard={io(t, w("timer") + 0.2, 0.2)} tall /></div><div style={{ position: "absolute", inset: 0, transform: `translateX(${100 * (1 - sw)}%)` }}><Picker w={482} sel={(k) => ([0, 1, 2, 4, 5].includes(k) ? pop(t, w("which") - 0.1 + [0, 1, 2, 0, 3, 4][k] * 0.2, 0.2) : 0)} /></div></Shell></Abs></On>
      <Meme a={T.beg} b={T.judge} src={pub("beg.webp")} from={[1.25, 0.52, 0.56]} to={[1.5, 0.52, 0.57]} top={"me: 5 more\nminutes?"} />
      <Meme a={T.judge} b={a("keep")} src={pub("judge.webp")} from={[1.0, 0.615, 0.5]} to={[1.07, 0.61, 0.52]} top={"WeLockIn:"} low="no." size={150}><Abs x={300} y={444} s={{ display: "flex", alignItems: "center", gap: 26, background: "rgba(15,12,10,.9)", borderRadius: 50, padding: "18px 44px 22px 34px", transform: `scale(${pop(t, T.judge + 0.25, 0.22)})` }}><Padlock s={58} c="#fff" hole="#15110f" p={lin(t, T.judge + 0.35, T.judge + 0.5)} /><span style={{ font: `800 76px/1 ${SANS}`, color: "#fff", letterSpacing: -2, fontVariantNumeric: "tabular-nums" }}>{fmt(6192 - (t - T.judge))}</span></Abs></Meme>
      {/* keep the apps, lose the rot */}
      <On a={a("keep")} b={a("cta")}><Abs x={60} y={240} w={890} s={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22 }}>{["tiktok", "instagram", "youtube", "snapchat", "reddit", "x", "netflix", "discord", "twitch", "spotify"].map((n, k) => <div key={n} style={{ transform: `scale(${pop(t, w("keep") - 0.1 + k * 0.05, 0.2)})` }}><Tile n={n} s={150} sh /></div>)}</Abs>
        {t >= w("quit") - 0.05 && <Abs y={596} w={1010} s={{ display: "flex", justifyContent: "center", transform: `scale(${pop(t, w("quit") - 0.05, 0.2)}) rotate(-3deg)` }}><div style={{ position: "relative", font: `400 120px/1 ${BIG}`, textTransform: "uppercase", color: INK, background: "#fff", padding: "20px 40px 26px", borderRadius: 26 }}>brain rot<i style={{ position: "absolute", left: 14, top: "48%", height: 20, width: `${93 * ease(t, rot + 0.15, 0.3)}%`, background: RED, borderRadius: 10 }} /></div></Abs>}</On>
      <On a={a("cta")} b={end}><Abs x={540 - 140} y={232} s={{ transform: `scale(${pop(t, a("cta") + 0.1, 0.28)})` }}><Icon s={280} /></Abs><Badge a={w("off") - 0.1} x={540} y={552} w={640} /></On>
      {[w("set") + 0.1, w("timer") + 0.25].map((h, k) => <Touch key={k} x={k ? 880 : 610} y={k ? 893 : 520} o={t < a("set") + 1.4 ? lin(t, h - 0.1, h) * (1 - lin(t, h + 0.14, h + 0.24)) : 0} s={104} press={t > h ? 0.8 : 1} />)}
      <Caps id={I} kind="meme" y={() => (t >= T.two - 1e-3 && t < a("set") - 1e-3 ? 963 : 1400)} hide={[[T.mee, T.him2], [T.judge, w("simply") - 0.13]]} />
    </AbsoluteFill>
  );
};
