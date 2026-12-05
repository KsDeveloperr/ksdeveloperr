import React from "react";
import { Easing, interpolate } from "remotion";
import { Fig } from "../Figure";
import { Beat, C, cam, circD, cl, D, E, io, Q, ramp, rectD, S, T, useG, X, Bubble, Callout, lerp } from "../lib";

const PIV = { x: 1250, y: 600 }; // tray centre
const F = S(5); // freeze frame
const EDGE = X(4, 1);
const GRAB = X(10);
const BACK = X(11);

const glassAt = (g: number) => {
  const tilt =
    -17 * interpolate(g, [S(3) + 2, S(3) + 20], [0, 1], { ...cl, easing: Easing.out(Easing.back(2.2)) }) * (1 - ramp(g, S(11), 20));
  const rad = (tilt * Math.PI) / 180;
  const along = interpolate(g, [S(4) + 4, EDGE], [30, -122], { ...cl, easing: Easing.in(Easing.quad) });
  let x = PIV.x + along * Math.cos(rad);
  let y = PIV.y + along * Math.sin(rad);
  let r = tilt;
  const ft = Math.max(0, Math.min(g, F) - EDGE) / 30;
  x += -150 * ft;
  y += 30 * ft + 0.5 * 420 * ft * ft;
  r += -75 * ft;
  y -= interpolate(g, [F, GRAB], [0, 8], cl);
  r += interpolate(g, [S(6) + 6, E(6)], [0, 360], { ...cl, easing: io }) + interpolate(g, [S(7), S(7) + 28], [0, 360], { ...cl, easing: io });
  // grabbed, then carried back to the tray
  const back = ramp(g, S(11) + 4, BACK - S(11) - 4);
  const grab = ramp(g, GRAB - 4, 6);
  r = lerp(r, 0, grab);
  x = lerp(x, PIV.x - 40, back);
  y = lerp(y, PIV.y, back);
  return { x, y, r, tilt };
};
const FZ = glassAt(F);

export const S01Cafe: React.FC = () => {
  const g = useG();
  const gl = glassAt(g);
  const frozen = g >= F && g < GRAB;
  const turn = ramp(g, X(2) - 6, 22); // Maya spins
  const flip = Math.cos(turn * Math.PI);
  const lean = 16 * ramp(g, S(9), 14) * (1 - ramp(g, BACK + 6, 16));
  // your shoulder in world coords (figure at 720,940, s=1.25, lean around hips)
  const hip = { x: 720, y: 940 - 40 * 1.25 };
  const la = (lean * Math.PI) / 180;
  const sh0 = { x: 36 * 1.25, y: -122 * 1.25 };
  const sh = { x: hip.x + sh0.x * Math.cos(la) - sh0.y * Math.sin(la), y: hip.y + sh0.x * Math.sin(la) + sh0.y * Math.cos(la) };
  const reach = ramp(g, S(10), GRAB - S(10)) * (1 - ramp(g, BACK + 4, 12));
  const restHand = { x: sh.x + 28, y: sh.y + 92 };
  const hand = { x: lerp(restHand.x, gl.x, reach), y: lerp(restHand.y, gl.y - 30, reach) };
  const eyeT = g < X(13) ? { x: PIV.x, y: PIV.y } : { x: 720, y: 650 };
  const eyeMove = ramp(g, X(13), 10);
  const eye = g < X(13) ? eyeT : { x: lerp(PIV.x, 720, eyeMove), y: lerp(PIV.y, 650, eyeMove) };

  const clock = g < EDGE ? 0 : g < F ? (g - EDGE) / 30 : (F - EDGE) / 30 + (g - F) / 300;

  return (
    <g>
      {/* ---------------- exterior ---------------- */}
      <Beat from={0} to={S(1) - 2}>
        <D d="M460 1000 V330 H1460 V1000" at={2} len={22} />
        <D d="M420 330 L470 430 H1450 L1500 330 Z" at={6} len={18} />
        <D d={rectD(560, 500, 420, 340)} at={10} len={16} c={C.dim} />
        <D d={rectD(1080, 500, 240, 500)} at={12} len={16} />
        <D d={circD(1290, 760, 10)} at={20} len={6} />
        <D d="M1480 260 a110 110 0 0 1 220 0" at={4} len={24} c={C.hot} />
        <D d="M1590 120 v-40 M1490 160 l-28 -28 M1690 160 l28 -28" at={12} len={10} c={C.hot} />
        <T x={960} y={398} at={8} text="CORNER CAFÉ" size={40} anchor="middle" />
        <T x={80} y={100} at={Q(0)} text="TUESDAY · 08:14" size={30} c={C.hot} />
      </Beat>

      {/* ---------------- interior world ---------------- */}
      <Beat from={S(1) - 2} to={E(14) + 10}>
        <g
          transform={cam(g, [
            [S(1), 1.0, 1080, 560],
            [S(2), 1.45, 1180, 540],
            [F, 2.6, FZ.x, FZ.y - 30],
            [S(6), 3.4, FZ.x, FZ.y - 35],
            [S(8), 3.4, FZ.x - 30, FZ.y - 70],
            [S(9), 1.35, 1000, 640],
            [S(12), 1.65, 1220, 520],
            [S(13), 1.3, 1050, 560],
          ], 26)}
        >
          {/* back wall: window + shelf */}
          <D d={rectD(140, 160, 460, 320)} at={S(1)} len={20} c={C.dim} />
          <D d="M370 160 v320 M140 320 h460" at={S(1) + 6} len={14} c={C.dim} />
          <D d="M1000 250 h700 M1040 250 v-80 h56 v80 M1130 250 v-80 h56 v80 M1560 250 v-80 h56 v80" at={S(1) + 10} len={20} c={C.dim} />
          {/* Maya (behind counter) */}
          <g transform={`translate(1420 0) scale(${Math.max(Math.abs(flip), 0.08) * (flip < 0 ? -1 : 1)} 1) translate(-1420 0)`}>
            <Fig x={1420} y={800} at={S(2) + 4} kind="maya" s={1.25} armL={[-90, -150]} armR={[50, -100]} look={g >= S(12) ? -1 : 0} mouth={g > S(14) - 5 ? "open" : "flat"} eyes={g >= S(12) && g < S(14) ? "wide" : "dot"} />
          </g>
          {turn > 0.05 && turn < 0.95 && <path d="M1300 380 A150 110 0 0 1 1560 400" stroke={C.hot} strokeWidth={3} fill="none" strokeDasharray="10 10" />}
          {/* tray */}
          <g transform={`rotate(${gl.tilt} ${PIV.x} ${PIV.y})`}>
            <D d={rectD(PIV.x - 130, PIV.y, 260, 12)} at={S(2) + 10} len={12} />
          </g>
          {/* counter (bg fill hides what's behind it) */}
          <path d={rectD(880, 640, 960, 420)} fill={C.bg} />
          <D d={`${rectD(880, 640, 960, 50)} M900 690 V1060 M1820 690 V1060`} at={S(1) + 4} len={20} />
          <D d={`${rectD(940, 730, 180, 260)} ${rectD(1160, 730, 180, 260)} ${rectD(1380, 730, 180, 260)} ${rectD(1600, 730, 180, 260)}`} at={S(1) + 12} len={24} c={C.dim} />
          {/* cup */}
          <D d="M930 640 L942 592 h62 L1016 640" at={S(1) + 16} len={10} />
          {/* you */}
          <Fig x={720} y={940} at={S(1)} kind="you" s={1.25} lean={lean} armR={reach > 0.02 ? [36, -162] : [58, -88]} look={g >= S(5) ? 1 : 0} />
          {reach > 0.02 && <path d={`M${sh.x} ${sh.y} L${hand.x} ${hand.y}`} stroke={C.line} strokeWidth={3} strokeLinecap="round" />}
          {/* glass */}
          <g transform={`translate(${gl.x} ${gl.y}) rotate(${gl.r})`}>
            <D d="M-22 -78 L22 -78 L17 0 L-17 0 Z" at={S(2) + 14} len={10} c={frozen ? C.hot : C.line} w={frozen ? 4 : 3} />
            <D d="M-19 -50 L19 -50" at={S(2) + 18} len={6} c={frozen ? C.hot : C.line} />
          </g>
          {/* fall trail */}
          {g > EDGE && g < GRAB && <path d={`M${PIV.x - 116} ${PIV.y + 36} Q${FZ.x + 40} ${FZ.y - 60} ${FZ.x} ${FZ.y}`} stroke={C.text} strokeWidth={2} strokeDasharray="4 8" fill="none" opacity={0.7} />}
          {/* angle arc */}
          <Beat from={X(3)} to={S(5)}>
            <path d={`M${PIV.x - 150} ${PIV.y} A150 150 0 0 0 ${PIV.x - 150 * Math.cos((gl.tilt * Math.PI) / 180)} ${PIV.y - 150 * Math.sin((gl.tilt * Math.PI) / 180)}`} stroke={C.hot} strokeWidth={2} fill="none" />
            <T x={PIV.x - 230} y={PIV.y - 30} at={Q(3)} text={`${Math.abs(gl.tilt).toFixed(0)}°`} size={30} c={C.hot} />
          </Beat>
          {/* droplet like a planet */}
          <Beat from={S(8) + 4} to={GRAB}>
            {(() => {
              const dx = FZ.x - 20 + interpolate(g, [S(8), E(8)], [0, -50], cl);
              const dy = FZ.y - 86 + interpolate(g, [S(8), E(8)], [0, -40], cl);
              return (
                <g>
                  <circle cx={dx} cy={dy} r={7} stroke={C.hot} strokeWidth={2} fill="none" />
                  <D d={`M${dx - 24} ${dy} a24 7 0 1 0 48 0 a24 7 0 1 0 -48 0`} at={X(8)} len={10} c={C.text} w={1.5} />
                </g>
              );
            })()}
          </Beat>
          {/* Maya's eye-line + question mark */}
          <Beat from={S(12)} to={E(13) + 6}>
            <path d={`M1400 505 L${eye.x} ${eye.y}`} stroke={C.hot} strokeWidth={2} strokeDasharray="8 8" opacity={ramp(g, S(12), 8)} />
            <T x={1500} y={400} at={Q(12)} text="?" size={70} c={C.hot} bold />
          </Beat>
          <Beat from={S(14)} to={E(14) + 10}>
            <Bubble x={980} y={300} w={520} at={Q(14)} text="DID YOU JUST… HOW?" tail={[1360, 450]} />
          </Beat>
          {/* labels (scene is wide here) */}
          <Beat from={Q(1)} to={S(2) + 10}>
            <Callout x={690} y={640} tx={520} ty={560} at={Q(1)} text="SUBJECT: YOU" />
            <Callout x={975} y={590} tx={1060} ty={500} at={Q(1, 1)} text="FLAT WHITE" c={C.text} />
          </Beat>
          <Beat from={Q(2)} to={S(4)}>
            <Callout x={1470} y={440} tx={1560} ty={380} at={Q(2)} text="MAYA" />
          </Beat>
        </g>

        {/* ---------------- screen-space HUD ---------------- */}
        <Beat from={Q(4)} to={S(9) + 10}>
          <rect x={1460} y={50} width={410} height={110} fill={C.bg} stroke={frozen ? C.hot : C.line} strokeWidth={2} />
          <text x={1480} y={88} fontSize={20} fill={C.dim} letterSpacing={3}>
            T+ ELAPSED
          </text>
          <text x={1480} y={140} fontSize={48} fill={frozen ? C.hot : C.text} letterSpacing={2}>
            {clock.toFixed(3)} S
          </text>
        </Beat>
        <Beat from={Q(5)} to={S(9) + 10}>
          <rect x={1460} y={172} width={410} height={44} fill={C.bg} stroke={C.hot} strokeWidth={2} />
          <T x={1480} y={202} at={Q(5)} text="PERCEIVED SPEED ×0.1" size={22} c={C.hot} />
        </Beat>
        <Beat from={Q(6)} to={S(7) - 2}>
          <T x={960} y={980} at={Q(6)} text="ROTATION 1" size={30} anchor="middle" />
        </Beat>
        <Beat from={Q(7)} to={S(8) + 4}>
          <T x={960} y={980} at={Q(7)} text="ROTATION 2" size={30} anchor="middle" />
        </Beat>
        <Beat from={Q(8)} to={E(8) + 6}>
          <rect x={60} y={60} width={420} height={60} fill={C.bg} stroke={C.hot} strokeWidth={2} />
          <T x={80} y={100} at={Q(8)} text="OBJECT 02 · DROPLET" size={26} c={C.hot} />
        </Beat>
        <Beat from={Q(10)} to={S(11) + 10}>
          <T x={960} y={980} at={Q(10)} text="v = 0" size={34} anchor="middle" c={C.hot} />
        </Beat>
      </Beat>
    </g>
  );
};
