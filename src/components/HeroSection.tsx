import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles, Clock } from 'lucide-react';
import { PHASE_META, type TimePhase } from '../utils/timeTheme';

interface HeroSectionProps {
  phase: TimePhase;
  localTimeStr: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ phase, localTimeStr }) => {
  const isNight = phase === 'night';
  const meta = PHASE_META[phase];

  return (
    <section className="mx-auto max-w-[1100px] px-5 pt-20 sm:pt-28 pb-16">
      <div className="space-y-8">
        {/* Local Time Atmospheric Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold border ${
            isNight
              ? 'bg-white/10 border-white/15 text-[#c2d9ef]'
              : 'bg-white/60 border-[#0b2858]/12 text-[#0b2858]'
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          <span>
            Local Time {localTimeStr} · โหมดบรรยากาศ{meta.labelTh} ({meta.labelEn})
          </span>
        </motion.div>

        {/* Massive Finagotchi-style Editorial Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl lg:text-[88px] font-medium tracking-[-0.045em] leading-[0.98]"
        >
          Motion, video
          <br />
          <span className="opacity-70">&amp; craft within reach.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-xl max-w-2xl leading-relaxed opacity-80"
        >
          คลังผลงาน Motion &amp; Video ของ <strong>kleangkao.inc</strong> พร้อมเครื่องมือ{' '}
          <strong>Combo Motion Builder</strong> ที่ให้คุณลองผสมท่าอนิเมชันกับเสียงประกอบจริงได้ทันทีโดยไม่ต้องจำชื่อเทคนิค
        </motion.p>

        {/* Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3.5 pt-2"
        >
          <a
            href="#combo-lab"
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold shadow-lg transition active:scale-95 ${
              isNight
                ? 'bg-[#91bee9] text-[#0b2858] hover:bg-[#a9cff2]'
                : 'bg-[#0b2858] text-white hover:bg-[#123d77]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            ลองผสม Combo Motion
          </a>

          <a
            href="#works"
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold border transition ${
              isNight
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-[#0b2858]/20 text-[#0b2858] hover:bg-white/60'
            }`}
          >
            ดูผลงาน &amp; แพ็กดาวน์โหลด
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Gentle Scroll Nudge */}
        <motion.a
          href="#combo-lab"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-65 hover:opacity-100 pt-4"
        >
          <span>เลื่อนลงเพื่อทดลองเล่น</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.a>
      </div>
    </section>
  );
};
