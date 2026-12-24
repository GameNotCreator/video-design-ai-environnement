import { Composition } from "remotion";
import { HookCard, hookCardSchema } from "./HookCard";
import { DEFS2, DubEdit, Edit2, duration2, durationDub } from "./ugc2/edits2";
import { DEFS2 as FR } from "./ugc2/edits2.fr";
import { DEFS2 as ES } from "./ugc2/edits2.es";
import DUBS from "./ugc2/dubs.json";

const dubbed = (p: { id: string; lang: string }) => <DubEdit {...p} def={(p.lang === "es" ? ES : FR)[p.id]} />;
import { D as MIX, Mix167, TAIL } from "./mix167/film";
import { Mix3, len3 } from "./mix3/films";
import { F186, len186 } from "./mix4/crime";
import { F187, len187 } from "./mix4/league";
import { F188, len188 } from "./mix4/store";
import { EDITS3, duration3 } from "./ugc3";
import { EDITS4, duration4 } from "./ugc4";
import { POP, popFrames } from "./pop176";
import { DEFS, UgcEdit, durationOf } from "./ugc/edits";
import { FILMS_POP, durPop } from "./pop";
import { ADS24 } from "./ad24";

// 1080x1920 at 30 fps (TikTok). Every remocn length is counted at 30 fps, so no doubling here.
export const RemotionRoot: React.FC = () => (
  <>
  {Object.keys(DEFS).map((id) => (
    <Composition key={id} id={`ugc-${id}`} component={UgcEdit} width={1080} height={1920} fps={30} durationInFrames={durationOf(id)} defaultProps={{ id }} />
  ))}
  {Object.keys(DEFS2).map((id) => (
    <Composition key={id} id={`ugc2-${id}`} component={Edit2} width={1080} height={1920} fps={30} durationInFrames={duration2(id)} defaultProps={{ id }} />
  ))}
  {Object.keys(DUBS).map((k) => {
    const [id, lang] = k.split("_");
    return <Composition key={k} id={`dub-${id}-${lang}`} component={dubbed} width={1080} height={1920} fps={30} durationInFrames={durationDub(id, lang, 3.2)} defaultProps={{ id, lang }} />;
  })}
  {["169", "170", "171", "184", "185"].map((v) => (
    <Composition key={v} id={`mix-${v}`} component={Mix3} width={1080} height={1920} fps={30} durationInFrames={len3(v)} defaultProps={{ v }} />
  ))}
  {Object.entries(FILMS_POP).map(([id, c]) => (
    <Composition key={id} id={`pop-${id}`} component={c} width={1080} height={1920} fps={30} durationInFrames={durPop(id)} />
  ))}
  <Composition id="mix-186" component={F186} width={1080} height={1920} fps={30} durationInFrames={len186} />
  <Composition id="mix-187" component={F187} width={1080} height={1920} fps={30} durationInFrames={len187} />
  <Composition id="mix-188" component={F188} width={1080} height={1920} fps={30} durationInFrames={len188} />
  <Composition id="mix-167" component={Mix167} width={1080} height={1920} fps={30} durationInFrames={MIX.frames + Math.round(TAIL * 30)} />
  {Object.entries(EDITS3).map(([id, c]) => (
    <Composition key={id} id={`ugc3-${id}`} component={c} width={1080} height={1920} fps={30} durationInFrames={duration3(id)} />
  ))}
  {Object.entries(EDITS4).map(([id, c]) => (
    <Composition key={id} id={`ugc4-${id}`} component={c} width={1080} height={1920} fps={30} durationInFrames={duration4(id)} />
  ))}
  {Object.entries(ADS24).map(([id, [c, n]]) => (
    <Composition key={id} id={`ad24-${id}`} component={c} width={1080} height={1920} fps={30} durationInFrames={n} />
  ))}
  {Object.entries(POP).map(([id, c]) => (
    <Composition key={id} id={`pop-${id}`} component={c} width={1080} height={1920} fps={30} durationInFrames={popFrames(id)} />
  ))}
  <Composition
    id="HookCard"
    component={HookCard}
    schema={hookCardSchema}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={150}
    defaultProps={{
      poster: "samples/poster.jpg",
      hook: "Haut ou bas ? Sois honnête, t'as dormi à quelle heure hier ?",
      accentWord: "hier ?",
      footer: "welock.in",
    }}
  />
  </>
);
