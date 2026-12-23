// video-176 to 179: one take of the client, four edits. Shared parts: the speaker (untouched pictures, real speed), phones and
// laptop with the app's own screens, app icons, captions (one look per edit), end card. Pure function of the frame.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import TLJ from "./tl.json";
import HEAD from "./head.json";
import ICONS from "./icons.json";
import { BlockedPage, Box, LockedScreen, Meme, On, Padlock, PickApps, Shell, Still, Tap, TimerScreen, jolt, shake } from "../ugc3/kit3";
import { BIG, C, SANS, SERIF, Word, ease, lin, mix, pop, useT } from "../ugc/kit";
import { BRI, INS } from "../ugc2/kit2";

export type Seg = [string, number, number];
export const TL = TLJ as unknown as Record<string, { end: number; frames: number; src: number[]; segs: Seg[]; words: Word[] }>;
const SHOTS = HEAD as unknown as [number, number, number, number, number][]; // first frame, head centre x, head top, highest top, head width
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const px = (f: string) => staticFile(`pop176/${f}`);
export const g3 = (f: string) => staticFile(`ugc3/${f}`);
export const g1 = (f: string) => staticFile(`ugc/${f}`);
/** soft in-out move: 0.42 s by default (the client finds 0.2 s swipes too fast) */
export const io = (t: number, a: number, d = 0.42) => interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
export const seg = (id: string, n: string) => { const s = TL[id].segs.find((q) => q[0] === n); if (!s) throw new Error(`${id}: no phrase ${n}`); return [s[1], s[2]] as const; };
export const say = (id: string, w: string, k = 0) => { const m = TL[id].words.filter((q) => q[0].toLowerCase().replace(/[^a-z0-9]/g, "").startsWith(w)); if (!m[k]) throw new Error(`${id}: no word ${w} #${k}`); return m[k][1]; };

// ───────── speaker
export const srcAt = (id: string, t: number) => { const s = TL[id].src; return s[Math.min(s.length - 1, Math.max(0, Math.round(t * 30)))]; };
export const shotOf = (f: number) => { let i = 0; while (i + 1 < SHOTS.length && f >= SHOTS[i + 1][0]) i++; const [, hx, top, , w] = SHOTS[i]; return { hx, top, k: w / 299 }; };
/** The speaker with the top of his head at (x, y). `z` = head size, 1 = the take's wide shot, whatever the take's own zoom is.
 *  `full` keeps the frame covered (no empty edge); `cut` = without the room; `f` = a fixed frame of the take. */
export const Man: React.FC<{ id: string; z?: number; x?: number; y?: number; cut?: boolean; full?: boolean; f?: number; style?: React.CSSProperties }> = ({ id, z = 1, x = 540, y = 606, cut, full = true, f, style }) => {
  const t = useT(), n = f ?? srcAt(id, t), { hx, top, k } = shotOf(n), s = full ? Math.max(1, z / k) : z / k;
  let l = x - hx * s, u = y - top * s; if (full) { l = Math.min(0, Math.max(1080 - 1080 * s, l)); u = Math.min(0, Math.max(1920 - 1920 * s, u)); }
  return <Img src={staticFile(`work/pop176/${cut ? "p" : "f"}${String(n).padStart(5, "0")}.${cut ? "webp" : "jpg"}`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, maxWidth: "none", transformOrigin: "0 0", transform: `translate(${l.toFixed(2)}px,${u.toFixed(2)}px) scale(${s.toFixed(5)})`, ...style }} />;
};
/** Room, then type or pictures, then him on top of them. */
export const Behind: React.FC<{ id: string; z?: number; x?: number; y?: number; dim?: number; children?: React.ReactNode }> = ({ id, z, x, y, dim = 0, children }) => <><Man id={id} z={z} x={x} y={y} />{dim > 0 && <AbsoluteFill style={{ background: "#120c06", opacity: dim }} />}{children}<Man id={id} z={z} x={x} y={y} cut /></>;
export const Floor: React.FC<{ o?: number; from?: number }> = ({ o = 0.55, from = 58 }) => <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,6,3,0) ${from}%, rgba(10,6,3,${o}) 100%)` }} />;

// ───────── app icons (Simple Icons, CC0): glyph, tile, size of the glyph
const TILE: Record<string, [string, string]> = { tiktok: ["#000", "#fff"], instagram: ["radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)", "#fff"], youtube: ["#fff", "#FF0000"], snapchat: ["#FFFC00", "#111"], reddit: ["#FF4500", "#fff"], x: ["#000", "#fff"], whatsapp: ["#25D366", "#fff"], spotify: ["#121212", "#1ED760"], netflix: ["#000", "#E50914"], discord: ["#5865F2", "#fff"], twitch: ["#9146FF", "#fff"], telegram: ["#26A5E4", "#fff"], facebook: ["#0866FF", "#fff"], duolingo: ["#58CC02", "#fff"], notion: ["#fff", "#111"], gmail: ["#fff", "#EA4335"], googlecalendar: ["#fff", "#4285F4"], googlemaps: ["#fff", "#34A853"], googlechrome: ["#fff", "#4285F4"] };
export type App = keyof typeof ICONS;
/** `lock` 0..1: the icon stays, goes grey and gets its padlock. */
export const AppIcon: React.FC<{ n: App; s: number; lock?: number; style?: React.CSSProperties }> = ({ n, s, lock = 0, style }) => (
  <div style={{ position: "relative", width: s, height: s, borderRadius: s * 0.235, background: TILE[n][0], boxShadow: `0 ${s * 0.09}px ${s * 0.22}px rgba(30,15,5,.28), inset 0 0 0 1px rgba(0,0,0,.06)`, ...style }}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24" style={{ position: "absolute", left: s * 0.2, top: s * 0.2 }}><path d={(ICONS as Record<string, string>)[n]} fill={TILE[n][1]} /></svg>
    {lock > 0 && <div style={{ position: "absolute", inset: 0, borderRadius: s * 0.235, background: "#1a1714", opacity: 0.8 * Math.min(1, lock) }} />}
    {lock > 0 && <div style={{ position: "absolute", left: s * 0.32, top: s * 0.26, transform: `scale(${mix(1.7, 1, Math.min(1, lock))})`, opacity: Math.min(1, lock) }}><Padlock s={s * 0.36} c="#fff" hole="#1a1714" /></div>}
  </div>);

// ───────── phone and laptop screens (drawn at w px wide)
export const FEED = ["boxer", "owl", "capybara", "side-eye", "husky", "pug-fur", "lioness", "bars", "sloth"];
const Heart: React.FC<{ s: number }> = ({ s }) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 21C5 15.500 1 12 1 7.500A6 6 0 0 1 12 4a6 6 0 0 1 11 3.500C23 12 19 15.500 12 21z" fill="#fff" /></svg>;
/** A vertical feed; `p` = how many posts have been swiped (may be fractional). */
export const FeedScreen: React.FC<{ w: number; h: number; p: number; start?: number; ui?: boolean }> = ({ w, h, p, start = 0, ui = true }) => { const i = Math.floor(p); return (
  <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>{[i, i + 1].map((q) => <div key={q} style={{ position: "absolute", left: 0, top: (q - p) * h, width: w, height: h, overflow: "hidden" }}><Img src={px(`${FEED[(((q + start) % 9) + 9) % 9]}-v.webp`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
    {ui && <><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "34%", background: "linear-gradient(transparent, rgba(0,0,0,.62))" }} />{[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", right: w * 0.05, bottom: h * (0.2 + 0.085 * k) }}><Heart s={w * 0.085} /></div>)}<div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.075, width: w * 0.5, height: h * 0.013, borderRadius: 9, background: "rgba(255,255,255,.85)" }} /><div style={{ position: "absolute", left: w * 0.05, bottom: h * 0.05, width: w * 0.66, height: h * 0.011, borderRadius: 9, background: "rgba(255,255,255,.5)" }} /></>}</div>)}</div>); };
/** posts swiped at time t, one 0.42 s swipe at each of `at` */
export const swipes = (t: number, at: number[], d = 0.42) => at.reduce((s, a) => s + interpolate(t, [a, a + d], [0, 1], { ...cl, easing: Easing.bezier(0.3, 0, 0.15, 1) }), 0);
export const Status: React.FC<{ w: number; c?: string; time?: string }> = ({ w, c = "#1a1714", time = "9:41" }) => <div style={{ position: "absolute", left: w * 0.09, right: w * 0.09, top: w * 0.042, display: "flex", justifyContent: "space-between", alignItems: "center", font: `700 ${w * 0.043}px ${SANS}`, color: c }}><span>{time}</span><svg width={w * 0.07} height={w * 0.034} viewBox="0 0 28 13"><rect x="1" y="1" width="22" height="11" rx="3.500" fill="none" stroke={c} strokeWidth="1.600" /><rect x="3.300" y="3.300" width="15" height="6.400" rx="1.600" fill={c} /><rect x="24.600" y="4.500" width="2" height="4" rx="1" fill={c} /></svg></div>;
/** The app's real "Lock in" panel (capture); the hours roll from 0 to 2 at `set`, the hard lock-in switch closes at `on`, Start is pressed at `go`. */
export const Panel: React.FC<{ w: number; set: number; on: number; go: number }> = ({ w, set, on, go }) => {
  const t = useT(), k = w / 556, r = io(t, set, 0.6) * 2, p = io(t, on, 0.2), q = lin(t, go, go + 0.08) * (1 - lin(t, go + 0.16, go + 0.34));
  return (
    <div style={{ position: "relative", width: w, height: 612 * k, overflow: "hidden", background: "#efeadf" }}>
      <Img src={g3("hiw-2.webp")} style={{ width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", left: 160 * k, top: 66 * k, width: 82 * k, height: 58 * k, overflow: "hidden", background: "#efeadf" }}>{[0, 1, 2].map((n) => <div key={n} style={{ position: "absolute", left: 0, right: 0, top: (n - r) * 62 * k, textAlign: "center", font: `800 ${54 * k}px/${58 * k}px ${SANS}`, letterSpacing: -1.5 * k, color: "#191510", fontVariantNumeric: "tabular-nums" }}>{`0${n}`}</div>)}</div>
      <div style={{ position: "absolute", left: 467 * k, top: 444 * k, width: 46 * k, height: 29 * k, borderRadius: 15 * k, background: p > 0.5 ? "#1a1714" : "#c9c1b2", boxShadow: `0 0 0 ${4 * k}px #e8e2d4` }}><div style={{ position: "absolute", top: 3 * k, left: mix(3, 20, p) * k, width: 23 * k, height: 23 * k, borderRadius: 14 * k, background: "#fff" }} /></div>
      <div style={{ position: "absolute", left: 29 * k, top: 545 * k, width: 504 * k, height: 46 * k, borderRadius: 11 * k, background: C.red, opacity: q * 0.6 }} />
      <Tap a={set - 0.05} x={202 * k} y={96 * k} s={130 * k} /><Tap a={on - 0.1} x={490 * k} y={458 * k} s={120 * k} /><Tap a={go - 0.05} x={280 * k} y={568 * k} s={150 * k} />
    </div>);
};
/** The app's real "Select apps" screen (capture): the five apps get selected one tap at a time from `tap`. */
export const PickScreen: React.FC<{ w: number; tap: number; step?: number }> = ({ w, tap, step = 0.2 }) => { const t = useT(), j = w / 450, k = w / 378, bg = "#fcfbfa", P = [[114.5, 313], [220, 313], [325.5, 313], [325.5, 434], [114.5, 556]], n = P.filter((_, i) => t >= tap + i * step + 0.06).length; return (
  <div style={{ position: "absolute", inset: 0, background: bg, overflow: "hidden" }}><div style={{ position: "absolute", left: -50 * j, top: -32 * j, width: 540 * j, height: 700 * j }}><Img src={g1("select-apps.webp")} style={{ position: "absolute", left: 0, top: 0, width: 540 * j, maxWidth: "none" }} />
    <div style={{ position: "absolute", left: 392 * j, top: 233 * j, width: 84 * j, height: 26 * j, background: bg, textAlign: "right", font: `500 ${14.6 * j}px/${25 * j}px ${SANS}`, color: "#8b857c" }}>{n} selected</div>
    {P.map(([x, y], i) => t < tap + i * step + 0.06 ? <React.Fragment key={i}><div style={{ position: "absolute", left: (x - 43) * j, top: (y - 43) * j, width: 86 * j, height: 86 * j, borderRadius: "50%", border: `${11 * j}px solid ${bg}`, boxSizing: "border-box" }} /><div style={{ position: "absolute", left: (x + 14) * j, top: (y + 14) * j, width: 26 * j, height: 26 * j, borderRadius: "50%", background: bg }} /></React.Fragment> : <Tap key={i} a={tap + i * step + 0.02} x={x * j} y={y * j} s={120 * j} />)}</div>
    <div style={{ position: "absolute", left: 22 * k, right: 22 * k, bottom: 46 * k, height: 58 * k, borderRadius: 16 * k, background: C.ink, color: "#fff", font: `700 ${20 * k}px/${58 * k}px ${SANS}`, textAlign: "center" }}><span style={{ color: "#e0463b" }}>● </span>Start Focus</div>
  </div>); };
/** Full phone screen: the panel, then the app picker slides in at `pick`; taps start at `tap`. */
export const SetupScreen: React.FC<{ w: number; set: number; pick: number; tap: number; on?: number; go?: number }> = ({ w, set, pick, tap, on = 999, go = 999 }) => {
  const t = useT(), p = io(t, pick), k = w / 378; return (
    <div style={{ position: "absolute", inset: 0, background: "#efeadf", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-p * 34}%)` }}><div style={{ position: "absolute", top: 60 * k, left: 20 * k, font: `800 ${33 * k}px ${SANS}`, letterSpacing: -k, color: C.ink }}>Lock in</div><div style={{ position: "absolute", top: 118 * k }}><Panel w={w} set={set} on={on} go={go} /></div><Status w={w} />
        <div style={{ position: "absolute", top: 560 * k, left: 20 * k, right: 20 * k, font: `600 ${17 * k}px/1.4 ${SANS}`, color: "#81776a", textAlign: "center" }}>No way out until the timer ends.</div></div>
      {p > 0 && <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - p) * 101}%)`, boxShadow: "-20px 0 60px rgba(0,0,0,.18)" }}><PickScreen w={w} tap={tap} /></div>}
    </div>);
};
const HOME: App[] = ["tiktok", "instagram", "youtube", "snapchat", "reddit", "x", "netflix", "discord", "twitch", "facebook", "spotify", "whatsapp", "notion", "gmail", "googlecalendar", "googlemaps"];
export const BLOCKED: App[] = ["tiktok", "instagram", "youtube", "snapchat", "reddit", "x", "netflix", "discord", "twitch", "facebook"];
/** Home screen: every app is still there; the distracting ones lock one by one from `at`. */
export const HomeScreen: React.FC<{ w: number; at: number; step?: number; bg?: string }> = ({ w, at, step = 0.07, bg = "linear-gradient(170deg,#f3d9c4 0%,#d98a74 55%,#8b3b36 100%)" }) => { const t = useT(), s = w * 0.165, gx = (w - 4 * s) / 5; return (
  <div style={{ position: "absolute", inset: 0, background: bg }}><Status w={w} c="#fff" />{HOME.map((n, i) => <div key={n} style={{ position: "absolute", left: gx + (i % 4) * (s + gx), top: w * 0.23 + Math.floor(i / 4) * (s + w * 0.12) }}><AppIcon n={n} s={s} lock={BLOCKED.includes(n) ? ease(t, at + BLOCKED.indexOf(n) * step, 0.24) : 0} /></div>)}</div>); };
/** Laptop screen: the site, then WeLockIn's page instead of it. */
export const SiteScreen: React.FC<{ w: number; h: number; lock: number; p: number }> = ({ w, h, lock, p }) => { const t = useT(), q = ease(t, lock, 0.28), b = h * 0.085; return (
  <div style={{ position: "absolute", inset: 0, background: "#0b0b0c", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: b, width: w * 0.2, height: h, background: "#141416", padding: w * 0.02, boxSizing: "border-box" }}>{[0.6, 0.8, 0.5, 0.7].map((v, i) => <div key={i} style={{ width: `${v * 100}%`, height: h * 0.022, borderRadius: 9, background: i ? "#3a3a3e" : "#fff", marginBottom: h * 0.045 }} />)}</div><div style={{ position: "absolute", left: w * 0.4, top: b, width: w * 0.36, height: h - b, overflow: "hidden" }}><FeedScreen w={w * 0.36} h={h - b} p={p} start={3} /></div>
    <div style={{ position: "absolute", inset: 0, background: "#eeeadf", opacity: q }}><div style={{ position: "absolute", left: 0, right: 0, top: "15%", textAlign: "center", color: C.ink, transform: `scale(${mix(1.12, 1, q)})` }}><div style={{ font: `italic 400 ${h * 0.085}px ${INS}`, color: "#a5695c" }}>Shouldn&apos;t you be working?</div><div style={{ margin: `${h * 0.03}px 0 ${h * 0.01}px` }}><Padlock s={h * 0.17} c="#1a1714" hole="#eeeadf" p={q} /></div><div style={{ font: `900 ${h * 0.115}px ${SANS}`, letterSpacing: -h * 0.004 }}>tiktok.com</div><div style={{ font: `600 ${h * 0.055}px ${SANS}`, color: C.grey }}>is blocked by welock.in</div></div></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: b, background: "#dcd6c9", display: "flex", alignItems: "center", gap: b * 0.24, paddingLeft: b * 0.4 }}>{["#ec6a5e", "#f4bf4f", "#61c554"].map((c) => <i key={c} style={{ width: b * 0.34, height: b * 0.34, borderRadius: 99, background: c }} />)}<div style={{ position: "absolute", left: "32%", width: "36%", height: b * 0.62, borderRadius: b, background: "#f3efe6", font: `600 ${b * 0.4}px/${b * 0.6}px ${SANS}`, textAlign: "center", color: "#6f6759" }}>tiktok.com</div></div>
  </div>); };
/** Feed that gets locked at `lock`. */
export const FeedLock: React.FC<{ w: number; h: number; p: number; lock: number; left?: string; start?: number }> = ({ w, h, p, lock, left, start }) => { const t = useT(), q = ease(t, lock, 0.26); return <>{q < 1 && <FeedScreen w={w} h={h} p={p} start={start} />}{q > 0 && <div style={{ position: "absolute", inset: 0, opacity: q }}><LockedScreen w={w} p={1} left={left} /></div>}</>; };

/** Puts a w x h element on the four corners (tl, tr, br, bl) of a picture. */
export const Quad: React.FC<{ w: number; h: number; q: number[][]; W: number; H: number; r?: number; children: React.ReactNode }> = ({ w, h, q, W, H, r = 0, children }) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q.map(([a, b]) => [a * W, b * H]), dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, i = (dx1 * sy - sx * dy1) / d;
  const m = [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + i * x3) / h, (y3 - y0 + i * y3) / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1];
  return <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", borderRadius: r, transformOrigin: "0 0", transform: `matrix3d(${m.map((v) => v.toFixed(8)).join(",")})` }}>{children}</div>;
};
export const QD = {
  day: [[0.25183, 0.1129], [0.76611, 0.10876], [0.75099, 0.83624], [0.22426, 0.8261]], eve: [[0.20102, 0.06381], [0.73753, 0.08543], [0.82266, 0.85542], [0.26127, 0.88018]],
  lap: [[0.09033, 0.31359], [0.87772, 0.31309], [0.88641, 0.63054], [0.08595, 0.63291]], lphone: [[0.6777, 0.47388], [0.92769, 0.47891], [0.90679, 0.82976], [0.65475, 0.81758]],
};
/** A desk picture (1000 x 1550, rendered in Blender for this studio), camera = [zoom, x, y] of the picture point kept at `at`. */
export const Desk: React.FC<{ img: string; cam: [number, number, number]; at?: [number, number]; children: React.ReactNode }> = ({ img, cam: [z, cx, cy], at = [540, 700], children }) => (
  <AbsoluteFill style={{ background: "#7b5334", overflow: "hidden" }}><div style={{ position: "absolute", width: 1080, height: 1674, transformOrigin: "0 0", transform: `translate(${Math.min(0, Math.max(1080 - 1080 * z, at[0] - cx * 1080 * z))}px, ${Math.min(0, at[1] - cy * 1674 * z)}px) scale(${z})` }}>
    <Img src={px(img)} style={{ position: "absolute", width: 1080, height: 1674 }} /><Img src={px(img)} style={{ position: "absolute", width: 1080, height: 1674, top: 1673, transform: "scaleY(-1)" }} />{children}</div><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(38,21,10,0) 76%, rgba(38,21,10,.94) 97%)" }} /></AbsoluteFill>);

// ───────── captions
const strip = (w: string) => w.replace(/[.,]$/, "");
type G = { w: Word[]; a: number; b: number };
/** 2 to 4 words at a time; never across two phrases; no line ends on a small word when it can be avoided. */
export const chunk = (id: string, chars: number, max: number, brk: string[] = []): G[] => {
  const small = /^(a|the|to|of|in|on|and|your|you|we|it|but|so|from|for|can|all|as|this|by|or|be)$/i, out: G[] = [], ws = TL[id].words, seen: Record<string, number> = {}; let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({ w: cur, a: cur[0][1], b: cur[cur.length - 1][2] }); cur = []; }, sg = (w: Word) => TL[id].segs.findIndex((s) => w[1] >= s[1] - 0.02 && w[1] < s[2] - 0.001);
  ws.forEach((w, i) => { const c = w[0].toLowerCase().replace(/[^a-z]/g, ""), n = (seen[c] = (seen[c] ?? -1) + 1), len = cur.reduce((s, x) => s + x[0].length + 1, 0) + w[0].length;
    if (cur.length && (sg(w) !== sg(cur[0]) || w[1] - cur[cur.length - 1][2] > 0.13)) flush();
    if (cur.length && (len > chars || cur.length >= max)) { const l = cur[cur.length - 1]; if (cur.length > 1 && small.test(l[0])) { cur.pop(); flush(); cur = [l]; } else flush(); }
    cur.push(w); if (brk.includes(c) || brk.includes(`${c}:${n}`)) flush(); void i; });
  flush(); out.forEach((g, i) => { const nx = out[i + 1]; g.b = nx ? (nx.a - g.b < 0.7 ? nx.a : g.b + 0.3) : TL[id].end; }); return out;
};
export type Look = "clean" | "label" | "feed" | "loud";
const LIM: Record<Look, [number, number]> = { clean: [19, 4], label: [20, 4], feed: [21, 5], loud: [15, 3] };
export const Caps: React.FC<{ id: string; look: Look; y: (t: number) => number; hide?: [number, number][]; box?: (t: number) => boolean; brk?: string[] }> = ({ id, look, y, hide = [], box, brk }) => {
  const t = useT(), gs = React.useMemo(() => chunk(id, ...LIM[look], brk), [id, look]), g = gs.find((x) => t >= x.a - 0.04 && t < x.b - 0.04);
  if (!g || t >= TL[id].end - 0.01 || hide.some(([a, b]) => t >= a - 0.005 && t < b - 0.005)) return null;
  const now = g.w.reduce((k, w, i) => (t >= w[1] - 0.04 ? i : k), 0), n = g.w.map((w) => w[0]).join(" ").length, p = ease(t, g.a - 0.04, 0.16), bx = box?.(t) ?? false;
  const row = (c: React.ReactNode, s: React.CSSProperties = {}) => <div style={{ position: "absolute", left: 60, width: 880, top: y(t), display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", transform: "translateY(-50%)", ...s }}>{c}</div>;
  if (look === "clean") return row(<div style={{ display: "flex", gap: "0 20px", flexWrap: "wrap", justifyContent: "center", ...(bx ? { background: "rgba(20,14,9,.88)", borderRadius: 34, padding: "14px 34px 22px", boxShadow: "0 18px 50px rgba(20,10,0,.3)" } : {}) }}>{g.w.map((w, i) => { const q = ease(t, w[1] - 0.05, 0.16), wl = w[0] === "WeLockIn"; return <span key={i} style={{ font: `800 ${n > 16 ? 76 : 86}px/1.14 ${SANS}`, letterSpacing: -2.6, color: "#fff", opacity: mix(0.4, 1, q), transform: `translateY(${(1 - q) * 14}px)`, textShadow: bx ? "none" : "0 2px 5px rgba(0,0,0,.6), 0 6px 34px rgba(0,0,0,.75)", ...(wl ? { background: C.red, borderRadius: 20, padding: "0 20px 6px", textShadow: "none" } : {}) }}>{strip(w[0])}</span>; })}</div>);
  if (look === "label") return row(<div style={{ background: "#fbf8f2", borderRadius: 20, padding: "12px 30px 20px", boxShadow: "0 14px 34px rgba(25,12,4,.38)", display: "flex", gap: "0 18px", transform: `rotate(-1deg) translateY(${(1 - p) * 16}px)` }}>{g.w.map((w, i) => <span key={i} style={{ font: `800 ${n > 17 ? 68 : 78}px/1.12 ${SANS}`, letterSpacing: -2.4, color: i === now ? C.red : i < now ? C.ink : "#b4aa9a" }}>{strip(w[0])}</span>)}</div>);
  if (look === "feed") return row(<span style={{ font: `700 ${n > 18 ? 66 : 74}px/1.2 ${SANS}`, letterSpacing: -1.8, color: "#fff", background: "#000", borderRadius: 22, padding: "10px 28px 18px" }}>{g.w.map((w, i) => <span key={i} style={{ opacity: i <= now ? 1 : 0.42 }}>{strip(w[0])}{i < g.w.length - 1 ? " " : ""}</span>)}</span>);
  return row(g.w.map((w, i) => <span key={i} style={{ font: `400 ${n > 12 ? 106 : 124}px/1.16 ${BIG}`, textTransform: w[0] === "WeLockIn" ? "none" : "uppercase", color: "#fff", WebkitTextStroke: "16px #0d0b09", paintOrder: "stroke fill", margin: "0 12px", position: "relative", transform: `scale(${i === now ? 1.05 : 1})`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,.45))", ...(i === now ? { background: C.red, borderRadius: 18, padding: "0 18px 8px", margin: "0 0 0", WebkitTextStroke: "0" } : {}) }}>{strip(w[0])}</span>), { transform: `translateY(-50%) scale(${mix(0.9, 1, p)})` });
};

// ───────── brand
export const Icon: React.FC<{ s: number; style?: React.CSSProperties }> = ({ s, style }) => <Img src={g1("logo-mascot.png")} style={{ width: s, height: s, borderRadius: s * 0.225, display: "block", boxShadow: "0 24px 60px rgba(20,8,0,.38)", ...style }} />;
export const Badge: React.FC<{ a: number; x: number; y: number; w: number; ring?: boolean }> = ({ a, x, y, w, ring }) => { const t = useT(); if (t < a - 1e-4) return null; return <Img src={g1("app-store-badge.svg")} style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${mix(0.7, 1, pop(t, a, 0.32)) * (1 + 0.012 * Math.sin((t - a) * 5))})`, opacity: lin(t, a, a + 0.1), borderRadius: w * 0.05, boxShadow: `${ring ? "0 0 0 3px #6d645b, " : ""}0 20px 50px rgba(20,8,0,.42)` }} />; };
/** End card: dark, the real icon, Download now, Apple's badge. `bg`/`children` give each edit its own room. */
export const End: React.FC<{ a: number; bg: string; font?: string; fg?: string; sub?: string; glow?: string; lift?: number; ring?: boolean; children?: React.ReactNode; title?: string; ls?: number }> = ({ a, bg, font = `900 122px/1.1 ${SANS}`, fg = "#fff", sub = "rgba(255,255,255,.74)", glow = "rgba(196,25,25,.42)", ring = true, children, title = "Download now", ls = -4 }) => {
  const t = useT(); if (t < a - 1e-4) return null; const p = mix(0.72, 1, pop(t, a - 0.02, 0.34)), q = ease(t, a + 0.1, 0.3);
  return <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>{children}<div style={{ position: "absolute", left: 240, top: 480, width: 600, height: 420, borderRadius: "50%", background: glow, filter: "blur(110px)" }} />
    <Box x={370} y={420} s={{ transform: `scale(${p})` }}><Icon s={340} /></Box>
    <Box x={0} y={812} w={1080} s={{ textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 36}px)` }}><div style={{ font, letterSpacing: ls, color: fg }}>{title}</div><div style={{ font: `600 50px/1.25 ${SANS}`, letterSpacing: -1, color: sub, marginTop: 10 }}>Free to download<br />iPhone, Mac & Windows</div></Box>
    <Badge a={a + 0.24} x={540} y={1136} w={620} ring={ring} /></AbsoluteFill>;
};
/** Little counter / label pill */
export const Pill: React.FC<{ x?: number; y: number; children: React.ReactNode; s?: React.CSSProperties }> = ({ x, y, children, s }) => <div style={{ position: "absolute", left: x ?? 0, width: x === undefined ? 1080 : undefined, top: y, display: "flex", justifyContent: "center" }}><div style={{ background: "rgba(12,9,7,.78)", color: "#fff", borderRadius: 60, padding: "14px 36px 20px", font: `700 48px/1.1 ${SANS}`, letterSpacing: -1, whiteSpace: "nowrap", ...s }}>{children}</div></div>;
export { AbsoluteFill, BIG, BRI, BlockedPage, Box, C, INS, Img, LockedScreen, Meme, On, Padlock, PickApps, SANS, SERIF, Shell, Still, Tap, TimerScreen, ease, jolt, lin, mix, pop, shake, useT };
