import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SoundTrack } from "./SoundTrack";
import { B, camTransform, PIVOT, story } from "./story";

// Style B — animated technical blueprint: line drawings that draw themselves on.
const C = { bg: "#0A1F3D", grid: "#163563", line: "#8FDCFF", dim: "#4F8FC0", hot: "#FF8A3D", white: "#EAF6FF" };
const mono = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const D: React.FC<{ d: string; f: number; at: number; len?: number; color?: string; w?: number; fill?: string }> = ({
  d, f, at, len = 18, color = C.line, w = 3, fill = "none",
}) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray="1 1"
    strokeDashoffset={interpolate(f, [at, at + len], [1, 0], cl)}
    stroke={color}
    strokeWidth={w}
    fill={fill}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

const Label: React.FC<{ x: number; y: number; f: number; at: number; text: string; color?: string; size?: number }> = ({
  x, y, f, at, text, color = C.white, size = 22,
}) => {
  const n = Math.floor(interpolate(f, [at, at + text.length * 1.2], [0, text.length], cl));
  return (
    <text x={x} y={y} fontFamily={mono} fontSize={size} fill={color} letterSpacing={2}>
      {text.slice(0, n)}
    </text>
  );
};

export const Blueprint: React.FC = () => {
  const f = useCurrentFrame();
  const s = story(f);
  const flip = Math.cos(s.turn * Math.PI);
  const hot = s.frozen;

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <pattern id="g" width={40} height={40} patternUnits="userSpaceOnUse">
            <path d="M40 0 L0 0 0 40" stroke={C.grid} strokeWidth={1} fill="none" />
          </pattern>
        </defs>
        <g transform={camTransform(s.cam)}>
          <rect x={-600} y={-400} width={3200} height={1500} fill="url(#g)" />
          {/* window */}
          <D d="M160 120 h520 v380 h-520 Z M420 120 v380 M160 310 h520" f={f} at={42} len={24} color={C.dim} />
          <D d="M490 230 a60 60 0 1 0 120 0 a60 60 0 1 0 -120 0" f={f} at={50} color={C.dim} />
          {/* shelf */}
          <D d="M1050 175 h620 M1090 170 v-70 h50 v70 M1170 170 v-70 h50 v70 M1250 170 v-70 h50 v70 M1500 170 v-70 h50 v70" f={f} at={60} len={26} color={C.dim} />
          {/* Maya */}
          <g transform={`translate(${PIVOT.x + 30} 0) scale(${Math.max(Math.abs(flip), 0.1) * (flip < 0 ? -1 : 1)} 1) translate(${-PIVOT.x - 30} 0)`}>
            <D d="M1300 640 L1320 470 Q1380 430 1440 470 L1460 640" f={f} at={120} />
            <D d="M1380 342 a58 58 0 1 0 0.1 0" f={f} at={124} />
            <D d="M1385 300 a26 26 0 1 0 0.1 0" f={f} at={130} len={10} />
            {flip > 0 && <D d="M1360 405 h4 M1400 405 h4 M1368 432 Q1382 442 1396 432" f={f} at={136} len={8} />}
          </g>
          {s.turn > 0.05 && s.turn < 0.95 && (
            <path d="M1250 380 A150 120 0 0 1 1510 380" stroke={C.hot} strokeWidth={3} fill="none" strokeDasharray="10 10" markerEnd="" />
          )}
          {/* tray */}
          <g transform={`rotate(${s.tilt} ${PIVOT.x} ${PIVOT.y})`}>
            <D d={`M${PIVOT.x - 130} ${PIVOT.y} h260 v12 h-260 Z`} f={f} at={140} />
          </g>
          {s.tilt < -2 && (
            <>
              <path d={`M${PIVOT.x + 150} ${PIVOT.y} A150 150 0 0 0 ${PIVOT.x + 150 * Math.cos((s.tilt * Math.PI) / 180)} ${PIVOT.y + 150 * Math.sin((s.tilt * Math.PI) / 180)}`} stroke={C.hot} strokeWidth={2} fill="none" />
              <Label x={PIVOT.x + 165} y={PIVOT.y - 20} f={f} at={246} text={`${Math.abs(s.tilt).toFixed(0)}°`} color={C.hot} />
            </>
          )}
          {/* counter */}
          <D d="M980 560 h900 v60 h-900 Z M1000 620 v320 M1860 620 v320 M1060 660 h140 v230 h-140 Z M1260 660 h140 v230 h-140 Z M1460 660 h140 v230 h-140 Z M1660 660 h140 v230 h-140 Z" f={f} at={100} len={30} />
          {/* glass */}
          <g transform={`translate(${s.gx} ${s.gy}) rotate(${s.grot})`}>
            <D d="M-22 -78 L22 -78 L17 0 L-17 0 Z" f={f} at={146} color={hot > 0 ? C.hot : C.line} w={3 + hot} />
            <D d="M-19 -50 L19 -50" f={f} at={152} len={8} color={hot > 0 ? C.hot : C.line} />
          </g>
          {s.drop.o > 0 && <circle cx={s.gx - 18 + s.drop.x} cy={s.gy - 82 + s.drop.y} r={6} stroke={C.hot} strokeWidth={2} fill="none" opacity={s.drop.o} />}
          {/* falling trajectory trace */}
          {f > B.edge && (
            <path
              d={`M${PIVOT.x - 122 * Math.cos(-17 * Math.PI / 180)} ${PIVOT.y - 122 * Math.sin(-17 * Math.PI / 180)} Q${s.gx + 60} ${s.gy - 70} ${s.gx} ${s.gy}`}
              stroke={C.white}
              strokeWidth={2}
              strokeDasharray="4 8"
              fill="none"
              opacity={0.7}
            />
          )}
          {/* glass callout during freeze */}
          {f > B.freeze + 6 && (
            <g opacity={interpolate(f, [B.freeze + 6, B.freeze + 14], [0, 1], cl)}>
              <path d={`M${s.gx - 30} ${s.gy - 40} l-50 -50 h-170`} stroke={C.hot} strokeWidth={2} fill="none" />
              <Label x={s.gx - 250} y={s.gy - 100} f={f} at={B.freeze + 10} text="OBJECT 01 · GLASS" color={C.hot} size={12} />
              <Label x={s.gx - 250} y={s.gy - 74} f={f} at={B.hang} text="v → 0" color={C.white} size={12} />
            </g>
          )}
          {/* you */}
          <D d="M420 880 L440 640 Q500 590 560 640 L580 880" f={f} at={58} />
          <D d="M500 498 a62 62 0 1 0 0.1 0" f={f} at={64} />
          <D d="M520 565 h4 M546 565 h4 M530 595 Q542 600 552 594" f={f} at={72} len={8} />
          <Label x={300} y={470} f={f} at={80} text="SUBJECT: YOU" />
          <Label x={300} y={500} f={f} at={86} text="REACTION: ???" color={C.dim} size={18} />
          {/* table + cup */}
          <D d="M300 760 h560 v30 h-560 Z M575 790 v260 M640 760 L650 715 h60 L720 760" f={f} at={66} len={24} />
          <Label x={735} y={720} f={f} at={120} text="FLAT WHITE" color={C.dim} size={18} />
        </g>

        {/* exterior opener */}
        <g opacity={s.exterior}>
          <rect width={1920} height={1080} fill={C.bg} />
          <rect width={1920} height={1080} fill="url(#g)" />
          <D d="M460 1000 V300 H1460 V1000 M420 300 L460 400 H1460 L1500 300 Z M560 480 h420 v360 h-420 Z M1080 1000 V480 h240 v520" f={f} at={0} len={30} />
          <D d="M1450 230 a100 100 0 1 0 200 0 a100 100 0 1 0 -200 0" f={f} at={6} len={20} color={C.hot} />
          <Label x={700} y={370} f={f} at={1} text="CORNER CAFÉ" size={44} />
          <Label x={80} y={90} f={f} at={2} text="TUESDAY · 08:14" size={28} color={C.hot} />
        </g>

        {/* HUD */}
        <rect x={20} y={20} width={1880} height={1040} stroke={C.dim} strokeWidth={2} fill="none" />
        {f >= B.edge && (
          <g>
            <rect x={1460} y={50} width={410} height={110} fill={C.bg} stroke={hot > 0.5 ? C.hot : C.line} strokeWidth={2} />
            <text x={1480} y={88} fontFamily={mono} fontSize={20} fill={C.dim} letterSpacing={3}>
              T+ ELAPSED
            </text>
            <text x={1480} y={140} fontFamily={mono} fontSize={48} fill={hot > 0.5 ? C.hot : C.white}>
              {s.clock.toFixed(3)} s
            </text>
          </g>
        )}
        {f >= B.freeze + 8 && (
          <text x={1480} y={200} fontFamily={mono} fontSize={24} fill={C.hot} letterSpacing={3}>
            PERCEIVED SPEED ×0.1
          </text>
        )}
      </svg>
      <SoundTrack
        extra={[
          [46, "switch.wav", 0.25],
          [100, "mouse-click.wav", 0],
          ...Array.from({ length: 6 }, (_, i) => [B.edge + i * 3, "tick.wav", 0.25] as [number, string, number]),
          ...Array.from({ length: 6 }, (_, i) => [B.freeze + 10 + i * 18, "tick.wav", 0.3] as [number, string, number]),
        ]}
      />
    </AbsoluteFill>
  );
};
