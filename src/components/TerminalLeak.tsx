import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const TerminalLeak: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  
  const terms = ['Neural Mesh', 'Quantum Logic', '12Brain_Alpha', 'Ghost Node', 'Echo Protocol', 'Black Ice', 'Zero Day', 'SysAdmin Override', 'Subroutine 0x99A', 'Farewell Dossier', 'Midnight Protocol'];
  
  // Scrolling effect
  const translateY = interpolate(frame, [0, 300], [0, -800]);
  
  // Cross-dissolve opacity
  const opacity = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill className="bg-slate-950 font-mono text-cyan-500 overflow-hidden" style={{ opacity }}>
      <div 
        className="w-full flex flex-col items-start px-12 pt-[60vh] text-5xl leading-[1.5] shadow-cyan-500/50 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]"
        style={{ transform: `translateY(${translateY}px)` }}
      >
        {Array.from({ length: 4 }).map((_, blockIdx) => (
          <React.Fragment key={blockIdx}>
            {terms.map((t, i) => (
              <div key={`${blockIdx}-${i}`}>{'>'} [DECRYPTING]... {t}</div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};
