import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowDownRight, Play, Layers } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

interface HeroSectionProps {
  isDark: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark }) => {
  const [pulseKey, setPulseKey] = useState(0);

  return (
    <section className="mx-auto max-w-[1040px] px-4 pt-10 sm:pt-14 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Editorial Website Intro */}
        <div className="lg:col-span-7 space-y-5">
          <div
            className={`inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium border ${
              isDark
                ? 'bg-white/6 border-white/10 text-white/80'
                : 'bg-black/5 border-black/8 text-neutral-700'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-[#9AE61E] shadow-[0_0_8px_#9AE61E]" />
            <span>Kleangkao — Creative Web &amp; Motion</span>
          </div>

          <h1
            className={`text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}
          >
            พื้นที่รวมผลงาน
            <br />
            <span className={isDark ? 'text-white/55' : 'text-neutral-500'}>
              และทดลองคำสั่ง Motion
            </span>
          </h1>

          <p
            className={`text-sm sm:text-base leading-relaxed max-w-xl ${
              isDark ? 'text-white/65' : 'text-neutral-600'
            }`}
          >
            เว็บรวมโปรเจกต์ คลังโน้ตความรู้ และ{' '}
            <strong className={isDark ? 'text-white' : 'text-neutral-900'}>
              Motion Playground
            </strong>{' '}
            ที่ปรับค่าและลองเล่นได้จริง ทั้งสำหรับสายทำเว็บไซต์และสายตัดต่อวิดีโอ
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#playground"
              className="lime-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-transform active:scale-95"
            >
              <Play className="h-4 w-4 fill-neutral-950" />
              ลองเล่น Playground
            </a>
            <a
              href="#works"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium border transition-colors ${
                isDark
                  ? 'border-white/15 text-white/85 hover:bg-white/8'
                  : 'border-black/12 text-neutral-800 hover:bg-black/5'
              }`}
            >
              <Layers className="h-4 w-4" />
              ดูผลงานทั้งหมด
            </a>
          </div>
        </div>

        {/* Right: Tactile Live Stage (uses reference visual style, not flight-card UX) */}
        <div className="lg:col-span-5">
          <div className="tactile-dark relative overflow-hidden rounded-[28px] p-6 text-white">
            <div className="halftone-glow pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="relative z-10 flex items-center justify-between mb-5">
              <DotMatrixText text="KAO" dotSize={2.8} gap={1.2} charGap={4} />
              <span className="rounded-full bg-white/8 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-[#F59E0B]">
                LIVE STAGE
              </span>
            </div>

            {/* Interactive Cute Spring Box */}
            <div
              onClick={() => setPulseKey((k) => k + 1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setPulseKey((k) => k + 1);
              }}
              className="recessed-module relative h-36 rounded-[20px] flex flex-col items-center justify-center gap-3 cursor-pointer group overflow-hidden"
            >
              <div className="amber-backlight pointer-events-none absolute inset-0" />
              <motion.div
                key={pulseKey}
                initial={{ scale: 0.72, y: 12, rotate: -6 }}
                animate={{ scale: 1, y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 14 }}
                className="lime-pill relative z-10 flex items-center gap-2 rounded-2xl px-4 py-2.5 text-neutral-950 font-semibold text-sm shadow-lg"
              >
                <Sparkles className="h-4 w-4" />
                <span>Tap to Bounce!</span>
              </motion.div>
              <span className="relative z-10 font-mono text-[11px] text-white/45 group-hover:text-white/75 transition-colors">
                SPRING // STIFFNESS 320 · DAMPING 14
              </span>
            </div>

            <div className="relative z-10 mt-4 flex items-center justify-between text-xs text-white/50">
              <span>สไตล์ Tactile Dark + Lime Glow</span>
              <a
                href="#playground"
                className="inline-flex items-center gap-1 text-[#B8F227] hover:underline font-medium"
              >
                ปรับค่าเอง <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
