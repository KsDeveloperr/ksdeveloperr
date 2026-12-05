import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, cl, FONT, G, PLAN, S, X } from "./lib";
import { SCENES } from "./scenes";

const LAST = PLAN.sentences[PLAN.sentences.length - 1].end;
export const RT_DURATION = LAST + 120; // 4 s end-screen hold

const VOL: Record<string, number> = {
  ding: 0.35, switch: 0.3, whoosh: 0.5, rattle: 0.45, slide: 0.45, whip: 0.35, timestop: 0.6, shimmer: 0.35, tick: 0.3,
  clink: 0.45, thump: 0.45, beep: 0.22, "page-turn": 0.35, door: 0.5, keys: 0.4, "shutter-modern": 0.3, hit: 0.5, bang: 0.5,
  buzzer: 0.3, rev: 0.4, cheer: 0.3, heartbeat: 0.6, screech: 0.3, crash: 0.5, alarm: 0.22,
};
const AMB: Record<string, number> = { cafe: 0.22, lab: 0.12, street: 0.18, room: 0.12, crowd: 0.15, engine: 0.14, night: 0.16 };

const sceneBounds = PLAN.scenes.map((s, i) => ({
  ...s,
  from: i === 0 ? 0 : s.from - 6,
  to: i + 1 < PLAN.scenes.length ? PLAN.scenes[i + 1].from - 6 : RT_DURATION,
}));
// visual windows: a component repeated in consecutive slots is drawn once across both
const visBounds = sceneBounds.map((b, i) => {
  let j = i;
  while (j + 1 < SCENES.length && SCENES[j + 1] === SCENES[i]) j++;
  return { from: b.from, to: sceneBounds[j].to, skip: i > 0 && SCENES[i - 1] === SCENES[i] };
});

// Café ambience ducks while time is frozen (sentences 5–10)
const duck = (g: number) =>
  interpolate(g, [S(5) - 2, S(5) + 8, X(10) - 4, X(10) + 10], [1, 0.12, 0.12, 1], cl) *
  interpolate(g, [S(102) - 10, S(102) + 20], [1, 0.6], cl);

const SceneLayer: React.FC<{ i: number }> = ({ i }) => {
  const g = useCurrentFrame();
  const b = visBounds[i];
  if (b.skip || g < b.from || g > b.to + 8) return null;
  const Comp = SCENES[i];
  const o = interpolate(g, [b.to - 2, b.to + 8], [1, 0], cl);
  return (
    <g opacity={o}>
      <Comp />
    </g>
  );
};

export const ReactionTime: React.FC = () => {
  const g = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <G.Provider value={g}>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%" fontFamily={FONT}>
          <defs>
            <pattern id="grid" width={40} height={40} patternUnits="userSpaceOnUse">
              <path d="M40 0 L0 0 0 40" stroke={C.grid} strokeWidth={1} fill="none" />
            </pattern>
          </defs>
          <rect width={1920} height={1080} fill="url(#grid)" />
          {/* slow breathing camera so no frame is ever fully static */}
          <g transform={`translate(960 540) scale(${1.012 + 0.012 * Math.sin(g / 75)}) rotate(${0.25 * Math.sin(g / 110)}) translate(-960 -540)`}>
            {SCENES.map((_, i) => (
              <SceneLayer key={i} i={i} />
            ))}
          </g>
          <rect x={20} y={20} width={1880} height={1040} stroke={C.dim} strokeWidth={2} fill="none" opacity={0.6} />
        </svg>
      </G.Provider>

      {/* ---------- sound ---------- */}
      <Audio src={staticFile("voiceover.mp3")} />
      {sceneBounds.map((b, i) =>
        b.ambience ? (
          <Sequence key={`amb${i}`} from={b.from} durationInFrames={b.to - b.from + 20} layout="none">
            <Audio
              src={staticFile(`sfx/amb-${b.ambience}.wav`)}
              loop
              volume={(f) =>
                (AMB[b.ambience as string] ?? 0.15) *
                interpolate(f, [0, 15, b.to - b.from, b.to - b.from + 18], [0, 1, 1, 0], cl) *
                duck(f + b.from)
              }
            />
          </Sequence>
        ) : null,
      )}
      {PLAN.sentences.flatMap((s) =>
        s.sfx.map((c, k) => (
          <Sequence key={`${s.i}-${k}`} from={c.at} durationInFrames={75} layout="none">
            <Audio src={staticFile(`sfx/${c.file}.wav`)} volume={VOL[c.file] ?? 0.35} />
          </Sequence>
        )),
      )}
    </AbsoluteFill>
  );
};
