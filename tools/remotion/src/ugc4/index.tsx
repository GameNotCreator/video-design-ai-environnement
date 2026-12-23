import React from "react";
import { T4 } from "./kit4";
import { E172 } from "./e172";
import { E173 } from "./e173";
import { E174 } from "./e174";
import { E175 } from "./e175";
export const EDITS4: Record<string, React.FC> = { "172": E172, "173": E173, "174": E174, "175": E175 };
/** End card: 3 s after the last word. */
export const duration4 = (id: string) => T4[id].frames + 90;
