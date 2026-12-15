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

// Rich multi-plane cloud distribution spanning down the page (scroll-only depth!)
const FAR_CLOUDS: CloudDef[] = [
  { shapeIdx: 0, left: '12%', topPx: 170, widthPx: 130, opacityDay: 0.48, opacityNight: 0.16 },
  { shapeIdx: 2, left: '84%', topPx: 210, widthPx: 185, opacityDay: 0.45, opacityNight: 0.15 },
  { shapeIdx: 1, left: '52%', topPx: 420, widthPx: 160, opacityDay: 0.42, opacityNight: 0.14 },
  { shapeIdx: 3, left: '22%', topPx: 760, widthPx: 220, opacityDay: 0.46, opacityNight: 0.15 },
  { shapeIdx: 0, left: '78%', topPx: 980, widthPx: 145, opacityDay: 0.44, opacityNight: 0.14 },
];

const NEAR_CLOUDS: CloudDef[] = [
  { shapeIdx: 3, left: '8%', topPx: 490, widthPx: 280, opacityDay: 0.84, opacityNight: 0.24 },
  { shapeIdx: 2, left: '90%', topPx: 540, widthPx: 260, opacityDay: 0.82, opacityNight: 0.22 },
  { shapeIdx: 1, left: '28%', topPx: 640, widthPx: 210, opacityDay: 0.78, opacityNight: 0.2 },
  { shapeIdx: 3, left: '72%', topPx: 1080, widthPx: 290, opacityDay: 0.8, opacityNight: 0.22 },
  { shapeIdx: 2, left: '14%', topPx: 1380, widthPx: 240, opacityDay: 0.78, opacityNight: 0.2 },
];

const FRONT_CLOUDS: CloudDef[] = [
  { shapeIdx: 3, left: '4%', topPx: 710, widthPx: 320, opacityDay: 0.92, opacityNight: 0.2 },
  { shapeIdx: 2, left: '95%', topPx: 760, widthPx: 300, opacityDay: 0.9, opacityNight: 0.18 },
  { shapeIdx: 1, left: '93%', topPx: 1520, widthPx: 260, opacityDay: 0.82, opacityNight: 0.16 },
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
    <div
      className="absolute -inset-16 rounded-full blur-3xl pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(255,248,196,0.72) 0%, rgba(255,180,60,0.28) 52%, transparent 74%)',
      }}
    />
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="relative w-16 h-16 sm:w-24 sm:h-24"
      aria-hidden="true"
    >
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

  const sunProgress = Math.max(0, Math.min(1, (palette.hour - 5.5) / 13));
  const sunX = 16 + sunProgress * 68;
  const sunY = 26 - Math.sin(sunProgress * Math.PI) * 14;

  const nightHour = palette.hour >= 18 ? palette.hour - 18 : palette.hour + 6;
  const moonProgress = Math.max(0, Math.min(1, nightHour / 12));
  const moonX = 18 + moonProgress * 64;
  const moonY = 24 - Math.sin(moonProgress * Math.PI) * 12;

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

        {/* Authentic Conic-Gradient 8px Square-Dot Matrix */}
        <div
          className="square-dot-matrix absolute inset-0"
          style={
            {
              '--dot-color': rgbStr(palette.dotColor),
              opacity: palette.dotOpacity,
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
      </div>

      {/* Foreground Close Clouds (z-20, 0.85x scroll speed passing near edges) */}
      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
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
