import React, { useEffect, useState } from 'react';
import { rgbStr, type SkyPalette } from '../utils/timeTheme';

interface PixelSkyProps {
  palette: SkyPalette;
}

const STARS = [
  { x: 5, y: 7, s: 3, delay: -1.2 },
  { x: 13, y: 16, s: 4, delay: -2.4 },
  { x: 21, y: 5, s: 3, delay: -0.6 },
  { x: 29, y: 14, s: 4, delay: -3.1 },
  { x: 38, y: 8, s: 3, delay: -1.8 },
  { x: 47, y: 18, s: 5, delay: -0.4 },
  { x: 56, y: 6, s: 3, delay: -2.9 },
  { x: 65, y: 15, s: 4, delay: -1.5 },
  { x: 74, y: 9, s: 3, delay: -3.6 },
  { x: 83, y: 17, s: 4, delay: -0.9 },
  { x: 91, y: 8, s: 3, delay: -2.1 },
  { x: 9, y: 30, s: 3, delay: -1.0 },
  { x: 24, y: 36, s: 4, delay: -2.7 },
  { x: 42, y: 28, s: 3, delay: -0.3 },
  { x: 61, y: 34, s: 4, delay: -3.4 },
  { x: 79, y: 29, s: 3, delay: -1.6 },
  { x: 94, y: 38, s: 4, delay: -2.2 },
  { x: 16, y: 54, s: 3, delay: -0.8 },
  { x: 35, y: 50, s: 4, delay: -3.0 },
  { x: 58, y: 56, s: 3, delay: -1.4 },
  { x: 76, y: 49, s: 4, delay: -2.5 },
  { x: 89, y: 61, s: 3, delay: -0.5 },
];

// Finagotchi-style crisp pixel cloud SVG shapes with two-tone bottom shade via clip-path
const CLOUD_SHAPES = [
  {
    viewBox: '0 0 12 5',
    clip: 'inset(70% 0 0 0)',
    d: 'M6 0h3v1h-3zM2 1h1v1h-1zM4 1h6v1h-6zM1 2h10v1h-10zM0 3h12v1h-12zM1 4h9v1h-9z',
  },
  {
    viewBox: '0 0 16 6',
    clip: 'inset(75% 0 0 0)',
    d: 'M5 0h4v1h-4zM3 1h8v1h-8zM2 2h10v1h-10zM13 2h2v1h-2zM1 3h15v1h-15zM0 4h16v1h-16zM1 5h14v1h-14z',
  },
  {
    viewBox: '0 0 20 5',
    clip: 'inset(70% 0 0 0)',
    d: 'M3 0h4v1h-4zM14 0h4v1h-4zM2 1h6v1h-6zM9 1h1v1h-1zM12 1h7v1h-7zM1 2h19v1h-19zM0 3h20v1h-20zM2 4h16v1h-16z',
  },
];

const PixelCloud: React.FC<{
  shapeIdx: number;
  widthPx: number;
  fill: string;
  shade: string;
  opacity: number;
  style: React.CSSProperties;
}> = ({ shapeIdx, widthPx, fill, shade, opacity, style }) => {
  const shape = CLOUD_SHAPES[shapeIdx % CLOUD_SHAPES.length];
  return (
    <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ ...style, opacity }}>
      <svg
        viewBox={shape.viewBox}
        shapeRendering="crispEdges"
        style={{ width: `${widthPx}px`, display: 'block', overflow: 'visible' }}
        aria-hidden="true"
      >
        <path d={shape.d} fill={fill} />
        <path d={shape.d} fill={shade} style={{ clipPath: shape.clip }} />
      </svg>
    </span>
  );
};

// Crisp 8-bit Pixel Sun
const PixelSun: React.FC<{ opacity: number; xPct: number; yPct: number }> = ({
  opacity,
  xPct,
  yPct,
}) => (
  <div
    className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500"
    style={{ left: `${xPct}%`, top: `${yPct}%`, opacity }}
  >
    {/* Warm solar atmospheric halo */}
    <div
      className="absolute -inset-14 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(255,244,184,0.65) 0%, rgba(255,168,64,0.22) 55%, transparent 75%)' }}
    />
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="relative w-16 h-16 sm:w-24 sm:h-24"
      aria-hidden="true"
    >
      {/* Crisp 8-bit Sun body */}
      <rect x="4" y="1" width="4" height="10" fill="#FFF7D6" />
      <rect x="1" y="4" width="10" height="4" fill="#FFF7D6" />
      <rect x="2" y="2" width="8" height="8" fill="#FFE680" />
      <rect x="3" y="3" width="6" height="6" fill="#FFFBEB" />
    </svg>
  </div>
);

// Crisp 8-bit Pixel Crescent Moon
const PixelMoon: React.FC<{ opacity: number; xPct: number; yPct: number }> = ({
  opacity,
  xPct,
  yPct,
}) => (
  <div
    className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500"
    style={{ left: `${xPct}%`, top: `${yPct}%`, opacity }}
  >
    <div
      className="absolute -inset-12 rounded-full blur-2xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(194,224,255,0.34) 0%, transparent 72%)' }}
    />
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="relative w-14 h-14 sm:w-20 sm:h-20"
      aria-hidden="true"
    >
      {/* Crisp 8-bit Crescent Moon */}
      <path
        d="M5 1h4v1h-2v1h-1v2h-1v2h1v2h1v1h2v1h-4v-1h-2v-1h-1v-2h-1v-2h1v-2h1v-1h2z"
        fill="#E6F2FF"
      />
      <path
        d="M5 1h2v1h-1v1h-1v2h-1v2h1v2h1v1h1v1h-2v-1h-2v-1h-1v-2h-1v-2h1v-2h1v-1h2z"
        fill="#B9D9FA"
        style={{ clipPath: 'inset(65% 0 0 0)' }}
      />
    </svg>
  </div>
);

export const PixelSky: React.FC<PixelSkyProps> = ({ palette }) => {
  const [lean, setLean] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setLean({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Compute Sun arc across 06:00 -> 18:00
  const sunProgress = Math.max(0, Math.min(1, (palette.hour - 5.5) / 13));
  const sunX = 16 + sunProgress * 68;
  const sunY = 34 - Math.sin(sunProgress * Math.PI) * 20;

  // Compute Moon arc across 18:00 -> 06:00
  const nightHour = palette.hour >= 18 ? palette.hour - 18 : palette.hour + 6;
  const moonProgress = Math.max(0, Math.min(1, nightHour / 12));
  const moonX = 18 + moonProgress * 64;
  const moonY = 32 - Math.sin(moonProgress * Math.PI) * 18;

  const cloudFill = rgbStr(palette.cloudFill);
  const cloudShade = rgbStr(palette.cloudShade);
  const skyGradient = `linear-gradient(180deg, ${rgbStr(palette.skyTop)} 0%, ${rgbStr(
    palette.skyMid
  )} 32%, ${rgbStr(palette.skyLow)} 68%, ${rgbStr(palette.skyHorizon)} 100%)`;

  return (
    <>
      {/* Back Sky Layer (z-0): Gradient + Square-Dot Matrix + Celestial Bodies + Stars + Far/Near Clouds */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ background: skyGradient }}
      >
        {/* Authentic Finagotchi conic-gradient 8px square-dot matrix */}
        <div
          className="square-dot-matrix absolute inset-0"
          style={
            {
              '--dot-color': rgbStr(palette.dotColor),
              opacity: palette.dotOpacity,
            } as React.CSSProperties
          }
        />

        {/* Twinkling 8-bit Stars */}
        <div
          className="sky-layer absolute inset-0"
          style={{
            opacity: palette.starOpacity,
            transform: `translate3d(${lean.x * -10}px, ${lean.y * -10 - scrollY * 0.08}px, 0)`,
          }}
        >
          {STARS.map((st, idx) => (
            <span
              key={idx}
              className={`absolute bg-[#cfe6ff] ${idx % 4 === 0 ? 'sky-star-blink' : ''}`}
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: `${st.s}px`,
                height: `${st.s}px`,
                opacity: idx % 3 === 0 ? 0.48 : 0.95,
                animationDelay: `${st.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Celestial Plane: Pixel Sun & Pixel Moon */}
        <div
          className="sky-layer absolute inset-0"
          style={{
            transform: `translate3d(${lean.x * -16}px, ${lean.y * -14 - scrollY * 0.12}px, 0)`,
          }}
        >
          <PixelSun opacity={palette.sunOpacity} xPct={sunX} yPct={sunY} />
          <PixelMoon opacity={palette.moonOpacity} xPct={moonX} yPct={moonY} />
        </div>

        {/* Far Clouds Plane */}
        <div
          className="sky-layer absolute inset-0"
          style={{
            transform: `translate3d(${lean.x * -20}px, ${lean.y * -16 - scrollY * 0.16}px, 0)`,
          }}
        >
          <PixelCloud
            shapeIdx={0}
            widthPx={136}
            fill={cloudFill}
            shade={cloudShade}
            opacity={palette.starOpacity > 0.6 ? 0.18 : 0.52}
            style={{ left: '14%', top: '24%' }}
          />
          <PixelCloud
            shapeIdx={2}
            widthPx={190}
            fill={cloudFill}
            shade={cloudShade}
            opacity={palette.starOpacity > 0.6 ? 0.16 : 0.48}
            style={{ left: '84%', top: '30%' }}
          />
          <PixelCloud
            shapeIdx={1}
            widthPx={156}
            fill={cloudFill}
            shade={cloudShade}
            opacity={palette.starOpacity > 0.6 ? 0.15 : 0.45}
            style={{ left: '48%', top: '62%' }}
          />
        </div>

        {/* Near Clouds Plane */}
        <div
          className="sky-layer absolute inset-0"
          style={{
            transform: `translate3d(${lean.x * -36}px, ${lean.y * -26 - scrollY * 0.28}px, 0)`,
          }}
        >
          <PixelCloud
            shapeIdx={1}
            widthPx={220}
            fill={cloudFill}
            shade={cloudShade}
            opacity={palette.starOpacity > 0.6 ? 0.22 : 0.78}
            style={{ left: '10%', top: '76%' }}
          />
          <PixelCloud
            shapeIdx={2}
            widthPx={260}
            fill={cloudFill}
            shade={cloudShade}
            opacity={palette.starOpacity > 0.6 ? 0.2 : 0.74}
            style={{ left: '88%', top: '82%' }}
          />
        </div>
      </div>

      {/* Foreground Close Cloud Plane (z-20, subtle edge depth passing in front like Finagotchi) */}
      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        <div
          className="sky-layer absolute inset-0"
          style={{
            transform: `translate3d(${lean.x * -54}px, ${lean.y * -36 - scrollY * 0.48}px, 0)`,
          }}
        >
          <PixelCloud
            shapeIdx={0}
            widthPx={240}
            fill={cloudFill}
            shade={cloudShade}
            opacity={palette.starOpacity > 0.6 ? 0.1 : 0.42}
            style={{ left: '96%', top: '54%' }}
          />
        </div>
      </div>
    </>
  );
};
