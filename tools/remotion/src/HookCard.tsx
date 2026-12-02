// Hook card / cover for a WeLockIn film: the film's own pixel-art frame, dimmed, with the hook line
// typed over it by the remocn `cooling-type` component (brand fonts, warm lamp glow cooling to cream).
// Used for covers (still of the last frame) and, if wanted, as a 3-5 s hook overlay test.
import { AbsoluteFill, Img, staticFile } from "remotion";
import { z } from "zod";
import { CoolingType } from "@/components/remocn/cooling-type";
import { figtree } from "@/lib/brand-fonts";

export const hookCardSchema = z.object({
  poster: z.string(), // file in public/ (e.g. "work/poster.jpg") or an https URL
  hook: z.string(),
  accentWord: z.string(),
  footer: z.string(),
});
export type HookCardProps = z.infer<typeof hookCardSchema>;

const CREAM = "#F5F0E8";
const LAMP = "#F2B35A"; // warm practical light: the "focus" temperature of the brand x style
const INK = "#1A1714";

export const HookCard: React.FC<HookCardProps> = ({ poster, hook, accentWord, footer }) => {
  const src = /^https?:\/\//.test(poster) ? poster : staticFile(poster);
  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", imageRendering: "pixelated" }} />
      {/* soft dark plate behind the text, centred in the TikTok safe zone (y 210-1480) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(105% 34% at 50% 44%, rgba(26,23,20,0.82) 0%, rgba(26,23,20,0.55) 55%, rgba(26,23,20,0) 100%)",
        }}
      />
      <AbsoluteFill style={{ top: -230 }}>
        <CoolingType
          text={hook}
          accentWord={accentWord}
          background="transparent"
          ink={CREAM}
          hot={LAMP}
          accent={CREAM}
          fontWeight={600}
          glow={0.8}
          scale={0.78}
          charFrames={1.4}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 140,
          top: 1330,
          textAlign: "center",
          fontFamily: figtree.fontFamily,
          fontWeight: 600,
          fontSize: 46,
          letterSpacing: 1,
          color: CREAM,
          textShadow: "0 2px 12px rgba(26,23,20,0.9)",
        }}
      >
        {footer}
      </div>
    </AbsoluteFill>
  );
};
