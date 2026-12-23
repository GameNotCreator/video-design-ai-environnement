// video-178 « One more video »: the whole film is a feed. Every idea is a swipe, a counter keeps score, and the app stops it.
import React from "react";
import { AbsoluteFill, Badge, Behind, Box, C, Caps, End, Floor, HomeScreen, Icon, Img, Padlock, Man, On, Panel, PickScreen, SANS, Shell, Status, TL, TimerScreen, ease, g3, io, jolt, lin, mix, pop, px, say, seg, shake, srcAt, useT } from "./kit";
const id = "178", S = (n: string) => seg(id, n)[0], W = (w: string, k = 0) => say(id, w, k), D = 0.44;
const T: React.FC<{ y: number; size?: number; children: React.ReactNode; a?: number }> = ({ y, size = 104, children, a = -9 }) => { const t = useT(); return t < a ? null : <Box x={40} y={y} w={1000} s={{ textAlign: "center", font: `900 ${size}px/1.05 ${SANS}`, letterSpacing: -size * 0.045, color: "#fff", textShadow: "0 3px 8px rgba(0,0,0,.5), 0 8px 44px rgba(0,0,0,.6)", opacity: a < -5 ? 1 : ease(t, a, 0.16), transform: a < -5 ? undefined : `scale(${mix(1.14, 1, ease(t, a, 0.22))})` }}>{children}</Box>; };
const Pic: React.FC<{ src: string; a: number; z?: [number, number]; pos?: string; dy?: number; light?: boolean; children?: React.ReactNode }> = ({ src, a, z = [1.04, 1.12], pos = "50% 50%", dy = 0, light, children }) => { const t = useT(); return <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}><Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `translateY(${dy}%) scale(${mix(z[0], z[1], lin(t, a, a + 3))})`, filter: light ? "brightness(1.35) contrast(1.06)" : undefined }} />{!light && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.52) 0%, rgba(0,0,0,.12) 34%, rgba(0,0,0,0) 60%, rgba(0,0,0,.45) 100%)" }} />}{children}</AbsoluteFill>; };
const Him: React.FC<{ a: number; z?: number; y?: number; children?: React.ReactNode }> = ({ a, z = 1.1, y = 640, children }) => { const t = useT(), q = z * (1 + 0.012 * Math.max(0, t - a)); return <AbsoluteFill>{children ? <Behind id={id} z={q} y={y}>{children}</Behind> : <Man id={id} z={q} y={y} />}<Floor /></AbsoluteFill>; };

const MANY = [...["boxer", "owl", "capybara", "side-eye", "husky"].map((n) => px(`${n}-v.webp`)), ...["golden", "squirrel"].map((n) => g3(`${n}-v.webp`)), ...["pug-fur", "lioness", "sloth"].map((n) => px(`${n}-v.webp`)), ...["ostrich", "cat-stare", "monkey", "shih", "cat-scream"].map((n) => g3(`${n}-v.webp`))];
/** the feed zooms out: he is one tile among many that never stop */
const Wall: React.FC<{ a: number }> = ({ a }) => { const t = useT(), p = io(t, a + 0.25, 0.9), s = mix(3, 1.0, p), go = lin(t, a + 0.7, W("scrolling") + 0.6), run = go * go * 5.2; return (
  <AbsoluteFill style={{ background: "#0b0908", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 960px", transform: `scale(${s})` }}>
    {[0, 1, 2].map((c) => { const v = c === 1 ? 0 : run * (c ? -1 : 1.25), i0 = Math.floor(v); return [-1, 0, 1, 2, 3].map((r) => { const y = (r - (v - i0)) * 640, k = (((r + i0 + c * 5) % 15) + 15) % 15; if (c === 1 && r === 1) return null; return <div key={`${c}${r}`} style={{ position: "absolute", left: c * 360 + 5, top: y + 5, width: 350, height: 630, borderRadius: 26, overflow: "hidden" }}><Img src={MANY[k]} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>; }); })}
    <div style={{ position: "absolute", left: 360 + 5 * p, top: 640 + 5 * p, width: 360 - 10 * p, height: 640 - 10 * p, borderRadius: 26 * p, overflow: "hidden", boxShadow: `0 0 0 ${6 * p}px ${C.red}` }}><div style={{ position: "absolute", width: 1080, height: 1920, transformOrigin: "0 0", transform: "scale(.33334)" }}><Man id={id} z={1.1} y={640} /></div></div>
  </div></AbsoluteFill>); };

/** phone centred at the top, him in front of it */
const PH = 620;
export const E178: React.FC = () => {
  const t = useT(), end = TL[id].end, sw = W("swipe") - 0.12, bx = W("popcorn") - 0.16, us = S("used"), rl = W("real") - 0.16, dl = S("dull") - 0.05, sn = W("depressing") + 0.32, rd = S("read") - 0.08, wl = S("will") - 0.06, md = S("made"), tm = S("timer"), sel = W("select") - 0.1, sc = S("scroll"), tr = W("try") + 0.02, lk = W("won"), kp = S("keep"), qt = S("quit"), ct = S("cta"), st = W("app", 2);
  type Post = [number, string, React.FC];
  const POSTS: Post[] = [
    [-9, "46", () => <Pic src={px("owl-v.webp")} a={0} z={[1.1, 1.22]} dy={5} light><T y={905} size={156}>you, 2:47 am</T></Pic>],
    [sw, "47", () => <Him a={sw}>{[["there’s a name", W("name") - 0.06], ["for that.", W("doomscrolling") - 0.06]].map(([s, a], i) => t >= (a as number) ? <Box key={i} x={0} y={344 + i * 128} w={1080} s={{ textAlign: "center", font: `900 126px/1 ${SANS}`, letterSpacing: -6, color: i ? C.red : C.ink, opacity: ease(t, a as number, 0.18), transform: `translateY(${(1 - ease(t, a as number, 0.3)) * 26}px)` }}>{s}</Box> : null)}</Him>],
    [bx, "48", () => <Pic src={px("boxer-v.webp")} a={bx}><T y={360} size={186} a={W("popcorn") - 0.06}>popcorn</T><T y={538} size={186} a={W("brain", 0) - 0.06}>brain</T></Pic>],
    [us, "112", () => <Wall a={us} />],
    [rl, "113", () => <Pic src={px("sloth-v.webp")} a={rl} z={[1.0, 1.05]}><T y={860} size={176}>real life</T><Box x={90} y={1080} w={900} h={20} s={{ borderRadius: 9, background: "rgba(255,255,255,.35)" }}><div style={{ width: `${4 + 5 * lin(t, rl, dl)}%`, height: "100%", borderRadius: 9, background: "#fff" }} /></Box></Pic>],
    [dl, "114", () => <Him a={dl} z={1.2} />],
    [sn, "115", () => <Pic src={g3("sunrise-v.webp")} a={sn} z={[1.05, 1.1]}><T y={360} size={132}>an actual<br />sunrise</T><Box x={700} y={1140} s={{ font: `800 62px/1 ${SANS}`, letterSpacing: -1.5, color: "#111", background: "#fff", borderRadius: 60, padding: "28px 50px 34px", transform: `scale(${pop(t, sn + 0.5, 0.26)})`, boxShadow: "0 16px 40px rgba(0,0,0,.4)" }}>skip ›</Box></Pic>],
    [rd, "116", () => <Pic src={px("gorilla-v.webp")} a={rd} z={[1.02, 1.1]}><T y={360} size={112}>reading the same<br />line again</T></Pic>],
    [wl, "117", () => <Him a={wl} z={1.2} />],
  ];
  const n = POSTS.length, hold = 0.13 * Math.sin(Math.PI * lin(t, W("willpower") + 0.1, W("alone") + 0.35)) + 0.3 * Math.sin(Math.PI * lin(t, W("not") - 0.1, W("work") + 0.38));
  const cnt = t < us ? "" : t < rl ? String(Math.round(mix(49, 112, lin(t, us + 0.5, rl - 0.2)))) : "";
  const cur = POSTS.reduce((k, q, i) => (t >= q[0] + D * 0.5 ? i : k), 0), sk = shake(t, lk, 0.9), z0 = io(t, md + 0.02, 0.6), out = t >= md && t < sc + 0.02, back = io(t, sc - 0.1, 0.46);
  const zero = t >= md + 0.3;
  return (
    <AbsoluteFill style={{ background: "#0b0908" }}>
      <On a={0} b={md}>{POSTS.map(([a, , P], i) => { const nx = i + 1 < n ? POSTS[i + 1][0] : 999, p = i ? io(t, a, D) : 1, q = io(t, nx, D); if (p <= 0 || q >= 1) return null; const extra = i === n - 1 ? -hold : 0; return <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden", transform: `translateY(${((1 - p) - q + extra) * 1920}px)` }}><P /></div>; })}
        {hold > 0.002 && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden", transform: `translateY(${(1 - hold) * 1920}px)` }}><Img src={px("lioness-v.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>}
      </On>

      {/* drop: the feed becomes a phone, he steps out of it */}
      {out && (() => { const w = mix(1080, PH, z0), k = w / 378, h = mix(1920, 819 * (PH / 378), z0), y = mix(0, 196, z0), b = (13 * PH) / 378 * z0, r = 56 * k * z0, tp = t >= tm - 0.06, sl = io(t, tm - 0.12, D); void tp; return <AbsoluteFill style={{ background: "linear-gradient(180deg,#f7f2ea 0%, #eadfce 100%)" }}>
        <Box x={540 - w / 2 - b} y={y - b} w={w + 2 * b} h={h + 2 * b} s={{ borderRadius: r + b, background: "#0b0a09", boxShadow: `0 0 0 ${5 * z0}px #6b655d, 0 50px 110px rgba(70,40,12,.35)` }} />
        <Box x={540 - w / 2} y={y} w={w} h={h} s={{ borderRadius: r, overflow: "hidden", background: "#12100d" }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${-sl * 100}%)` }}><div style={{ position: "absolute", inset: 0, background: C.red, opacity: Math.min(1, z0 * 3) }} />{z0 < 1 && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `scale(${w / 1080}, ${h / 1920})`, opacity: Math.max(0, 1 - z0 * 3) }}><Man id={id} z={1.25} y={550} /></div>}
            {t >= W("welockin") - 0.12 && <div style={{ position: "absolute", left: w / 2 - 150, top: 210, transform: `scale(${pop(t, W("welockin") - 0.12, 0.34)})` }}><Icon s={300} /></div>}{t >= W("staying") - 0.2 && <div style={{ position: "absolute", left: 0, top: 0, width: PH, height: "100%", transform: `translateY(${(1 - io(t, W("staying") - 0.2, D)) * 101}%)` }}><TimerScreen w={PH} left={7199 - Math.floor(t - W("staying"))} bar={false} /></div>}</div>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - sl) * 101 - 34 * io(t, sel, D)}%)`, background: "#efeadf" }}><Status w={PH} /><div style={{ position: "absolute", top: 92 }}><Panel w={PH} set={W("timer") - 0.18} on={W("timer") + 0.36} go={999} /></div></div>
          <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - io(t, sel, D)) * 101}%)`, boxShadow: "-20px 0 60px rgba(0,0,0,.2)" }}><PickScreen w={PH} tap={W("app") - 0.12} /></div>
        </Box>
        <Man id={id} z={mix(1.25, 1.3, z0)} x={mix(496, 500, z0)} y={mix(550, 850, z0)} full={false} cut style={{ filter: "drop-shadow(0 0 34px rgba(60,30,8,.35))" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,3,0) 66%, rgba(10,6,3,.45) 100%)" }} />
      </AbsoluteFill>; })()}

      {/* the swipe that does not work */}
      <On a={sc - 0.1} b={kp}><AbsoluteFill style={{ transform: `${jolt(sk) ?? ""} translateY(${(1 - back) * 1920}px)` }}><div style={{ position: "absolute", inset: 0, transform: `translateY(${-0.2 * Math.sin(Math.PI * lin(t, tr, tr + 0.5)) * 1920 - 0.32 * Math.sin(Math.PI * lin(t, W("doomscroll") + 0.25, lk + 0.1)) * 1920}px)` }}><Pic src={px("husky-v.webp")} a={sc}><T y={360} size={150}>let me<br />scroll</T></Pic><div style={{ position: "absolute", top: 1920, width: 1080, height: 1920, background: "#0b0908" }} /></div>
        {t >= lk && <div style={{ position: "absolute", inset: 0, opacity: ease(t, lk, 0.14) }}><AbsoluteFill style={{ background: "#14120e", textAlign: "center", color: "#f6efe3" }}><div style={{ position: "absolute", top: 560, left: 425, transform: `scale(${mix(1.35, 1, ease(t, lk, 0.24))})` }}><Padlock s={230} c="#f3eee4" hole="#14120e" p={ease(t, lk, 0.16)} /></div><div style={{ position: "absolute", top: 900, width: 1080, font: `800 158px/1 ${SANS}`, letterSpacing: -7 }}>Locked in.</div><div style={{ position: "absolute", top: 1092, width: 1080, font: `600 64px/1.3 ${SANS}`, letterSpacing: -1.5, color: "#cfc4b4" }}>1:42 left. Get back to it.</div></AbsoluteFill></div>}</AbsoluteFill></On>
      <On a={kp} b={qt - 0.1}><div style={{ position: "absolute", inset: 0 }}><HomeScreen w={1080} at={W("apps") - 0.35} step={0.06} /></div></On>
      <On a={qt - 0.1} b={ct}><AbsoluteFill><AbsoluteFill><HomeScreen w={1080} at={0} /></AbsoluteFill><div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - io(t, qt - 0.1, D)) * 1920}px)` }}><Pic src={g3("sunrise-v.webp")} a={qt} z={[1.1, 1.05]}><T y={360} size={132}>an actual<br />sunrise</T><Box x={250} y={690} w={580} s={{ textAlign: "center", opacity: ease(t, W("rotting"), 0.2), transform: `scale(${mix(0.8, 1, pop(t, W("rotting"), 0.3))})` }}><span style={{ font: `800 60px/1 ${SANS}`, letterSpacing: -1.5, color: "#fff", background: C.red, borderRadius: 60, padding: "24px 46px 32px", display: "inline-block" }}>not skipped</span></Box></Pic></div></AbsoluteFill></On>
      <On a={ct} b={end}><Him a={ct} z={1.14} y={730}>{(() => { const a = W("download") - 0.08, p = ease(t, a, 0.34); return t < a ? null : <Box x={0} y={212 + (1 - p) * 40} w={1080} s={{ opacity: p, display: "flex", flexDirection: "column", alignItems: "center" }}><div style={{ display: "flex", alignItems: "center", gap: 34 }}><Icon s={210} /><span style={{ font: `900 136px/1 ${SANS}`, letterSpacing: -7, color: C.ink }}>WeLockIn</span></div></Box>; })()}<Badge a={st - 0.12} x={540} y={450} w={620} /></Him></On>

      {t < md && <Counter n={cnt || POSTS[cur][1]} bump={POSTS[cur][0] + D * 0.5} />}
      {zero && (t < tm - 0.1 || t >= lk) && t < kp && <Counter n="0" bump={md + 0.3} hot />}
      <Caps id={id} look="feed" y={(q) => (q >= md + 0.2 && q < sc ? 1456 : 1400)} brk={["timer", "store", "welockin"]} hide={[[W("popcorn") - 0.1, us]]} />
      <End a={end} bg="radial-gradient(90% 60% at 50% 34%, #2b1a16 0%, #0d0a09 70%)" />
      {void srcAt}
    </AbsoluteFill>
  );
};
const Counter: React.FC<{ n: string; bump: number; hot?: boolean }> = ({ n, bump, hot }) => { const t = useT(), q = Math.max(0, 1 - ease(t, bump, 0.3)) * (t >= bump ? 1 : 0); return <Box x={0} y={214} w={1080} s={{ display: "flex", justifyContent: "center" }}><div style={{ display: "flex", alignItems: "center", gap: 20, background: hot ? "#fffefb" : "rgba(10,8,7,.8)", color: hot ? C.ink : "#fff", borderRadius: 60, padding: "12px 40px 16px 14px", font: `700 46px/1.1 ${SANS}`, letterSpacing: -1.2, boxShadow: "0 12px 34px rgba(0,0,0,.3)" }}><span style={{ display: "inline-block", minWidth: 76, textAlign: "center", background: C.red, color: "#fff", borderRadius: 40, padding: "8px 20px 12px", font: `800 50px/1 ${SANS}`, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.25 * q})` }}>{n}</span>{hot ? "videos since “lock in”" : "videos since “last one”"}</div></Box>; };
void Shell;
