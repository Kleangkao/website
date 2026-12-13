import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, ArrowUpRight } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

interface HeroSectionProps {
  isDark: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark }) => {
  const [pulseKey, setPulseKey] = useState(0);

  return (
    <section className="relative mx-auto max-w-[1040px] px-5 pt-14 sm:pt-20 pb-14">
      {/* Open Hero Layout — No outer card box! */}
      <div className="flex flex-col gap-10">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <DotMatrixText
              text="KAO"
              dotSize={3.2}
              gap={1.3}
              charGap={5}
              className={isDark ? '' : 'invert brightness-20'}
            />
            <span className="text-[#F59E0B] text-2xl font-bold leading-none drop-shadow-[0_0_10px_rgba(245,158,11,0.55)]">
              →
            </span>
            <DotMatrixText
              text="LAB"
              dotSize={3.2}
              gap={1.3}
              charGap={5}
              className={isDark ? '' : 'invert brightness-20'}
            />
          </div>

          <div
            className={`font-mono text-[11px] tracking-widest uppercase ${
              isDark ? 'text-white/45' : 'text-neutral-500'
            }`}
          >
            BKK 13.75°N · CREATIVE DEV &amp; MOTION
          </div>
        </div>

        {/* Main Open Typography + Interactive Bounce Trigger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08]">
              Kleangkao
              <span className="block text-[#F59E0B] mt-1">Motion &amp; Craft.</span>
            </h1>
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                isDark ? 'text-white/65' : 'text-neutral-600'
              }`}
            >
              พื้นที่รวมผลงาน ชุดข้อมูลความรู้ และ{' '}
              <span className={isDark ? 'text-white font-medium' : 'text-neutral-900 font-medium'}>
                Motion Playground
              </span>{' '}
              สำหรับทดลองและเปรียบเทียบจังหวะการเคลื่อนที่ทั้งสายเว็บไซต์และงานตัดต่อ
            </p>
          </div>

          {/* Right: Minimal Floating Interactive Pill (no giant box) */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => setPulseKey((k) => k + 1)}
              className={`group flex items-center gap-3 rounded-full px-4 py-2.5 cursor-pointer transition ${
                isDark ? 'ci-recessed-dark' : 'ci-recessed-light'
              }`}
            >
              <motion.span
                key={pulseKey}
                initial={{ scale: 0.65, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 14 }}
                className="ci-lime-pill flex h-8 w-8 items-center justify-center rounded-full text-neutral-950"
              >
                <Sparkles className="h-4 w-4" />
              </motion.span>
              <div className="text-left pr-1">
                <div className="text-xs font-semibold text-white">Tap to Bounce</div>
                <div className="font-mono text-[10px] text-white/45">SPRING 360 / 14</div>
              </div>
            </button>
          </div>
        </div>

        {/* Signature Recessed Progress Action Bar directly on the page */}
        <div className="space-y-2 pt-2">
          <div
            className={`flex justify-between font-mono text-[10px] tracking-widest px-3 ${
              isDark ? 'text-white/30' : 'text-neutral-400'
            }`}
          >
            <span>00 // START</span>
            <span>50 // PLAYGROUND</span>
            <span>100 // ARCHIVE</span>
          </div>
          <div className="ci-track rounded-full p-1.5 flex items-center justify-between gap-3">
            <a
              href="#playground"
              className="ci-lime-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold text-neutral-950 transition-transform active:scale-95"
            >
              <Play className="h-3.5 w-3.5 fill-neutral-950" />
              เปิด Motion Playground
            </a>
            <a
              href="#works"
              className="inline-flex items-center gap-1.5 pr-5 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              <span>ดูผลงานทั้งหมด</span>
              <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
