import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeftRight, Sparkles, Play, RotateCcw } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

export interface MotionPreset {
  id: string;
  fromCode: string;
  toCode: string;
  fromLabel: string;
  toLabel: string;
  fromMeta: string;
  toMeta: string;
  statusTitle: string;
  statusSub: string;
  highlightText: string;
  durationSec: number;
  ease: [number, number, number, number] | 'linear';
  isSpring?: boolean;
}

const PRESETS: MotionPreset[] = [
  {
    id: 'spring',
    fromCode: 'LIN',
    toCode: 'SPR',
    fromLabel: 'Linear Curve',
    toLabel: 'Spring Physics',
    fromMeta: 'STIFFNESS 280',
    toMeta: 'DAMPING 22',
    statusTitle: 'FPS 60.0',
    statusSub: 'Motion Lab',
    highlightText: 'SPRING IN 1.40S',
    durationSec: 1.4,
    ease: [0.22, 1, 0.36, 1],
    isSpring: true,
  },
  {
    id: 'bezier',
    fromCode: 'KAO',
    toCode: 'LAB',
    fromLabel: 'Kleangkao',
    toLabel: 'Interactive',
    fromMeta: 'WORKS & DATA',
    toMeta: 'MOTION SPEC',
    statusTitle: 'EASE OUT',
    statusSub: 'Cubic-Bezier',
    highlightText: 'DEMO READY 100%',
    durationSec: 1.1,
    ease: [0.16, 1, 0.3, 1],
  },
];

interface HardwareMotionWidgetProps {
  onSelectPreset?: (presetId: string) => void;
}

export const HardwareMotionWidget: React.FC<HardwareMotionWidgetProps> = ({
  onSelectPreset,
}) => {
  const [presetIndex, setPresetIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [progress, setProgress] = useState(0.68);
  const [isPlaying, setIsPlaying] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetIndex];

  // Subtle 3D hardware tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Animate progress bar smoothly when replaying
  useEffect(() => {
    if (!isPlaying) return;
    let start: number | null = null;
    let rafId: number;
    const target = 0.68;
    const durationMs = preset.durationSec * 1000;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out approximation for live readout
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(0.14 + (target - 0.14) * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsPlaying(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [runKey, preset.durationSec, isPlaying]);

  const handleSwap = () => {
    const next = (presetIndex + 1) % PRESETS.length;
    setPresetIndex(next);
    setIsPlaying(true);
    setRunKey((k) => k + 1);
    onSelectPreset?.(PRESETS[next].id);
  };

  const handleReplay = () => {
    setIsPlaying(true);
    setRunKey((k) => k + 1);
  };

  const remainingSec = Math.max(0, (1 - progress) * preset.durationSec).toFixed(2);
  const pillPercent = Math.round(progress * 100);

  return (
    <div className="perspective-[1200px] w-full max-w-[660px] mx-auto">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="hardware-chassis relative overflow-hidden rounded-[30px] p-6 sm:p-7 select-none"
      >
        {/* Top-left halftone dot-matrix radial glow */}
        <div className="halftone-glow pointer-events-none absolute inset-0 opacity-95" />

        {/* Subtle top rim highlight */}
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Top Row: Dot-matrix display + Recessed glass module */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          {/* Left: Dot-Matrix Codes & Subtitles */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <DotMatrixText text={preset.fromCode} dotSize={3.1} gap={1.3} charGap={5} />
              <motion.span
                key={`arrow-${runKey}`}
                initial={{ opacity: 0.4, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="text-[#F59E0B] text-2xl font-bold leading-none drop-shadow-[0_0_10px_rgba(245,158,11,0.55)]"
              >
                →
              </motion.span>
              <DotMatrixText text={preset.toCode} dotSize={3.1} gap={1.3} charGap={5} />
            </div>

            <div className="grid grid-cols-2 gap-6 pt-0.5 max-w-[290px]">
              <div>
                <div className="text-[17px] font-semibold tracking-tight text-white/95 leading-snug">
                  {preset.fromLabel}
                </div>
                <div className="text-[11px] font-medium tracking-wider text-white/40 uppercase mt-0.5">
                  {preset.fromMeta}
                </div>
              </div>
              <div>
                <div className="text-[17px] font-semibold tracking-tight text-white/95 leading-snug">
                  {preset.toLabel}
                </div>
                <div className="text-[11px] font-medium tracking-wider text-white/40 uppercase mt-0.5">
                  {preset.toMeta}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Recessed Glass/Dark Module */}
          <div className="recessed-module relative overflow-hidden rounded-[20px] px-4 py-3.5 min-w-[220px] sm:min-w-[238px]">
            <div className="amber-backlight pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <div className="text-[18px] font-semibold tracking-tight text-white leading-tight">
                  {preset.statusTitle}
                </div>
                <div className="text-[13px] font-medium text-white/45 mt-0.5">
                  {preset.statusSub}
                </div>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                title="สลับโหมดการแสดงผล"
                className="tactile-circle-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-transform cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            <div className="relative z-10 mt-3 text-[12px] font-bold tracking-wider text-[#F59E0B] uppercase drop-shadow-[0_0_8px_rgba(245,158,11,0.45)]">
              {preset.highlightText}
            </div>
          </div>
        </div>

        {/* Bottom Row: Recessed Track + Glowing 3D Lime Pill */}
        <div className="relative z-10 mt-6">
          <div
            onClick={handleReplay}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleReplay();
            }}
            title="คลิกเพื่อเล่น Motion ซ้ำ"
            className="recessed-track relative flex h-[54px] w-full items-center rounded-full p-1.5 cursor-pointer group"
          >
            {/* Glowing Lime-Green 3D Pill */}
            <motion.div
              key={`pill-${runKey}`}
              initial={{ width: '16%' }}
              animate={{ width: `${pillPercent}%` }}
              transition={
                preset.isSpring
                  ? { type: 'spring', stiffness: 220, damping: 20 }
                  : { duration: preset.durationSec, ease: preset.ease }
              }
              className="lime-pill relative flex h-full items-center justify-end rounded-full px-3.5 transition-shadow"
            >
              <span className="flex h-6 w-6 items-center justify-center text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                {isPlaying ? (
                  <Sparkles className="h-5 w-5 fill-white" />
                ) : (
                  <Play className="h-4 w-4 fill-white translate-x-0.5" />
                )}
              </span>
            </motion.div>

            {/* Right-aligned remaining/duration readout */}
            <div className="ml-auto flex items-center gap-2 pr-4 font-mono text-[14px] font-medium tracking-wider text-white/45 group-hover:text-white/70 transition-colors">
              <RotateCcw className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span>-{remainingSec}S</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
