import React from "react";
import { Easing, interpolate, random } from "remotion";
import { Fig } from "../Figure";
import { Arrow, Bar, Big, C, cam, circD, cl, Cross, D, E, io, lerp, Q, ramp, Readout, rectD, S, T, useG, X, Callout } from "../lib";
import { Brain, Eye, Flag, Hand, Hud } from "../parts";

/* ======================= S02: the numbers + title (15–20) ======================= */
export const S02Numbers: React.FC = () => {
  const g = useG();
  const pulse = ramp(g, X(16), Q(16, 1) - X(16), (t) => t);
  const px = pulse < 0.5 ? lerp(2470, 2650, pulse * 2) : lerp(2750, 2930, (pulse - 0.5) * 2);
  return (
    <g
      transform={cam(g, [
        [S(15) - 6, 1, 960, 540],
        [S(16), 1, 2860, 520],
        [S(17), 1.25, 2980, 560],
        [S(18), 1, 2860, 820],
        [S(19), 1.2, 2900, 940],
        [S(20) - 2, 1, 960, 1700],
      ])}
    >
      {/* big question mark */}
      <D d="M880 380 q0 -100 80 -100 q86 0 86 84 q0 56 -62 78 q-24 10 -24 52 v34" at={S(15)} len={16} w={6} />
      <D d={circD(960, 610, 10)} at={S(15) + 10} len={6} w={6} />
      <T x={960} y={760} at={Q(15)} text="GOOD QUESTION" size={48} anchor="middle" />

      {/* average person: eye -> brain -> hand */}
      <Fig x={2140} y={760} at={S(16) + 2} kind="plain" s={1.1} />
      <T x={2140} y={820} at={Q(16)} text="AVERAGE PERSON" size={24} anchor="middle" c={C.dim} />
      <Eye x={2420} y={330} at={S(16) + 8} />
      <Arrow x1={2490} y1={330} x2={2620} y2={330} at={S(16) + 14} c={C.dim} />
      <Brain x={2700} y={330} at={S(16) + 18} />
      <Arrow x1={2780} y1={330} x2={2900} y2={330} at={S(16) + 24} c={C.dim} />
      <Hand x={2990} y={330} at={S(16) + 28} />
      <T x={2420} y={440} at={S(16) + 12} text="EYE" size={22} anchor="middle" c={C.dim} />
      <T x={2700} y={440} at={S(16) + 22} text="BRAIN" size={22} anchor="middle" c={C.dim} />
      <T x={2990} y={440} at={S(16) + 32} text="HAND" size={22} anchor="middle" c={C.dim} />
      {g >= X(16) && g < Q(16, 1) + 4 && <circle cx={px} cy={330} r={9} fill="none" stroke={C.hot} strokeWidth={3} />}
      <T x={2340} y={560} at={X(16)} text="AVERAGE" size={20} c={C.dim} />
      <Bar x={2340} y={580} w={1000} at={X(16)} frac={1} len={Q(16, 1) - X(16)} />
      <T x={3360} y={604} at={Q(16, 1)} text="≈ ¼ SECOND" size={28} />
      <Readout x={2620} y={130} at={Q(17)} label="REACTION · AVERAGE" value="250 MS" w={420} />

      {/* you */}
      <Fig x={2140} y={1180} at={S(18)} kind="you" s={1.1} />
      <T x={2140} y={1240} at={Q(18)} text="SUBJECT: YOU" size={24} anchor="middle" />
      <T x={2340} y={1000} at={S(19)} text="YOU" size={20} c={C.hot} />
      <Bar x={2340} y={1020} w={1000} at={S(19)} frac={0.1} len={6} hot />
      <T x={2470} y={1044} at={Q(19)} text="25 MS" size={30} c={C.hot} />
      <Readout x={2900} y={1110} at={Q(19) + 4} label="REACTION · YOU" value="0.025 S" w={400} hot />

      {/* title card */}
      <g>
        <Big at={Q(20)} lines={["WHAT IF YOUR REACTION TIME", "WAS 10× FASTER?"]} y={1660} size={62} hotWord="10×" />
        <D d="M520 1800 H1400" at={X(20, 1)} len={14} c={C.hot} />
        <T x={960} y={1860} at={X(20, 1) + 4} text="0.250 S  →  0.025 S" size={28} anchor="middle" c={C.dim} />
      </g>
    </g>
  );
};

/* ======================= S03: the lab (21–31) ======================= */
const LIGHT = (c: number, r: number) => ({ x: 1010 + c * 70, y: 300 + r * 70 });
const HIT1 = { at: X(24), hit: Q(24), l: LIGHT(3, 2) };
const HIT2 = { at: X(25), hit: Q(26), l: LIGHT(6, 1) };

const S03World: React.FC = () => {
  const g = useG();
  const RACE_A = Q(27);
  const RACE_B = X(27, 1) - 4;
  // which light is lit now
  let lit: { x: number; y: number } | null = null;
  if (g >= HIT1.at && g < HIT1.hit + 4) lit = HIT1.l;
  if (g >= HIT2.at && g < HIT2.hit + 4) lit = HIT2.l;
  if (g >= RACE_A && g < RACE_B) {
    const k = Math.floor((g - RACE_A) / 2);
    lit = LIGHT(Math.floor(random(`c${k}`) * 8), Math.floor(random(`r${k}`) * 5));
  }
  const hitting = (g >= HIT1.hit - 6 && g < HIT1.hit + 8) || (g >= HIT2.hit - 6 && g < HIT2.hit + 8) || (g >= RACE_A && g < RACE_B && (g - RACE_A) % 2 === 0);
  const armR: [number, number] = hitting ? [118, -190] : [58, -88];
  const scrib = interpolate(g, [S(23) + 20, X(27, 1)], [0, 1], cl);
  // muscle gauge needle
  const needle =
    g < Q(30)
      ? -90 + 90 + Math.sin(g / 3) * 70
      : interpolate(g, [Q(30), Q(30) + 10], [Math.sin(Q(30) / 3) * 70, -70], { ...cl, easing: Easing.out(Easing.back(2)) });
  const limitX = interpolate(g, [Q(31) - 6, Q(31)], [2300, 3560], { ...cl, easing: Easing.in(Easing.quad) });

  return (
    <g
      transform={cam(g, [
        [S(21) - 6, 1, 960, 540],
        [S(22), 2.0, 720, 640],
        [S(23), 1.2, 1240, 560],
        [S(24), 1.35, 1100, 520],
        [S(26), 1.45, 1180, 500],
        [S(27), 1.3, 1400, 600],
        [S(28), 1.3, 2280, 500],
        [S(29), 1.1, 3000, 560],
        [S(30), 1.3, 3060, 520],
        [S(31), 1.0, 2930, 540],
      ])}
    >
      {/* lab room */}
      <D d="M120 980 H2560" at={S(21)} len={22} />
      <D d={`${rectD(140, 180, 300, 360)} M290 180 v360 M140 360 h300`} at={S(21) + 4} len={18} c={C.dim} />
      <T x={140} y={140} at={Q(21)} text="LESSON 1" size={44} c={C.hot} bold />
      {/* desk + monitor (right) */}
      <D d="M1960 760 H2600 M2000 760 V980 M2560 760 V980" at={S(21) + 8} len={18} c={C.dim} />
      <D d={`${rectD(2020, 300, 520, 380)} M2280 680 v80 M2200 760 h160`} at={S(21) + 12} len={20} />

      {/* you */}
      <Fig x={700} y={940} at={S(21) + 6} kind="you" s={1.3} armR={armR} />
      {/* brain vs body */}
      {g >= S(22) && (
        <g>
          <Brain x={700} y={640} r={34} at={S(22) + 4} c={C.hot} />
          <Callout x={740} y={600} tx={880} ty={520} at={Q(22)} text="BRAIN ×10" c={C.hot} size={22} />
          <Callout x={760} y={820} tx={880} ty={880} at={Q(22, 1)} text="BODY ×1" size={22} />
        </g>
      )}

      {/* wall of lights */}
      <D d={rectD(960, 250, 610, 400)} at={S(23) + 2} len={18} c={C.dim} />
      {Array.from({ length: 40 }, (_, i) => {
        const p = LIGHT(i % 8, Math.floor(i / 8));
        return <D key={i} d={circD(p.x + 30, p.y + 25, 20)} at={S(23) + 6 + (i % 8) + Math.floor(i / 8) * 2} len={8} c={C.dim} w={2} />;
      })}
      {lit && (
        <g>
          <circle cx={lit.x + 30} cy={lit.y + 25} r={20} fill="none" stroke={C.hot} strokeWidth={4} />
          <circle cx={lit.x + 30} cy={lit.y + 25} r={32} fill="none" stroke={C.hot} strokeWidth={2} opacity={0.6} />
        </g>
      )}
      {hitting && lit && <path d={`M${700 + 118 * 1.3} ${940 - 190 * 1.3} L${lit.x + 30} ${lit.y + 25}`} stroke={C.text} strokeWidth={2} strokeDasharray="4 8" />}
      {/* doctor */}
      <Fig x={1760} y={940} at={S(23)} kind="doctor" s={1.3} flip armR={[90, -130]} />
      <T x={1760} y={1030} at={Q(23)} text="DOCTOR" size={24} anchor="middle" />
      <D d={rectD(1580, 640, 80, 110)} at={S(23) + 10} len={10} />
      {scrib > 0 && (
        <path
          d={Array.from({ length: 5 }, (_, i) => `M1592 ${664 + i * 16} h${56 * Math.max(0, Math.min(1, scrib * 5 - i))}`).join(" ")}
          stroke={C.line}
          strokeWidth={2}
          strokeLinecap="round"
        />
      )}
      <T x={1620} y={620} at={X(27, 1)} text="PEN STOPS" size={20} c={C.hot} anchor="middle" />

      {/* monitor bars */}
      <T x={2060} y={350} at={Q(28)} text="EYES" size={24} />
      <T x={2060} y={470} at={Q(28) + 4} text="BRAIN" size={24} />
      <Bar x={2180} y={326} w={320} h={30} at={Q(28) + 6} frac={1} len={X(28) - Q(28) - 6} hot />
      <Bar x={2180} y={446} w={320} h={30} at={Q(28) + 10} frac={1} len={X(28) - Q(28) - 10} hot />
      <T x={2280} y={600} at={X(28)} text="×10 · ×10" size={34} anchor="middle" c={C.hot} />

      {/* muscles: arm + gauge */}
      <D d="M2560 800 C2600 600 2700 520 2820 520 C2900 520 2980 560 3000 620 L3140 360 C3160 320 3220 330 3210 380 L3080 700 C3040 780 2960 800 2880 800 Z" at={S(29)} len={22} />
      <D d="M2740 560 C2780 480 2900 480 2940 580" at={S(29) + 8} len={12} c={C.dim} w={2} />
      <D d="M3200 820 A160 160 0 0 1 3520 820" at={S(29) + 4} len={14} />
      <T x={3200} y={860} at={S(29) + 10} text="×1" size={22} anchor="middle" />
      <T x={3520} y={860} at={S(29) + 12} text="×10" size={22} anchor="middle" c={C.dim} />
      {g >= S(29) + 10 && (
        <g transform={`rotate(${needle} 3360 820)`}>
          <path d="M3360 820 V680" stroke={g >= Q(30) ? C.text : C.hot} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
      <T x={3360} y={940} at={Q(29)} text={g >= Q(30) ? "MUSCLES ×1" : "MUSCLES ?"} size={30} anchor="middle" />

      {/* the limit */}
      {g >= Q(31) - 6 && <path d={`M2300 300 H${limitX}`} stroke={C.hot} strokeWidth={5} strokeLinecap="round" />}
      <T x={2930} y={260} at={Q(31)} text="YOUR LIMIT" size={56} anchor="middle" c={C.hot} bold />

    </g>
  );
};
export const S03Hud: React.FC = () => {
  const g = useG();
  const RACE_A = Q(27);
  const RACE_B = X(27, 1) - 4;
  const hits = g < Q(24) ? 0 : g < Q(26) ? 1 : g < RACE_A ? 2 : Math.round(interpolate(g, [RACE_A, RACE_B], [2, 100], cl));
  if (g < Q(24) - 2 || g > S(28) + 6) return null;
  return <Hud at={Q(24) - 2} label="HITS" value={String(hits).padStart(3, "0")} hot={hits >= 100} />;
};

/* ======================= S04: the limit and the trick (32–41) ======================= */
export const S04Trick: React.FC = () => {
  const g = useG();
  const nerve = ramp(g, X(33), Q(33) - X(33) + 4, (t) => t);
  const runX = interpolate(g, [S(40), E(41)], [520, 1680], { ...cl, easing: io });
  const step = Math.sin(g / 2.2);
  return (
    <g
      transform={cam(g, [
        [S(32) - 6, 1, 960, 540],
        [S(33), 1, 2900, 540],
        [S(34), 1.15, 2900, 620],
        [S(35), 2.2, 2300, 420],
        [S(36), 1, 960, 1700],
        [S(37), 1.1, 2900, 1700],
        [S(38), 1.35, 2780, 1640],
        [S(39), 1.35, 2980, 1800],
        [S(40), 1, 1000, 2860],
        [S(41), 1.2, 1400, 2820],
      ])}
    >
      {/* two timelines */}
      <T x={260} y={300} at={S(32)} text="TIME →" size={22} c={C.dim} />
      <D d="M260 420 H1660 M260 640 H1660" at={S(32)} len={20} c={C.dim} />
      <T x={260} y={400} at={Q(32)} text="SEE" size={30} />
      <D d="M420 380 V460" at={Q(32) + 4} len={6} c={C.hot} w={5} />
      <T x={440} y={480} at={X(32)} text="EARLY" size={20} c={C.hot} />
      <T x={260} y={620} at={Q(32, 1)} text="MOVE" size={30} />
      <Bar x={420} y={652} w={1100} h={30} at={Q(32, 1)} frac={1} len={E(32) - Q(32, 1) + 10} />
      <T x={1540} y={720} at={E(32) - 6} text="HUMAN SPEED" size={22} anchor="end" c={C.dim} />

      {/* nerve */}
      <D d={circD(2300, 420, 90)} at={S(33)} len={16} />
      <D d="M2300 510 C2400 700 2900 400 3100 600 S3420 760 3480 700" at={S(33) + 6} len={22} />
      <Hand x={3540} y={680} at={S(33) + 14} />
      {g >= X(33) && g < Q(33) + 10 && (
        <circle cx={lerp(2300, 3480, nerve)} cy={interpolate(nerve, [0, 0.25, 0.5, 0.75, 1], [510, 600, 520, 640, 700])} r={10} fill="none" stroke={C.hot} strokeWidth={3} />
      )}
      <Readout x={2700} y={180} at={Q(33)} label="NERVE SIGNAL" value="≈ 120 M/S" w={420} />
      <T x={2900} y={880} at={S(34) + 4} text="SPEED" size={40} anchor="middle" />
      <Cross x={2900} y={866} r={34} at={X(34)} />
      <T x={2900} y={960} at={Q(34)} text="NOT THE PROBLEM" size={30} anchor="middle" c={C.dim} />
      <D d="M3140 560 l20 22 l40 -46" at={X(34) - 6} len={8} />
      {/* decision node */}
      {g >= S(35) && (
        <g>
          <D d={circD(2300, 410, 28)} at={S(35) + 6} len={10} c={g >= Q(35) ? C.hot : C.line} />
          <D d="M2240 380 L2272 400 M2240 440 L2272 420 M2328 400 L2360 380 M2328 420 L2360 440" at={S(35) + 10} len={10} c={C.dim} w={2} />
          <T x={2300} y={480} at={Q(35)} text="DECIDING" size={20} anchor="middle" c={C.hot} />
        </g>
      )}

      {/* row of people vs you */}
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <Fig x={300 + k * 300} y={1900} at={S(36) + k * 5} kind="plain" s={0.9} c={C.dim} />
          <T x={300 + k * 300} y={1620} at={S(36) + 20 + k * 4} text="…" size={40} anchor="middle" c={C.dim} />
        </g>
      ))}
      <Fig x={1560} y={1900} at={S(36) + 22} kind="you" s={0.9} mouth="smile" />
      <D d="M1520 1600 l24 26 l50 -60" at={Q(36)} len={8} c={C.hot} w={5} />
      <T x={1560} y={1970} at={Q(36)} text="DECIDED" size={28} anchor="middle" c={C.hot} />
      <T x={300} y={1970} at={X(36)} text="STILL NOTICING" size={22} c={C.dim} />

      {/* notebook */}
      <D d={`${rectD(2380, 1360, 520, 680)} ${rectD(2900, 1360, 520, 680)}`} at={S(37)} len={18} />
      {g >= X(37) && g < X(37) + 14 && (
        <path d={`M2900 1360 Q${2900 + 520 * Math.cos(((g - X(37)) / 14) * Math.PI)} 1340 ${2900 + 520 * Math.cos(((g - X(37)) / 14) * Math.PI)} 1360 V2040`} stroke={C.dim} strokeWidth={2} fill="none" />
      )}
      <T x={2640} y={1450} at={Q(37)} text="THE TRICK" size={40} anchor="middle" c={C.hot} bold />
      <D d="M2440 1480 H2840" at={Q(37) + 8} len={10} c={C.dim} w={2} />
      <T x={2440} y={1580} at={Q(38)} text="1. SMALL MOVES" size={26} />
      <Arrow x1={2460} y1={1660} x2={2560} y2={1660} at={Q(38) + 4} c={C.hot} />
      <D d="M2620 1660 H2840" at={Q(38) + 4} len={8} c={C.dim} w={2} dash="6 8" />
      <T x={2440} y={1780} at={Q(39)} text="2. EARLY MOVES" size={26} />
      <D d="M2460 1880 H2840" at={Q(39) + 2} len={10} c={C.dim} w={2} />
      <D d="M2480 1860 V1900" at={Q(39) + 6} len={4} c={C.hot} w={5} />
      <T x={2480} y={1930} at={Q(39) + 8} text="NOW" size={18} c={C.hot} anchor="middle" />
      <D d="M2800 1860 V1900" at={Q(39) + 10} len={4} c={C.dim} w={3} />
      <T x={2800} y={1930} at={Q(39) + 12} text="TOO LATE" size={18} c={C.dim} anchor="middle" />
      <T x={3160} y={1450} at={Q(37) + 6} text="NOTES" size={26} anchor="middle" c={C.dim} />
      <D d="M2960 1520 H3360 M2960 1580 H3360 M2960 1640 H3300 M2960 1700 H3360" at={Q(37) + 10} len={16} c={C.grid} w={2} />

      {/* globe vs runner */}
      <D d={circD(1000, 2700, 180)} at={S(40)} len={18} c={C.dim} />
      {g >= S(40) &&
        [0, 1, 2].map((k) => {
          const ph = (((g - S(40)) / 40 + k / 3) % 1) * Math.PI;
          const rx = Math.abs(Math.cos(ph)) * 180;
          return <ellipse key={k} cx={1000} cy={2700} rx={rx} ry={180} fill="none" stroke={C.dim} strokeWidth={2} />;
        })}
      <D d="M820 2700 H1180 M850 2610 H1150 M850 2790 H1150" at={S(40) + 6} len={14} c={C.dim} w={2} />
      <T x={1000} y={3080} at={Q(40)} text="OUTRUN" size={36} anchor="middle" />
      <Cross x={1000} y={3068} r={30} at={Q(40) + 8} />
      <D d="M240 3000 H1900" at={S(40) + 2} len={20} />
      <Fig x={runX} y={3000} at={S(40) + 4} kind="you" s={0.8} lean={12} armL={[-60 + step * 30, -120]} armR={[60 - step * 30, -120]} />
      {g > S(40) + 8 && <path d={`M${runX - 220} 2840 H${runX - 70} M${runX - 260} 2900 H${runX - 90}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
      <Flag x={1760} y={3000} at={S(41)} />
      <T x={1820} y={2760} at={Q(41)} text="FIRST" size={36} c={C.hot} bold />
    </g>
  );
};

export const S03Lab: React.FC = () => (
  <g>
    <S03World />
    <S03Hud />
  </g>
);
