import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, random, interpolate } from "remotion";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Glitch effect for the PULSE Electronics logo
  const isGlitching = frame > fps * 0.5 && frame < fps * 1.5; // Glitch between 0.5s and 1.5s
  const r1 = random(frame + 0.1);
  const r2 = random(frame + 0.2);
  const r3 = random(frame + 0.3);

  const glitchX = isGlitching ? (r1 - 0.5) * 30 : 0;
  const glitchY = isGlitching ? (r2 - 0.5) * 20 : 0;
  const skew = isGlitching ? (r3 - 0.5) * 20 : 0;
  
  const textOpacity = interpolate(frame, [fps * 2, fps * 2.5], [0, 1], { 
    extrapolateRight: "clamp", 
    extrapolateLeft: "clamp" 
  });

  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill className="bg-slate-950 flex flex-col items-center justify-center font-mono" style={{ opacity }}>
      {/* Cinematic noise/scanline overlay */}
      <AbsoluteFill className="opacity-20 pointer-events-none mix-blend-overlay">
         <div className="w-full h-full bg-[repeating-linear-gradient(transparent,transparent_2px,rgba(0,0,0,0.8)_2px,rgba(0,0,0,0.8)_4px)]" />
      </AbsoluteFill>

      {/* PULSE Electronics Logo Glitch */}
      <div 
        className="text-cyan-400 font-bold tracking-widest text-8xl z-10 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]"
        style={{
          transform: `translate(${glitchX}px, ${glitchY}px) skewX(${skew}deg)`,
          textShadow: isGlitching 
            ? `${(random(frame) - 0.5) * 40}px 0 rgba(255,0,0,0.8), ${(random(frame+1) - 0.5) * 40}px 0 rgba(0,0,255,0.8)` 
            : "none",
          opacity: isGlitching ? 0.7 + r1 * 0.3 : 1
        }}
      >
        PULSE Electronics
      </div>

      {/* Text Overlay */}
      <div 
        className="text-red-500 font-semibold tracking-[0.3em] text-4xl mt-16 uppercase z-10"
        style={{
          opacity: textOpacity,
          textShadow: "0 0 15px rgba(239,68,68,0.8)"
        }}
      >
        Access Granted: Project Midnight
      </div>
    </AbsoluteFill>
  );
};
