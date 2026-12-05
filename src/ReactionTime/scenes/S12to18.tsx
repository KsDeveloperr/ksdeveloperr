import React from "react";
import { Easing, interpolate } from "remotion";
import { Fig } from "../Figure";
import { Arrow, Beat, Big, Bubble, C, Callout, cam, circD, cl, Cross, D, E, io, lerp, Q, ramp, Readout, rectD, S, Stamp, T, useG, X } from "../lib";
import { CarTop, Hud, Phone, Trophy } from "../parts";

const W = (g: number, a: number, b: number, v0: number, v1: number, e: (t: number) => number = io) => interpolate(g, [a, b], [v0, v1], { ...cl, easing: e });
type P = { x: number; y: number; r: number };
// piecewise keyframes [frame, x, y, r]
const track = (g: number, keys: [number, number, number, number][], e: (t: number) => number = io): P => {
  if (g <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], r: keys[0][3] };
  for (let k = 0; k < keys.length - 1; k++) {
    const [a, x0, y0, r0] = keys[k];
    const [b, x1, y1, r1] = keys[k + 1];
    if (g <= b) {
      const t = e(Math.max(0, Math.min(1, (g - a) / (b - a))));
      return { x: lerp(x0, x1, t), y: lerp(y0, y1, t), r: lerp(r0, r1, t) };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l[1], y: l[2], r: l[3] };
};
const lin = (t: number) => t;

/* ======================= S12: the cost (102–114) ======================= */
export const S12Cost: React.FC = () => {
  const g = useG();
  const dim = ramp(g, S(102), 20);
  const hand = (g - S(103)) * 0.25;
  const note = W(g, Q(104, 1) - 4, E(104), 0, 1);
  const kettle = W(g, S(108), E(108) + 20, 0, 0.08, lin);
  const mayaSmile = g >= S(114);
  return (
    <g>
      <rect width={1920} height={1080} fill={C.bg} opacity={0.55 * dim} />
      <g
        transform={cam(g, [
          [S(102) - 6, 1, 960, 540],
          [S(103), 1.1, 2900, 540],
          [S(104), 1.05, 2900, 1700],
          [S(105), 1, 960, 1700],
          [S(106), 1.25, 1120, 1640],
          [S(107), 1.2, 960, 2860],
          [S(108), 1.1, 2900, 2860],
          [S(109), 1, 960, 3900],
          [S(110), 1.25, 1100, 3820],
          [S(111), 1, 2900, 3940],
          [S(112), 1.25, 2900, 3820],
          [S(113), 1.2, 2820, 3800],
          [S(114), 1.1, 2900, 3960],
        ])}
      >
        <T x={960} y={520} at={Q(102)} text="THE COST" size={64} anchor="middle" c={C.hot} bold />
        <T x={960} y={600} at={Q(102) + 12} text="OF BEING 10× FASTER" size={28} anchor="middle" c={C.dim} />
        {/* clock */}
        <D d={circD(2900, 540, 230)} at={S(103) - 4} len={16} />
        {Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * Math.PI * 2;
          return <D key={k} d={`M${2900 + 200 * Math.sin(a)} ${540 - 200 * Math.cos(a)} L${2900 + 218 * Math.sin(a)} ${540 - 218 * Math.cos(a)}`} at={S(103) + k} len={4} c={C.dim} />;
        })}
        {g >= S(103) && (
          <g>
            <path d={`M2900 540 L${2900 + 180 * Math.sin((hand * Math.PI) / 180)} ${540 - 180 * Math.cos((hand * Math.PI) / 180)}`} stroke={C.hot} strokeWidth={4} strokeLinecap="round" />
            <path d="M2900 540 L2900 420" stroke={C.line} strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
        <T x={2900} y={850} at={Q(103)} text="EVERYTHING ×0.1" size={40} anchor="middle" c={C.hot} />
        {/* voice note */}
        <D d={`M2440 1700 q0 -60 60 -60 h${800} q60 0 60 60 q0 60 -60 60 h-800 q-60 0 -60 -60 Z`} at={S(104)} len={16} />
        <D d="M2490 1670 v60 l50 -30 Z" at={S(104) + 6} len={8} />
        {g >= S(104) + 8 &&
          Array.from({ length: 30 }, (_, k) => {
            const x = 2580 + k * (24 + note * 18);
            const h = 12 + 30 * Math.abs(Math.sin(k * 1.7));
            return x < 3330 ? <path key={k} d={`M${x} ${1700 - h} V${1700 + h}`} stroke={C.line} strokeWidth={3} strokeLinecap="round" /> : null;
          })}
        <T x={2440} y={1600} at={Q(104)} text="VOICE NOTE · 0:30" size={28} />
        <T x={3360} y={1840} at={Q(104, 1)} text="FEELS LIKE 5:00" size={34} anchor="end" c={C.hot} />
        {/* friends' joke */}
        <Fig x={500} y={1980} at={S(105)} kind="plain" s={1.1} c={C.dim} mouth="open" />
        <Fig x={760} y={1980} at={S(105) + 4} kind="plain" s={1.1} c={C.dim} />
        <Fig x={1360} y={1980} at={S(105) + 8} kind="you" s={1.1} mouth={g >= Q(105) ? "smile" : "flat"} />
        <Bubble x={220} y={1440} w={700} at={S(105) + 10} text="SO THIS GUY WALKS INTO—" size={24} tail={[500, 1640]} />
        <D d="M300 2100 H1500" at={S(105) + 14} len={14} c={C.dim} w={2} />
        <T x={300} y={2140} at={S(105) + 18} text="SETUP" size={20} c={C.dim} />
        <T x={1500} y={2140} at={S(105) + 20} text="PUNCHLINE" size={20} c={C.dim} anchor="end" />
        <D d="M560 2080 V2120" at={Q(105)} len={4} c={C.hot} w={5} />
        <T x={560} y={2060} at={Q(105)} text="YOU: HA" size={22} c={C.hot} anchor="middle" />
        <Bubble x={1000} y={1560} w={620} at={Q(106)} text="—AND ORDERS A FLAT WHITE." size={22} tail={[1330, 1700]} hot />
        {/* phone */}
        <Phone x={960} y={2860} at={S(107) - 4} />
        <T x={960} y={2740} at={S(107) + 4} text="RECENT CALLS" size={22} anchor="middle" c={C.dim} />
        <D d="M860 2780 H1060" at={S(107) + 6} len={8} c={C.dim} w={2} />
        <T x={960} y={2890} at={Q(107)} text="0 CALLS" size={40} anchor="middle" c={C.hot} bold />
        {/* kettle */}
        <D d="M2700 3000 L2740 2760 H3060 L3100 3000 Z M3060 2800 q80 0 80 80 q0 60 -60 80 M2700 2780 l-60 -50 M2840 2760 v-30 h120 v30" at={S(108) - 4} len={20} />
        <D d={rectD(2640, 3060, 520, 34)} at={S(108) + 4} len={10} c={C.dim} />
        {g >= S(108) + 4 && <rect x={2644} y={3064} width={512 * kettle} height={26} fill="none" stroke={C.hot} strokeWidth={3} />}
        <T x={2900} y={3150} at={Q(108)} text="WAITING…" size={30} anchor="middle" />
        <D d="M3300 2660 v120 M3248 2690 l104 60 M3248 2750 l104 -60 M3290 2670 l10 10 l10 -10 M3290 2770 l10 -10 l10 10" at={X(108)} len={10} c={C.text} w={2} />
        <T x={3300} y={2620} at={X(108) + 4} text="WINTER" size={20} anchor="middle" c={C.dim} />
        {/* night: heartbeat */}
        <D d={circD(1640, 3560, 50)} at={S(109)} len={10} c={C.dim} />
        <D d={`${rectD(400, 4000, 700, 40)} M400 4040 v40 M1100 4040 v40`} at={S(109)} len={16} c={C.dim} />
        <Fig x={1060} y={3990} at={S(109) + 4} kind="you" s={1} rot={-90} />
        <D
          d="M260 3720 H420 l14 -60 l14 100 l14 -40 H700 l14 -60 l14 100 l14 -40 H1000 l14 -60 l14 100 l14 -40 H1400 l14 -60 l14 100 l14 -40 H1700"
          at={S(109) + 10}
          len={E(110) - S(109) - 10}
          c={C.hot}
          w={2.5}
        />
        <T x={260} y={3640} at={Q(109)} text="♥ BPM 62" size={24} c={C.hot} />
        <Callout x={1100} y={3740} tx={1240} ty={3620} at={Q(110)} text="INTERVAL ↑" size={24} />
        {/* Maya */}
        <Fig x={2640} y={4200} at={S(111) + 10} kind="maya" s={1.2} c={C.hot} mouth={mayaSmile ? "smile" : "flat"} />
        <T x={2640} y={4260} at={Q(111)} text="MAYA" size={26} anchor="middle" c={C.hot} />
        <Fig x={3160} y={4200} at={S(111) + 16} kind="you" s={1.2} mouth={mayaSmile ? "smile" : "flat"} />
        <Beat from={S(112)} to={S(113)}>
          {g >= S(112) && (
            <path
              d={Array.from({ length: 80 }, (_, k) => {
                const x = 2400 + k * 12;
                const f = lerp(0.9, 0.25, ramp(g, S(112), E(112) - S(112)));
                return `${k ? "L" : "M"}${x} ${3700 + 30 * Math.sin(k * f) * Math.sin((k / 80) * Math.PI)}`;
              }).join(" ")}
              stroke={C.hot}
              strokeWidth={2.5}
              fill="none"
            />
          )}
          <T x={2900} y={3620} at={Q(112)} text="SLOW · ON PURPOSE" size={26} anchor="middle" />
        </Beat>
        <Bubble x={2380} y={3560} w={620} at={Q(113) - 20} text="SO YOU CAN ENJOY IT" size={26} tail={[2620, 3880]} hot />
        <T x={2900} y={4330} at={X(114)} text="YOU DO." size={30} anchor="middle" />
      </g>
    </g>
  );
};

/* ======================= S13 + S14: the final and the choice (115–146) ======================= */
const leader = (g: number) =>
  track(g, [
    [S(117), 420, 600, 0],
    [8220, 1350, 600, 0],
    [X(118), 1530, 640, 25],
    [X(118) + 10, 1580, 620, 100],
    [Q(120), 1700, 540, 140],
    [X(121), 1790, 470, 170],
    [X(121, 1), 1780, 480, 200],
    [8640, 1700, 700, 560],
    [9600, 1650, 820, 610],
    [9652, 1610, 850, 620],
    [9760, 1430, 930, 650],
  ]);
const marshal = (g: number) =>
  track(g, [
    [S(122), 1160, 1220, 0],
    [S(122) + 90, 1290, 1010, 0],
    [9652, 1300, 1000, 0],
  ]);
const you = (g: number) =>
  track(g, [
    [S(117), 240, 600, 0],
    [8220, 1170, 600, 0],
    [S(120), 1360, 600, 8],
    [S(137), 1420, 612, 10],
    [S(141), 1470, 660, 40],
    [9652, 1500, 810, 70],
    [9760, 1420, 800, 140],
    [X(145), 1150, 790, 175],
  ]);

const TrackWorld: React.FC = () => {
  const g = useG();
  const L = leader(g);
  const M = marshal(g);
  const Y = you(g);
  const leadHot = g >= S(118);
  return (
    <g
      transform={cam(g, [
        [S(115) - 6, 1, 960, -700],
        [S(116), 1.2, 960, -640],
        [S(117), 1.05, 900, 620],
        [S(118), 1.3, 1420, 600],
        [S(119), 1.6, 1600, 580],
        [S(120), 2.1, 1640, 560],
        [S(121), 1.35, 1620, 660],
        [S(122), 1.3, 1440, 840],
        [S(123), 1.55, 1520, 760],
        [S(124), 1.75, 1520, 760],
        [S(125), 1.4, 1480, 760],
        [S(126), 1.2, 1400, 780],
        [S(127), 1.5, 1480, 760],
        [S(128), 1.7, 1420, 860],
        [S(129), 1.2, 1460, 780],
        [S(130), 1.35, 1480, 760],
        [S(132), 1.6, 1480, 740],
        [S(133), 1.3, 1450, 780],
        [S(135), 1.5, 1450, 700],
        [S(136), 1.25, 1460, 780],
        [S(137), 1.8, 1430, 640],
        [S(139), 2.0, 1440, 640],
        [S(141), 1.7, 1500, 720],
        [S(142), 2.0, 1500, 780],
        [S(144), 1.9, 1380, 920],
        [S(145), 1.4, 1380, 860],
        [S(146), 1.1, 1300, 760],
      ])}
    >
      {/* title zone */}
      <T x={960} y={-720} at={Q(115)} text="CHAMPIONSHIP FINAL" size={64} anchor="middle" bold />
      <D d="M560 -680 H1360" at={Q(115) + 10} len={14} c={C.hot} />
      <D d={rectD(800, -620, 320, 140)} at={S(116) - 4} len={12} />
      <T x={960} y={-536} at={Q(116)} text="LAST LAP" size={44} anchor="middle" c={C.hot} bold />
      {/* track */}
      <D d="M0 450 H1450 Q1800 450 1800 800 V1500" at={S(117) - 6} len={24} />
      <D d="M0 750 H1350 Q1500 750 1500 900 V1500" at={S(117) - 4} len={24} />
      <D d="M0 360 H1480 Q1900 360 1900 800 V1500" at={S(117)} len={24} c={C.dim} w={6} />
      <D d="M0 600 H1400 Q1650 600 1650 850 V1500" at={S(117) + 4} len={24} c={C.grid} w={2} dash="24 24" />
      {g >= S(117) + 10 &&
        Array.from({ length: 40 }, (_, k) => {
          const x = 1080 + (k % 8) * 50 + (Math.floor(k / 8) % 2) * 25;
          const y = 800 + Math.floor(k / 8) * 70;
          return x < 1480 - (y < 900 ? 120 : 0) ? <circle key={k} cx={x} cy={y} r={3} fill="none" stroke={C.dim} strokeWidth={1.5} /> : null;
        })}
      <T x={1120} y={1260} at={S(117) + 14} text="GRAVEL" size={18} c={C.dim} />
      <D d={rectD(1110, 1250, 100, 70)} at={S(117) + 16} len={8} c={C.dim} />
      <T x={1160} y={1350} at={S(117) + 18} text="POST" size={16} anchor="middle" c={C.dim} />
      {/* cars */}
      <CarTop x={L.x} y={L.y} r={L.r} at={S(117)} s={1.5} c={leadHot ? C.hot : C.line} />
      <CarTop x={Y.x} y={Y.y} r={Y.r} at={S(117) + 4} s={1.5} />
      <T x={L.x} y={L.y - 50} at={S(117) + 8} text={g < S(118) ? "P1" : ""} size={20} anchor="middle" c={C.dim} />
      <T x={Y.x - 40} y={Y.y - 50} at={Q(117)} text={g < S(119) ? "P2 · YOU" : ""} size={20} anchor="middle" />
      {g >= S(117) + 8 && g < X(118) && <path d={`M${Y.x - 80} ${Y.y} H${Y.x - 220} M${L.x - 80} ${L.y} H${L.x - 200}`} stroke={C.text} strokeWidth={2} strokeDasharray="6 10" />}
      {/* sideways arc */}
      <Beat from={X(118) - 2} to={S(121)}>
        <path d={`M${L.x + 70} ${L.y} A70 70 0 0 1 ${L.x} ${L.y + 70}`} stroke={C.hot} strokeWidth={2} fill="none" />
        <text x={L.x + 70} y={L.y + 80} fontSize={22} fill={C.hot} letterSpacing={2}>
          {Math.round(((L.r % 360) + 360) % 360)}°
        </text>
        <T x={L.x} y={L.y - 70} at={Q(118)} text="SIDEWAYS" size={22} anchor="middle" c={C.hot} />
      </Beat>
      {/* barrier impact */}
      <Beat from={X(121)} to={S(122)}>
        <path d="M1830 440 l40 -30 M1840 480 l50 0 M1830 520 l40 30" stroke={C.text} strokeWidth={2} />
        {g >= X(121, 1) && <path d={`M1780 480 Q1760 620 ${L.x} ${L.y}`} stroke={C.text} strokeWidth={2} strokeDasharray="4 8" fill="none" />}
      </Beat>
      {/* marshal */}
      {g >= S(122) && <Fig x={M.x} y={M.y} at={S(122)} kind="marshal" s={0.42} armL={[-70, -150]} armR={[70, -150]} />}
      <Callout x={M.x - 20} y={M.y - 60} tx={M.x - 130} ty={M.y + 60} at={Q(122)} text="MARSHAL" size={20} />
      <T x={M.x + 40} y={M.y - 140} at={Q(121)} text="!" size={44} c={C.hot} bold />
      {g >= S(122) + 6 && g < 9652 && <path d={`M${L.x} ${L.y} L${M.x} ${M.y - 60}`} stroke={C.hot} strokeWidth={2} strokeDasharray="6 8" opacity={0.7} />}
      {/* gap corridor */}
      <Beat from={X(125)} to={Q(141) + 8}>
        <path d="M1380 610 Q1600 640 1610 780 L1620 1100" stroke={C.hot} strokeWidth={3} strokeDasharray="12 10" fill="none" opacity={g >= Q(141) ? 1 - ramp(g, Q(141), 8) : 1} />
        <path d="M1330 690 Q1520 700 1530 820 L1540 1100" stroke={C.hot} strokeWidth={1.5} strokeDasharray="4 10" fill="none" />
        <T x={1640} y={1000} at={Q(125)} text="GAP" size={24} c={C.hot} />
      </Beat>
      {/* turn in */}
      <Beat from={Q(127)} to={S(130)}>
        <Arrow x1={Y.x + 30} y1={Y.y + 10} x2={1480} y2={850} at={Q(127)} c={C.text} dash />
        <T x={1560} y={880} at={Q(128)} text="SHIELD" size={20} c={C.text} />
      </Beat>
      {/* late big move, crossed */}
      <Beat from={S(135)} to={S(136)}>
        <Arrow x1={1440} y1={560} x2={1600} y2={800} at={S(135) + 4} c={C.dim} w={6} />
        <Cross x={1520} y={680} r={36} at={Q(135)} />
      </Beat>
      {/* contact */}
      <Beat from={X(142)} to={S(145)}>
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M${(L.x + Y.x) / 2} ${(L.y + Y.y) / 2} l${Math.cos(k * 1.3) * 50} ${Math.sin(k * 1.3) * 50}`} stroke={C.text} strokeWidth={2} strokeLinecap="round" />
        ))}
      </Beat>
      <Beat from={Q(144)} to={E(146) + 10}>
        <path d={`M${M.x + 10} ${M.y + 4} L${L.x - 60} ${L.y + 40}`} stroke={C.hot} strokeWidth={2} />
        <path d={`M${M.x + 10} ${M.y - 10} v28 M${L.x - 60} ${L.y + 26} v28`} stroke={C.hot} strokeWidth={2} />
        <T x={M.x + 60} y={M.y + 70} at={Q(144)} text="1 M" size={26} c={C.hot} bold />
      </Beat>
      {g >= X(145) - 10 && g < X(145) + 20 && <path d={`M${Y.x + 60} ${Y.y - 30} l40 -20 M${Y.x + 70} ${Y.y} l50 0`} stroke={C.text} strokeWidth={2} strokeDasharray="4 6" />}
    </g>
  );
};

const Panel: React.FC<{ from: number; to: number; children: React.ReactNode; y?: number; w?: number }> = ({ from, to, children, y = 930, w = 640 }) => (
  <Beat from={from} to={to}>
    <rect x={960 - w / 2} y={y} width={w} height={84} fill={C.bg} stroke={C.line} strokeWidth={2} />
    {children}
  </Beat>
);

const FinalOverlay: React.FC = () => {
  const g = useG();
  const slow = g >= Q(120) && g < 9652;
  const cd = Math.max(0, 5 - (5 * (g - Q(124))) / (9652 - Q(124)));
  const steer = W(g, Q(139), Q(139) + 12, 0, 3);
  const brake = W(g, Q(140), Q(140) + 10, 0, 0.18);
  return (
    <g>
      {/* timers */}
      {g >= Q(123) && g < Q(124) && <Hud at={Q(123)} label="TIME TO IMPACT" value="0.5 S" />}
      {g >= Q(124) && g < E(144) && <Hud at={Q(124)} label="TIME TO IMPACT · YOU" value={`${cd.toFixed(2)} S`} hot />}
      {slow && g < Q(123) && <Hud at={Q(120)} label="PERCEIVED SPEED" value="×0.1" hot />}
      {/* sentence labels */}
      <Panel from={Q(119)} to={S(120)}>
        <T x={960} y={984} at={Q(119)} text="TO HIM: INSTANT" size={30} anchor="middle" />
      </Panel>
      <Panel from={Q(120) - 20} to={S(121)}>
        <T x={960} y={984} at={Q(120) - 20} text="TO YOU: LIKE WEATHER" size={30} anchor="middle" c={C.hot} />
      </Panel>
      {/* the two options */}
      <Beat from={S(126)} to={S(130)}>
        <rect x={60} y={180} width={360} height={360} fill={C.bg} stroke={g >= Q(129) ? C.dim : C.hot} strokeWidth={2} />
        <Trophy x={240} y={430} at={S(126)} s={1.1} />
        <T x={240} y={510} at={Q(126)} text="CHAMPION" size={28} anchor="middle" c={C.hot} />
        <Cross x={240} y={360} r={110} at={Q(129)} />
      </Beat>
      <Panel from={Q(127)} to={S(128)}>
        <T x={960} y={984} at={Q(127)} text="OR: TURN IN" size={30} anchor="middle" />
      </Panel>
      <Panel from={Q(128)} to={S(129)}>
        <T x={960} y={984} at={Q(128)} text="BETWEEN HIS CAR AND THE MARSHAL" size={26} anchor="middle" />
      </Panel>
      <Panel from={Q(129)} to={S(130)}>
        <T x={960} y={984} at={Q(129)} text="LOSE EVERYTHING" size={34} anchor="middle" c={C.hot} bold />
      </Panel>
      {/* silence */}
      <Beat from={S(130)} to={S(133)}>
        <rect x={60} y={180} width={360} height={360} fill={C.bg} stroke={C.line} strokeWidth={2} />
        <D d={`M150 300 v-70 l90 -20 v70 ${circD(135, 300, 15)} ${circD(225, 280, 15)}`} at={S(130)} len={12} />
        <T x={240} y={360} at={Q(130)} text="NO MUSIC" size={24} anchor="middle" />
        <Cross x={190} y={265} r={50} at={Q(130) + 6} />
        <D d={`${circD(170, 430, 18)} ${circD(240, 420, 18)} ${circD(310, 430, 18)} M140 480 q30 -30 60 0 M210 470 q30 -30 60 0 M280 480 q30 -30 60 0`} at={S(131)} len={12} />
        <T x={240} y={520} at={Q(131)} text="NO CROWD" size={24} anchor="middle" />
        <Cross x={240} y={450} r={50} at={Q(131) + 6} />
      </Beat>
      <Panel from={Q(132)} to={S(133)}>
        <T x={960} y={984} at={Q(132)} text="JUST YOU · 5 SLOW SECONDS" size={28} anchor="middle" />
      </Panel>
      <Panel from={Q(133)} to={S(134)}>
        <T x={960} y={984} at={Q(133)} text="YOUR LIMIT" size={34} anchor="middle" c={C.hot} bold />
      </Panel>
      <Panel from={Q(134)} to={S(135)}>
        <T x={960} y={984} at={Q(134)} text="HANDS ×1" size={34} anchor="middle" />
      </Panel>
      <Panel from={Q(135)} to={S(136)}>
        <T x={960} y={984} at={Q(135)} text="BIG + LATE ✗" size={34} anchor="middle" />
      </Panel>
      {/* +0.1 s timeline */}
      <Beat from={S(136)} to={S(137)}>
        <rect x={420} y={880} width={1080} height={150} fill={C.bg} stroke={C.line} strokeWidth={2} />
        <D d="M480 960 H1440" at={S(136)} len={12} c={C.dim} />
        <D d="M640 930 V990" at={Q(136) - 6} len={4} c={C.hot} w={5} />
        <T x={640} y={915} at={Q(136) - 4} text="YOU SEE IT" size={18} anchor="middle" c={C.hot} />
        <D d="M1040 930 V990" at={S(136) + 10} len={4} c={C.dim} w={4} />
        <T x={1040} y={915} at={S(136) + 12} text="EVERYONE ELSE" size={18} anchor="middle" c={C.dim} />
        <T x={840} y={1015} at={Q(136)} text="+0.1 S HEAD START" size={24} anchor="middle" />
      </Beat>
      {/* small / early / steer / brake */}
      <Beat from={S(137)} to={S(141)}>
        <rect x={60} y={180} width={360} height={360} fill={C.bg} stroke={C.line} strokeWidth={2} />
        <T x={90} y={240} at={Q(137)} text="SMALL" size={30} c={g < S(138) ? C.hot : C.text} />
        <T x={90} y={300} at={Q(138)} text="EARLY" size={30} c={g >= S(138) && g < S(139) ? C.hot : C.text} />
        <T x={90} y={380} at={Q(139)} text="STEER" size={22} c={C.dim} />
        {g >= Q(139) && (
          <text x={240} y={380} fontSize={26} fill={C.hot} letterSpacing={2}>
            +{steer.toFixed(1)}°
          </text>
        )}
        <T x={90} y={460} at={Q(140)} text="BRAKE" size={22} c={C.dim} />
        {g >= Q(140) && (
          <g>
            <rect x={240} y={440} width={150} height={26} fill="none" stroke={C.dim} strokeWidth={2} />
            <rect x={244} y={444} width={142 * brake} height={18} fill="none" stroke={C.hot} strokeWidth={3} />
          </g>
        )}
      </Beat>
      <Panel from={Q(141)} to={S(142)}>
        <T x={960} y={984} at={Q(141)} text="THE GAP: NOT TAKEN" size={30} anchor="middle" />
      </Panel>
      <Panel from={Q(143)} to={S(144)}>
        <T x={960} y={984} at={Q(143)} text="METAL ON METAL" size={34} anchor="middle" c={C.hot} bold />
      </Panel>
      {/* position board */}
      <Beat from={Q(146)} to={E(146) + 40}>
        <rect x={1460} y={50} width={410} height={140} fill={C.bg} stroke={C.hot} strokeWidth={2} />
        <T x={1480} y={90} at={Q(146)} text="FINAL POSITION" size={20} c={C.dim} />
        <T x={1480} y={160} at={Q(146)} text="P LAST" size={56} c={C.hot} bold />
      </Beat>
    </g>
  );
};

export const S13Final: React.FC = () => (
  <g>
    <TrackWorld />
    <FinalOverlay />
  </g>
);

/* ======================= S15: aftermath + café callback (147–160) ======================= */
export const S15After: React.FC = () => {
  const g = useG();
  const views = Math.round(W(g, S(147) + 10, Q(147), 0, 3000000, Easing.in(Easing.cubic)));
  // café callback: glass
  const tip = W(g, X(152), X(152) + 12, 0, 1, Easing.out(Easing.back(2)));
  const slide = W(g, X(152) + 8, X(153), 0, 1);
  const wob = g >= X(153) && g < Q(155) - 18 ? Math.sin((g - X(153)) / 3) * 12 : 0;
  const fall = W(g, Q(155) - 18, Q(155), 0, 1, Easing.in(Easing.quad));
  const caught = g >= Q(155);
  const gx = lerp(3300, 3480, slide) + 30 * fall;
  const gy = 640 + 120 * fall - (caught ? 0 : 0);
  const gr = tip * 14 + slide * 20 + wob + 50 * fall - (caught ? ramp(g, Q(155), 10) * 84 : 0);
  const cupT = W(g, S(151) + 4, X(151), 0, 1);
  const grin = g >= S(157);
  return (
    <g
      transform={cam(g, [
        [S(147) - 6, 1, 960, 560],
        [S(148), 1.25, 960, 560],
        [S(149), 1, 960, 400],
        [S(150), 1, 2900, 600],
        [S(151), 1.3, 2800, 600],
        [S(152), 1.5, 3300, 600],
        [S(154), 1.4, 2300, 640],
        [S(155), 1.6, 3420, 640],
        [S(157), 1.8, 3280, 560],
        [S(158), 1.4, 3100, 540],
        [S(159), 1, 960, 1700],
        [S(160), 1.1, 960, 1760],
      ])}
    >
      {/* phone with the clip */}
      <Phone x={960} y={580} at={S(147) - 4} w={440} h={700} />
      <D d={rectD(770, 300, 380, 220)} at={S(147) + 4} len={12} c={C.dim} />
      <CarTop x={900} y={420} r={40} at={S(147) + 8} s={0.8} />
      <CarTop x={1010} y={400} r={170} at={S(147) + 10} s={0.8} c={C.hot} />
      <D d="M940 380 l20 30 M1010 380 l-10 40" at={S(147) + 12} len={6} c={C.text} w={2} />
      {g >= S(147) + 10 && (
        <text x={960} y={590} textAnchor="middle" fontSize={40} fill={views >= 3000000 ? C.hot : C.text} letterSpacing={2}>
          {views.toLocaleString("en-US")}
        </text>
      )}
      <T x={960} y={630} at={Q(147)} text="VIEWS" size={22} anchor="middle" c={C.dim} />
      <T x={800} y={720} at={S(148)} text="THE WINNER" size={26} />
      <Cross x={890} y={712} r={24} at={Q(148)} />
      <T x={800} y={780} at={S(149) + 10} text="THE CRASH" size={26} c={C.hot} />
      <T x={960} y={150} at={Q(149)} text="THE DRIVER WHO TURNED THE WRONG WAY" size={40} anchor="middle" bold />
      <D d="M240 180 H1680" at={X(149)} len={14} c={C.hot} />

      {/* café again */}
      <T x={2400} y={220} at={Q(150)} text="NEXT MORNING · 08:14" size={34} c={C.hot} bold />
      <D d="M2400 300 h1000 M2440 300 v-70 h56 v70 M2540 300 v-70 h56 v70 M3260 300 v-70 h56 v70" at={S(150)} len={18} c={C.dim} />
      <Fig x={3260} y={800} at={S(150) + 6} kind="maya" s={1.2} armR={g >= X(152) - 4 && g < X(152) + 10 ? [110, -120] : caught ? [lerp(60, 200, ramp(g, Q(155) - 8, 8)), lerp(-90, -60, ramp(g, Q(155) - 8, 8))] : [58, -88]} armL={[lerp(-58, -150, cupT * (1 - ramp(g, X(151) + 4, 10))), -100]} mouth={grin ? "smile" : "flat"} />
      <path d={rectD(2300, 640, 1260, 420)} fill={C.bg} />
      <D d={`${rectD(2300, 640, 1260, 50)} M2320 690 V1060 M3540 690 V1060`} at={S(150)} len={20} />
      <Fig x={2060} y={940} at={S(150) + 4} kind="you" s={1.2} />
      {g >= Q(155) - 8 && <path d={`M3303 606 L${lerp(3330, 3500, ramp(g, Q(155) - 8, 8))} ${lerp(640, 700, ramp(g, Q(155) - 8, 8))}`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />}
      {/* cup */}
      <D d={`M${lerp(3100, 2390, cupT)} 640 l12 -48 h62 l12 48`} at={S(151)} len={10} />
      {/* glass */}
      {g >= S(152) - 4 && (
        <g transform={`translate(${gx} ${gy}) rotate(${gr})`}>
          <path d="M-22 -78 L22 -78 L17 0 L-17 0 Z M-19 -50 L19 -50" stroke={caught ? C.hot : C.line} strokeWidth={3} fill="none" strokeLinejoin="round" />
        </g>
      )}
      {g >= X(152) && g < X(152) + 14 && <path d="M3360 560 q40 -20 70 10" stroke={C.text} strokeWidth={2} strokeDasharray="4 6" fill="none" />}
      {g >= X(153) && g < Q(155) && <path d={`M3480 600 q60 20 ${gx - 3480} ${gy - 600}`} stroke={C.text} strokeWidth={2} strokeDasharray="4 8" fill="none" />}
      <T x={2060} y={600} at={Q(154)} text="HOLD" size={26} anchor="middle" />
      <T x={3600} y={520} at={Q(155)} text="CAUGHT" size={24} c={C.hot} />
      <T x={3600} y={565} at={Q(156)} text="BARELY" size={24} c={C.dim} />
      <Bubble x={2700} y={340} w={520} at={Q(158) - 6} text="I'VE BEEN PRACTISING" size={24} tail={[3180, 500]} />

      {/* the point */}
      <T x={960} y={1560} at={S(159)} text="TURNS OUT" size={28} anchor="middle" c={C.dim} />
      <T x={960} y={1650} at={Q(159)} text="BEING FAST" size={56} anchor="middle" bold />
      <D d="M780 1632 H1140" at={E(159) - 10} len={10} c={C.dim} w={4} />
      <T x={960} y={1720} at={Q(159) + 14} text="WAS NEVER THE POINT" size={28} anchor="middle" c={C.dim} />
      <T x={960} y={1850} at={Q(160)} text="KNOWING WHAT TO DO" size={52} anchor="middle" c={C.hot} bold />
      <T x={960} y={1920} at={Q(160) + 18} text="WITH THE EXTRA TIME" size={52} anchor="middle" c={C.hot} bold />
    </g>
  );
};

/* ======================= S16: the stranger (161–167) ======================= */
export const S16Stranger: React.FC = () => {
  const g = useG();
  const door = W(g, X(167) - 2, X(167) + 14, 0, 1, Easing.out(Easing.cubic));
  return (
    <g
      transform={cam(g, [
        [S(161) - 6, 1, 960, 560],
        [S(162), 1.6, 1200, 640],
        [S(163), 1.35, 1100, 560],
        [S(164), 1.5, 1180, 560],
        [S(165), 1.4, 700, 600],
        [S(166), 1.2, 1000, 520],
        [S(167), 1.6, 1000, 700],
      ])}
    >
      <D d="M80 900 H1840 M300 900 l-60 120 M900 900 l-20 120 M1500 900 l20 120" at={S(161) - 4} len={20} c={C.dim} />
      <D d="M200 240 V900 M200 240 h40 M1700 240 V900 M1700 240 h-40" at={S(161)} len={16} c={C.dim} />
      <T x={140} y={160} at={S(161) + 6} text="CAR PARK · LEVEL 2" size={36} c={C.dim} bold />
      {/* grey sedan, window down */}
      <g transform="translate(1100 900) scale(1.3)">
        <D d="M-320 -40 V-110 L-220 -128 L-130 -210 H140 L220 -128 L320 -112 V-40 Z" at={S(161)} len={20} c={C.dim} />
        <D d={`${circD(-200, -36, 44)} ${circD(200, -36, 44)}`} at={S(161) + 6} len={12} c={C.dim} />
        <D d="M-110 -198 H120 L180 -130 H-170 Z" at={S(161) + 10} len={12} c={C.dim} w={2} dash="8 8" />
        <D d="M0 -198 V-40" at={S(161) + 10} len={10} c={C.dim} w={2} />
        {g >= S(161) + 10 && (
          <g transform={`translate(0 -40) skewY(${door * 20}) scale(${1 - door * 0.35} 1)`}>
            <path d="M-170 -90 V0 M-170 -90 H-110" stroke={door > 0 ? C.text : "none"} strokeWidth={2} />
          </g>
        )}
        {/* woman in the window */}
        <D d={circD(70, -150, 34)} at={S(162)} len={10} c={C.hot} />
        <D d="M44 -156 h52" at={S(162) + 6} len={6} c={C.hot} w={8} />
        <D d="M58 -128 h24" at={S(162) + 8} len={4} c={C.hot} w={2} />
      </g>
      <Callout x={1210} y={680} tx={1360} ty={540} at={Q(162)} text="UNKNOWN" size={24} c={C.hot} />
      <Readout x={1240} y={240} at={Q(163)} label="LAST CORNER" value="+0.02 S LATE" w={460} hot />
      <Bubble x={1220} y={420} w={460} at={Q(164)} text="WE CAN FIX THAT" size={24} tail={[1220, 640]} />
      <Fig x={420} y={900} at={S(161) + 8} kind="you" s={1.2} look={1} />
      <Bubble x={380} y={420} w={480} at={Q(165)} text="FIX IT FOR WHAT?" size={24} tail={[430, 560]} />
      <Beat from={S(166)} to={E(167) + 20}>
        <rect x={600} y={140} width={800} height={90} fill={C.bg} stroke={C.line} strokeWidth={2} />
        <T x={1000} y={196} at={S(166) + 6} text="NEXT TIME IT WON'T BE A CAR" size={26} anchor="middle" />
        <rect x={1440} y={140} width={160} height={90} fill={C.bg} stroke={C.hot} strokeWidth={2} />
        <CarTop x={1520} y={185} r={0} at={S(166) + 30} s={0.8} c={C.dim} />
        <Cross x={1520} y={185} r={36} at={Q(166)} />
      </Beat>
      <T x={1000} y={1000} at={X(167)} text="*CLICK*" size={24} anchor="middle" c={C.dim} />
    </g>
  );
};

/* ======================= S17: is any of this real? (168–174) ======================= */
const FACTS = [
  { i: 170, k: 0, t: "UNDER 0.100 S = FALSE START", s: "WORLD ATHLETICS RULES" },
  { i: 171, k: 0, t: "BOLT · 9.58 · RT 0.146", s: "BERLIN, 2009" },
  { i: 172, k: 0, t: "NERVE SIGNALS ≈ 120 M/S", s: "FASTEST MYELINATED FIBRES" },
];
export const S17Real: React.FC = () => {
  const g = useG();
  return (
    <g
      transform={cam(g, [
        [S(168) - 6, 1, 960, 540],
        [S(169), 1.15, 960, 600],
        [S(170), 1.3, 2900, 300],
        [S(171), 1.3, 2900, 540],
        [S(172), 1.3, 2900, 780],
        [S(173), 1, 960, 1700],
        [S(174), 1.15, 960, 1760],
      ])}
    >
      <Big at={S(168) + 4} lines={["IS ANY OF THIS REAL?"]} y={520} size={64} />
      <T x={960} y={680} at={Q(169)} text="PARTLY" size={48} anchor="middle" c={C.hot} bold />
      {FACTS.map((f, n) => {
        const y = 200 + n * 240;
        const at = S(f.i);
        return (
          <g key={f.i}>
            <D d={rectD(2280, y, 1240, 190)} at={at} len={14} c={n === 0 && g < S(171) ? C.hot : n === 1 && g >= S(171) && g < S(172) ? C.hot : n === 2 && g >= S(172) ? C.hot : C.line} />
            <T x={2320} y={y + 50} at={at + 4} text={`FACT ${n + 1}`} size={22} c={C.dim} />
            <T x={2320} y={y + 116} at={Q(f.i)} text={f.t} size={40} bold />
            <T x={2320} y={y + 164} at={Q(f.i) + 10} text={f.s} size={20} c={C.dim} />
            <D d={`M3420 ${y + 90} l20 22 l40 -46`} at={X(f.i)} len={8} c={C.hot} w={5} />
            <T x={3460} y={y + 160} at={X(f.i) + 4} text="TRUE" size={20} anchor="middle" c={C.hot} />
          </g>
        );
      })}
      <T x={960} y={1660} at={Q(173)} text="10× FASTER?" size={64} anchor="middle" bold />
      <Stamp x={960} y={1830} at={Q(174)} text="NOT YET" size={64} rot={-6} />
    </g>
  );
};

/* ======================= S18: question, subscribe, part 2 (175–177) ======================= */
export const S18End: React.FC = () => {
  const g = useG();
  const pulse = g >= Q(176) ? 1 + 0.04 * Math.sin((g - Q(176)) / 5) : 1;
  return (
    <g
      transform={cam(g, [
        [S(175) - 6, 1, 960, 540],
        [Q(175), 1.1, 700, 560],
        [Q(175, 1) - 6, 1.1, 1220, 560],
        [S(176), 1, 960, 1700],
        [S(177), 1, 960, 1640],
      ])}
    >
      <T x={960} y={150} at={S(175) + 4} text="YOUR CALL · COMMENTS ↓" size={36} anchor="middle" c={C.dim} />
      <D d={rectD(180, 220, 740, 640)} at={X(175)} len={16} c={g >= Q(175) && g < Q(175, 1) ? C.hot : C.line} />
      <D d={rectD(1000, 220, 740, 640)} at={X(175) + 4} len={16} c={g >= Q(175, 1) ? C.hot : C.line} />
      <Trophy x={550} y={660} at={X(175) + 8} s={1.3} c={C.line} />
      <T x={550} y={790} at={Q(175)} text="TAKE THE GAP" size={36} anchor="middle" bold />
      <D d={`${circD(1370, 520, 150)} ${circD(1370, 520, 36)} M1220 520 H1334 M1406 520 H1520 M1370 556 V670`} at={X(175) + 12} len={18} />
      <T x={1370} y={790} at={Q(175, 1)} text="TURN THE WHEEL" size={36} anchor="middle" bold />
      <T x={960} y={560} at={X(175) + 10} text="OR" size={30} anchor="middle" c={C.dim} />
      {/* subscribe */}
      <g transform={`translate(960 1620) scale(${pulse}) translate(-960 -1620)`}>
        <D d="M700 1560 h520 q60 0 60 60 q0 60 -60 60 h-520 q-60 0 -60 -60 q0 -60 60 -60 Z" at={S(176) + 6} len={18} c={C.hot} />
        <T x={960} y={1638} at={Q(176)} text="SUBSCRIBE" size={52} anchor="middle" c={C.hot} bold />
      </g>
      <T x={960} y={1460} at={S(176) + 4} text="IF YOU'D HAVE TURNED IT TOO" size={28} anchor="middle" c={C.dim} />
      <D d={rectD(760, 1760, 400, 140)} at={Q(177)} len={14} />
      <T x={960} y={1850} at={Q(177) + 4} text="PART 2" size={56} anchor="middle" bold />
      <T x={960} y={1960} at={Q(177) + 20} text="COMING SOON" size={26} anchor="middle" c={C.dim} />
      {g >= Q(177) + 30 && <D d="M760 1990 H1160" at={Q(177) + 30} len={60} c={C.hot} w={2} />}
    </g>
  );
};

