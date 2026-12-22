import { Composition } from "remotion";
import { HookCard, hookCardSchema } from "./HookCard";
import { EDITS3, duration3 } from "./ugc3";
import { DEFS2, Edit2, duration2 } from "./ugc2/edits2";
import { DEFS, UgcEdit, durationOf } from "./ugc/edits";

// 1080x1920 at 30 fps (TikTok). Every remocn length is counted at 30 fps, so no doubling here.
export const RemotionRoot: React.FC = () => (
  <>
  {Object.keys(DEFS).map((id) => (
    <Composition key={id} id={`ugc-${id}`} component={UgcEdit} width={1080} height={1920} fps={30} durationInFrames={durationOf(id)} defaultProps={{ id }} />
  ))}
  {Object.keys(DEFS2).map((id) => (
    <Composition key={id} id={`ugc2-${id}`} component={Edit2} width={1080} height={1920} fps={30} durationInFrames={duration2(id)} defaultProps={{ id }} />
  ))}
  {Object.entries(EDITS3).map(([id, c]) => (
    <Composition key={id} id={`ugc3-${id}`} component={c} width={1080} height={1920} fps={30} durationInFrames={duration3(id)} />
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
