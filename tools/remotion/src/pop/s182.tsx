// video-182 « le fil qui refuse »: your own screen. Every cut is a swipe, until the app stops the swipe; then the app itself, full screen.
import React from "react";
import { AbsoluteFill, Easing, Freeze, Img } from "remotion";
import { A, Abs, Badge, C, Caps, Him, Home, Icon, Laptop, Locked, MiniFeed, On, P, PICS, Page, Panel, Picker, SANS, Shell, Shot, Tile, Touch, W, ease, io, lin, mix, pop, pub, useT } from "./kit";
import { End3 } from "../ugc3/kit3";

const I = "182", a = (n: string) => A(I, n), w = (x: string, k = 0) => W(I, x, k);
const RED = C.red, INK = "#15110f";
const T = { s1: 0.36, s2: 0.72, s3: 1.02, jam: w("it") - 0.05, lock: w("let") - 0.12, app: w("this"), sel: w("select") - 0.2, out: a("laptop") - 0.12, lp: w("block", 1) + 0.1, ll: w("blocked") + 0.02 };
const Shade: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,12,6,.3) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 55%, rgba(12,8,4,.45) 82%, rgba(12,8,4,.6) 100%)" }} />;
const Me: React.FC<{ shot: Shot; since: number }> = ({ shot, since }) => { const t = useT(); return <><Him id={I} shot={{ ...shot, z: (shot.z ?? 1.3) * (1 + 0.008 * (t - since)) }} /><Shade /></>; };
/** Comment sticker: the thing he answers. */
const Reply: React.FC<{ at: number; who: string; q: string; y?: number }> = ({ at, who, q, y = 236 }) => { const t = useT(), p = pop(t, at, 0.3); return <Abs x={70} y={y} w={830} s={{ transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2), transformOrigin: "10% 100%" }}><div style={{ background: "#fff", borderRadius: "44px 44px 44px 10px", padding: "30px 40px 38px", boxShadow: "0 24px 60px rgba(40,20,5,.35)", display: "flex", gap: 26 }}><div style={{ width: 84, height: 84, borderRadius: 42, background: "#cfc4b4", flex: "none", overflow: "hidden", position: "relative" }}><i style={{ position: "absolute", left: 26, top: 16, width: 32, height: 32, borderRadius: 16, background: "#8d8272" }} /><i style={{ position: "absolute", left: 12, top: 52, width: 60, height: 60, borderRadius: 30, background: "#8d8272" }} /></div><div><div style={{ font: `600 40px/1.1 ${SANS}`, color: "#8a8172", letterSpacing: -0.6 }}>{who}</div><div style={{ font: `800 66px/1.1 ${SANS}`, color: INK, letterSpacing: -2.2, marginTop: 6 }}>{q}</div></div></div></Abs>; };
const Pip: React.FC<{ a: number; b?: number; x?: number; y?: number; s?: number }> = ({ a: s0, x = 60, y = 1010, s = 300 }) => { const t = useT(), p = ease(t, s0, 0.4), h = s * 1.12; return <Abs x={x - (1 - p) * 460} y={y} w={s} h={h} s={{ borderRadius: 50, overflow: "hidden", boxShadow: "0 0 0 6px #fff, 0 24px 60px rgba(20,8,2,.45)" }}><Him id={I} shot={{ x: s / 2, top: s * 0.14, z: s / 420 }} box={[s, h]} /></Abs>; };

// ── opening: a feed that stops
const Open: React.FC = () => {
  const t = useT(), out = Easing.out(Easing.cubic), sw = (x: number) => (t < x ? 0 : out(Math.min(1, (t - x) / 0.26)));
  const jam = [T.jam, w("simply") + 0.12].reduce((s, h) => s + (t > h && t < h + 0.4 ? 0.13 * Math.sin((Math.PI * (t - h)) / 0.4) : 0), 0), pos = sw(T.s1) + sw(T.s2) + sw(T.s3) + jam, L = io(t, T.lock, 0.22);
  const posts = [["lemur", "44% 40%"], ["owl", "57% 50%"], ["emu", "64% 50%"], ["ostrich", "45% 50%"]];
  const touch = (h: number, ok: boolean) => { const q = lin(t, h - 0.06, h + (ok ? 0.2 : 0.3)); return q > 0 && q < 1 ? <Touch key={h} x={760} y={1290 - (ok ? 620 : 260) * out(q)} o={Math.min(1, q * 6, (1 - q) * 6)} s={150} /> : null; };
  return <AbsoluteFill style={{ background: "#0c0a09", overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: `translateY(${-pos * 1920}px)` }}><AbsoluteFill><Me shot={{ top: 660, z: 1.4 }} since={0} /></AbsoluteFill>{posts.map(([n, o], i) => <AbsoluteFill key={n} style={{ top: (i + 1) * 1920, height: 1920, overflow: "hidden" }}><Img src={pub(`${n}.webp`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: o }} /><Shade /></AbsoluteFill>)}</AbsoluteFill>
    {L > 0 && <AbsoluteFill style={{ opacity: L }}><Locked w={1080 * 0.82} p={io(t, T.lock + 0.1, 0.22)} app="No more scrolling" left={t > T.lock + 0.62 ? "1:59:58" : "1:59:59"} /></AbsoluteFill>}
    {[T.s1, T.s2, T.s3].map((h) => touch(h, true))}{[T.jam, w("simply") + 0.12].map((h) => touch(h, false))}
    {L < 1 && <Abs y={236} w={1010} s={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - L }}>{["this app won’t let", "you doomscroll"].map((l, i) => <div key={l} style={{ font: `800 96px/1.05 ${SANS}`, letterSpacing: -3.6, color: i ? "#fff" : INK, background: i ? RED : "#fff", padding: "12px 34px 24px", borderRadius: 28, marginTop: i ? -8 : 0 }}>{l}</div>)}</Abs>}
  </AbsoluteFill>;
};
const Power: React.FC = () => <><Me shot={{ top: 640, z: 1.36 }} since={a("power")} /><Reply at={a("power") + 0.28} who="Replying to you, every Sunday" q="I’ll just use willpower" /></>;
// ── delete, download, repeat
const Del: React.FC = () => { const t = useT(), dl = w("download") - 0.12, gone = io(t, w("apps") + 0.1, 0.28), r = lin(t, dl, w("again") - 0.02), done = t >= w("again") - 0.02; return <><Me shot={{ top: 760, z: 1.36 }} since={a("delete")} /><Reply at={a("delete") + 0.3} who="Replying to you, every Monday" q="deleting it for good" />
  <On a={dl - 0.1}><Abs x={70} y={490} w={830} s={{ background: "#fff", borderRadius: 48, boxShadow: "0 24px 60px rgba(40,20,5,.35)", padding: "30px 36px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 32, transform: `translateY(${(1 - ease(t, dl - 0.1, 0.25)) * 80}px)`, opacity: ease(t, dl - 0.1, 0.2) }}><Tile n="tiktok" s={150} /><div style={{ flex: 1 }}><div style={{ font: `800 60px/1.05 ${SANS}`, color: INK, letterSpacing: -2 }}>TikTok</div><div style={{ font: `600 40px/1.2 ${SANS}`, color: "#8a8172" }}>Tuesday, 00:12</div></div>{done ? <div style={{ font: `800 46px/1 ${SANS}`, color: "#1f6fe5", background: "#e9eef7", borderRadius: 40, padding: "18px 36px 22px" }}>Open</div> : <svg width="96" height="96" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#dcd6cb" strokeWidth="9" /><circle cx="50" cy="50" r="42" fill="none" stroke="#1f6fe5" strokeWidth="9" strokeDasharray="264" strokeDashoffset={264 * (1 - r)} transform="rotate(-90 50 50)" /><rect x="38" y="38" width="24" height="24" rx="4" fill="#1f6fe5" /></svg>}</Abs></On>{gone > 0 && null}</>; };
// ── the app opens from the home screen, then stays full screen
const App: React.FC = () => {
  const t = useT(), tap = w("welockin") - 0.02, o = io(t, tap + 0.08, 0.42), k = 1080 / 378, sel = io(t, T.sel, 0.42), z = io(t, T.out, 0.75), lp = io(t, T.lp, 0.28), ll = io(t, T.ll, 0.28), s = Math.max(0, t - T.out) * 1.4, W0 = 1080;
  const ix = 24 * k + ((378 - 48) * k) / 6, iy = 92 * k + 2 * 125.4 * k + 41 * k; // first tile of the third row
  const splash = 1 - io(t, a("set") - 0.1, 0.35);
  // phone: full screen, then a phone on the table next to the laptop
  const pw = 330, sc = mix(W0, pw * 0.945, z) / W0, px = mix(0, 81, z), py = mix(0, 645, z), swap = lin(z, 0.02, 0.3);
  return <AbsoluteFill style={{ background: z > 0 ? "#efe4d2" : "#cdb79a", overflow: "hidden" }}>
    {z > 0 && <Abs x={64 + (1 - z) * 1050} y={226}><Laptop w={880}><Page k={0.77} lock={ll} scroll={Math.min(s, (T.ll - T.out) * 1.4)} /></Laptop></Abs>}
    {z > 0 && <Abs x={px - 9} y={py - 9} s={{ opacity: lin(z, 0.9, 1) }}><Shell w={pw} /></Abs>}
    <Abs x={px} y={py} w={W0} h={mix(1920, 2354, z)} s={{ transform: `scale(${sc})`, transformOrigin: "0 0", borderRadius: 150 * z, overflow: "hidden", background: "#e9dcc6" }}>
      {o < 1 && <Home w={W0} ownScale={t > tap && t < tap + 0.1 ? 0.9 : 1} />}
      {o > 0 && z < 1 && <Abs x={mix(ix - 41 * k, 0, o)} y={mix(iy - 41 * k, 0, o)} w={mix(82 * k, 1080, o)} h={mix(82 * k, 1920, o)} s={{ borderRadius: mix(54, 0, o), overflow: "hidden", background: "#f1ece1" }}>
        <Abs w={1080} h={1920} s={{ left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${mix(0.36, 1, o)})` }}>
          <AbsoluteFill style={{ padding: "206px 100px 0", boxSizing: "border-box", background: "#f1ece1", transform: `translateX(${-1080 * sel}px)` }}><Panel short w={880} roll={2 * io(t, w("set") - 0.02, 0.75)} hard={io(t, w("timer") + 0.2, 0.2)} /></AbsoluteFill>
          <AbsoluteFill style={{ transform: `translateX(${1080 * (1 - sel)}px)` }}><Picker w={940} sel={(i) => ([0, 1, 2, 4, 5].includes(i) ? pop(t, w("which") - 0.1 + [0, 1, 2, 0, 3, 4][i] * 0.22, 0.2) : 0)} /></AbsoluteFill>
          {splash > 0 && <AbsoluteFill style={{ background: "#fdeee0", opacity: splash, display: "grid", placeItems: "center" }}><Icon s={760} sh={false} /></AbsoluteFill>}
        </Abs></Abs>}
      {z > 0 && <AbsoluteFill style={{ height: 2354, opacity: swap }}>{lp < 1 && <MiniFeed pos={1 + Math.floor(s) + io(s % 1, 0.4, 0.5)} />}<div style={{ position: "absolute", inset: 0, opacity: lp }}><Locked w={1080} p={lp} /></div></AbsoluteFill>}
    </Abs>
    {[[tap, ix, iy], [w("timer") + 0.24, 864, 812], ...[0, 1, 2].map((i) => [w("which") - 0.08 + i * 0.22, [169, 414, 662][i], 569])].map(([h, x, y], i) => z > 0 ? null : <Touch key={i} x={x} y={y} o={lin(t, h - 0.1, h) * (1 - lin(t, h + 0.12, h + 0.22))} press={t > h ? 0.8 : 1} s={140} />)}
    <Pip a={a("app") + 0.35} x={mix(690, 560, z)} y={mix(1056, 960, z)} s={mix(252, 330, z)} />
  </AbsoluteFill>;
};
const Keep: React.FC = () => { const t = useT(), n = ["tiktok", "instagram", "youtube", "snapchat", "reddit", "x"]; return <><Me shot={{ top: 790, z: 1.4 }} since={a("keep")} /><Reply at={a("keep") + 0.25} who="Replying to you, right now" q="so I lose my apps??" /><Abs x={70} y={496} w={870} s={{ display: "flex", gap: 24 }}>{n.map((x, i) => <div key={x} style={{ transform: `scale(${pop(t, w("all") - 0.25 + i * 0.07, 0.22)})` }}><Tile n={x} s={125} sh lock={io(t, w("quit") - 0.05 + i * 0.05, 0.2)} /></div>)}</Abs></>; };
const Cta: React.FC = () => { const t = useT(); return <><Me shot={{ top: 790, z: 1.4 }} since={a("cta")} /><Abs x={540 - 140} y={236} s={{ transform: `scale(${pop(t, a("cta") + 0.3, 0.28)})` }}><Icon s={280} /></Abs><Badge a={w("off") - 0.1} x={540} y={556} w={640} /></>; };

const SC: [number, React.FC][] = [[-1, Open], [a("power") - 0.02, Power], [a("delete") - 0.06, Del], [a("app") - 0.06, App], [a("keep") - 0.06, Keep], [a("cta") - 0.06, Cta]];
const D = 0.42;
export const Film182: React.FC = () => {
  const t = useT(), end = P[I].end; let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - 1e-4) i++;
  const p = i ? io(t, SC[i][0], D) : 1, Cur = SC[i][1], Prev = i ? SC[i - 1][1] : null, appy = i === 3;
  if (t >= end - 1e-4) return <End3 a={end} bg="#12100d" fg="#fff8ea" sub="#b9ad9b" font={`800 120px ${SANS}`} glow="rgba(196,25,25,.5)" ring />;
  return (
    <AbsoluteFill style={{ background: "#0c0a09" }}>
      {Prev && p < 1 && <AbsoluteFill style={{ transform: `translateY(${-1920 * p}px)` }}><Freeze frame={Math.round(SC[i][0] * 30)}><Prev /></Freeze></AbsoluteFill>}
      <AbsoluteFill style={{ transform: p < 1 ? `translateY(${1920 * (1 - p)}px)` : undefined }}><Cur /></AbsoluteFill>
      <Caps id={I} kind="ios" y={() => 1420} />
    </AbsoluteFill>
  );
  void appy;
};
void PICS;
