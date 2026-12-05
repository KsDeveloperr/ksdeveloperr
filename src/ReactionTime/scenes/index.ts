import React from "react";
import { S01Cafe } from "./S01Cafe";
import { S02Numbers, S03Lab, S04Trick } from "./S02to04";
import { S05Street, S06Game, S07Tennis, S08Cricket, S09Fencing, S10Sprint, S11Racing } from "./S05to11";
import { S12Cost, S13Final, S15After, S16Stranger, S17Real, S18End } from "./S12to18";

// One component per plan scene. A component repeated in consecutive slots spans both scenes.
export const SCENES: React.FC[] = [
  S01Cafe, S02Numbers, S03Lab, S04Trick, S05Street, S06Game, S07Tennis, S08Cricket, S09Fencing,
  S10Sprint, S11Racing, S12Cost, S13Final, S13Final, S15After, S16Stranger, S17Real, S18End,
];
