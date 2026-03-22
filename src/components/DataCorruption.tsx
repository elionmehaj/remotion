import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const DataCorruption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig(); // 600
  
  // Spring effect for scaling up text
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,
      mass: 0.5,
      stiffness: 150,
    }
  });

  const isFlickering = frame % 6 < 3; // quick flicker
  // screen begins to flicker and turn red
  const bgOpacity = interpolate(frame, [0, 45], [0, 1], { extrapolateRight: 'clamp' });
  const flickerOpacity = isFlickering ? bgOpacity : bgOpacity * 0.4;

  const opacity = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill className="bg-slate-950 flex flex-col items-center justify-center font-mono" style={{ opacity }}>
      {/* Red flash overlay */}
      <AbsoluteFill 
        className="bg-rose-600 pointer-events-none mix-blend-multiply"
        style={{ opacity: flickerOpacity * 0.7 }}
      />
      
      <div 
        className="text-white text-7xl font-black text-center px-4 leading-[1.2] drop-shadow-[0_0_30px_rgba(225,29,72,1)] tracking-widest bg-rose-600 p-8"
        style={{ transform: `scale(${scale})` }}
      >
        LOGICAL BOMB DETECTED
      </div>

      {flickerOpacity > 0.5 && (
        <div className="absolute bottom-40 text-rose-500 text-3xl font-bold tracking-widest animate-pulse">
           SYSTEM FAILURE IMMINENT
        </div>
      )}
    </AbsoluteFill>
  );
};
