import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles, Clock } from 'lucide-react';
import { formatHourToClock, type SkyPalette } from '../utils/timeTheme';

interface HeroSectionProps {
  palette: SkyPalette;
  isAutoTime: boolean;
  onSelectAuto: () => void;
  onScrubHour: (hour: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  palette,
  isAutoTime,
  onSelectAuto,
  onScrubHour,
}) => {
  const isLight = palette.isDarkText;
  const clockStr = formatHourToClock(palette.hour);

  return (
    <section className="mx-auto max-w-[1120px] px-5 pt-20 sm:pt-28 pb-16">
      <div className="space-y-8">
        {/* Massive Finagotchi-style Editorial Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl lg:text-[96px] font-medium tracking-[-0.055em] leading-[0.96]"
        >
          Motion, video
          <br />
          <span className="opacity-70">&amp; craft within reach.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-xl max-w-2xl leading-relaxed opacity-85"
        >
          คลังผลงาน Motion &amp; Video ของ <strong>kleangkao.inc</strong> พร้อมเครื่องมือ{' '}
          <strong>Combo Motion Builder</strong> ให้ลองผสมท่าอนิเมชันกับเสียงประกอบจริงได้ทันทีโดยไม่ต้องจำชื่อเทคนิค
        </motion.p>

        {/* Primary Finagotchi-proportioned CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3.5 pt-1"
        >
          <a
            href="#combo-lab"
            className={`inline-flex items-center gap-2.5 rounded-[12px] min-h-[54px] px-6 text-sm sm:text-base font-medium shadow-lg transition active:translate-y-px ${
              isLight
                ? 'bg-[#0b2858] text-white hover:bg-[#174386]'
                : 'bg-[#8dc9f6] text-[#0b2858] hover:bg-[#b6dcf9]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            ลองผสม Combo Motion
          </a>

          <a
            href="#works"
            className={`inline-flex items-center gap-2 rounded-[12px] min-h-[54px] px-6 text-sm sm:text-base font-medium border transition ${
              isLight
                ? 'border-[#0b2858]/25 bg-white/35 text-[#0b2858] hover:bg-white/65'
                : 'border-[#c7e8ff]/35 bg-[#143766]/35 text-white hover:bg-white/10'
            }`}
          >
            ดูผลงาน &amp; แพ็กดาวน์โหลด
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Interactive Smooth 24h Sky Time Scrubber */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className={`max-w-xl rounded-[20px] p-4 sm:p-5 space-y-3 ${
            isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-2 font-semibold">
              <Clock className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono text-sm">{clockStr}</span>
              <span className="opacity-70">· {palette.labelTh}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { label: 'Auto', action: onSelectAuto, active: isAutoTime },
                { label: 'เช้ามืด', action: () => onScrubHour(6.5), active: !isAutoTime && palette.hour >= 5 && palette.hour < 9 },
                { label: 'แดดเที่ยง', action: () => onScrubHour(11.5), active: !isAutoTime && palette.hour >= 9 && palette.hour < 17 },
                { label: 'กลางคืน', action: () => onScrubHour(21.5), active: !isAutoTime && (palette.hour >= 19 || palette.hour < 5) },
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
                        ? 'bg-[#0b2858]/8 hover:bg-[#0b2858]/16'
                        : 'bg-white/10 hover:bg-white/18'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Continuous 00:00 - 24:00 Smooth Fade Slider */}
          <div className="space-y-1">
            <input
              type="range"
              min={0}
              max={23.95}
              step={0.05}
              value={palette.hour}
              onChange={(e) => onScrubHour(parseFloat(e.target.value))}
              aria-label="เลื่อนเวลาเพื่อดูการเปลี่ยนสีท้องฟ้า"
              className="w-full accent-current cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] opacity-55">
              <span>00:00 กลางคืน</span>
              <span>06:30 ฟ้าสาง</span>
              <span>12:00 แดดส้ม</span>
              <span>18:00 พลบค่ำ</span>
              <span>24:00</span>
            </div>
          </div>
        </motion.div>

        {/* Gentle Scroll Nudge */}
        <motion.a
          href="#combo-lab"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-70 hover:opacity-100 pt-2"
        >
          <span>เลื่อนลงเพื่อทดลองผสม Motion</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.a>
      </div>
    </section>
  );
};
