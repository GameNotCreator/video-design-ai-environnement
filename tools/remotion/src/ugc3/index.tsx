import React from "react";
import { E160, E161, E162, E163 } from "./edits3a";
import { E164, E165, E166 } from "./edits3b";
import { T3 } from "./kit3";
export const EDITS3: Record<string, React.FC> = { "160": E160, "161": E161, "162": E162, "163": E163, "164": E164, "165": E165, "166": E166 };
/** The end card holds for 2.9 s after the last word. */
export const duration3 = (id: string) => T3[id].frames + 87;
