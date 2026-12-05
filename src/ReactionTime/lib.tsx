import React, { createContext, useContext } from "react";
import { Easing, interpolate, random, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import plan from "./plan.json";

// ---------- Midnight Light tokens (CLAUDE.md) ----------
export const FONT = "JetBrains Mono";
for (const w of ["400", "700"]) {
  loadFont({ family: FONT, url: staticFile(`fonts/jetbrains-mono-latin-${w}-normal.woff2`), weight: w });
}
export const C = { bg: "#0A1F3D", grid: "#163563", line: "#8FDCFF", dim: "#4F8FC0", text: "#EAF6FF", hot: "#FF8A3D" };
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const io = Easing.inOut(Easing.cubic);
export const FPS = 30;

// ---------- plan lookups (frames) ----------
type Sent = (typeof plan.sentences)[number];
const SN: Sent[] = plan.sentences;
export const S = (i: number) => SN[i].start; // sentence start
export const E = (i: number) => SN[i].end; // sentence end
export const Q = (i: number, k = 0) => SN[i].onscreen[k]?.at ?? SN[i].start; // on-screen cue
export const X = (i: number, k = 0) => SN[i].sfx[k]?.at ?? SN[i].start; // sfx cue
export const PLAN = plan;

// ---------- global frame ----------
export const G = createContext(0);
export const useG = () => useContext(G);
export const ramp = (g: number, a: number, len = 15, e = io) => interpolate(g, [a, a + len], [0, 1], { ...cl, easing: e });
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Visible window with quick fade in/out. `to` = frame the beat leaves.
export const Beat: React.FC<{ from: number; to?: number; fade?: number; children: React.ReactNode }> = ({ from, to = 1e9, fade = 8, children }) => {
  const g = useG();
  if (g < from - 1 || g > to + fade) return null;
  const o = Math.min(ramp(g, from, 4, Easing.linear), 1 - ramp(g, to, fade, Easing.linear));
  return <g opacity={o}>{children}</g>;
};

// Draw-on path
export const D: React.FC<{ d: string; at: number; len?: number; c?: string; w?: number; dash?: string; fill?: string; op?: number }> = ({
  d, at, len = 18, c = C.line, w = 3, dash, fill = "none", op = 1,
}) => {
  const g = useG();
  if (g < at) return null;
  const p = ramp(g, at, len, Easing.out(Easing.cubic));
  return (
    <path
      d={d}
      pathLength={dash ? undefined : 1}
      strokeDasharray={dash ?? "1 1"}
      strokeDashoffset={dash ? undefined : 1 - p}
      opacity={dash ? p * op : op}
      stroke={c}
      strokeWidth={w}
      fill={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

// Typewriter text (~1 char per frame)
export const T: React.FC<{
  x: number; y: number; at: number; text: string; size?: number; c?: string; anchor?: "start" | "middle" | "end"; bold?: boolean; cps?: number; ls?: number;
}> = ({ x, y, at, text, size = 24, c = C.text, anchor = "start", bold = false, cps = 1, ls = 2.5 }) => {
  const g = useG();
  if (g < at) return null;
  const n = Math.min(text.length, Math.floor((g - at) * cps) + 1);
  return (
    <text x={x} y={y} fontFamily={FONT} fontSize={size} fill={c} textAnchor={anchor} fontWeight={bold ? 700 : 400} letterSpacing={ls}>
      {text.slice(0, n)}
      {anchor === "start" ? <tspan opacity={0}>{text.slice(n)}</tspan> : null}
    </text>
  );
};

// Rect / circle / line helpers
export const rectD = (x: number, y: number, w: number, h: number) => `M${x} ${y} h${w} v${h} h${-w} Z`;
export const circD = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

// Readout box (HUD style): label + value
export const Readout: React.FC<{ x: number; y: number; at: number; label: string; value: string; hot?: boolean; w?: number; size?: number }> = ({
  x, y, at, label, value, hot, w = 360, size = 48,
}) => (
  <g>
    <D d={rectD(x, y, w, size + 62)} at={at} len={10} c={hot ? C.hot : C.line} w={2} fill="none" />
    <T x={x + 20} y={y + 34} at={at + 3} text={label} size={18} c={C.dim} ls={3} />
    <T x={x + 20} y={y + size + 44} at={at + 6} text={value} size={size} c={hot ? C.hot : C.text} cps={2} />
  </g>
);

// Big centred line(s)
export const Big: React.FC<{ at: number; lines: string[]; y?: number; size?: number; c?: string; hotWord?: string }> = ({ at, lines, y = 520, size = 64, c = C.text, hotWord }) => (
  <g>
    {lines.map((l, i) => {
      const start = at + lines.slice(0, i).join("").length;
      if (hotWord && l.includes(hotWord)) {
        return <HotLine key={i} at={start} y={y + i * size * 1.3} size={size} line={l} hot={hotWord} c={c} />;
      }
      return <T key={i} x={960} y={y + i * size * 1.3} at={start} text={l} size={size} c={c} anchor="middle" bold />;
    })}
  </g>
);
const HotLine: React.FC<{ at: number; y: number; size: number; line: string; hot: string; c: string }> = ({ at, y, size, line, hot, c }) => {
  const g = useG();
  if (g < at) return null;
  const n = Math.min(line.length, g - at + 1);
  const shown = line.slice(0, n);
  const idx = line.indexOf(hot);
  const parts = [shown.slice(0, idx), shown.slice(idx, idx + hot.length), shown.slice(idx + hot.length)];
  return (
    <text x={960} y={y} fontFamily={FONT} fontSize={size} fill={c} textAnchor="middle" fontWeight={700} letterSpacing={2.5}>
      <tspan>{parts[0]}</tspan>
      <tspan fill={C.hot}>{parts[1]}</tspan>
      <tspan>{parts[2]}</tspan>
      <tspan opacity={0}>{line.slice(n)}</tspan>
    </text>
  );
};

// Label with leader line
export const Callout: React.FC<{ x: number; y: number; tx: number; ty: number; at: number; text: string; c?: string; size?: number }> = ({ x, y, tx, ty, at, text, c = C.text, size = 22 }) => {
  const left = tx < x;
  return (
    <g>
      <D d={`M${x} ${y} L${tx} ${ty} h${left ? -20 : 20}`} at={at} len={8} c={c === C.text ? C.dim : c} w={2} />
      <T x={tx + (left ? -26 : 26)} y={ty + size * 0.35} at={at + 6} text={text} size={size} c={c} anchor={left ? "end" : "start"} />
    </g>
  );
};

// Speech bubble
export const Bubble: React.FC<{ x: number; y: number; w: number; at: number; text: string; tail?: [number, number]; size?: number; hot?: boolean }> = ({
  x, y, w, at, text, tail, size = 26, hot,
}) => {
  const h = size + 44;
  const c = hot ? C.hot : C.line;
  const tl = tail ? `M${x + 40} ${y + h} L${tail[0]} ${tail[1]} L${x + 80} ${y + h}` : "";
  return (
    <g>
      <D d={`M${x + 16} ${y} h${w - 32} q16 0 16 16 v${h - 32} q0 16 -16 16 h${-(w - 32)} q-16 0 -16 -16 v${-(h - 32)} q0 -16 16 -16 Z`} at={at} len={12} c={c} />
      {tail && <D d={tl} at={at + 6} len={6} c={c} />}
      <T x={x + w / 2} y={y + h / 2 + size * 0.35} at={at + 8} text={text} size={size} anchor="middle" c={hot ? C.hot : C.text} />
    </g>
  );
};

// Cross-out mark
export const Cross: React.FC<{ x: number; y: number; r?: number; at: number }> = ({ x, y, r = 40, at }) => (
  <g>
    <D d={`M${x - r} ${y - r} L${x + r} ${y + r}`} at={at} len={5} c={C.hot} w={5} />
    <D d={`M${x + r} ${y - r} L${x - r} ${y + r}`} at={at + 3} len={5} c={C.hot} w={5} />
  </g>
);

// Stamp (scales in)
export const Stamp: React.FC<{ x: number; y: number; at: number; text: string; size?: number; rot?: number }> = ({ x, y, at, text, size = 72, rot = -8 }) => {
  const g = useG();
  if (g < at) return null;
  const sc = interpolate(g, [at, at + 5], [1.6, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const w = text.length * size * 0.66 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.4} fill="none" stroke={C.hot} strokeWidth={5} />
      <text textAnchor="middle" y={size * 0.12} fontFamily={FONT} fontWeight={700} fontSize={size} fill={C.hot} letterSpacing={4}>
        {text}
      </text>
    </g>
  );
};

// Arrow with head
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; c?: string; w?: number; dash?: boolean; len?: number }> = ({
  x1, y1, x2, y2, at, c = C.line, w = 3, dash, len = 14,
}) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 18;
  const head = `M${x2 - h * Math.cos(a - 0.45)} ${y2 - h * Math.sin(a - 0.45)} L${x2} ${y2} L${x2 - h * Math.cos(a + 0.45)} ${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g>
      {dash ? <D d={`M${x1} ${y1} L${x2} ${y2}`} at={at} len={len} c={c} w={w} dash="10 10" /> : <D d={`M${x1} ${y1} L${x2} ${y2}`} at={at} len={len} c={c} w={w} />}
      <D d={head} at={at + len - 2} len={4} c={c} w={w} />
    </g>
  );
};

// Bar that fills
export const Bar: React.FC<{ x: number; y: number; w: number; h?: number; at: number; frac: number; len?: number; hot?: boolean }> = ({ x, y, w, h = 26, at, frac, len = 20, hot }) => {
  const g = useG();
  const p = ramp(g, at, len);
  if (g < at) return null;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={C.dim} strokeWidth={2} />
      <rect x={x + 4} y={y + 4} width={Math.max(0, (w - 8) * frac * p)} height={h - 8} fill="none" stroke={hot ? C.hot : C.line} strokeWidth={3} />
      {Array.from({ length: Math.floor(((w - 8) * frac * p) / 14) }, (_, i) => (
        <path key={i} d={`M${x + 8 + i * 14} ${y + h - 6} l10 ${-(h - 12)}`} stroke={hot ? C.hot : C.line} strokeWidth={2} />
      ))}
    </g>
  );
};

// Camera: keys [frame, scale, cx, cy]; from each key's frame the camera eases to it over `dur` frames
export const cam = (g: number, keys: [number, number, number, number][], dur = 24) => {
  let k = 0;
  while (k < keys.length - 1 && g >= keys[k + 1][0]) k++;
  const cur = keys[k];
  const prev = keys[Math.max(0, k - 1)];
  const t = k === 0 ? 1 : ramp(g, cur[0], dur);
  const s = lerp(prev[1], cur[1], t), x = lerp(prev[2], cur[2], t), y = lerp(prev[3], cur[3], t);
  return `translate(960 540) scale(${s}) translate(${-x} ${-y})`;
};

// Slow continuous drift so nothing is ever fully still
export const Drift: React.FC<{ from: number; to: number; amount?: number; children: React.ReactNode }> = ({ from, to, amount = 0.04, children }) => {
  const g = useG();
  const s = 1 + amount * interpolate(g, [from, to], [0, 1], cl);
  return <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>{children}</g>;
};

export const jitter = (seed: string, a = 1) => (random(seed) - 0.5) * a;
