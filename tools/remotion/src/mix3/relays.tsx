// video-184 and 185: the relay of video-169 with two other stories (same wall, same type, same cut language).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, Feed, ImgCard, SANS, ease, lin, mix, pop, useT } from "../ugc/kit";
import { Abs, AppBadge, Emo, INS, Logo, On, Slap, io } from "../ugc2/kit2";
import { Cap, Huge, Shade, Shot, T, Tab, Wall, api } from "./films";

const TOP = 850;
const Panel: React.FC<{ a: number; bg?: string; children: React.ReactNode }> = ({ a, bg = C.cream, children }) => { const t = useT(); return <Abs w={1080} h={TOP} s={{ overflow: "hidden", background: bg, clipPath: `inset(0 0 ${(1 - ease(t, a, 0.26)) * 100}% 0)` }}>{children}</Abs>; };
/** The speaker: full frame, or the lower part under a panel. */
const Speaker: React.FC<{ v: string; half?: boolean; fh?: number; flt?: string; shake?: number }> = ({ v, half, fh = 212, flt, shake = 0 }) => {
  const t = useT(), now = useCurrentFrame(), [, id, a0, , c0] = api(v).at(now), a = a0 / 30, i = c0 + now - a0, big = fh + 7 * (t - a) + 14 * (1 - ease(t, a, 0.14));
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 95) * 24 * shake}px, ${Math.cos(t * 80) * 20 * shake}px) scale(${1 + 0.05 * shake})` }}><Shot id={id} i={i} box={half ? [0, TOP, 1080, 1920 - TOP] : undefined} fh={half ? 198 + 4 * (t - a) : big} cy={half ? 390 : undefined} flt={flt} /></AbsoluteFill>;
};
const hit = (t: number, a: number) => (t >= a ? Math.max(0, 1 - (t - a) / 0.35) : 0);

// ───────────────────────── 184 · someone wants your spot
const G1 = ["165", "162", "163", "158", "160", "161", "164", "156", "157"], G2 = ["165", "162", "158", "160", "163", "161", "164", "156", "157"];
export const F184: React.FC = () => {
  const t = useT(), v = "184", { A, B, W, at } = api(v), now = useCurrentFrame(), [seg, , a0] = at(now), a = a0 / 30, lock = W("lock", "locked"), half = seg === "lect" || seg === "climb", pers = W("pers", "personally") - 0.05, back = W("back", "focus");
  const n = Math.max(0, Math.min(7, 1 + Math.floor((t - A("climb") - 0.35) / 0.55)));
  return <>
    {seg === "right" && t < 2.1 ? <Wall v={v} grid={G1} z={io(t, 1.62, 0.46)} /> : seg === "lock" && t >= lock - 0.02 ? <Wall v={v} grid={G2} z={1 - ease(t, lock - 0.02, 0.26)} lock={lock} /> : <Speaker v={v} half={half} fh={seg === "lock" ? mix(205, 190, 0) + 9 * Math.max(0, lock - t) - 7 * (t - a) : seg === "pers" ? 200 + 70 * ease(t, pers, 0.2) : 212} flt={seg === "pers" && t >= pers ? "contrast(1.2) brightness(.78)" : ""} shake={hit(t, pers) * (seg === "pers" ? 1 : 0)} />}
    {!half && <Shade o={seg === "right" && t < 2.1 ? 0.6 : 1} />}
    <Slap a={-1} b={1.72} x={90} y={222} r={-2}><Tab size={110}>someone wants</Tab></Slap><Slap a={-1} b={1.72} x={300} y={366} r={-2}><Tab red size={128}>your spot</Tab></Slap>
    {(["exam", "grade", "future"] as const).map((w, i) => <Slap key={w} a={W("right", w) - 0.12} b={i < 2 ? W("right", ["grade", "future"][i]) - 0.12 : B("right")} x={150 + i * 20} y={250} r={[-3, 2, -2][i]}><Tab red={i === 2} size={132}>same {w}</Tab></Slap>)}
    {/* lectures against the feed */}
    {seg === "lect" && <Panel a={a}><Abs x={70} y={222} s={{ font: `900 84px ${SANS}`, letterSpacing: -4, color: C.ink }}>my day, honestly</Abs>{([["TikTok", W("lect", "more") - 0.1, 860, C.red], ["lectures", W("lect", "actual") - 0.1, 250, "#b9ad98"]] as [string, number, number, string][]).map(([l, at0, w, c], i) => <React.Fragment key={l}><Abs x={70} y={360 + i * 215} s={{ font: `800 54px ${SANS}`, letterSpacing: -1.8, color: C.ink }}>{l}</Abs><Abs x={70} y={434 + i * 215} w={Math.max(26, w * ease(t, at0, 0.7))} h={104} s={{ background: c, borderRadius: 30 }} /></React.Fragment>)}</Panel>}
    {/* break 14 against hour 3 */}
    <Slap a={W("break", "14th") - 0.08} b={B("break")} x={64} y={226} r={-2}><Tab size={96}>you: break #14</Tab></Slap><Slap a={W("break", "third") - 0.08} b={B("break")} x={250} y={360} r={-2}><Tab red size={96}>them: hour 3</Tab></Slap>
    <Huge a={pers} b={B("pers")} y={270} size={158}>personally.</Huge>
    {/* locked */}
    <Logo a={W("lock", "welockin") - 0.1} b={B("lock")} x={505} y={330} s={270} />
    <Slap a={W("unbox", "unboxing") - 0.05} b={B("unbox")} x={190} y={244} r={3}><Tab size={132}>not yet.</Tab></Slap>
    {/* one block per hour */}
    {seg === "climb" && <Panel a={a}><Abs x={70} y={222} s={{ font: `900 84px ${SANS}`, letterSpacing: -4, color: C.ink }}>{t < W("climb", "we're") - 0.05 ? "every hour counts" : "slowly. hour by hour."}</Abs>{Array.from({ length: n }, (_, i) => { const p = pop(t, A("climb") + 0.35 + i * 0.55, 0.22), h = 80 + i * 54; return <Abs key={i} x={72 + i * 124} y={786 - h} w={108} h={h} s={{ background: i === n - 1 ? C.red : "#d99a8f", borderRadius: 20, transform: `scaleY(${p})`, transformOrigin: "50% 100%", textAlign: "center", font: `800 38px/72px ${SANS}`, color: "#fff" }}>+1 h</Abs>; })}</Panel>}
    <On a={A("back")} b={B("back")}><Abs y={244} w={1000} s={{ textAlign: "center", font: `900 210px/1 ${SANS}`, letterSpacing: -12, color: "#fff", filter: `blur(${mix(34, 0, io(t, back - 0.5, 1.3))}px)`, opacity: mix(0.55, 1, io(t, back - 0.5, 1.3)), textShadow: "0 8px 40px rgba(0,0,0,.45)" }}>focus</Abs></On>
    <Emo n="trophy" a={W("spot", "top") - 0.05} b={B("spot")} x={505} y={345} s={270} />
    <AppBadge a={W("cta", "welockin")} b={T[v].end + 0.3} y={260} />
    <Cap v={v} y={half ? TOP : 1350} bar={half} size={half ? 78 : 90} hide={[[pers, B("pers")]]} />
  </>;
};

// ───────────────────────── 185 · someone paid for these hours
const G3 = ["155", "165", "161", "163", "162", "160", "158", "156", "164"], G4 = ["155", "165", "161", "163", "156", "160", "158", "162", "164"];
export const F185: React.FC = () => {
  const t = useT(), v = "185", { f, A, B, W, at } = api(v), now = useCurrentFrame(), [seg, , a0] = at(now), a = a0 / 30, waste = W("mum", "wasting") - 0.12, lock = f.words.find((w) => w[0] === "block")![1], when = W("sched", "when") - 0.03, week = W("sched", "scheduled") - 0.1;
  const half = (seg === "mum" && t >= waste) || (seg === "sched" && t >= week && t < when), hrs = Math.min(12, Math.round(12 * lin(t, W("mum", "12-hour"), W("mum", "12-hour") + 0.7))), dont = W("her", "don't") - 0.03;
  return <>
    {seg === "pay" && t < 2.1 ? <Wall v={v} grid={G3} z={io(t, 1.62, 0.46)} /> : seg === "sched" && t >= lock - 0.02 ? <Wall v={v} grid={G4} z={1 - ease(t, lock - 0.02, 0.26)} lock={lock} /> : <Speaker v={v} half={half} fh={seg === "her" ? 196 + 34 * io(t, dont, 0.6) : seg === "mum" ? 200 : 212} flt={seg === "her" && t < dont ? "brightness(.94)" : ""} />}
    {!half && <Shade o={seg === "pay" && t < 2.1 ? 0.6 : 1} />}
    <Slap a={-1} b={1.72} x={90} y={222} r={-2}><Tab size={116}>someone paid</Tab></Slap><Slap a={-1} b={1.72} x={190} y={372} r={-2}><Tab red size={116}>for these hours</Tab></Slap>
    <On a={W("pay", "thousands.") - 0.08} b={B("pay")}><Abs x={110} y={190} s={{ transform: `scale(${pop(t, W("pay", "thousands.") - 0.08, 0.2)}) rotate(-3deg)` }}><Img src={staticFile("ugc3/euros.webp")} style={{ width: 800, height: 300, objectFit: "contain" }} /></Abs></On>
    {/* twelve hours, then the feed */}
    <On a={W("mum", "12-hour") - 0.05} b={waste}><Slap a={W("mum", "12-hour") - 0.05} x={160} y={226} r={-2}><div style={{ background: "#fffaf0", borderRadius: 44, padding: "6px 46px 26px", boxShadow: "0 18px 44px rgba(20,10,5,.4)", display: "flex", alignItems: "baseline", gap: 24 }}><span style={{ font: `italic 400 270px/1 ${INS}`, letterSpacing: -12, color: C.red, width: 260, textAlign: "right" }}>{hrs}</span><span style={{ font: `900 88px ${SANS}`, letterSpacing: -4, color: C.ink }}>hours</span></div></Slap></On>
    {seg === "mum" && t >= waste && <Panel a={waste} bg="#15110e">{[0, 1, 2].map((i) => <div key={i} style={{ opacity: 1 - 0.8 * lin(t, W("mum", "forget") + i * 0.16, W("mum", "forget") + 0.4 + i * 0.16), filter: `blur(${14 * lin(t, W("mum", "forget") + i * 0.16, W("mum", "forget") + 0.5 + i * 0.16)}px)` }}><Feed x={44 + i * 340} y={214} w={312} h={560} speed={3 + i * 0.6} seed={i * 3} rad={38} t0={waste} /></div>)}<Slap a={W("mum", "friday") - 0.05} x={190} y={400} r={-4}><Tab red size={112}>gone by Friday</Tab></Slap></Panel>}
    {/* finals */}
    <Slap a={W("finals", "finals")} b={W("finals", "study") - 0.05} x={130} y={246} r={-3}><Tab size={124}>finals: 14 days</Tab></Slap><Slap a={W("finals", "study") - 0.05} b={W("finals", "never") - 0.05} x={150} y={246} r={2}><Tab size={124}>the study plan</Tab></Slap><Slap a={W("finals", "never") - 0.05} b={B("finals")} x={180} y={246} r={-3}><Tab red size={124}>still at day 1</Tab></Slap>
    <Slap a={W("exam", "real") - 0.05} b={B("exam")} x={120} y={246} r={-2}><Tab size={118}>a real solution</Tab></Slap>
    {/* scheduled, then it locks by itself */}
    {seg === "sched" && half && <Panel a={week}><Abs x={70} y={214} s={{ font: `900 84px/1 ${SANS}`, letterSpacing: -4, color: C.ink }}>study blocks,<br />scheduled</Abs><ImgCard src="focus-week.png" iw={2560} ih={1440} crop={[566 + 160 * lin(t, week, when), 232, 760, 300]} x={70} y={410} w={930} rad={28} style={{ boxShadow: "0 22px 60px rgba(26,23,20,.25)" }} /><Logo a={W("sched", "welockin") - 0.1} x={850} y={290} s={190} r={5} /></Panel>}
    <Slap a={when + 0.12} b={lock - 0.05} x={290} y={236} r={-3}><Tab size={150}>14:00</Tab></Slap><Slap a={lock + 0.35} b={B("sched")} x={120} y={244} r={-3}><Tab red size={116}>locked by itself</Tab></Slap>
    <Slap a={W("cant", "open") - 0.08} b={B("cant")} x={90} y={226} r={-2}><Tab size={98} strike={io(t, W("cant", "open") + 0.12, 0.25)}>just one peek</Tab></Slap><Slap a={W("cant", "switch") - 0.08} b={B("cant")} x={230} y={358} r={-2}><Tab size={98} strike={io(t, W("cant", "switch") + 0.12, 0.25)}>switch it off</Tab></Slap>
    <Slap a={W("future", "show") - 0.05} b={B("future")} x={170} y={244} r={-3}><Tab red size={140}>showing up</Tab></Slap>
    {/* paying her back */}
    <Slap a={W("her", "paying") - 0.05} b={dont} x={170} y={246} r={-3}><Tab size={128}>for you, mum</Tab></Slap>
    <On a={dont} b={B("her")}><Abs y={232} w={1000} s={{ textAlign: "center", font: `italic 400 170px/0.95 ${INS}`, letterSpacing: -7, color: "#fff", textShadow: "0 6px 40px rgba(0,0,0,.7)", opacity: ease(t, dont, 0.4) }}>she bought<br />these hours</Abs></On>
    <AppBadge a={W("cta", "check")} b={T[v].end + 0.3} y={260} />
    <Cap v={v} y={half ? TOP : 1350} bar={half} size={half ? 78 : 90} />
  </>;
};
