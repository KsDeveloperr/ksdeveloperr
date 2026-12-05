import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { SoundTrack } from "./SoundTrack";
import { B, camTransform, PIVOT, story } from "./story";

// Style C — black-and-white manga ink with halftone, hard panel cuts and one red accent.
const K = "#111", W = "#FBFBF7", R = "#E3262F";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type S = ReturnType<typeof story>;

const World: React.FC<{ s: S; inv?: boolean }> = ({ s, inv }) => {
  const ink = inv ? W : K, paper = inv ? K : W;
  const flip = Math.cos(s.turn * Math.PI);
  const sw = 6;
  return (
    <g>
      <rect x={-600} y={-400} width={3200} height={1500} fill={paper} />
      {!inv && <rect x={-600} y={-400} width={3200} height={960} fill="url(#tone)" />}
      {/* window */}
      <rect x={160} y={120} width={520} height={380} fill={paper} stroke={ink} strokeWidth={sw} />
      <path d="M420 120 v380 M160 310 h520" stroke={ink} strokeWidth={sw} />
      {/* shelf */}
      <path d="M1050 175 h620" stroke={ink} strokeWidth={sw} />
      {[1090, 1170, 1250, 1500, 1580].map((x) => (
        <rect key={x} x={x} y={100} width={50} height={70} fill={paper} stroke={ink} strokeWidth={4} />
      ))}
      {/* Maya */}
      <g transform={`translate(${PIVOT.x + 30} 0) scale(${Math.max(Math.abs(flip), 0.1) * (flip < 0 ? -1 : 1)} 1) translate(${-PIVOT.x - 30} 0)`}>
        <path d="M1300 640 L1320 470 Q1380 430 1440 470 L1460 640Z" fill={paper} stroke={ink} strokeWidth={sw} />
        <path d="M1335 640 v-140 h90 v140" fill="url(#tone)" stroke={ink} strokeWidth={4} />
        <circle cx={1380} cy={400} r={58} fill={paper} stroke={ink} strokeWidth={sw} />
        <path d="M1322 395 Q1330 330 1385 335 Q1440 335 1440 390 Q1410 360 1330 400Z" fill={ink} />
        <circle cx={1385} cy={326} r={26} fill={ink} />
        {flip > 0 && (
          <>
            <ellipse cx={1362} cy={405} rx={7} ry={11} fill={ink} />
            <ellipse cx={1402} cy={405} rx={7} ry={11} fill={ink} />
            <path d="M1372 435 h18" stroke={ink} strokeWidth={4} />
          </>
        )}
      </g>
      {/* tray */}
      <g transform={`rotate(${s.tilt} ${PIVOT.x} ${PIVOT.y})`}>
        <rect x={PIVOT.x - 130} y={PIVOT.y} width={260} height={14} fill={paper} stroke={ink} strokeWidth={5} />
      </g>
      {/* counter */}
      <rect x={980} y={560} width={900} height={60} fill={paper} stroke={ink} strokeWidth={sw} />
      <rect x={1000} y={620} width={860} height={320} fill="url(#tone)" stroke={ink} strokeWidth={sw} />
      {/* glass */}
      <g transform={`translate(${s.gx} ${s.gy}) rotate(${s.grot})`}>
        <path d="M-22 -78 L22 -78 L17 0 L-17 0Z" fill={paper} stroke={ink} strokeWidth={5} />
        <path d="M-19 -50 L19 -50 L17 0 L-17 0Z" fill="url(#tone)" />
        <path d="M-10 -70 L-8 -10" stroke={inv ? K : W} strokeWidth={5} />
      </g>
      {s.drop.o > 0 && <circle cx={s.gx - 18 + s.drop.x} cy={s.gy - 82 + s.drop.y} r={8} fill={R} opacity={s.drop.o} />}
      {/* you */}
      <path d="M420 880 L440 640 Q500 590 560 640 L580 880Z" fill={paper} stroke={ink} strokeWidth={sw} />
      <circle cx={500} cy={560} r={62} fill={paper} stroke={ink} strokeWidth={sw} />
      <path d="M436 552 L446 480 L470 515 L490 470 L510 512 L540 476 L548 520 L572 500 L560 552 Q500 520 436 552Z" fill={ink} />
      <ellipse cx={522} cy={568} rx={6} ry={10} fill={ink} />
      <ellipse cx={548} cy={568} rx={6} ry={10} fill={ink} />
      <path d="M532 598 h16" stroke={ink} strokeWidth={4} />
      {/* table + cup */}
      <rect x={300} y={760} width={560} height={30} fill={paper} stroke={ink} strokeWidth={sw} />
      <path d="M575 790 v260" stroke={ink} strokeWidth={sw} />
      <path d="M640 760 L650 715 L710 715 L720 760Z" fill={paper} stroke={ink} strokeWidth={5} />
    </g>
  );
};

const SpeedLines: React.FC<{ cx: number; cy: number; seed: number; color?: string; inner?: number }> = ({ cx, cy, seed, color = K, inner = 260 }) => (
  <g>
    {Array.from({ length: 70 }, (_, i) => {
      const a = (i / 70) * Math.PI * 2 + random(`a${i}${seed}`) * 0.05;
      const r0 = inner + random(`r${i}${seed}`) * 160;
      const w = 2 + random(`w${i}${seed}`) * 7;
      return (
        <path key={i} d={`M${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0} L${cx + Math.cos(a - 0.012) * 1400} ${cy + Math.sin(a - 0.012) * 1400} L${cx + Math.cos(a + 0.012) * 1400} ${cy + Math.sin(a + 0.012) * 1400}Z`} fill={color} opacity={0.85} strokeWidth={w} />
      );
    })}
  </g>
);

const Sfx: React.FC<{ x: number; y: number; text: string; f: number; at: number; color?: string; rot?: number; size?: number }> = ({ x, y, text, f, at, color = K, rot = -8, size = 120 }) => {
  if (f < at) return null;
  const sc = interpolate(f, [at, at + 4], [1.6, 1], cl);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
      <text textAnchor="middle" fontFamily="Impact, 'Anton', 'DejaVu Sans', sans-serif" fontWeight={900} fontStyle="italic" fontSize={size} fill={color} stroke={W} strokeWidth={10} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

const Caption: React.FC<{ text: string; x?: number; y?: number }> = ({ text, x = 60, y = 60 }) => (
  <g>
    <rect x={x} y={y} width={text.length * 22 + 40} height={64} fill={W} stroke={K} strokeWidth={5} />
    <text x={x + 20} y={y + 43} fontFamily="'Comic Neue', 'DejaVu Sans', sans-serif" fontWeight={700} fontSize={32} fill={K}>
      {text}
    </text>
  </g>
);

export const MangaInk: React.FC = () => {
  const f = useCurrentFrame();
  const s = story(f);
  // hard-cut camera per beat
  const shot =
    f < B.room ? 0 : f < B.counter ? 1 : f < B.turn ? 2 : f < B.tip ? 3 : f < B.slide ? 4 : f < B.edge ? 5 : f < B.freeze ? 6 : f < B.spin ? 7 : 8;
  const starts = [0, B.room, B.counter, B.turn, B.tip, B.slide, B.edge, B.freeze, B.spin];
  const since = f - starts[shot];
  const shake = since < 4 ? (4 - since) * 4 * (random(`sh${f}`) - 0.5) : 0;
  const cams = [
    { s: 1, x: 960, y: 540 },
    { s: 1.1, x: 650, y: 600 },
    { s: 1.6, x: 1340, y: 470 },
    { s: 2.5, x: 1385, y: 420 },
    { s: 2.6, x: PIVOT.x, y: PIVOT.y - 40 },
    { s: 3, x: s.gx, y: s.gy - 30 },
    { s: 1.7, x: s.gx + 80, y: s.gy - 40 },
    { s: interpolate(f, [B.freeze, B.spin], [2.6, 3], cl), x: s.gx, y: s.gy - 30 },
    { s: 4, x: s.gx, y: s.gy - 35 },
  ];
  const cam = cams[shot];

  return (
    <AbsoluteFill style={{ background: W }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <defs>
          <pattern id="tone" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx={7} cy={7} r={2.6} fill={K} opacity={0.55} />
          </pattern>
          <clipPath id="left"><path d="M40 40 H1020 L860 1040 H40Z" /></clipPath>
          <clipPath id="right"><path d="M1050 40 H1880 V1040 H890Z" /></clipPath>
        </defs>
        <g transform={`translate(${shake} ${shake * 0.6})`}>
          {shot === 0 && (
            <g>
              <rect width={1920} height={1080} fill={W} />
              <rect width={1920} height={520} fill="url(#tone)" opacity={0.5} />
              <path d="M460 1000 V300 H1460 V1000" fill={W} stroke={K} strokeWidth={8} />
              <path d="M420 300 L460 400 H1460 L1500 300Z" fill={K} />
              <rect x={560} y={480} width={420} height={360} fill="url(#tone)" stroke={K} strokeWidth={8} />
              <rect x={1080} y={480} width={240} height={520} fill={W} stroke={K} strokeWidth={8} />
              <text x={960} y={372} textAnchor="middle" fontFamily="Georgia, serif" fontSize={52} fill={W} fontWeight={700}>CORNER CAFÉ</text>
              <circle cx={1600} cy={200} r={90} fill={W} stroke={K} strokeWidth={8} />
              <Caption text="Tuesday. 8:14 a.m." x={80} y={80} />
              <Sfx x={1240} y={590} text="DING" f={f} at={4} size={70} rot={6} />
            </g>
          )}
          {shot >= 1 && shot <= 7 && (
            <g>
              <g transform={camTransform(cam)}>
                <World s={s} inv={shot === 7} />
              </g>
              {shot === 3 && <SpeedLines cx={960} cy={540} seed={f % 3} inner={330} />}
              {shot === 6 && (
                <g>
                  {Array.from({ length: 26 }, (_, i) => (
                    <rect key={i} x={random(`v${i}`) * 1920} y={-50 + ((f * 60 + i * 97) % 1100)} width={4 + random(`vw${i}`) * 6} height={160} fill={K} opacity={0.7} />
                  ))}
                </g>
              )}
              {shot === 7 && <SpeedLines cx={960} cy={560} seed={1} color={W} inner={300} />}
              {shot === 1 && <Caption text="You. Waiting on a flat white." />}
              {shot === 2 && <Caption text="Behind the counter…" />}
              {shot === 3 && <Sfx x={1460} y={300} text="SWSH!" f={f} at={190} size={140} rot={-12} />}
              {shot === 4 && <Sfx x={1350} y={850} text="KLAK!" f={f} at={242} color={R} size={150} />}
              {shot === 5 && <Sfx x={1300} y={300} text="SHHHK" f={f} at={280} size={110} rot={4} />}
              {shot === 7 && f > B.hang && (
                <text x={960} y={980} textAnchor="middle" fontFamily="Impact, 'DejaVu Sans', sans-serif" fontSize={64} fill={W} letterSpacing={30}>…</text>
              )}
            </g>
          )}
          {shot === 8 && (
            <g>
              <rect width={1920} height={1080} fill={K} />
              <g clipPath="url(#left)">
                <g transform={camTransform({ s: 5.2, x: 535, y: 568 })}>
                  <World s={s} />
                </g>
                <SpeedLines cx={480} cy={540} seed={2} inner={340} />
              </g>
              <path d="M40 40 H1020 L860 1040 H40Z" fill="none" stroke={K} strokeWidth={14} />
              <g clipPath="url(#right)">
                <g transform={`translate(420 0) ${camTransform(cam)}`}>
                  <World s={s} inv />
                </g>
              </g>
              <path d="M1050 40 H1880 V1040 H890Z" fill="none" stroke={W} strokeWidth={6} />
              <Sfx x={1460} y={960} text="…!" f={f} at={B.spin + 2} color={R} size={110} rot={0} />
            </g>
          )}
        </g>
        {/* panel border */}
        {shot !== 8 && <rect x={20} y={20} width={1880} height={1040} fill="none" stroke={K} strokeWidth={18} />}
        {/* red stopwatch tab */}
        {f >= B.edge && (
          <g>
            <rect x={1500} y={60} width={360} height={84} fill={R} stroke={K} strokeWidth={6} />
            <text x={1530} y={120} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={46} fill={W}>
              {s.clock.toFixed(3)}s
            </text>
          </g>
        )}
      </svg>
      <SoundTrack extra={[[B.room, "thump.wav", 0.35], [B.freeze, "thump.wav", 0.6], [B.spin, "shutter-modern.wav", 0.3]]} />
    </AbsoluteFill>
  );
};
