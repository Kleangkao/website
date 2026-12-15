import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Sparkles,
  Volume2,
  Layers,
  Film,
  Zap,
  Wand2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatHourToClock, type SkyPalette } from '../utils/timeTheme';

interface HeroSectionProps {
  palette: SkyPalette;
  isAutoTime: boolean;
  onSelectAuto: () => void;
  onScrubHour: (hour: number) => void;
}

interface WheelCard {
  id: string;
  badge: string;
  title: string;
  metric: string;
  theme: 'white' | 'dark' | 'accent';
  icon: React.ReactNode;
}

const WHEEL_CARDS: WheelCard[] = [
  { id: 'c1', badge: 'SUBTITLE', title: 'Pop + Bounce', metric: '0.65s', theme: 'white', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'c2', badge: 'INSERT', title: 'Slide + Float', metric: '60 FPS', theme: 'dark', icon: <Layers className="h-3.5 w-3.5" /> },
  { id: 'c3', badge: 'SFX SYNC', title: 'Audio + Motion', metric: '4 SFX', theme: 'accent', icon: <Volume2 className="h-3.5 w-3.5" /> },
  { id: 'c4', badge: 'FREE', title: 'Creator Pack', metric: '100%', theme: 'white', icon: <Film className="h-3.5 w-3.5" /> },
  { id: 'c5', badge: 'ZOOM', title: 'Slow Scale-Up', metric: '1.07x', theme: 'dark', icon: <Zap className="h-3.5 w-3.5" /> },
  { id: 'c6', badge: 'COMBO', title: 'Mix 3 Effects', metric: '3-in-1', theme: 'accent', icon: <Wand2 className="h-3.5 w-3.5" /> },
  { id: 'c7', badge: 'SNAP', title: 'Whip Curve', metric: '0.28s', theme: 'white', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'c8', badge: 'ARCHIVE', title: 'kleangkao.inc', metric: 'V2.0', theme: 'dark', icon: <Layers className="h-3.5 w-3.5" /> },
  { id: 'c9', badge: 'SUBTITLE', title: 'Fade + Pop', metric: '0.50s', theme: 'white', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'c10', badge: 'SFX', title: 'Whoosh + Click', metric: 'SYNC', theme: 'accent', icon: <Volume2 className="h-3.5 w-3.5" /> },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  palette,
  isAutoTime,
  onSelectAuto,
  onScrubHour,
}) => {
  const isLight = palette.isDarkText;
  const { accent } = palette;
  const clockStr = formatHourToClock(palette.hour);
  const count = WHEEL_CARDS.length;
  const stepAngle = 360 / count;

  // Interactive 3D Wheel state: auto-spins smoothly, pauses on hover, supports drag & arrow nudge
  const [angle, setAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const targetOffsetRef = useRef(0);

  useEffect(() => {
    let rafId: number;
    let lastTs = performance.now();

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      setAngle((prev) => {
        let next = prev;
        // Smoothly ease any arrow-button nudge
        if (Math.abs(targetOffsetRef.current) > 0.05) {
          const step = targetOffsetRef.current * Math.min(1, dt * 8);
          next += step;
          targetOffsetRef.current -= step;
        }
        // Auto-rotate gently when not hovered and not dragging
        if (!isPaused && !draggingRef.current) {
          next -= dt * 11; // ~11 deg/sec smooth continuous spin
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    setAngle((prev) => prev + dx * 0.35);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const nudgeWheel = (dir: 1 | -1) => {
    targetOffsetRef.current += dir * stepAngle;
  };

  return (
    <section className="mx-auto max-w-[1160px] px-5 pt-14 sm:pt-20 pb-10 text-center">
      {/* Centered Editorial Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl space-y-4"
      >
        <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-medium tracking-[-0.045em] leading-[1.02] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.16)]">
          Motion, video
          <br />
          <span className="opacity-85">&amp; craft within reach.</span>
        </h1>

        <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.14)]">
          คลังผลงานและ <strong>Motion Combo Builder</strong> ของ kleangkao.inc
          ลองผสมท่าอนิเมชันพร้อมเสียงประกอบจริงได้ทันที ไม่ต้องจำชื่อเทคนิค
        </p>

        {/* Dual Pill CTAs synced with Adaptive 4-Color CI */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#works"
            className="inline-flex items-center justify-center rounded-full min-h-[46px] px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#0b2858]/50 hover:bg-[#0b2858]/70 text-white border border-white/25 backdrop-blur-md transition"
          >
            View Works
          </a>

          <a
            href="#combo-lab"
            style={{ backgroundColor: accent.ctaBg, color: accent.ctaText }}
            className="inline-flex items-center gap-2.5 rounded-full min-h-[46px] pl-6 pr-2 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition hover:brightness-105"
          >
            <span>Try Combo Lab</span>
            <span
              style={{ backgroundColor: accent.ctaBadgeBg, color: accent.ctaBadgeText }}
              className="flex h-8 w-8 items-center justify-center rounded-full"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </motion.div>

      {/* Compact Interactive 3D Curved Card Wheel (Hover to Pause · Drag or Click Arrows to Spin) */}
      <div
        className="relative mx-auto mt-8 sm:mt-10 max-w-[920px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          draggingRef.current = false;
        }}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="wheel-scene relative h-[176px] sm:h-[192px] w-full flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing select-none touch-pan-y"
        >
          <div
            className="relative w-[124px] sm:w-[138px] h-[108px] sm:h-[118px]"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${angle}deg)`,
            }}
          >
            {WHEEL_CARDS.map((card, i) => {
              const cardAngle = i * stepAngle;
              const isAccent = card.theme === 'accent';
              const baseClass =
                card.theme === 'dark'
                  ? 'bg-[#0c121e]/92 text-white border border-white/15 shadow-[0_18px_36px_rgba(4,12,28,0.42)]'
                  : card.theme === 'white'
                    ? 'bg-white/95 text-[#0b192c] border border-white/80 shadow-[0_18px_36px_rgba(11,40,88,0.18)]'
                    : 'border border-white/25 shadow-[0_18px_36px_rgba(11,40,88,0.28)]';

              return (
                <a
                  key={card.id}
                  href="#combo-lab"
                  draggable={false}
                  className={`absolute inset-0 rounded-[16px] p-3 text-left flex flex-col justify-between transition-transform hover:scale-105 ${baseClass}`}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(260px)`,
                    backfaceVisibility: 'hidden',
                    ...(isAccent
                      ? { background: accent.cardAccentBg, color: accent.cardAccentText }
                      : {}),
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] font-bold tracking-wider opacity-70">
                      {card.badge}
                    </span>
                    <span className="opacity-80">{card.icon}</span>
                  </div>

                  <div>
                    <div className="text-lg font-bold tracking-tight leading-none">{card.metric}</div>
                    <div className="text-[11px] font-semibold mt-1 leading-tight opacity-90">
                      {card.title}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Subtle Wheel Navigation Controls */}
        <div className="mt-1 flex items-center justify-center gap-3 text-[11px] font-mono text-white/80">
          <button
            type="button"
            onClick={() => nudgeWheel(1)}
            aria-label="หมุนวงล้อไปทางซ้าย"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0b2858]/45 hover:bg-[#0b2858]/70 border border-white/20 backdrop-blur-md cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="opacity-85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.2)]">
            {isPaused ? 'PAUSED · ลากเพื่อหมุนดูการ์ด' : 'ลากหรือชี้เมาส์เพื่อหยุดวงล้อ'}
          </span>
          <button
            type="button"
            onClick={() => nudgeWheel(-1)}
            aria-label="หมุนวงล้อไปทางขวา"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0b2858]/45 hover:bg-[#0b2858]/70 border border-white/20 backdrop-blur-md cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Clean Single 24h Sky Time Scrubber */}
      <div className="mt-7 flex justify-center">
        <div
          className={`w-full max-w-xl rounded-[20px] p-4 space-y-2.5 text-left ${
            isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-1.5 font-semibold">
              <Clock className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono text-sm">{clockStr}</span>
              <span className="opacity-75">· {palette.labelTh}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {[
                { label: 'Auto', action: onSelectAuto, active: isAutoTime },
                {
                  label: 'เช้ามืด',
                  action: () => onScrubHour(6.5),
                  active: !isAutoTime && palette.hour >= 5 && palette.hour < 9,
                },
                {
                  label: 'กลางวัน',
                  action: () => onScrubHour(11.5),
                  active: !isAutoTime && palette.hour >= 9 && palette.hour < 17,
                },
                {
                  label: 'กลางคืน',
                  action: () => onScrubHour(21.5),
                  active: !isAutoTime && (palette.hour >= 19 || palette.hour < 5),
                },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={btn.action}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    btn.active
                      ? isLight
                        ? 'bg-[#0b2858] text-white'
                        : 'bg-[#8dc9f6] text-[#0b2858]'
                      : isLight
                        ? 'bg-[#0b2858]/10 hover:bg-[#0b2858]/18'
                        : 'bg-white/12 hover:bg-white/22'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={23.95}
              step={0.05}
              value={palette.hour}
              onChange={(e) => onScrubHour(parseFloat(e.target.value))}
              aria-label="เลื่อนเวลาเพื่อดูการเปลี่ยนสีท้องฟ้า"
              className="w-full cursor-pointer"
              style={{ accentColor: accent.ctaBg }}
            />
            <div className="flex justify-between font-mono text-[10px] opacity-60">
              <span>00:00 กลางคืน</span>
              <span>06:30 ฟ้าสาง</span>
              <span>12:00 ส้ม-เหลือง</span>
              <span>18:00 พลบค่ำ</span>
              <span>24:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
