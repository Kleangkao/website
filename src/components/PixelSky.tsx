import React, { useEffect, useState } from 'react';
import { rgbStr, type SkyPalette } from '../utils/timeTheme';

interface PixelSkyProps {
  palette: SkyPalette;
}

const STARS = [
  { x: 5, y: 6, s: 3, delay: -1.2 },
  { x: 12, y: 15, s: 4, delay: -2.4 },
  { x: 19, y: 5, s: 3, delay: -0.6 },
  { x: 28, y: 13, s: 4, delay: -3.1 },
  { x: 37, y: 7, s: 3, delay: -1.8 },
  { x: 46, y: 16, s: 5, delay: -0.4 },
  { x: 55, y: 6, s: 3, delay: -2.9 },
  { x: 64, y: 14, s: 4, delay: -1.5 },
  { x: 73, y: 8, s: 3, delay: -3.6 },
  { x: 82, y: 16, s: 4, delay: -0.9 },
  { x: 91, y: 7, s: 3, delay: -2.1 },
  { x: 8, y: 30, s: 3, delay: -1.0 },
  { x: 23, y: 36, s: 4, delay: -2.7 },
  { x: 41, y: 27, s: 3, delay: -0.3 },
  { x: 60, y: 33, s: 4, delay: -3.4 },
  { x: 78, y: 28, s: 3, delay: -1.6 },
  { x: 94, y: 37, s: 4, delay: -2.2 },
  { x: 15, y: 56, s: 3, delay: -0.8 },
  { x: 34, y: 52, s: 4, delay: -3.0 },
  { x: 57, y: 58, s: 3, delay: -1.4 },
  { x: 75, y: 50, s: 4, delay: -2.5 },
  { x: 89, y: 63, s: 3, delay: -0.5 },
  { x: 11, y: 78, s: 4, delay: -1.9 },
  { x: 48, y: 82, s: 3, delay: -2.8 },
  { x: 84, y: 86, s: 4, delay: -0.7 },
];

// 4 distinct crisp pixel cloud silhouettes with two-tone bottom shading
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
  {
    viewBox: '0 0 24 6',
    clip: 'inset(72% 0 0 0)',
    d: 'M7 0h5v1h-5zM15 1h4v1h-4zM5 1h9v1h-9zM3 2h17v1h-17zM1 3h22v1h-22zM0 4h24v1h-24zM2 5h20v1h-20z',
  },
];

interface CloudDef {
  shapeIdx: number;
  left: string;
  topPx: number;
  widthPx: number;
  opacityDay: number;
  opacityNight: number;
}

// Sparse, breathable Finagotchi-style pixel clouds positioned clear of hero headlines
const FAR_CLOUDS: CloudDef[] = [
  { shapeIdx: 0, left: '12%', topPx: 330, widthPx: 112, opacityDay: 0.34, opacityNight: 0.14 },
  { shapeIdx: 2, left: '88%', topPx: 360, widthPx: 164, opacityDay: 0.38, opacityNight: 0.13 },
  { shapeIdx: 1, left: '18%', topPx: 920, widthPx: 148, opacityDay: 0.42, opacityNight: 0.14 },
];

const NEAR_CLOUDS: CloudDef[] = [
  { shapeIdx: 1, left: '88%', topPx: 620, widthPx: 196, opacityDay: 0.76, opacityNight: 0.2 },
  { shapeIdx: 2, left: '10%', topPx: 1180, widthPx: 224, opacityDay: 0.76, opacityNight: 0.18 },
];

const FRONT_CLOUDS: CloudDef[] = [
  { shapeIdx: 0, left: '95%', topPx: 980, widthPx: 210, opacityDay: 0.65, opacityNight: 0.14 },
];

const PixelCloud: React.FC<{
  cloud: CloudDef;
  fill: string;
  shade: string;
  isNightish: boolean;
}> = ({ cloud, fill, shade, isNightish }) => {
  const shape = CLOUD_SHAPES[cloud.shapeIdx % CLOUD_SHAPES.length];
  return (
    <span
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: cloud.left,
        top: `${cloud.topPx}px`,
        opacity: isNightish ? cloud.opacityNight : cloud.opacityDay,
      }}
    >
      <svg
        viewBox={shape.viewBox}
        shapeRendering="crispEdges"
        style={{ width: `${cloud.widthPx}px`, display: 'block', overflow: 'visible' }}
        aria-hidden="true"
      >
        <path d={shape.d} fill={fill} />
        <path d={shape.d} fill={shade} style={{ clipPath: shape.clip }} />
      </svg>
    </span>
  );
};

// Refined 20x20 Crisp 8-bit Pixel Sun (rounded disc + delicate stepped rays + warm two-tone shading)
const PixelSun: React.FC<{ opacity: number; xPct: number; yPct: number }> = ({
  opacity,
  xPct,
  yPct,
}) => (
  <div
    className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500"
    style={{ left: `${xPct}%`, top: `${yPct}%`, opacity }}
  >
    {/* Soft multi-layered solar atmosphere */}
    <div
      className="absolute -inset-20 rounded-full blur-3xl pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(255,250,210,0.78) 0%, rgba(255,196,76,0.34) 45%, transparent 72%)',
      }}
    />
    <svg
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      className="relative w-20 h-20 sm:w-28 sm:h-28"
      aria-hidden="true"
    >
      {/* Delicate 8-bit Cardinal & Diagonal Rays */}
      <rect x="9" y="0" width="2" height="2" fill="#FFF7D6" opacity="0.9" />
      <rect x="9" y="18" width="2" height="2" fill="#FFE082" opacity="0.85" />
      <rect x="0" y="9" width="2" height="2" fill="#FFF7D6" opacity="0.9" />
      <rect x="18" y="9" width="2" height="2" fill="#FFF7D6" opacity="0.9" />
      <rect x="3" y="3" width="1" height="1" fill="#FFF7D6" opacity="0.75" />
      <rect x="16" y="3" width="1" height="1" fill="#FFF7D6" opacity="0.75" />
      <rect x="3" y="16" width="1" height="1" fill="#FFE082" opacity="0.7" />
      <rect x="16" y="16" width="1" height="1" fill="#FFE082" opacity="0.7" />

      {/* Outer Warm Golden Ring (smooth rounded pixel circle) */}
      <path
        d="M7 4h6v1h2v2h1v6h-1v2h-2v1H7v-1H5v-2H4V7h1V5h2V4z"
        fill="#FFD54F"
      />
      {/* Bright Sunlit Core */}
      <path
        d="M7 5h6v1h1v1h1v6h-1v1h-1v1H7v-1H6v-1H5V7h1V6h1V5z"
        fill="#FFF3B0"
      />
      {/* Top-Left Specular Pixel Highlight */}
      <path d="M7 6h4v1H7V6zM6 7h2v2H6V7z" fill="#FFFFFF" />
      {/* Subtle Warm Bottom Shade matching PixelCloud two-tone craft */}
      <path
        d="M7 4h6v1h2v2h1v6h-1v2h-2v1H7v-1H5v-2H4V7h1V5h2V4z"
        fill="#F59E0B"
        opacity="0.35"
        style={{ clipPath: 'inset(72% 0 0 0)' }}
      />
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
      className="absolute -inset-14 rounded-full blur-2xl pointer-events-none"
      style={{
        background: 'radial-gradient(circle, rgba(194,224,255,0.38) 0%, transparent 72%)',
      }}
    />
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="relative w-14 h-14 sm:w-20 sm:h-20"
      aria-hidden="true"
    >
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
  // Scroll-only depth parallax (NO mouse-tracking shift!)
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep sun & moon arcing cleanly across the upper-right sky so bright discs never sit behind hero copy
  const sunProgress = Math.max(0, Math.min(1, (palette.hour - 5.5) / 13));
  const sunX = 64 + sunProgress * 26;
  const sunY = 17 - Math.sin(sunProgress * Math.PI) * 7.5;

  const nightHour = palette.hour >= 18 ? palette.hour - 18 : palette.hour + 6;
  const moonProgress = Math.max(0, Math.min(1, nightHour / 12));
  const moonX = 64 + moonProgress * 24;
  const moonY = 16 - Math.sin(moonProgress * Math.PI) * 6.5;

  const cloudFill = rgbStr(palette.cloudFill);
  const cloudShade = rgbStr(palette.cloudShade);
  const isNightish = palette.starOpacity > 0.55;

  const skyGradient = `linear-gradient(180deg, ${rgbStr(palette.skyTop)} 0%, ${rgbStr(
    palette.skyMid
  )} 34%, ${rgbStr(palette.skyLow)} 70%, ${rgbStr(palette.skyHorizon)} 100%)`;

  return (
    <>
      {/* Back Sky Layer (z-0): Gradient + Glowing Center Aura Orb + Visible Square-Dot Matrix + Stars + Sun/Moon + Far & Near Clouds */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ background: skyGradient }}
      >
        {/* Finagotchi-inspired Blurred Radial Glow Orb radiating behind Hero */}
        <div
          className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[780px] h-[560px] rounded-full blur-[110px]"
          style={{
            background: `radial-gradient(circle, ${rgbStr(
              palette.auraColor,
              palette.auraOpacity
            )} 0%, ${rgbStr(palette.auraColor, palette.auraOpacity * 0.35)} 48%, transparent 74%)`,
            transform: `translate3d(0px, ${-scrollY * 0.14}px, 0px)`,
          }}
        />

        {/* Authentic Finagotchi Square-Dot Matrix — subtle opacity & fades out smoothly on scroll */}
        <div
          className="square-dot-matrix absolute inset-0 transition-opacity duration-300"
          style={
            {
              '--dot-color': rgbStr(palette.dotColor),
              opacity: Math.min(0.085, palette.dotOpacity) * Math.max(0, 1 - scrollY / 520),
            } as React.CSSProperties
          }
        />

        {/* Twinkling 8-bit Stars (scroll-only) */}
        <div
          className="absolute inset-0"
          style={{
            opacity: palette.starOpacity,
            transform: `translate3d(0px, ${-scrollY * 0.12}px, 0px)`,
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
          className="absolute inset-0"
          style={{ transform: `translate3d(0px, ${-scrollY * 0.15}px, 0px)` }}
        >
          <PixelSun opacity={palette.sunOpacity} xPct={sunX} yPct={sunY} />
          <PixelMoon opacity={palette.moonOpacity} xPct={moonX} yPct={moonY} />
        </div>

        {/* Far Clouds (0.28x scroll speed, soft atmospheric opacity) */}
        <div
          className="absolute inset-0"
          style={{ transform: `translate3d(0px, ${-scrollY * 0.28}px, 0px)` }}
        >
          {FAR_CLOUDS.map((c, i) => (
            <PixelCloud key={`far-${i}`} cloud={c} fill={cloudFill} shade={cloudShade} isNightish={isNightish} />
          ))}
        </div>

        {/* Near Clouds (0.52x scroll speed, denser & more solid) */}
        <div
          className="absolute inset-0"
          style={{ transform: `translate3d(0px, ${-scrollY * 0.52}px, 0px)` }}
        >
          {NEAR_CLOUDS.map((c, i) => (
            <PixelCloud key={`near-${i}`} cloud={c} fill={cloudFill} shade={cloudShade} isNightish={isNightish} />
          ))}
        </div>

        {/* Closest Parallax Clouds (0.85x scroll speed, strictly behind main content at z-0) */}
        <div
          className="absolute inset-0"
          style={{ transform: `translate3d(0px, ${-scrollY * 0.85}px, 0px)` }}
        >
          {FRONT_CLOUDS.map((c, i) => (
            <PixelCloud key={`front-${i}`} cloud={c} fill={cloudFill} shade={cloudShade} isNightish={isNightish} />
          ))}
        </div>
      </div>
    </>
  );
};
