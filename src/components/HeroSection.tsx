import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Sparkles, Volume2, Layers, Film, Zap, Wand2 } from 'lucide-react';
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
  sub: string;
  theme: 'white' | 'dark' | 'blue' | 'lime';
  icon: React.ReactNode;
}

const WHEEL_CARDS: WheelCard[] = [
  {
    id: 'c1',
    badge: 'SUBTITLE',
    title: 'Pop + Bounce',
    metric: '0.65s',
    sub: 'Spring + Pop SFX',
    theme: 'white',
    icon: <Sparkles className="h-4 w-4 text-[#2668b8]" />,
  },
  {
    id: 'c2',
    badge: 'INSERT',
    title: 'Slide Up + Float',
    metric: '60 FPS',
    sub: 'Ease-Out → Float',
    theme: 'dark',
    icon: <Layers className="h-4 w-4 text-[#d9f954]" />,
  },
  {
    id: 'c3',
    badge: 'SFX SYNC',
    title: 'Audio + Motion',
    metric: '4 SFX',
    sub: 'Pop · Click · Whoosh',
    theme: 'blue',
    icon: <Volume2 className="h-4 w-4 text-white" />,
  },
  {
    id: 'c4',
    badge: 'FREE PACK',
    title: 'Creator Assets',
    metric: '100%',
    sub: 'Ready to use',
    theme: 'white',
    icon: <Film className="h-4 w-4 text-[#0b2858]" />,
  },
  {
    id: 'c5',
    badge: 'KEN BURNS',
    title: 'Slow Scale-Up',
    metric: '1.07x',
    sub: 'Cinematic Hold',
    theme: 'lime',
    icon: <Zap className="h-4 w-4 text-[#0b192c]" />,
  },
  {
    id: 'c6',
    badge: 'COMBO',
    title: 'Mix 3 Effects',
    metric: '3-in-1',
    sub: 'Copy Wording',
    theme: 'dark',
    icon: <Wand2 className="h-4 w-4 text-[#8dc9f6]" />,
  },
  {
    id: 'c7',
    badge: 'SPEED RAMP',
    title: 'Whip Transition',
    metric: '0.28s',
    sub: 'Fast Snap Curve',
    theme: 'white',
    icon: <Sparkles className="h-4 w-4 text-[#f59e0b]" />,
  },
  {
    id: 'c8',
    badge: 'WEB + VIDEO',
    title: 'kleangkao.inc',
    metric: 'V2.0',
    sub: 'Motion Archive',
    theme: 'blue',
    icon: <Layers className="h-4 w-4 text-white" />,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  palette,
  isAutoTime,
  onSelectAuto,
  onScrubHour,
}) => {
  const isLight = palette.isDarkText;
  const clockStr = formatHourToClock(palette.hour);
  const count = WHEEL_CARDS.length;
  const stepAngle = 360 / count;

  const getCardStyle = (theme: WheelCard['theme']) => {
    if (theme === 'dark') {
      return 'bg-[#0c121e]/92 text-white border border-white/15 shadow-[0_24px_48px_rgba(4,12,28,0.45)]';
    }
    if (theme === 'blue') {
      return 'bg-gradient-to-br from-[#2b8cff]/90 to-[#1455b8]/95 text-white border border-white/25 shadow-[0_24px_48px_rgba(14,58,140,0.38)]';
    }
    if (theme === 'lime') {
      return 'bg-[#d9f954] text-[#0b192c] border border-white/40 shadow-[0_24px_48px_rgba(140,190,20,0.32)]';
    }
    return 'bg-white/95 text-[#0b192c] border border-white/80 shadow-[0_24px_48px_rgba(11,40,88,0.2)]';
  };

  return (
    <section className="mx-auto max-w-[1160px] px-5 pt-14 sm:pt-20 pb-12 text-center">
      {/* Centered Aeline-style Editorial Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl space-y-5"
      >
        <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-medium tracking-[-0.045em] leading-[1.02] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.14)]">
          Motion, video
          <br />
          <span className="opacity-85">&amp; craft within reach.</span>
        </h1>

        <p className="text-sm sm:text-lg text-white/90 max-w-xl mx-auto leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.12)]">
          คลังผลงานและ <strong>Motion Combo Builder</strong> ของ kleangkao.inc
          ลองผสมท่าอนิเมชันพร้อมเสียงประกอบจริงได้ทันที ไม่ต้องจำชื่อเทคนิค
        </p>

        {/* Dual Pill CTAs matching Aeline Reference */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#works"
            className="inline-flex items-center justify-center rounded-full min-h-[48px] px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#0b2858]/45 hover:bg-[#0b2858]/65 text-white border border-white/25 backdrop-blur-md transition"
          >
            View Works
          </a>

          <a
            href="#combo-lab"
            className="aeline-lime-cta inline-flex items-center gap-3 rounded-full min-h-[48px] pl-6 pr-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition"
          >
            <span>Try Combo Lab</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b192c] text-[#d9f954]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </motion.div>

      {/* 3D Rotating Curved Card Wheel (วงล้อการ์ด 3 มิติหมุนต่อเนื่องเหนือเมฆ) */}
      <div className="wheel-scene relative mx-auto mt-10 sm:mt-14 h-[230px] sm:h-[260px] w-full max-w-[980px] flex items-center justify-center overflow-visible">
        <div className="wheel-ring relative w-[176px] sm:w-[196px] h-[156px] sm:h-[172px]">
          {WHEEL_CARDS.map((card, i) => {
            const angle = i * stepAngle;
            return (
              <a
                key={card.id}
                href="#combo-lab"
                className={`absolute inset-0 rounded-[20px] p-4 text-left flex flex-col justify-between transition-transform hover:scale-105 ${getCardStyle(
                  card.theme
                )}`}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(340px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-wider opacity-70">
                    {card.badge}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-current/10">
                    {card.icon}
                  </span>
                </div>

                <div>
                  <div className="text-2xl font-bold tracking-tight leading-none">
                    {card.metric}
                  </div>
                  <div className="text-xs font-semibold mt-1.5 leading-snug">{card.title}</div>
                  <div className="text-[10px] opacity-65 mt-0.5">{card.sub}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Compact 24h Sky Time Scrubber */}
      <div className="mt-8 flex justify-center">
        <div
          className={`w-full max-w-xl rounded-[20px] p-4 space-y-2.5 text-left ${
            isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-2 font-semibold">
              <Clock className="h-3.5 w-3.5 opacity-75" />
              <span className="font-mono text-sm">{clockStr}</span>
              <span className="opacity-75">· {palette.labelTh}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { label: 'Auto', action: onSelectAuto, active: isAutoTime },
                {
                  label: 'เช้ามืด (ฟ้า)',
                  action: () => onScrubHour(6.5),
                  active: !isAutoTime && palette.hour >= 5 && palette.hour < 9,
                },
                {
                  label: 'กลางวัน (ส้ม-เหลือง)',
                  action: () => onScrubHour(11.5),
                  active: !isAutoTime && palette.hour >= 9 && palette.hour < 17,
                },
                {
                  label: 'กลางคืน (น้ำเงิน)',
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
                        : 'bg-[#d9f954] text-[#0b192c]'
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
              className="w-full accent-[#d9f954] cursor-pointer"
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
