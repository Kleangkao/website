import React, { useEffect, useState } from 'react';
import type { TimePhase } from '../utils/timeTheme';

interface PixelSkyProps {
  phase: TimePhase;
}

const STARS = [
  { x: 6, y: 8, s: 3, blink: true },
  { x: 14, y: 18, s: 4, blink: false },
  { x: 22, y: 6, s: 3, blink: false },
  { x: 31, y: 14, s: 4, blink: true },
  { x: 42, y: 9, s: 3, blink: false },
  { x: 54, y: 16, s: 5, blink: false },
  { x: 63, y: 7, s: 3, blink: true },
  { x: 74, y: 19, s: 4, blink: false },
  { x: 83, y: 11, s: 3, blink: false },
  { x: 92, y: 15, s: 4, blink: true },
  { x: 11, y: 34, s: 3, blink: false },
  { x: 27, y: 42, s: 4, blink: true },
  { x: 48, y: 31, s: 3, blink: false },
  { x: 69, y: 38, s: 4, blink: false },
  { x: 87, y: 33, s: 3, blink: true },
  { x: 18, y: 62, s: 3, blink: false },
  { x: 39, y: 58, s: 4, blink: true },
  { x: 61, y: 66, s: 3, blink: false },
  { x: 79, y: 54, s: 4, blink: false },
  { x: 94, y: 68, s: 3, blink: true },
];

const PixelCloud: React.FC<{
  className?: string;
  opacity?: number;
  tint?: string;
  shade?: string;
}> = ({ className = '', opacity = 0.85, tint = '#ffffff', shade = '#bdd7f0' }) => (
  <svg
    viewBox="0 0 64 24"
    shapeRendering="crispEdges"
    className={className}
    style={{ opacity }}
    aria-hidden="true"
  >
    {/* Crisp 8-bit cloud body */}
    <rect x="16" y="4" width="24" height="4" fill={tint} />
    <rect x="12" y="8" width="36" height="4" fill={tint} />
    <rect x="4" y="12" width="52" height="4" fill={tint} />
    <rect x="8" y="16" width="48" height="4" fill={shade} />
    <rect x="16" y="20" width="32" height="2" fill={shade} />
  </svg>
);

export const PixelSky: React.FC<PixelSkyProps> = ({ phase }) => {
  const [lean, setLean] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setLean({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const isNight = phase === 'night';
  const isMorning = phase === 'morning';

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Subtle 8x8 Pixel Grid Texture */}
      <div
        className={`absolute inset-0 ${
          isNight ? 'pixel-grid-overlay' : 'pixel-grid-overlay-dark'
        }`}
      />

      {/* Twinkling 8-bit Stars (visible in Night & subtle in Morning) */}
      <div
        className="parallax-plane absolute inset-0"
        style={{
          transform: `translate3d(${lean.x * -14}px, ${lean.y * -14}px, 0)`,
          opacity: isNight ? 1 : isMorning ? 0.35 : 0,
          transition: 'opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {STARS.map((st, idx) => (
          <div
            key={idx}
            className={`absolute bg-[#cfe6ff] ${st.blink ? 'sky-star-blink' : ''}`}
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: `${st.s}px`,
              height: `${st.s}px`,
            }}
          />
        ))}
      </div>

      {/* Far Cloud Plane */}
      <div
        className="parallax-plane absolute inset-0"
        style={{
          transform: `translate3d(${lean.x * -24}px, ${lean.y * -18}px, 0)`,
        }}
      >
        <PixelCloud
          className="absolute top-[14%] left-[6%] w-40 sm:w-56"
          opacity={isNight ? 0.12 : 0.65}
          tint={isMorning ? '#fff4e6' : '#ffffff'}
          shade={isMorning ? '#e8c4a2' : '#bdd7f0'}
        />
        <PixelCloud
          className="absolute top-[22%] right-[8%] w-44 sm:w-64"
          opacity={isNight ? 0.1 : 0.55}
          tint={isMorning ? '#fff4e6' : '#ffffff'}
          shade={isMorning ? '#e8c4a2' : '#bdd7f0'}
        />
      </div>

      {/* Near Cloud Plane */}
      <div
        className="parallax-plane absolute inset-0"
        style={{
          transform: `translate3d(${lean.x * -42}px, ${lean.y * -28}px, 0)`,
        }}
      >
        <PixelCloud
          className="absolute bottom-[18%] left-[12%] w-48 sm:w-72"
          opacity={isNight ? 0.08 : 0.8}
          tint={isMorning ? '#fff7ed' : '#ffffff'}
          shade={isMorning ? '#e5bea0' : '#c2d9ef'}
        />
        <PixelCloud
          className="absolute bottom-[10%] right-[10%] w-36 sm:w-52"
          opacity={isNight ? 0.09 : 0.72}
          tint={isMorning ? '#fff7ed' : '#ffffff'}
          shade={isMorning ? '#e5bea0' : '#c2d9ef'}
        />
      </div>
    </div>
  );
};
