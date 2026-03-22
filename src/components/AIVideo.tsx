import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { z } from "zod";
import { FPS } from "../lib/constants";
import { TimelineSchema } from "../lib/types";
import { calculateFrameTiming, getAudioPath } from "../lib/utils";
import { Intro } from "./Intro";
import { TerminalLeak } from "./TerminalLeak";
import { KosovoPulse } from "./KosovoPulse";
import { DataCorruption } from "./DataCorruption";
import Subtitle from "./Subtitle";
export const aiVideoSchema = z.object({
  timeline: TimelineSchema.nullable(),
});

// unused font

export const AIVideo: React.FC<z.infer<typeof aiVideoSchema>> = ({
  timeline,
}) => {
  if (!timeline) {
    throw new Error("Expected timeline to be fetched");
  }

  const { id } = useVideoConfig();

  return (
    <AbsoluteFill className="bg-slate-950">
      <Sequence durationInFrames={165}>
        <Intro />
      </Sequence>

      <Sequence from={150} durationInFrames={315} premountFor={3 * FPS}>
        <TerminalLeak />
      </Sequence>

      <Sequence from={450} durationInFrames={465} premountFor={3 * FPS}>
        <KosovoPulse />
      </Sequence>

      <Sequence from={900} durationInFrames={600} premountFor={3 * FPS}>
        <DataCorruption />
      </Sequence>

      {timeline.text.map((element, index) => {
        const { startFrame, duration } = calculateFrameTiming(
          element.startMs,
          element.endMs,
          { addIntroOffset: true },
        );

        return (
          <Sequence
            key={`element-${index}`}
            from={startFrame}
            durationInFrames={duration}
          >
            <Subtitle key={index} text={element.text} />
          </Sequence>
        );
      })}

      {timeline.audio.map((element, index) => {
        const { startFrame, duration } = calculateFrameTiming(
          element.startMs,
          element.endMs,
          { addIntroOffset: true },
        );

        return (
          <Sequence
            key={`element-${index}`}
            from={startFrame}
            durationInFrames={duration}
            premountFor={3 * FPS}
          >
            <Audio src={staticFile(getAudioPath(id, element.audioUrl))} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
