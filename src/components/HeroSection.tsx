import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Sparkles, Play, Layers } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

export const HeroSection: React.FC = () => {
  const [statusMode, setStatusMode] = useState<'studio' | 'motion'>('studio');
  const [pulseKey, setPulseKey] = useState(0);

  return (
    <section className="mx-auto max-w-[1040px] px-4 pt-8 pb-6">
      {/* Unified CI Bento Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Main Brand & Identity Chassis (7 cols) */}
        <div className="ci-chassis lg:col-span-7 relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white flex flex-col justify-between gap-6">
          <div className="ci-halftone pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <DotMatrixText text="KAO" dotSize={2.9} gap={1.2} charGap={4} />
              <span className="text-[#F59E0B] text-xl font-bold drop-shadow-[0_0_8px_rgba(245,158,11,0.55)]">
                →
              </span>
              <DotMatrixText text="LAB" dotSize={2.9} gap={1.2} charGap={4} />
            </div>

            <span className="rounded-full bg-white/8 border border-white/10 px-3 py-1 font-mono text-[11px] tracking-wider text-[#B8F227]">
              CI // V1.0
            </span>
          </div>

          <div className="relative z-10 space-y-3">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
              Kleangkao Personal Lab
            </h1>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-lg">
              พื้นที่รวมผลงาน ชุดข้อมูลความรู้ และ{' '}
              <span className="text-white font-medium">Motion Playground</span>{' '}
              สำหรับทดลองและเปรียบเทียบจังหวะการเคลื่อนที่ทั้งสายเว็บไซต์และงานตัดต่อ
            </p>
          </div>

          {/* Recessed Action Track */}
          <div className="relative z-10 ci-track rounded-full p-1.5 flex items-center justify-between gap-3">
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
              ดูผลงานทั้งหมด
            </a>
          </div>
        </div>

        {/* Right: Tactile Status & Live Interaction Module (5 cols) */}
        <div className="ci-chassis lg:col-span-5 relative overflow-hidden rounded-[28px] p-6 text-white flex flex-col justify-between gap-5">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

          {/* Top Recessed Info Panel */}
          <div className="ci-recessed relative overflow-hidden rounded-[20px] p-4">
            <div className="ci-amber-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-xs text-white/45 uppercase tracking-wider">
                  {statusMode === 'studio' ? 'BANGKOK, TH' : 'MOTION ENGINE'}
                </div>
                <div className="text-lg font-semibold text-white mt-0.5">
                  {statusMode === 'studio' ? 'Creative Dev & Edit' : 'Spring + Bezier 60FPS'}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStatusMode((m) => (m === 'studio' ? 'motion' : 'studio'))}
                title="สลับข้อมูล"
                className="ci-circle-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            <div className="relative z-10 mt-3 font-mono text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
              {statusMode === 'studio' ? 'STATUS: BUILDING & SHARING' : 'READY TO EXPERIMENT'}
            </div>
          </div>

          {/* Interactive Cute Tap Stage */}
          <div
            onClick={() => setPulseKey((k) => k + 1)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setPulseKey((k) => k + 1);
            }}
            className="ci-recessed relative flex-1 min-h-[128px] rounded-[20px] flex flex-col items-center justify-center gap-2.5 cursor-pointer group"
          >
            <motion.div
              key={pulseKey}
              initial={{ scale: 0.72, y: 10, rotate: -5 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 14 }}
              className="ci-lime-pill flex items-center gap-2 rounded-2xl px-4 py-2 text-neutral-950 font-bold text-xs sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Tap to Bounce!</span>
            </motion.div>
            <span className="font-mono text-[10px] tracking-wider text-white/40 group-hover:text-white/70 transition-colors">
              CLICK TO TEST SPRING PHYSICS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
