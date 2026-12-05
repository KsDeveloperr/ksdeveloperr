import React from "react";
import { C, circD, D, rectD, T, useG, ramp } from "./lib";

// Small reusable outline objects for the Reaction Time video

export const Eye: React.FC<{ x: number; y: number; at: number; c?: string }> = ({ x, y, at, c = C.line }) => (
  <g>
    <D d={`M${x - 50} ${y} Q${x} ${y - 38} ${x + 50} ${y} Q${x} ${y + 38} ${x - 50} ${y} Z`} at={at} len={14} c={c} />
    <D d={circD(x, y, 13)} at={at + 6} len={8} c={c} />
  </g>
);

export const Brain: React.FC<{ x: number; y: number; at: number; c?: string; r?: number }> = ({ x, y, at, c = C.line, r = 50 }) => (
  <g>
    <D
      d={`M${x - r} ${y + 10} q${-r * 0.1} ${-r * 0.9} ${r * 0.6} ${-r * 0.9} q${r * 0.4} ${-r * 0.4} ${r * 0.8} 0 q${r * 0.7} 0 ${r * 0.6} ${r * 0.8} q${r * 0.1} ${r * 0.8} ${-r * 0.7} ${r * 0.8} h${-r * 0.7} q${-r * 0.7} 0 ${-r * 0.7} ${-r * 0.7} Z`}
      at={at}
      len={16}
      c={c}
    />
    <D d={`M${x} ${y - r * 0.85} q${-r * 0.3} ${r * 0.5} 0 ${r * 0.8} q${r * 0.3} ${r * 0.4} 0 ${r * 0.8} M${x - r * 0.6} ${y} q${r * 0.3} ${-r * 0.3} ${r * 0.5} 0 M${x + r * 0.2} ${y - r * 0.2} q${r * 0.3} ${r * 0.3} ${r * 0.5} 0`} at={at + 6} len={12} c={c} w={2} />
  </g>
);

export const Hand: React.FC<{ x: number; y: number; at: number; c?: string }> = ({ x, y, at, c = C.line }) => (
  <D
    d={`M${x - 30} ${y + 50} v-50 q0 -10 8 -10 v-30 q0 -8 8 -8 q8 0 8 8 v26 v-36 q0 -8 8 -8 q8 0 8 8 v36 v-30 q0 -8 8 -8 q8 0 8 8 v32 v-22 q0 -8 8 -8 q8 0 8 8 v50 q0 30 -30 40 h-24 Z`}
    at={at}
    len={18}
    c={c}
  />
);

// Side-view single-seater, origin at ground centre, facing right
export const CarSide: React.FC<{ x: number; y: number; at: number; c?: string; s?: number; flip?: boolean }> = ({ x, y, at, c = C.line, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <D d="M-170 -40 L-150 -70 H-60 L-30 -96 H30 L60 -70 H150 L190 -52 L190 -40 Z" at={at} len={18} c={c} />
    <D d="M-180 -96 h50 v30 M170 -48 h30" at={at + 4} len={10} c={c} />
    <D d={`${circD(-110, -30, 30)} ${circD(110, -30, 30)}`} at={at + 6} len={12} c={c} />
    <D d={circD(0, -108, 14)} at={at + 8} len={8} c={c} />
  </g>
);

// Top-view car, origin centre, pointing along +x
export const CarTop: React.FC<{ x: number; y: number; r: number; at: number; c?: string; s?: number }> = ({ x, y, r, at, c = C.line, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <D d="M-60 -16 L40 -12 L66 -4 V4 L40 12 L-60 16 Z" at={at} len={12} c={c} />
    <D d="M-58 -34 h28 v14 h-28 Z M-58 20 h28 v14 h-28 Z M22 -30 h24 v12 h-24 Z M22 18 h24 v12 h-24 Z M60 -24 v48 M-70 -22 v44" at={at + 4} len={10} c={c} w={2.5} />
    <D d={circD(-8, 0, 8)} at={at + 6} len={6} c={c} w={2.5} />
  </g>
);

// Counter text that runs between two values
export const Count: React.FC<{ x: number; y: number; from: number; to: number; a: number; b: number; size?: number; c?: string; anchor?: "start" | "middle" | "end"; fmt?: (n: number) => string }> = ({
  x, y, from, to, a, b, size = 40, c = C.text, anchor = "start", fmt = (n) => String(Math.round(n)),
}) => {
  const g = useG();
  if (g < a) return null;
  const v = from + (to - from) * ramp(g, a, Math.max(1, b - a), (t) => t);
  return (
    <text x={x} y={y} fontSize={size} fill={c} textAnchor={anchor} letterSpacing={2}>
      {fmt(v)}
    </text>
  );
};

// HUD box in screen space (top right)
export const Hud: React.FC<{ at: number; label: string; value: string; hot?: boolean; y?: number }> = ({ at, label, value, hot, y = 50 }) => {
  const g = useG();
  if (g < at) return null;
  const o = ramp(g, at, 6);
  return (
    <g opacity={o}>
      <rect x={1460} y={y} width={410} height={110} fill={C.bg} stroke={hot ? C.hot : C.line} strokeWidth={2} />
      <text x={1480} y={y + 38} fontSize={20} fill={C.dim} letterSpacing={3}>
        {label}
      </text>
      <text x={1480} y={y + 90} fontSize={48} fill={hot ? C.hot : C.text} letterSpacing={2}>
        {value}
      </text>
    </g>
  );
};

export const Flag: React.FC<{ x: number; y: number; at: number; c?: string }> = ({ x, y, at, c = C.hot }) => (
  <D d={`M${x} ${y} v-200 M${x} ${y - 200} h90 l-20 30 l20 30 h-90`} at={at} len={16} c={c} />
);

export const Phone: React.FC<{ x: number; y: number; at: number; w?: number; h?: number; c?: string }> = ({ x, y, at, w = 260, h = 480, c = C.line }) => (
  <g>
    <D d={`M${x - w / 2 + 24} ${y - h / 2} h${w - 48} q24 0 24 24 v${h - 48} q0 24 -24 24 h${-(w - 48)} q-24 0 -24 -24 v${-(h - 48)} q0 -24 24 -24 Z`} at={at} len={16} c={c} />
    <D d={`M${x - 30} ${y - h / 2 + 22} h60`} at={at + 6} len={6} c={c} w={2} />
  </g>
);

export const Trophy: React.FC<{ x: number; y: number; at: number; c?: string; s?: number }> = ({ x, y, at, c = C.hot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <D d="M-60 -160 h120 v40 q0 70 -60 80 q-60 -10 -60 -80 Z M-60 -140 q-40 0 -40 30 q0 30 40 34 M60 -140 q40 0 40 30 q0 30 -40 34 M0 -40 v30 M-40 0 h80 v-10 h-80 Z" at={at} len={20} c={c} />
  </g>
);

export const Box: React.FC<{ x: number; y: number; w: number; h: number; at: number; c?: string; len?: number }> = ({ x, y, w, h, at, c = C.line, len = 14 }) => (
  <D d={rectD(x, y, w, h)} at={at} len={len} c={c} />
);

export const Lbl = T;
