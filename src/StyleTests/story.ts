import { Easing, interpolate } from "remotion";

// Beat frames at 30 fps, taken from whisperX word timings of the first 15 s.
export const B = {
  ext: 0, // "It's Tuesday morning"
  room: 45, // "You're at the café on the corner…"
  counter: 145, // "Behind the counter"
  turn: 180, // "Maya turns too fast"
  tip: 232, // "Her tray tips"
  slide: 270, // "A glass slides off the edge"
  edge: 318, // glass leaves the tray
  freeze: 336, // "And it just…"
  hang: 375, // "hangs there"
  spin: 412, // "You watch it turn once"
  end: 450,
};

export const PIVOT = { x: 1350, y: 505 }; // tray centre in world coords
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = Easing.inOut(Easing.cubic);

export const story = (f: number) => {
  const turn = interpolate(f, [186, 212], [0, 1], { ...cl, easing: io });
  const tilt = interpolate(f, [236, 258], [0, -17], {
    ...cl,
    easing: Easing.out(Easing.back(2.2)),
  });
  const rad = (tilt * Math.PI) / 180;
  const along = interpolate(f, [272, B.edge], [30, -122], {
    ...cl,
    easing: Easing.in(Easing.quad),
  });
  let gx = PIVOT.x + along * Math.cos(rad);
  let gy = PIVOT.y + along * Math.sin(rad);
  let grot = tilt;
  const fallT = Math.max(0, Math.min(f, B.freeze) - B.edge) / 30;
  gx += -150 * fallT;
  gy += 30 * fallT + 0.5 * 420 * fallT * fallT;
  grot += -75 * fallT;
  // frozen: tiny drift, then one slow turn
  gy -= interpolate(f, [B.freeze, B.end], [0, 10], cl);
  grot += interpolate(f, [B.spin, 448], [0, 360], { ...cl, easing: io });
  const frozen = interpolate(f, [B.freeze, B.freeze + 8], [0, 1], cl);
  const drop = {
    x: interpolate(f, [B.freeze + 4, B.end], [0, -46], cl),
    y: interpolate(f, [B.freeze + 4, B.end], [0, -38], cl),
    o: interpolate(f, [B.freeze, B.freeze + 6], [0, 1], cl),
  };
  // stopwatch: real time until the freeze, then 10x slower
  const clock =
    f < B.edge ? 0 : f < B.freeze ? (f - B.edge) / 30 : 0.6 + (f - B.freeze) / 300;

  // smooth camera
  const s = interpolate(f, [45, 140, 172, 328, 346, 405, 448], [1.04, 1.12, 1.8, 1.8, 2.7, 2.7, 3.7], { ...cl, easing: io });
  const k = interpolate(f, [328, 346], [0, 1], { ...cl, easing: io });
  const cx0 = interpolate(f, [45, 140, 172], [600, 640, 1320], { ...cl, easing: io });
  const cy0 = interpolate(f, [45, 140, 172], [600, 610, 470], { ...cl, easing: io });
  const cam = { s, x: cx0 + (gx - cx0) * k, y: cy0 + (gy - 20 - cy0) * k };
  const exterior = interpolate(f, [38, 50], [1, 0], cl);
  return { turn, tilt, gx, gy, grot, frozen, drop, clock, cam, exterior };
};

export const camTransform = (c: { s: number; x: number; y: number }) =>
  `translate(960 540) scale(${c.s}) translate(${-c.x} ${-c.y})`;

// SFX cue sheet shared by all styles (frame, file, volume)
export const CUES: [number, string, number][] = [
  [4, "ding.wav", 0.35], // café door bell
  [178, "page-turn.wav", 0.0], // placeholder, styles override
  [188, "whoosh.wav", 0.55], // Maya spins
  [240, "rattle.wav", 0.45], // tray tips
  [278, "slide.wav", 0.5], // glass slides
  [316, "whip.wav", 0.35], // leaves the edge
  [334, "timestop.wav", 0.6], // time freezes
  [412, "shimmer.wav", 0.35], // turns once
];
