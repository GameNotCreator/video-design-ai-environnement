import React from "react";
import { P } from "./kit";
import { Film180 } from "./s180";
import { Film181 } from "./s181";
import { Film182 } from "./s182";
export const TAIL_POP = 3.2;
export const FILMS_POP: Record<string, React.FC> = { "180": Film180, "181": Film181, "182": Film182 };
export const durPop = (id: string) => Math.round((P[id].end + TAIL_POP) * 30);
