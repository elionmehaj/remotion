import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const KosovoPulse: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  
  const opacity = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  
  // Pulsing red dot using Math.sin
  const pulse = (Math.sin(frame / 6) + 1) / 2; // 0 to 1
  const dotScale = interpolate(pulse, [0, 1], [0.8, 1.5]);
  const dotOpacity = interpolate(pulse, [0, 1], [0.4, 1]);

  return (
    <AbsoluteFill className="bg-slate-950 flex items-center justify-center p-10" style={{ opacity }}>
      <div className="relative w-full h-[80%] flex items-center justify-center mt-20">
         {/* Simplified polygon path mapping Kosovo */}
         <svg viewBox="0 0 100 100" className="w-full h-full max-w-[80%] drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]">
            <path 
              d="M 45,10 L 60,15 L 75,35 L 70,60 L 50,85 L 25,75 L 20,45 Z" 
              fill="rgba(6,182,212,0.1)" 
              stroke="#06b6d4" 
              strokeWidth="1.5" 
            />
            {/* Inner grid lines */}
            <path d="M 45,10 L 50,85 M 20,45 L 70,60" stroke="#06b6d4" strokeWidth="0.2" strokeOpacity="0.4" />
         </svg>
         
         {/* Tech Facility pulsing dot - positioned relatively near Prishtina coords */}
         <div 
           className="absolute bg-rose-600 rounded-full w-4 h-4 shadow-[0_0_20px_rgba(225,29,72,1)]"
           style={{ 
             top: '35%', 
             left: '52%',
             transform: `scale(${dotScale})`,
             opacity: dotOpacity
           }} 
         />
         <div 
           className="absolute border-2 border-rose-600 rounded-full w-12 h-12 shadow-[0_0_15px_rgba(225,29,72,0.8)]"
           style={{ 
             top: 'calc(35% - 16px)', 
             left: 'calc(52% - 16px)',
             transform: `scale(${pulse * 1.5})`,
             opacity: 1 - pulse
           }} 
         />
      </div>
    </AbsoluteFill>
  );
};
