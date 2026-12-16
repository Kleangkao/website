import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Sparkles,
  Volume2,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatHourToClock, type SkyPalette } from '../utils/timeTheme';
import { WHEEL_PRESETS } from '../types/combo';

interface HeroSectionProps {
  palette: SkyPalette;
  isAutoTime: boolean;
  onSelectAuto: () => void;
  onScrubHour: (hour: number) => void;
  onSelectPresetId: (presetId: string) => void;
  onOpenPot: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  palette,
  isAutoTime,
  onSelectAuto,
  onScrubHour,
  onSelectPresetId,
  onOpenPot,
}) => {
  const isLight = palette.isDarkText;
  const { accent } = palette;
  const clockStr = formatHourToClock(palette.hour);
  const count = WHEEL_PRESETS.length;
  const stepAngle = 360 / count;

  const [angle, setAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const draggingRef = useRef(false);
  const didDragRef = useRef(false);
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
        if (Math.abs(targetOffsetRef.current) > 0.05) {
          const step = targetOffsetRef.current * Math.min(1, dt * 8);
          next += step;
          targetOffsetRef.current -= step;
        }
        if (!isPaused && !draggingRef.current) {
          next -= dt * 11;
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
    didDragRef.current = false;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    if (Math.abs(dx) > 3) didDragRef.current = true;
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
          <strong>kleangkao.inc</strong> Motion Library &amp; Mixing Pot.
          Preview 100 video presets, inspect their anatomy, and copy exact recipes for your AI agent.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenPot}
            className="inline-flex items-center justify-center rounded-full min-h-[46px] px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#0b2858]/50 hover:bg-[#0b2858]/70 text-white border border-white/25 backdrop-blur-md transition cursor-pointer"
          >
            Mixing Pot 1→2→3
          </button>

          <a
            href="#combo-lab"
            style={{ backgroundColor: accent.ctaBg, color: accent.ctaText }}
            className="inline-flex items-center gap-2.5 rounded-full min-h-[46px] pl-6 pr-2 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition hover:brightness-105"
          >
            <span>Explore 100 Presets</span>
            <span
              style={{ backgroundColor: accent.ctaBadgeBg, color: accent.ctaBadgeText }}
              className="flex h-8 w-8 items-center justify-center rounded-full"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </motion.div>

      {/* Interactive 3D Curved Card Wheel */}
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
            {WHEEL_PRESETS.map((card, i) => {
              const cardAngle = i * stepAngle;
              const isAccent = card.theme === 'accent';
              const baseClass =
                card.theme === 'dark'
                  ? 'bg-[#0c121e]/92 text-white border border-white/15 shadow-[0_18px_36px_rgba(4,12,28,0.42)]'
                  : card.theme === 'white'
                    ? 'bg-white/95 text-[#0b192c] border border-white/80 shadow-[0_18px_36px_rgba(11,40,88,0.18)]'
                    : 'border border-white/25 shadow-[0_18px_36px_rgba(11,40,88,0.28)]';

              const icon =
                card.combo.category === 'subtitle' ? (
                  <Sparkles className="h-3.5 w-3.5" />
                ) : card.badge === 'SFX SYNC' ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <Layers className="h-3.5 w-3.5" />
                );

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    if (!didDragRef.current) onSelectPresetId(card.presetId);
                  }}
                  className={`absolute inset-0 rounded-[16px] p-3 text-left flex flex-col justify-between transition-transform hover:scale-105 cursor-pointer ${baseClass}`}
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
                    <span className="opacity-80">{icon}</span>
                  </div>

                  <div>
                    <div className="text-lg font-bold tracking-tight leading-none">{card.metric}</div>
                    <div className="text-[11px] font-semibold mt-1 leading-tight opacity-90">
                      {card.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-1 flex items-center justify-center gap-3 text-[11px] font-mono text-white/80">
          <button
            type="button"
            onClick={() => nudgeWheel(1)}
            aria-label="Rotate wheel left"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0b2858]/45 hover:bg-[#0b2858]/70 border border-white/20 backdrop-blur-md cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="opacity-85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.2)]">
            {isPaused ? 'Click any card to inspect recipe' : 'Hover to pause · Drag to spin'}
          </span>
          <button
            type="button"
            onClick={() => nudgeWheel(-1)}
            aria-label="Rotate wheel right"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0b2858]/45 hover:bg-[#0b2858]/70 border border-white/20 backdrop-blur-md cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Compact 1-Row 24h Sky Time Bar */}
      <div className="mt-6 flex justify-center">
        <div
          className={`w-full max-w-3xl rounded-2xl sm:rounded-full px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
            isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white'
          }`}
        >
          <div className="inline-flex items-center gap-1.5 font-semibold shrink-0">
            <Clock className="h-3.5 w-3.5 opacity-75" />
            <span className="font-mono text-xs">{clockStr}</span>
            <span className="opacity-70">· {palette.labelEn}</span>
          </div>

          <input
            type="range"
            min={0}
            max={23.95}
            step={0.05}
            value={palette.hour}
            onChange={(e) => onScrubHour(parseFloat(e.target.value))}
            aria-label="Scrub 24-hour sky theme"
            className="w-full sm:flex-1 cursor-pointer"
            style={{ accentColor: accent.ctaBg }}
          />

          <div className="flex items-center gap-1 shrink-0">
            {[
              { label: 'Auto', action: onSelectAuto, active: isAutoTime },
              {
                label: 'Morning',
                action: () => onScrubHour(6.5),
                active: !isAutoTime && palette.hour >= 5 && palette.hour < 9,
              },
              {
                label: 'Midday',
                action: () => onScrubHour(11.5),
                active: !isAutoTime && palette.hour >= 9 && palette.hour < 17,
              },
              {
                label: 'Night',
                action: () => onScrubHour(21.5),
                active: !isAutoTime && (palette.hour >= 19 || palette.hour < 5),
              },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={btn.action}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition ${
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
      </div>
    </section>
  );
};
