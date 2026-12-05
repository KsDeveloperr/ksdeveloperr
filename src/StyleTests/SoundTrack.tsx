import { Audio } from "@remotion/media";
import { interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { B, CUES } from "./story";

export const SoundTrack: React.FC<{ extra?: [number, string, number][] }> = ({ extra = [] }) => {
  const { fps } = useVideoConfig();
  const cues = [...CUES, ...extra].filter(([, , v]) => v > 0);
  return (
    <>
      <Audio src={staticFile("vo15.mp3")} volume={1} />
      <Audio
        src={staticFile("sfx/cafe.wav")}
        volume={(f) =>
          interpolate(f, [0, 10, B.freeze - 4, B.freeze + 6], [0, 0.22, 0.22, 0.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      {cues.map(([from, file, vol], i) => (
        <Sequence key={i} from={from} durationInFrames={3 * fps} layout="none">
          <Audio src={staticFile(`sfx/${file}`)} volume={vol} />
        </Sequence>
      ))}
    </>
  );
};
