// WeLockIn brand fonts, self-hosted in public/fonts (OFL), loaded once for every composition.
// Cinzel = hook and chapter text (hd-2d style), EB Garamond italic = the brand serif, Figtree = URL / CTA.
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

type Loaded = { fontFamily: string; waitUntilDone: () => Promise<unknown> };

function local(family: string, file: string, style: "normal" | "italic", weight = "400"): Loaded {
  const done = loadFont({ family, url: staticFile(`fonts/${file}`), style, weight });
  return { fontFamily: family, waitUntilDone: () => done };
}

export const cinzel = local("Cinzel", "Cinzel.ttf", "normal", "400 900");
export const garamondItalic = local("EB Garamond", "EBGaramond-Italic.ttf", "italic", "400 800");
export const figtree = local("Figtree", "Figtree.ttf", "normal", "300 900");
