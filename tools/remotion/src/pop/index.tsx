import React from "react";
import { TL } from "./kit";
import { E176 } from "./e176";
import { E177 } from "./e177";
import { E178 } from "./e178";
import { E179 } from "./e179";
export const POP: Record<string, React.FC> = { "176": E176, "177": E177, "178": E178, "179": E179 };
/** The end card holds for 2.9 s after the last word. */
export const popFrames = (id: string) => TL[id].frames + 87;
