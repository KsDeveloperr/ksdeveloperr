import React from "react";
import { C, circD, D } from "./lib";

export type Kind = "you" | "maya" | "doctor" | "dana" | "woman" | "marshal" | "man" | "kid" | "plain";
type Pt = [number, number];

// Outline character, feet at (x, y). Height ≈ 280 * s.
export const Fig: React.FC<{
  x: number; y: number; at: number; kind?: Kind; s?: number; c?: string; look?: number; mouth?: "flat" | "smile" | "open" | "frown";
  armL?: Pt; armR?: Pt; lean?: number; rot?: number; flip?: boolean; eyes?: "dot" | "wide" | "closed"; len?: number;
}> = ({ x, y, at, kind = "plain", s = 1, c = C.line, look = 0, mouth = "flat", armL = [-58, -88], armR = [58, -88], lean = 0, rot = 0, flip, eyes = "dot", len = 16 }) => {
  const k = kind;
  const ex = look * 8;
  const m = {
    flat: "M-12 -205 h24",
    smile: "M-14 -208 q14 12 28 0",
    open: `M-8 -206 ${circD(0, -204, 7).slice(1)}`,
    frown: "M-14 -200 q14 -10 28 0",
  }[mouth];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      {/* legs */}
      <D d="M-22 -40 L-28 0 M22 -40 L28 0" at={at} len={len} c={c} />
      <g transform={`rotate(${lean} 0 -40)`}>
        <D d="M-50 -40 L-38 -168 Q0 -192 38 -168 L50 -40 Z" at={at} len={len} c={c} />
        <D d={`M-36 -162 L${armL[0]} ${armL[1]} M36 -162 L${armR[0]} ${armR[1]}`} at={at + 4} len={len} c={c} />
        <D d={circD(0, -232, 44)} at={at + 2} len={len} c={c} />
        {eyes === "closed" ? (
          <D d={`M${-20 + ex} -236 h10 M${10 + ex} -236 h10`} at={at + 8} len={6} c={c} />
        ) : (
          <D d={`${circD(-14 + ex, -236, eyes === "wide" ? 6 : 3)} ${circD(14 + ex, -236, eyes === "wide" ? 6 : 3)}`} at={at + 8} len={6} c={c} />
        )}
        <D d={m} at={at + 10} len={6} c={c} w={2.5} />
        {k === "maya" && <D d={circD(0, -290, 16)} at={at + 6} len={10} c={c} />}
        {k === "doctor" && <D d={`${circD(-14 + ex, -236, 11)} ${circD(14 + ex, -236, 11)} M${-3 + ex} -236 h6`} at={at + 8} len={10} c={c} w={2} />}
        {k === "dana" && <D d="M-44 -244 Q0 -300 44 -244 Z M44 -248 h34" at={at + 6} len={10} c={c} />}
        {k === "woman" && <D d="M-30 -238 h60" at={at + 8} len={6} c={c} w={9} />}
        {k === "marshal" && <D d="M-44 -120 h88 M-47 -90 h94" at={at + 6} len={10} c={C.hot} w={4} />}
        {k === "man" && <D d="M-40 -262 h80 M-28 -262 v-26 h56 v26" at={at + 6} len={10} c={c} />}
      </g>
    </g>
  );
};
