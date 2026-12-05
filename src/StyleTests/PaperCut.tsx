import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { SoundTrack } from "./SoundTrack";
import { B, camTransform, PIVOT, story } from "./story";

// Style A — paper cut-out collage, animated "on threes" like stop-motion.
const P = {
  bg: "#F1E6CF",
  wall: "#E8D3AE",
  terracotta: "#D2603A",
  teal: "#2E6B66",
  mustard: "#E4AE3A",
  ink: "#2A2622",
  cream: "#FBF6EA",
  skin: "#E6BE95",
  wood: "#A8683E",
};

const shadow = "drop-shadow(5px 7px 0 rgba(60,40,20,0.22))";

const Jitter: React.FC<{ seed: string; q: number; children: React.ReactNode }> = ({ seed, q, children }) => {
  const dx = (random(`${seed}x${q}`) - 0.5) * 3;
  const dy = (random(`${seed}y${q}`) - 0.5) * 3;
  const r = (random(`${seed}r${q}`) - 0.5) * 0.8;
  return <g transform={`translate(${dx} ${dy}) rotate(${r})`}>{children}</g>;
};

const PaperTag: React.FC<{ x: number; y: number; text: string; color: string; rot?: number; size?: number }> = ({
  x, y, text, color, rot = -3, size = 46,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} style={{ filter: shadow }}>
    <path
      d={`M-12 -40 L${text.length * size * 0.62 + 12} -46 L${text.length * size * 0.62 + 20} 22 L-6 28 Z`}
      fill={color}
    />
    <text x={4} y={8} fontFamily="Georgia, serif" fontWeight={700} fontSize={size} fill={P.cream}>
      {text}
    </text>
  </g>
);

export const PaperCut: React.FC = () => {
  const frame = useCurrentFrame();
  const q = Math.floor(frame / 3); // animate on threes
  const f = q * 3;
  const s = story(f);
  const flip = Math.cos(s.turn * Math.PI);

  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={q % 4} />
            <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0.10 0" />
          </filter>
        </defs>

        {/* ---------- interior world ---------- */}
        <g transform={camTransform(s.cam)}>
          <rect x={-400} y={-300} width={2800} height={1100} fill={P.wall} />
          {/* window with morning sun */}
          <Jitter seed="win" q={q}>
            <rect x={160} y={120} width={520} height={380} rx={8} fill="#BFE0E3" style={{ filter: shadow }} />
            <circle cx={560} cy={230} r={70} fill={P.mustard} />
            <path d="M160 420 Q300 330 440 410 T680 380 L680 500 L160 500Z" fill={P.teal} opacity={0.7} />
            <rect x={410} y={120} width={14} height={380} fill={P.cream} />
            <rect x={160} y={300} width={520} height={14} fill={P.cream} />
          </Jitter>
          {/* shelf + menu */}
          <Jitter seed="shelf" q={q}>
            <rect x={1050} y={170} width={620} height={18} fill={P.wood} style={{ filter: shadow }} />
            {[1090, 1170, 1250, 1500, 1580].map((x, i) => (
              <rect key={x} x={x} y={100} width={50} height={70} rx={6} fill={[P.terracotta, P.teal, P.mustard, P.cream, P.terracotta][i]} />
            ))}
            <PaperTag x={1520} y={290} text="FLAT WHITE" color={P.ink} size={34} rot={2} />
          </Jitter>
          {/* Maya behind the counter */}
          <Jitter seed="maya" q={q}>
            <g transform={`translate(${PIVOT.x + 30} 0) scale(${Math.max(Math.abs(flip), 0.12) * (flip < 0 ? -1 : 1)} 1) translate(${-PIVOT.x - 30} 0)`} style={{ filter: shadow }}>
              <path d="M1300 640 L1320 470 Q1380 430 1440 470 L1460 640Z" fill={P.teal} />
              <rect x={1335} y={490} width={90} height={150} rx={10} fill={P.cream} />
              <circle cx={1380} cy={400} r={58} fill={P.skin} />
              <path d="M1322 395 Q1330 330 1385 335 Q1440 335 1440 390 Q1410 360 1330 400Z" fill={P.ink} />
              <circle cx={1385} cy={326} r={26} fill={P.ink} />
              {flip > 0 && (
                <>
                  <circle cx={1362} cy={405} r={6} fill={P.ink} />
                  <circle cx={1402} cy={405} r={6} fill={P.ink} />
                  <path d="M1368 432 Q1382 442 1396 432" stroke={P.ink} strokeWidth={4} fill="none" />
                </>
              )}
            </g>
          </Jitter>
          {/* tray + glass */}
          <g transform={`rotate(${s.tilt} ${PIVOT.x} ${PIVOT.y})`} style={{ filter: shadow }}>
            <rect x={PIVOT.x - 130} y={PIVOT.y} width={260} height={14} rx={6} fill="#B9B4A8" />
          </g>
          {/* counter front */}
          <Jitter seed="counter" q={q}>
            <rect x={980} y={560} width={900} height={60} fill={P.terracotta} style={{ filter: shadow }} />
            <rect x={1000} y={620} width={860} height={320} fill="#B8502F" />
            {[1060, 1260, 1460, 1660].map((x) => (
              <rect key={x} x={x} y={660} width={140} height={230} rx={6} fill="#C55B36" />
            ))}
          </Jitter>
          <g transform={`translate(${s.gx} ${s.gy}) rotate(${s.grot})`} style={{ filter: shadow }}>
            <path d="M-22 -78 L22 -78 L17 0 L-17 0Z" fill="#DDF1F3" stroke={P.cream} strokeWidth={4} opacity={0.95} />
            <path d="M-19 -50 L19 -50 L17 0 L-17 0Z" fill="#9FD1D6" />
          </g>
          {s.drop.o > 0 && (
            <circle cx={s.gx - 18 + s.drop.x} cy={s.gy - 82 + s.drop.y} r={7} fill="#9FD1D6" stroke={P.cream} strokeWidth={2} opacity={s.drop.o} />
          )}
          {/* You at the table */}
          <Jitter seed="you" q={q}>
            <g style={{ filter: shadow }}>
              <path d="M420 880 L440 640 Q500 590 560 640 L580 880Z" fill={P.mustard} />
              <circle cx={500} cy={560} r={62} fill={P.skin} />
              <path d="M438 545 Q450 480 510 485 Q565 490 562 548 Q520 515 440 560Z" fill="#6B3E26" />
              <circle cx={522} cy={565} r={6} fill={P.ink} />
              <circle cx={548} cy={565} r={6} fill={P.ink} />
              <path d="M530 595 Q542 600 552 594" stroke={P.ink} strokeWidth={4} fill="none" />
            </g>
          </Jitter>
          <Jitter seed="table" q={q}>
            <rect x={300} y={760} width={560} height={30} rx={10} fill={P.wood} style={{ filter: shadow }} />
            <rect x={560} y={790} width={30} height={260} fill="#8A5431" />
            <path d="M640 760 L650 715 L710 715 L720 760Z" fill={P.cream} />
            <ellipse cx={680} cy={715} rx={30} ry={7} fill="#C9935F" />
          </Jitter>
        </g>

        {/* freeze tint */}
        <rect width={1920} height={1080} fill="#2E6B66" opacity={s.frozen * 0.18} />

        {/* ---------- exterior opener ---------- */}
        <g opacity={s.exterior}>
          <rect width={1920} height={1080} fill="#BFE0E3" />
          <Jitter seed="sun" q={q}>
            <circle cx={1550} cy={230} r={110} fill={P.mustard} />
          </Jitter>
          <Jitter seed="shop" q={q}>
            <rect x={460} y={300} width={1000} height={700} fill={P.cream} style={{ filter: shadow }} />
            <path d="M420 300 L1500 300 L1460 400 L460 400Z" fill={P.terracotta} style={{ filter: shadow }} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${460 + i * 167} 400 l83 0 l0 -100 l-83 0Z`} fill={P.cream} opacity={i % 2 ? 0.0 : 0.35} />
            ))}
            <rect x={560} y={480} width={420} height={360} fill="#9FCFD4" />
            <rect x={1080} y={480} width={240} height={520} fill={P.teal} />
            <circle cx={1290} cy={760} r={12} fill={P.mustard} />
          </Jitter>
          <PaperTag x={640} y={250} text="CORNER CAFÉ" color={P.teal} size={60} rot={-2} />
          <PaperTag x={120} y={130} text="TUESDAY · 8:14 AM" color={P.ink} size={40} rot={-4} />
        </g>

        {/* stopwatch tag (top right) */}
        {frame >= B.edge && (
          <PaperTag x={1450} y={110} text={`${s.clock.toFixed(3)} s`} color={s.frozen > 0.5 ? P.terracotta : P.ink} size={44} rot={3} />
        )}
        {frame >= B.freeze + 10 && <PaperTag x={1500} y={190} text="TIME ×0.1" color={P.teal} size={30} rot={-2} />}

        <rect width={1920} height={1080} filter="url(#grain)" />
      </svg>
      <SoundTrack extra={[[45, "page-turn.wav", 0.35], [140, "page-turn.wav", 0.25]]} />
    </AbsoluteFill>
  );
};
