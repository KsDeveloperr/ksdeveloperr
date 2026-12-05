import React from "react";
import { Easing, interpolate } from "remotion";
import { Fig } from "../Figure";
import { Bar, Beat, Bubble, C, Callout, cam, circD, cl, D, E, io, lerp, Q, ramp, Readout, rectD, S, Stamp, T, useG, X } from "../lib";
import { CarSide, CarTop, Hud, Trophy } from "../parts";

const W = (g: number, a: number, b: number, v0: number, v1: number, e = io) => interpolate(g, [a, b], [v0, v1], { ...cl, easing: e });

/* ======================= S05: the street (42–50) ======================= */
export const S05Street: React.FC = () => {
  const g = useG();
  const manX = W(g, S(43), E(44) + 20, 1330, 1560, (t) => t);
  const pocketX = W(g, S(43), X(43), 1330, 1330 + (230 * (X(43) - S(43))) / (E(44) + 20 - S(43)), (t) => t) - 52;
  const slipY = W(g, X(43), X(43) + 24, 800, 828, (t) => t);
  const fallY = W(g, X(43) + 24, Q(44), 828, 856, Easing.in(Easing.quad));
  const phoneY = g < X(43) + 24 ? slipY : fallY;
  const caught = g >= Q(44);
  const reach = ramp(g, Q(44) - 12, 12) * (1 - ramp(g, E(44) + 6, 14));
  const youX = 1100;
  const ph = caught ? { x: lerp(pocketX, youX + 70, ramp(g, E(44), 14)), y: lerp(856, 840, ramp(g, E(44), 14)) } : { x: pocketX, y: phoneY };
  // top view
  const door = W(g, X(45) - 4, X(45) + 10, 0, 58, Easing.out(Easing.back(1.6)));
  const cycX = g < X(46) ? W(g, S(45), X(46), 2200, 2600, (t) => t) : W(g, X(46), X(46) + 16, 2600, 2480);
  const balloon = ramp(g, X(48) - 14, E(49) - X(48) + 14, Easing.in(Easing.quad));
  const bx = 4140 + 260 * balloon;
  const by = 560 - 520 * balloon;
  const shrug = ramp(g, S(49) + 10, 8) * (1 - ramp(g, E(50), 10));
  return (
    <g
      transform={cam(g, [
        [S(42) - 6, 1, 1100, 560],
        [S(43), 1.55, 1320, 700],
        [S(44), 1.9, 1260, 760],
        [S(45), 1.15, 2700, 1640],
        [S(46), 1.4, 2560, 1640],
        [S(47), 1.6, 2560, 1620],
        [S(48), 1.3, 4100, 640],
        [S(49), 1.15, 4100, 560],
        [S(50), 1.0, 4000, 540],
      ])}
    >
      {/* skyline + pavement */}
      <D d="M0 900 H5000" at={S(42)} len={22} />
      <D d="M100 900 V380 H420 V900 M520 900 V260 H800 V900 M1700 900 V340 H2050 V900 M2900 900 V300 H3200 V900 M3350 900 V420 H3600 V900 M4600 900 V280 H4900 V900" at={S(42) + 4} len={24} c={C.dim} />
      <D d="M160 440 h60 v60 h-60 Z M300 440 h60 v60 h-60 Z M580 320 h60 v60 h-60 Z M700 320 h60 v60 h-60 Z M1760 400 h80 v60 h-80 Z M1910 400 h80 v60 h-80 Z" at={S(42) + 10} len={16} c={C.dim} w={2} />
      <T x={140} y={180} at={Q(42)} text="STREET · 09:02" size={40} c={C.hot} bold />
      {/* man + phone */}
      <Fig x={manX} y={900} at={S(43)} kind="man" s={1.2} armL={[-50, -80]} armR={[60, -84]} />
      <T x={manX} y={960} at={S(43) + 10} text="STRANGER" size={20} anchor="middle" c={C.dim} />
      {g >= X(43) && <rect x={ph.x - 11} y={ph.y - 20} width={22} height={40} rx={4} fill="none" stroke={caught ? C.line : C.hot} strokeWidth={3} />}
      {g >= X(43) + 24 && !caught && <path d={`M${ph.x} 820 V${ph.y - 22}`} stroke={C.text} strokeWidth={2} strokeDasharray="3 6" />}
      <Fig x={youX} y={900} at={S(43) + 4} kind="you" s={1.2} lean={10 * reach} armR={reach > 0.02 ? [36, -162] : [58, -88]} />
      {reach > 0.02 && (
        <path d={`M${youX + 50} ${900 - 196} L${lerp(youX + 90, ph.x - 10, reach)} ${lerp(800, ph.y, reach)}`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />
      )}
      <T x={pocketX} y={730} at={Q(44)} text="CAUGHT" size={24} c={C.hot} anchor="middle" />
      <Callout x={1390} y={880} tx={1480} ty={960} at={Q(44) + 6} text="KNEE" size={18} />

      {/* top view: car door + cyclist */}
      <T x={1960} y={1340} at={S(45)} text="TOP VIEW" size={20} c={C.dim} />
      <D d="M1900 1480 H3500 M1900 1720 H3500" at={S(45)} len={18} />
      <D d="M1900 1600 H3500" at={S(45) + 4} len={18} c={C.dim} w={2} dash="18 14" />
      <T x={3480} y={1586} at={S(45) + 8} text="BIKE LANE" size={18} c={C.dim} anchor="end" />
      <CarTop x={2780} y={1440} r={0} at={S(45) + 2} s={2.2} />
      {g >= S(45) + 6 && (
        <g transform={`rotate(${-door} 2860 1476)`}>
          <path d="M2860 1476 H2770" stroke={door > 2 ? C.hot : C.line} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {door > 4 && <path d={`M2790 1476 A70 70 0 0 0 ${2860 - 70 * Math.cos((door * Math.PI) / 180)} ${1476 + 70 * Math.sin((door * Math.PI) / 180)}`} stroke={C.hot} strokeWidth={2} fill="none" />}
      {door > 4 && (
        <text x={2930} y={1560} fontSize={22} fill={C.hot} letterSpacing={2}>
          {Math.round(door)}°
        </text>
      )}
      {/* cyclist (top view) */}
      {g >= S(45) + 4 && (
        <g transform={`translate(${cycX} 1640)`}>
          <path d="M-50 0 H50 M30 -16 V16" stroke={C.line} strokeWidth={3} strokeLinecap="round" />
          <circle cx={0} cy={0} r={16} stroke={C.line} strokeWidth={3} fill="none" />
        </g>
      )}
      <T x={cycX} y={1710} at={S(45) + 10} text="CYCLIST" size={18} anchor="middle" c={C.dim} />
      {g >= S(45) + 4 && g < X(46) && cycX > 2260 && <path d={`M${cycX - 70} 1630 H${cycX - 200}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
      {/* you (top view) */}
      <D d={`${circD(2520, 1800, 20)} M2480 1800 h-12 M2560 1800 h12`} at={S(46)} len={10} />
      <T x={2520} y={1860} at={S(46) + 4} text="YOU" size={20} anchor="middle" />
      {g >= X(46) - 4 && g < S(47) + 10 && <path d={`M2540 1786 L${cycX - 10} 1652`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />}
      {g >= X(46) && <path d="M2600 1612 Q2540 1590 2480 1612" stroke={C.text} strokeWidth={2} strokeDasharray="4 8" fill="none" />}
      {g >= S(47) && <path d={`M${cycX} 1640 L2520 1790`} stroke={C.hot} strokeWidth={2} strokeDasharray="6 8" opacity={ramp(g, S(47), 8)} />}
      <T x={cycX - 40} y={1580} at={Q(47)} text="UNAWARE" size={22} c={C.hot} anchor="end" />

      {/* balloon */}
      <Fig x={4120} y={900} at={S(48)} kind="kid" s={0.62} armR={[70, -170]} />
      <T x={4120} y={950} at={S(48) + 8} text="TODDLER" size={18} anchor="middle" c={C.dim} />
      {g < X(48) - 14 && <D d={circD(4140, 520, 40)} at={S(48) + 6} len={10} c={C.dim} />}
      {g >= S(48) + 6 && g < X(48) - 14 && <path d="M4140 560 L4163 795" stroke={C.dim} strokeWidth={2} />}
      {g >= X(48) - 14 && (
        <g>
          <circle cx={bx} cy={by - 40} r={40} stroke={C.hot} strokeWidth={3} fill="none" />
          <path d={`M${bx} ${by} q-10 30 4 60 q12 30 -2 60`} stroke={C.hot} strokeWidth={2} fill="none" />
          <path d={`M4140 520 Q${4160 + 120 * balloon} ${520 - 300 * balloon} ${bx} ${by - 40}`} stroke={C.text} strokeWidth={2} strokeDasharray="4 8" fill="none" />
        </g>
      )}
      <Fig x={3800} y={900} at={S(48) + 4} kind="you" s={1.2} armL={[lerp(-58, -96, shrug), lerp(-88, -170, shrug)]} armR={[lerp(58, 96, shrug), lerp(-88, -170, shrug)]} look={1} />
      <T x={3800} y={960} at={Q(49)} text="LET GO" size={24} anchor="middle" c={C.dim} />
      <T x={4000} y={180} at={Q(50)} text="FAST ≠ HERO" size={60} anchor="middle" bold />
    </g>
  );
};

/* ======================= S06: the game (51–60) ======================= */
export const S06Game: React.FC = () => {
  const g = useG();
  const n = Math.min(128, Math.max(0, Math.floor((g - S(52) - 6) * 3)));
  const spread = W(g, X(53) - 10, X(53) + 6, 1, 7);
  const showTicks = g < S(54);
  const enemyX = W(g, S(55), E(55) + 10, 1150, 1290, (t) => t);
  const wins = Math.round(W(g, S(56) + 6, X(56), 0, 30, (t) => t));
  const shrug = ramp(g, S(60) - 4, 8);
  return (
    <g>
      <g
        transform={cam(g, [
          [S(51) - 6, 1, 960, 560],
          [S(52), 1.5, 1200, 460],
          [S(53), 1.75, 1200, 470],
          [S(54), 1.6, 1210, 480],
          [S(55), 1.9, 1220, 470],
          [S(56), 1.45, 1150, 520],
          [S(57), 1.6, 1200, 470],
          [S(58), 1.2, 2900, 520],
          [S(59), 1.35, 2960, 560],
          [S(60), 1.25, 2620, 620],
        ])}
      >
        <defs>
          <clipPath id="mon">
            <rect x={824} y={264} width={752} height={432} />
          </clipPath>
        </defs>
        {/* room */}
        <D d="M120 940 H2000" at={S(51)} len={20} />
        <D d="M600 800 H1800 M640 800 V940 M1760 800 V940" at={S(51) + 4} len={18} c={C.dim} />
        <D d={`${rectD(800, 240, 800, 480)} M1200 720 v80 M1110 800 h180`} at={S(51) + 8} len={22} />
        <D d={`${rectD(980, 760, 360, 26)} ${rectD(1420, 762, 40, 24)}`} at={X(51, 1) - 6} len={10} c={C.dim} />
        <T x={140} y={180} at={S(51) + 6} text="HOME · 18:40" size={40} c={C.hot} bold />
        <Fig x={420} y={940} at={S(51) + 4} kind="you" s={1.2} armR={[110, -110]} />

        {/* screen content */}
        <g clipPath="url(#mon)">
          {showTicks &&
            Array.from({ length: n }, (_, i) => {
              const x = 836 + i * 5.8 * spread;
              return <path key={i} d={`M${x} 330 V560`} stroke={i % 16 === 0 ? C.text : C.line} strokeWidth={i % 16 === 0 ? 3 : 1.5} />;
            })}
          {g >= S(54) && g < S(55) &&
            [0, 1, 2, 3].map((k) => {
              const x = 840 + (k % 2) * 372;
              const y = 280 + Math.floor(k / 2) * 208;
              const on = Math.floor((g - S(54)) / 6) % 4 === k;
              return (
                <g key={k}>
                  <rect x={x} y={y} width={356} height={196} fill="none" stroke={on ? C.hot : C.dim} strokeWidth={on ? 3 : 2} />
                  <g transform={`translate(${x + 80 + k * 60} ${y + 180}) scale(0.45)`}>
                    <path d="M-50 -40 L-38 -168 Q0 -192 38 -168 L50 -40 Z M-22 -40 L-28 0 M22 -40 L28 0" stroke={C.line} strokeWidth={5} fill="none" />
                    <circle cx={0} cy={-232} r={44} stroke={C.line} strokeWidth={5} fill="none" />
                  </g>
                </g>
              );
            })}
          {g >= S(55) && g < S(56) && (
            <g>
              <path d="M1120 280 V690 M1120 480 H1580" stroke={C.dim} strokeWidth={3} />
              <g transform={`translate(${enemyX} 680) scale(0.6)`}>
                <path d="M-50 -40 L-38 -168 Q0 -192 38 -168 L50 -40 Z M-22 -40 L-28 0 M22 -40 L28 0" stroke={C.line} strokeWidth={5} fill="none" />
                <circle cx={0} cy={-232} r={44} stroke={C.line} strokeWidth={5} fill="none" />
              </g>
              {[0, 1, 2].map((k) => (
                <path
                  key={k}
                  d={`M${enemyX - 90} ${560 + k * 34} q15 ${-12 + Math.sin(g / 8 + k) * 6} 30 0 t30 0 t30 0 t30 0 t30 0 t30 0`}
                  stroke={C.hot}
                  strokeWidth={2}
                  fill="none"
                  opacity={0.8}
                />
              ))}
              <circle cx={1450} cy={470} r={14} stroke={C.text} strokeWidth={2} fill="none" />
              <path d="M1426 470 h-14 M1474 470 h14 M1450 446 v-14 M1450 494 v14" stroke={C.text} strokeWidth={2} />
            </g>
          )}
        </g>
        <Beat from={Q(52)} to={S(54)}><T x={1200} y={680} at={Q(52)} text="128 UPDATES / S" size={30} anchor="middle" /></Beat>
        <Beat from={Q(53)} to={S(54)}><T x={1200} y={300} at={Q(53)} text="TO YOU: SLOW" size={30} anchor="middle" c={C.hot} /></Beat>
        <Beat from={Q(54)} to={S(55)}><T x={1200} y={740} at={Q(54)} text="SLIDESHOW" size={28} anchor="middle" c={C.hot} /></Beat>
        <Beat from={Q(55)} to={S(56)}><T x={1560} y={320} at={Q(55)} text="×0.1" size={34} anchor="end" c={C.hot} bold /></Beat>
        {g >= S(56) && (
          <g>
            <rect x={900} y={300} width={600} height={200} fill={C.bg} stroke={C.line} strokeWidth={2} />
            <text x={1200} y={370} textAnchor="middle" fontSize={26} fill={C.dim} letterSpacing={3}>
              ROUNDS WON IN A ROW
            </text>
            <text x={1200} y={460} textAnchor="middle" fontSize={72} fill={wins >= 30 ? C.hot : C.text} letterSpacing={4}>
              {wins}
            </text>
          </g>
        )}
        <Stamp x={1200} y={600} at={Q(57)} text="BANNED" size={70} />

        {/* report form */}
        <D d={rectD(2420, 260, 980, 520)} at={S(58) - 4} len={18} />
        <T x={2460} y={320} at={S(58)} text="ACCOUNT REPORT · AUTO" size={22} c={C.dim} />
        <D d="M2460 340 H3360" at={S(58) + 4} len={10} c={C.dim} w={2} />
        <T x={2460} y={430} at={Q(58)} text="REASON:" size={34} />
        <D d={rectD(2460, 470, 900, 80)} at={Q(58) + 4} len={10} c={C.dim} w={2} />
        <T x={2480} y={524} at={Q(59)} text="INHUMAN REACTION SPEED" size={36} c={C.hot} />
        <T x={2460} y={640} at={Q(59) + 14} text="STATUS: PERMANENT" size={22} c={C.dim} />
        <Fig x={2100} y={940} at={S(58)} kind="you" s={1.2} armL={[lerp(-58, -96, shrug), lerp(-88, -170, shrug)]} armR={[lerp(58, 96, shrug), lerp(-88, -170, shrug)]} />
        <Bubble x={2180} y={560} w={200} at={Q(60)} text="FAIR." size={26} tail={[2150, 680]} />
      </g>
    </g>
  );
};

/* ======================= S07: tennis (61–69) ======================= */
export const S07Tennis: React.FC = () => {
  const g = useG();
  const fast = ramp(g, X(63), 15, (t) => t);
  const slow = ramp(g, S(65), E(66) - S(65), (t) => t);
  return (
    <g>
      <g
        transform={cam(g, [
          [S(61) - 6, 1, 960, 540],
          [S(62), 1, 2900, 540],
          [S(63), 1.15, 2900, 540],
          [S(64), 1.3, 2300, 1660],
          [S(65), 1.3, 3500, 1660],
          [S(66), 1.6, 3600, 1600],
          [S(67), 1.2, 4900, 1640],
          [S(69), 1.2, 4900, 2760],
        ])}
      >
        {/* checklist */}
        <D d={rectD(560, 220, 800, 620)} at={S(61)} len={18} />
        <T x={600} y={290} at={S(61) + 6} text="CHEAT-PROOF SPORT" size={36} bold />
        {["NO SOFTWARE", "NO SERVER", "NO SETTINGS", "JUST YOU"].map((t, k) => (
          <g key={t}>
            <D d={rectD(600, 350 + k * 90, 44, 44)} at={S(61) + 10 + k * 6} len={8} c={C.dim} />
            <D d={`M610 ${372 + k * 90} l12 14 l24 -30`} at={X(61) + 6 + k * 8} len={6} />
            <T x={670} y={382 + k * 90} at={S(61) + 12 + k * 6} text={t} size={26} />
          </g>
        ))}
        <T x={960} y={800} at={Q(61)} text="NO CHEATING POSSIBLE" size={30} anchor="middle" c={C.hot} />

        {/* court (top view) */}
        <D d={`${rectD(2200, 220, 1400, 640)} M2900 200 V880`} at={S(62) - 4} len={20} />
        <D d={`M2200 300 H3600 M2200 780 H3600 M2500 300 V780 M3300 300 V780 M2500 540 H3300`} at={S(62) + 2} len={22} c={C.dim} w={2} />
        <T x={2900} y={170} at={Q(62)} text="TENNIS" size={44} anchor="middle" bold />
        <D d={circD(2160, 720, 18)} at={S(63)} len={8} />
        <T x={2160} y={780} at={S(63) + 4} text="SERVER" size={18} anchor="middle" c={C.dim} />
        <D d={circD(3640, 380, 18)} at={S(63) + 2} len={8} />
        <T x={3640} y={340} at={S(63) + 6} text="RECEIVER" size={18} anchor="middle" c={C.dim} />
        {g >= X(63) && <path d={`M2180 710 L${lerp(2180, 3420, fast)} ${lerp(710, 400, fast)}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
        {g >= X(63) && <circle cx={lerp(2180, 3420, fast)} cy={lerp(710, 400, fast)} r={10} stroke={C.hot} strokeWidth={3} fill="none" />}
        <T x={2900} y={950} at={Q(63)} text="SERVE CROSSES COURT ≈ 0.5 S" size={30} anchor="middle" />

        {/* normal player vs you */}
        <D d="M1800 1900 H4100" at={S(64) - 4} len={20} c={C.dim} />
        <Fig x={2100} y={1900} at={S(64)} kind="plain" s={1.1} armR={[110, -150]} />
        <T x={2100} y={1960} at={S(64) + 6} text="NORMAL PLAYER" size={20} anchor="middle" c={C.dim} />
        <path d={`M2700 1600 L2240 1700`} stroke={C.text} strokeWidth={2} strokeDasharray="4 6" opacity={g >= S(64) + 8 ? 1 : 0} />
        <T x={2100} y={1560} at={S(64) + 10} text="?" size={80} anchor="middle" c={C.hot} bold />
        <T x={2400} y={1840} at={Q(64)} text="GUESS" size={34} anchor="middle" />
        <Fig x={3300} y={1900} at={S(65)} kind="you" s={1.1} armR={[110, -150]} eyes={g >= Q(66, 2) ? "closed" : "dot"} />
        <T x={3300} y={1960} at={S(65) + 4} text="YOU" size={20} anchor="middle" />
        {g >= S(65) && (
          <g>
            <circle cx={lerp(4060, 3620, slow)} cy={lerp(1560, 1640, slow)} r={22} stroke={C.hot} strokeWidth={3} fill="none" />
            <g transform={`rotate(${(g - S(65)) * 1.2} ${lerp(4060, 3620, slow)} ${lerp(1560, 1640, slow)})`}>
              <path d={`M${lerp(4060, 3620, slow) - 22} ${lerp(1560, 1640, slow)} q22 -14 44 0`} stroke={C.hot} strokeWidth={2} fill="none" />
            </g>
          </g>
        )}
        <Readout x={3820} y={1720} at={Q(65)} label="SAME SERVE · YOU" value="5.0 S" w={360} hot />
        <D d={`M${3620} 1560 a60 60 0 1 1 -40 20`} at={Q(66)} len={10} c={C.text} w={2} />
        <T x={3640} y={1470} at={Q(66)} text="SPIN" size={22} />
        <D d={rectD(3900, 1520, 120, 80)} at={Q(66, 1)} len={8} c={C.hot} />
        <T x={3960} y={1500} at={Q(66, 1)} text="CORNER" size={20} anchor="middle" c={C.hot} />
        <T x={3360} y={1560} at={Q(66, 2)} text="z z" size={30} c={C.dim} />
        <T x={3300} y={2010} at={Q(66, 2) + 2} text="YAWN" size={20} anchor="middle" c={C.dim} />

        {/* scoreboard */}
        <D d={rectD(4500, 1360, 800, 420)} at={S(67) - 4} len={18} />
        <T x={4540} y={1430} at={S(67)} text="SET  1  2" size={26} c={C.dim} />
        <T x={4540} y={1540} at={S(67) + 4} text="YOU" size={40} />
        <T x={4540} y={1660} at={S(67) + 8} text="OPP" size={40} c={C.dim} />
        <T x={4730} y={1540} at={Q(67)} text="6" size={56} c={C.hot} bold />
        <T x={4730} y={1660} at={Q(67)} text="0" size={56} bold />
        <T x={4890} y={1540} at={Q(68)} text="6" size={56} c={C.hot} bold />
        <T x={4890} y={1660} at={Q(68)} text="0" size={56} bold />
        

        {/* club captain */}
        <Fig x={4500} y={3000} at={S(69)} kind="plain" s={1.2} armR={[90, -130]} />
        <D d={rectD(4580, 2700, 90, 120)} at={S(69) + 6} len={10} />
        <T x={4500} y={3060} at={S(69) + 10} text="CLUB CAPTAIN" size={20} anchor="middle" c={C.dim} />
        <D d={rectD(4800, 2480, 620, 460)} at={X(69)} len={16} />
        <T x={4840} y={2560} at={X(69) + 4} text="MEMBER FORM" size={26} c={C.dim} />
        <T x={4840} y={2680} at={Q(69)} text="NUMBER?" size={34} />
        <D d="M4840 2710 H5380" at={Q(69) + 4} len={8} c={C.dim} w={2} />
        <T x={4840} y={2830} at={Q(69, 1)} text="DOCTOR?" size={34} c={C.hot} />
        <D d="M4840 2860 H5380" at={Q(69, 1) + 4} len={8} c={C.dim} w={2} />
      </g>
      {g < S(67) && <Hud at={X(63)} label="SERVE · NORMAL" value={g < S(64) ? `${Math.min(0.5, (g - X(63)) / 30).toFixed(2)} S` : "0.50 S"} />}
    </g>
  );
};

/* ======================= S08: Coach Dana + cricket (70–74) ======================= */
export const S08Cricket: React.FC = () => {
  const g = useG();
  const ball = ramp(g, X(72), 14, (t) => t);
  const flips = Math.floor(W(g, X(70), X(70) + 20, 0, 4, (t) => t));
  const hits = Math.round(W(g, X(74), E(74), 1, 60, (t) => t));
  return (
    <g>
      <g
        transform={cam(g, [
          [S(70) - 6, 1, 960, 540],
          [Q(70), 1.2, 1200, 600],
          [S(71), 1, 2900, 600],
          [S(72), 1.15, 2900, 680],
          [S(73), 1.4, 2900, 1700],
          [S(74), 1.05, 3000, 640],
        ])}
      >
        {/* calendar */}
        <D d={rectD(420, 260, 420, 440)} at={S(70)} len={16} />
        <D d="M420 340 H840 M520 230 v60 M740 230 v60" at={S(70) + 4} len={12} />
        <T x={630} y={470} at={S(70) + 8} text={["APR", "MAY", "MAY", "MAY", "MAY"][flips]} size={64} anchor="middle" bold c={flips >= 1 ? C.hot : C.text} />
        <T x={630} y={600} at={X(70) + 16} text="+1 MONTH" size={28} anchor="middle" c={C.dim} />
        <Fig x={1400} y={920} at={S(70) + 20} kind="dana" s={1.3} armR={[80, -140]} />
        <D d={rectD(1490, 680, 80, 110)} at={S(70) + 30} len={10} />
        <Callout x={1430} y={560} tx={1560} ty={440} at={Q(70)} text="COACH DANA" size={26} />

        {/* bowling machine */}
        <D d="M1900 900 H3800" at={S(71)} len={20} c={C.dim} />
        <D d={`${rectD(2180, 700, 200, 200)} M2380 780 L2470 760 M2380 820 L2470 800`} at={X(71)} len={16} />
        <D d={`${circD(2280, 800, 50)} ${circD(2280, 800, 10)}`} at={X(71) + 6} len={10} c={C.dim} />
        <T x={2280} y={960} at={X(71) + 4} text="BOWLING MACHINE" size={20} anchor="middle" c={C.dim} />
        <Readout x={2150} y={360} at={Q(71)} label="BALL SPEED" value="150 KM/H" w={380} />
        <Fig x={3500} y={900} at={S(71) + 6} kind="you" s={1.2} armL={[-90, -130]} armR={[-60, -140]} />
        <D d={`M3400 ${900 - 170} L3330 ${900 - 40}`} at={S(71) + 12} len={8} w={6} />
        <T x={3500} y={960} at={S(71) + 12} text="YOU" size={20} anchor="middle" />
        {g >= X(72) && g < S(73) && (
          <g>
            <path d={`M2470 780 L${lerp(2470, 3360, ball)} ${lerp(780, 760, ball)}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />
            <circle cx={lerp(2470, 3360, ball)} cy={lerp(780, 760, ball)} r={14} stroke={C.hot} strokeWidth={3} fill="none" />
          </g>
        )}
        <T x={2900} y={1060} at={Q(72)} text="< 0.5 S TO REACH YOU" size={30} anchor="middle" c={C.hot} />
        {/* seam close-up */}
        <D d={circD(2900, 1700, 220)} at={S(73)} len={16} c={C.hot} />
        {g >= S(73) + 6 && (
          <g transform={`rotate(${(g - S(73)) * 2.2} 2900 1700)`}>
            <path d="M2700 1610 Q2900 1700 2700 1790 M3100 1610 Q2900 1700 3100 1790" stroke={C.hot} strokeWidth={3} fill="none" />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <path key={k} d={`M${2760 + k * 8} ${1640 + k * 14} l10 -6`} stroke={C.text} strokeWidth={2} />
            ))}
          </g>
        )}
        <Callout x={3060} y={1560} tx={3240} ty={1460} at={Q(73)} text="SEAM · SPINNING SLOWLY" size={24} />
        <D d="M2620 1440 a320 320 0 0 1 120 -80" at={X(73)} len={10} c={C.text} w={2} />
        {/* all hit */}
        {g >= S(74) &&
          [0, 1, 2, 3, 4].map((k) => {
            const t = ramp(g, S(74) + k * 8, 18, (x) => x);
            if (t <= 0) return null;
            return <path key={k} d={`M3360 760 Q${3200 - k * 80} ${300 + k * 40} ${lerp(3360, 2400 - k * 120, t)} ${lerp(760, 200 + k * 60, t)}`} stroke={C.text} strokeWidth={2} strokeDasharray="4 8" fill="none" />;
          })}
        <T x={3000} y={260} at={Q(74)} text="ALL HIT" size={56} anchor="middle" c={C.hot} bold />
      </g>
      {g >= X(74) && <Hud at={X(74)} label="BALLS HIT / BOWLED" value={`${hits}/${hits}`} />}
    </g>
  );
};

/* ======================= S09: fencing (75–78) ======================= */
export const S09Fencing: React.FC = () => {
  const g = useG();
  const lunge = ramp(g, X(76) - 4, 10, Easing.out(Easing.cubic));
  const dodge = ramp(g, X(76) - 10, 8, Easing.out(Easing.cubic));
  const oppX = 1300 - 300 * lunge;
  const youX = 760 - 330 * dodge;
  return (
    <g
      transform={cam(g, [
        [S(75) - 6, 1, 960, 600],
        [S(76), 1.3, 900, 680],
        [S(77), 1.1, 2500, 600],
        [S(78), 2.0, 2640, 580],
      ])}
    >
      <D d="M160 900 H1760 M160 880 v40 M1760 880 v40 M960 885 v30" at={S(75) - 4} len={20} />
      <T x={960} y={230} at={Q(75)} text="FENCING" size={48} anchor="middle" bold />
      <T x={180} y={980} at={S(75) + 6} text="PISTE · 14 M" size={20} c={C.dim} />
      {/* opponent */}
      <Fig x={oppX} y={900} at={S(75)} kind="plain" s={1.2} flip lean={-14 * lunge} armR={[lerp(80, 150, lunge), lerp(-150, -170, lunge)]} />
      {g >= S(75) + 6 && <path d={`M${oppX - lerp(96, 180, lunge) * 1.2} ${900 - lerp(150, 170, lunge) * 1.2} l${-160 - 60 * lunge} ${10 - 20 * lunge}`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />}
      <T x={oppX} y={960} at={S(75) + 10} text="OPPONENT" size={20} anchor="middle" c={C.dim} />
      {lunge > 0.05 && lunge < 1.2 && g < E(76) && <path d={`M${oppX + 140} 700 H${oppX + 300} M${oppX + 140} 760 H${oppX + 260}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
      {/* you + ghost */}
      {dodge > 0.05 && (
        <g opacity={0.55}>
          <g transform={`translate(760 900) scale(1.2)`}>
            <path d="M-50 -40 L-38 -168 Q0 -192 38 -168 L50 -40 Z" stroke={C.dim} strokeWidth={2.5} strokeDasharray="6 8" fill="none" />
            <circle cx={0} cy={-232} r={44} stroke={C.dim} strokeWidth={2.5} strokeDasharray="6 8" fill="none" />
          </g>
          <T x={760} y={560} at={X(76)} text="ALREADY GONE" size={22} anchor="middle" c={C.hot} />
        </g>
      )}
      <Fig x={youX} y={900} at={S(75) + 4} kind="you" s={1.2} armR={[100, -150]} />
      {g >= S(75) + 10 && <path d={`M${youX + 120} ${900 - 180} l170 -10`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />}
      {g >= X(76) - 10 && g < X(76) + 4 && <path d={`M${youX + 340} 760 H${youX + 160}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
      {/* Dana + clipboard */}
      <Fig x={2300} y={920} at={S(77)} kind="dana" s={1.3} armR={[90, -150]} />
      <D d={rectD(2520, 440, 240, 300)} at={X(77)} len={14} />
      <D d="M2600 430 h80 v24 h-80 Z" at={X(77) + 4} len={8} />
      <D d="M2550 520 H2730 M2550 560 H2700" at={X(77) + 8} len={10} c={C.dim} w={2} />
      <T x={2640} y={640} at={Q(78)} text="RIDICULOUS" size={28} anchor="middle" c={C.hot} bold />
      <D d="M2560 660 H2720" at={Q(78) + 10} len={8} c={C.hot} w={2} />
    </g>
  );
};

/* ======================= S10: sprint + false start (79–92) ======================= */
const BOARD = ["LANE 4 · 9.91", "LANE 5 · 9.97", "LANE 3 · 10.02", "LANE 6 · 10.05", "LANE 2 · 10.11", "LANE 7 · 10.14", "LANE 8 · 10.20"];
export const S10Sprint: React.FC = () => {
  const g = useG();
  const wall = W(g, S(80) + 4, X(80), 1900, 1240, Easing.in(Easing.quad));
  const pushed = ramp(g, X(80) - 2, 8);
  const laugh = Math.sin(g / 2.5);
  return (
    <g
      transform={cam(g, [
        [S(79) - 6, 1, 960, 560],
        [S(80), 1.15, 1100, 600],
        [S(81), 1, 2900, 560],
        [S(82), 1.3, 2600, 600],
        [S(83), 1.1, 2900, 1700],
        [S(84), 1, 1000, 1700],
        [S(85), 1.3, 760, 1780],
        [S(86), 1.25, 1000, 1880],
        [S(87), 1, 2900, 2860],
        [S(89), 1.3, 2900, 3040],
        [S(90), 1.05, 2900, 2880],
        [S(91), 1.4, 900, 2900],
        [S(92), 1.0, 960, 2760],
      ])}
    >
      {/* track */}
      <D d="M100 700 H1800 M100 780 H1800 M100 860 H1800 M100 940 H1800" at={S(79) - 4} len={22} c={C.dim} />
      <D d="M300 690 V950" at={S(79) + 4} len={10} />
      <T x={140} y={240} at={Q(79)} text="SPRINT · 100 M" size={44} c={C.hot} bold />
      <Fig x={420} y={860} at={S(79)} kind="you" s={1} lean={18 - 22 * pushed} />
      {g >= S(80) + 4 && (
        <g>
          <path d={rectD(wall, 300, 80, 640)} stroke={C.line} strokeWidth={3} fill={C.bg} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M${wall} ${340 + k * 100} l80 60`} stroke={C.dim} strokeWidth={2} />
          ))}
          {g < X(80) + 6 && <path d={`M${wall + 120} 500 H${wall + 280} M${wall + 120} 640 H${wall + 240}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
        </g>
      )}
      <T x={wall + 40} y={270} at={Q(80)} text="THE RULES" size={30} anchor="middle" c={C.hot} />

      {/* false start timeline: 0..0.3 s over 2200..3700 */}
      <D d="M2200 700 H3700 M2200 680 v40 M2700 680 v40 M3200 680 v40 M3700 680 v40" at={S(81)} len={22} />
      <T x={2200} y={770} at={S(81) + 6} text="0" size={22} anchor="middle" />
      <T x={2700} y={770} at={S(81) + 8} text="0.100" size={22} anchor="middle" c={C.hot} />
      <T x={3200} y={770} at={S(81) + 10} text="0.200" size={22} anchor="middle" />
      <T x={3700} y={770} at={S(81) + 12} text="0.300 S" size={22} anchor="middle" />
      <T x={2200} y={420} at={X(81)} text="BANG" size={30} anchor="middle" c={C.hot} bold />
      <D d="M2200 440 V680" at={X(81)} len={6} c={C.hot} w={2} dash="6 8" />
      <D d={rectD(2200, 520, 500, 160)} at={Q(81)} len={12} c={C.hot} />
      {g >= Q(81) + 8 &&
        Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${2220 + k * 40} 670 l30 -140`} stroke={C.hot} strokeWidth={1.5} opacity={0.6} />)}
      <T x={2450} y={500} at={Q(81)} text="< 0.100 S" size={30} anchor="middle" c={C.hot} />
      <T x={2450} y={615} at={Q(82)} text="FALSE START" size={34} anchor="middle" c={C.text} bold />
      {/* rule book */}
      <D d={`${rectD(2400, 1360, 1000, 680)} M2900 1360 V2040`} at={S(83) - 2} len={18} />
      <T x={2440} y={1440} at={S(83) + 4} text="RULE 16.6 (PARAPHRASED)" size={22} c={C.dim} />
      <D d="M2440 1500 H2860 M2440 1550 H2840 M2440 1600 H2860 M2940 1500 H3360 M2940 1550 H3300" at={S(83) + 8} len={14} c={C.dim} w={2} />
      <T x={2650} y={1740} at={Q(83)} text="'NO HUMAN CAN'" size={34} anchor="middle" />
      <T x={3150} y={1740} at={Q(83, 1)} text="= GUESSED" size={34} anchor="middle" c={C.hot} />

      {/* Bolt vs you */}
      <Fig x={340} y={1980} at={S(84)} kind="plain" s={1.15} armL={[-110, -180]} armR={[110, -180]} />
      <T x={340} y={2040} at={S(84) + 8} text="SPRINTER" size={20} anchor="middle" c={C.dim} />
      <T x={1000} y={1440} at={Q(84)} text="USAIN BOLT · BERLIN 2009" size={40} anchor="middle" />
      <Readout x={720} y={1520} at={Q(84, 1)} label="100 M WORLD RECORD" value="9.58" w={300} />
      <Readout x={1060} y={1520} at={Q(84, 2)} label="REACTION" value="0.146" w={300} />
      <D d="M780 2000 H1760 M780 1980 v40 M1080 1970 v60 M1680 1980 v40" at={X(84)} len={16} />
      <T x={780} y={2070} at={X(84) + 4} text="0" size={20} anchor="middle" />
      <T x={1080} y={2070} at={X(84) + 6} text="0.100" size={20} anchor="middle" c={C.hot} />
      <T x={1680} y={2070} at={X(84) + 8} text="0.300" size={20} anchor="middle" />
      <D d="M1218 1960 V2040" at={Q(84, 2)} len={6} w={5} />
      <T x={1218} y={1940} at={Q(84, 2) + 4} text="0.146" size={20} anchor="middle" />
      <Fig x={620} y={1980} at={S(85)} kind="you" s={1.15} />
      <T x={620} y={2040} at={Q(85)} text="YOU" size={20} anchor="middle" />
      <D d="M855 1960 V2040" at={Q(86)} len={6} c={C.hot} w={5} />
      <T x={855} y={1940} at={Q(86)} text="RT 0.025" size={22} anchor="middle" c={C.hot} />

      {/* results board */}
      <D d={rectD(2380, 2420, 1040, 880)} at={S(87)} len={20} />
      <T x={2900} y={2500} at={Q(87)} text="RESULTS · 100 M FINAL" size={34} anchor="middle" />
      <D d="M2420 2530 H3380" at={Q(87) + 6} len={10} c={C.dim} w={2} />
      {BOARD.map((b, k) => (
        <T key={b} x={2440} y={2590 + k * 74} at={X(88) - 10 + k * 3} text={`${k + 1}. ${b}`} size={30} />
      ))}
      <T x={2440} y={2590 + 7 * 74} at={Q(89)} text="—  YOU · DSQ" size={30} c={C.hot} bold />
      <Stamp x={2900} y={2900} at={Q(90)} text="DISQUALIFIED" size={64} rot={-10} />
      <T x={2900} y={3350} at={Q(90) + 8} text="REASON: TOO FAST" size={26} anchor="middle" c={C.dim} />

      {/* Dana laughs */}
      <Fig x={900} y={3100} at={S(91) - 4} kind="dana" s={1.3} mouth="open" eyes="closed" rot={laugh * 3} />
      {g >= S(91) + 4 &&
        [0, 1, 2].map((k) => (
          <path key={k} d={`M${1010 + k * 16} ${2740 - k * 40} l${30 + laugh * 6} -10`} stroke={C.text} strokeWidth={2} strokeLinecap="round" />
        ))}
      <T x={1090} y={2700} at={S(91) + 6} text="HA" size={34} c={C.dim} />
      <T x={680} y={2760} at={S(91) + 14} text="HA" size={28} c={C.dim} />
      <Bubble x={1120} y={2520} w={560} at={Q(92) - 40} text="WE NEED A SPORT THAT…" size={22} tail={[1010, 2660]} />
      <T x={960} y={2420} at={Q(92)} text="WANTS YOU EARLY" size={48} anchor="middle" c={C.hot} bold />
    </g>
  );
};

/* ======================= S11: racing (93–101) ======================= */
export const S11Racing: React.FC = () => {
  const g = useG();
  const on = Math.min(5, Math.max(0, Math.floor((g - S(94) - 10) / 10)));
  const out = g >= X(94);
  const wheel = Math.sin((g - S(97)) / 6) * 4;
  const mx = W(g, S(99), Q(99), 400, 1500);
  const smile = g < S(101) + 12;
  return (
    <g
      transform={cam(g, [
        [S(93) - 6, 1, 960, 520],
        [S(94), 1.15, 960, 520],
        [S(95), 1.25, 1000, 720],
        [S(96), 1, 2900, 600],
        [S(97), 1.2, 2900, 1700],
        [S(98), 1, 960, 1700],
        [S(99), 1, 960, 2860],
        [S(100), 1.1, 2900, 2840],
        [S(101), 2.2, 2900, 2560],
      ])}
    >
      {/* gantry */}
      <D d="M460 260 H1460 M500 260 V140 M1420 260 V140 M460 140 H1460" at={S(93) - 4} len={20} />
      {[0, 1, 2, 3, 4].map((k) => {
        const lit = !out && k < on;
        return (
          <g key={k}>
            <D d={rectD(560 + k * 170, 280, 120, 200)} at={S(93) + k * 4} len={10} c={C.dim} />
            {[0, 1].map((r) => (
              <circle key={r} cx={620 + k * 170} cy={330 + r * 100} r={34} fill="none" stroke={lit ? C.hot : C.dim} strokeWidth={lit ? 5 : 2} opacity={g >= S(93) + k * 4 + 6 ? 1 : 0} />
            ))}
          </g>
        );
      })}
      <T x={960} y={110} at={Q(93)} text="RACING" size={48} anchor="middle" bold />
      <T x={960} y={540} at={X(94)} text="LIGHTS OUT" size={30} anchor="middle" c={C.hot} />
      <D d="M460 760 H1460 M460 740 v40" at={X(94)} len={10} c={C.dim} />
      <T x={460} y={820} at={X(94) + 4} text="0" size={20} anchor="middle" />
      <T x={460} y={724} at={Q(94)} text="F1 DRIVER" size={20} c={C.dim} />
      <Bar x={460} y={760} w={1000} h={34} at={Q(94)} frac={1} len={10} />
      <T x={1480} y={786} at={Q(94) + 8} text="≈ 0.2 S" size={28} />
      <T x={460} y={870} at={Q(95)} text="YOU" size={20} c={C.hot} />
      <Bar x={460} y={884} w={1000} h={34} at={Q(95)} frac={0.1} len={4} hot />
      <T x={580} y={912} at={Q(95) + 2} text="0.02 S" size={28} c={C.hot} />

      {/* junior single-seater */}
      <D d="M1900 900 H3900" at={S(96)} len={18} c={C.dim} />
      <CarSide x={2900} y={900} at={S(96)} s={1.6} />
      <T x={2900} y={1000} at={Q(96)} text="JUNIOR SINGLE-SEATERS" size={30} anchor="middle" />
      {g >= X(96) && g < S(97) && <path d="M2560 780 H2380 M2560 840 H2420" stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}

      {/* wheel */}
      <g transform={`rotate(${g >= S(97) ? wheel : 0} 2900 1700)`}>
        <D d={`${circD(2900, 1700, 220)} ${circD(2900, 1700, 50)} M2680 1700 H2850 M2950 1700 H3120 M2900 1750 V1920`} at={S(97) - 4} len={18} />
        <D d="M2900 1480 v30" at={S(97)} len={6} c={C.hot} w={5} />
      </g>
      <D d="M2900 1440 a260 260 0 0 1 60 6" at={Q(97)} len={6} c={C.hot} w={2} />
      {g >= S(97) && (
        <text x={3200} y={1460} fontSize={26} fill={C.hot} letterSpacing={2}>
          {`STEER ${wheel >= 0 ? "+" : ""}${wheel.toFixed(1)}°`}
        </text>
      )}
      <T x={2900} y={2020} at={Q(97)} text="SMALL · EARLY" size={36} anchor="middle" c={C.hot} />

      {/* syrup */}
      <D d="M200 1500 H1720 M200 1900 H1720" at={S(98)} len={18} />
      <D d="M200 1700 H1720" at={S(98) + 2} len={18} c={C.dim} w={2} dash="24 18" />
      <CarTop x={W(g, S(98), E(98), 900, 1320, (t) => t)} y={1600} r={0} at={S(98)} s={1.4} c={C.hot} />
      {[
        [700, 1800],
        [520, 1600],
        [420, 1800],
      ].map(([x, y], k) => (
        <g key={k}>
          <CarTop x={x + W(g, S(98), E(98), 0, 40, (t) => t)} y={y} r={0} at={S(98) + 4 + k * 4} s={1.4} />
          {[0, 1].map((j) => (
            <path key={j} d={`M${x - 140} ${y - 30 + j * 60} q20 ${-8 + Math.sin(g / 7 + k + j) * 6} 40 0 t40 0 t40 0 t40 0 t40 0`} stroke={C.dim} strokeWidth={2} fill="none" />
          ))}
        </g>
      ))}
      <T x={960} y={1440} at={Q(98)} text="EVERYONE ELSE ×0.1" size={32} anchor="middle" c={C.hot} />

      {/* finish */}
      <D d="M200 2700 H1720 M200 3020 H1720" at={S(99) - 4} len={18} />
      {Array.from({ length: 8 }, (_, k) => (
        <D key={k} d={rectD(1500, 2700 + k * 40, 40, 40)} at={S(99) + k * 2} len={6} c={k % 2 ? C.dim : C.text} w={2} />
      ))}
      <CarTop x={mx} y={2800} r={0} at={S(99)} s={1.3} c={C.hot} />
      <CarTop x={W(g, S(99), Q(99), 200, 520)} y={2920} r={0} at={S(99) + 4} s={1.3} />
      <D d={`M560 2960 V3060 M1500 3040 V3080 M560 3070 H1500`} at={Q(99)} len={12} c={C.hot} w={2} />
      <Readout x={720} y={2470} at={Q(99)} label="WINNING GAP" value="+11.0 S" w={360} hot />

      {/* podium */}
      <D d={`${rectD(2740, 2900, 320, 200)} ${rectD(2420, 2960, 320, 140)} ${rectD(3060, 3000, 320, 100)}`} at={S(100) - 4} len={20} />
      <T x={2900} y={3030} at={S(100)} text="1" size={56} anchor="middle" c={C.hot} bold />
      <T x={2580} y={3060} at={S(100) + 3} text="2" size={44} anchor="middle" c={C.dim} />
      <T x={3220} y={3080} at={S(100) + 6} text="3" size={44} anchor="middle" c={C.dim} />
      <Fig x={2900} y={2900} at={S(100)} kind="you" s={1.2} mouth={smile ? "smile" : "flat"} armR={smile ? [80, -250] : [58, -88]} />
      <Fig x={2580} y={2960} at={S(100) + 6} kind="plain" s={1} c={C.dim} />
      <Fig x={3220} y={3000} at={S(100) + 8} kind="plain" s={1} c={C.dim} />
      <Trophy x={3010} y={2560} at={X(100)} s={0.5} c={C.line} />
    </g>
  );
};
