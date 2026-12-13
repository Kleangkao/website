import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeftRight, Sparkles, Play, Layers, Cpu } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

export const HeroSection: React.FC = () => {
  const [statusMode, setStatusMode] = useState<'studio' | 'motion'>('studio');
  const [pulseKey, setPulseKey] = useState(0);
  const [meterLevel, setMeterLevel] = useState(74);
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), { stiffness: 240, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 240, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const triggerBounce = () => {
    setPulseKey((k) => k + 1);
    setMeterLevel((prev) => (prev >= 90 ? 58 : prev + 14));
  };

  return (
    <section className="mx-auto max-w-[1040px] px-4 pt-8 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 perspective-[1200px]">
        {/* Left: Main Industrial Identity Chassis (7 cols) */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="ci-chassis lg:col-span-7 relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white flex flex-col justify-between gap-6"
        >
          <div className="ci-halftone pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/22 to-transparent" />

          {/* Corner industrial screws */}
          <div className="ci-screw absolute top-3.5 left-3.5 opacity-60" />
          <div className="ci-screw absolute top-3.5 right-3.5 opacity-60" />
          <div className="ci-screw absolute bottom-3.5 left-3.5 opacity-60" />
          <div className="ci-screw absolute bottom-3.5 right-3.5 opacity-60" />

          {/* Top Spec Row */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <DotMatrixText text="KAO" dotSize={2.9} gap={1.2} charGap={4} />
              <span className="text-[#F59E0B] text-xl font-bold drop-shadow-[0_0_10px_rgba(245,158,11,0.6)]">
                →
              </span>
              <DotMatrixText text="01" dotSize={2.9} gap={1.2} charGap={4} />
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/6 border border-white/10 px-3 py-1 font-mono text-[10px] tracking-widest text-white/75">
              <Cpu className="h-3 w-3 text-[#B8F227]" />
              <span>MODEL KAO-01 // 60HZ</span>
            </div>
          </div>

          {/* Core Headline */}
          <div className="relative z-10 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F59E0B]">
              INDUSTRIAL CREATIVE LAB
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-white">
              Kleangkao Personal Lab
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-lg">
              พื้นที่รวมผลงาน ชุดข้อมูลความรู้ และ{' '}
              <span className="text-white font-medium">Motion Playground</span>{' '}
              สำหรับทดลองและเปรียบเทียบจังหวะการเคลื่อนที่ทั้งสายเว็บไซต์และงานตัดต่อ
            </p>
          </div>

          {/* Recessed Signature Progress Action Track */}
          <div className="relative z-10 space-y-2">
            <div className="flex justify-between font-mono text-[10px] tracking-widest text-white/35 px-2">
              <span>00</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
            <div className="ci-track rounded-full p-1.5 flex items-center justify-between gap-3">
              <a
                href="#playground"
                className="ci-lime-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold text-neutral-950 transition-transform active:scale-95"
              >
                <Play className="h-3.5 w-3.5 fill-neutral-950" />
                เปิด Motion Playground
              </a>
              <a
                href="#works"
                className="inline-flex items-center gap-1.5 pr-4 text-xs font-medium text-white/65 hover:text-white transition-colors"
              >
                <Layers className="h-3.5 w-3.5 text-[#F59E0B]" />
                ดูผลงาน ({meterLevel}%)
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Tactile Telemetry & Live Bounce Instrument (5 cols) */}
        <div className="ci-chassis lg:col-span-5 relative overflow-hidden rounded-[28px] p-6 text-white flex flex-col justify-between gap-4">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
          <div className="ci-screw absolute top-3.5 left-3.5 opacity-60" />
          <div className="ci-screw absolute top-3.5 right-3.5 opacity-60" />

          {/* Top Recessed Telemetry Module */}
          <div className="ci-recessed relative overflow-hidden rounded-[20px] p-4">
            <div className="ci-amber-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[11px] text-white/45 uppercase tracking-widest">
                  {statusMode === 'studio' ? 'BKK // 13.75°N' : 'PHYSICS ENGINE'}
                </div>
                <div className="text-lg font-semibold text-white mt-0.5">
                  {statusMode === 'studio' ? 'Creative Dev & Edit' : 'Spring + Bezier Lab'}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStatusMode((m) => (m === 'studio' ? 'motion' : 'studio'))}
                title="สลับโหมดแสดงผล"
                className="ci-circle-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[11px] font-bold tracking-wider uppercase">
              <span className="text-[#F59E0B]">
                {statusMode === 'studio' ? 'ONLINE · READY' : '60 FPS · HARDWARE UI'}
              </span>
              <span className="text-white/35">REV.26</span>
            </div>
          </div>

          {/* Interactive Cute Bounce Pad */}
          <div
            onClick={triggerBounce}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') triggerBounce();
            }}
            className="ci-recessed relative flex-1 min-h-[140px] rounded-[20px] flex flex-col items-center justify-center gap-3 cursor-pointer group"
          >
            <motion.div
              key={pulseKey}
              initial={{ scale: 0.7, y: 12, rotate: -6 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 340, damping: 13 }}
              className="ci-lime-pill flex items-center gap-2 rounded-2xl px-4 py-2.5 text-neutral-950 font-bold text-xs sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Tap to Bounce!</span>
            </motion.div>

            {/* Mini LED Level Meter */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 10 }).map((_, i) => {
                const active = (i + 1) * 10 <= meterLevel;
                return (
                  <span
                    key={i}
                    className={`h-1.5 w-3 rounded-full transition-colors ${
                      active
                        ? i >= 8
                          ? 'bg-[#F59E0B] shadow-[0_0_6px_#F59E0B]'
                          : 'bg-[#B8F227] shadow-[0_0_6px_#B8F227]'
                        : 'bg-white/10'
                    }`}
                  />
                );
              })}
            </div>

            <span className="font-mono text-[10px] tracking-widest text-white/40 group-hover:text-white/75 transition-colors">
              TAP PAD · TEST SPRING
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
