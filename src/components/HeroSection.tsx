import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Sparkles, Volume2, Layers, Film, Zap, Wand2, Palette } from 'lucide-react';
import {
  ACCENT_PALETTES,
  formatHourToClock,
  type AccentId,
  type AccentPalette,
  type SkyPalette,
} from '../utils/timeTheme';

interface HeroSectionProps {
  palette: SkyPalette;
  accent: AccentPalette;
  onSelectAccent: (id: AccentId) => void;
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
  accent,
  onSelectAccent,
  isAutoTime,
  onSelectAuto,
  onScrubHour,
}) => {
  const isLight = palette.isDarkText;
  const clockStr = formatHourToClock(palette.hour);
  const count = WHEEL_CARDS.length;
  const stepAngle = 360 / count;

  return (
    <section className="mx-auto max-w-[1160px] px-5 pt-14 sm:pt-18 pb-10 text-center">
      {/* Centered Editorial Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl space-y-4"
      >
        <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.045em] leading-[1.02] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.14)]">
          Motion, video
          <br />
          <span className="opacity-85">&amp; craft within reach.</span>
        </h1>

        <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.12)]">
          คลังผลงานและ <strong>Motion Combo Builder</strong> ของ kleangkao.inc
          ลองผสมท่าอนิเมชันพร้อมเสียงประกอบจริงได้ทันที ไม่ต้องจำชื่อเทคนิค
        </p>

        {/* Dual Pill CTAs synced with selected Accent Palette */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#works"
            className="inline-flex items-center justify-center rounded-full min-h-[46px] px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#0b2858]/45 hover:bg-[#0b2858]/65 text-white border border-white/25 backdrop-blur-md transition"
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

      {/* Compact & Balanced 3D Rotating Curved Card Wheel */}
      <div className="wheel-scene relative mx-auto mt-8 sm:mt-10 h-[176px] sm:h-[192px] w-full max-w-[920px] flex items-center justify-center overflow-visible">
        <div className="wheel-ring relative w-[124px] sm:w-[138px] h-[108px] sm:h-[118px]">
          {WHEEL_CARDS.map((card, i) => {
            const angle = i * stepAngle;
            const isAccent = card.theme === 'accent';
            const baseClass =
              card.theme === 'dark'
                ? 'bg-[#0c121e]/92 text-white border border-white/15 shadow-[0_18px_36px_rgba(4,12,28,0.42)]'
                : card.theme === 'white'
                  ? 'bg-white/95 text-[#0b192c] border border-white/80 shadow-[0_18px_36px_rgba(11,40,88,0.18)]'
                  : 'border border-white/30 shadow-[0_18px_36px_rgba(11,40,88,0.28)]';

            return (
              <a
                key={card.id}
                href="#combo-lab"
                className={`absolute inset-0 rounded-[16px] p-3 text-left flex flex-col justify-between transition-transform hover:scale-105 ${baseClass}`}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(260px)`,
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

      {/* Live Comparison Controls: 3 Curated Accent Palettes + 24h Sky Scrubber */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-4xl mx-auto text-left">
        {/* Left: 3 Best Accent Palette Comparison */}
        <div
          className={`lg:col-span-6 rounded-[20px] p-4 space-y-2.5 ${
            isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            <Palette className="h-3.5 w-3.5 opacity-75" />
            <span>เทียบ 3 คู่สี Accent ที่ดีที่สุด</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(ACCENT_PALETTES) as AccentId[]).map((id) => {
              const p = ACCENT_PALETTES[id];
              const active = accent.id === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectAccent(id)}
                  className={`rounded-xl p-2.5 text-left border transition cursor-pointer ${
                    active
                      ? isLight
                        ? 'bg-[#0b2858] text-white border-transparent shadow'
                        : 'bg-white text-[#0b2858] border-transparent shadow'
                      : isLight
                        ? 'bg-white/60 hover:bg-white border-[#0b2858]/12'
                        : 'bg-white/8 hover:bg-white/15 border-white/12'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: p.ctaBg }}
                    />
                    <span className="text-[11px] font-bold">{p.name}</span>
                  </div>
                  <div className="text-[10px] opacity-70 leading-tight">
                    {id === 'ice' ? 'สะอาด Finagotchi' : id === 'coral' ? 'อุ่น Editorial' : 'มิ้นต์นุ่ม'}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] opacity-75">{accent.descTh}</p>
        </div>

        {/* Right: 24h Sky Time Scrubber */}
        <div
          className={`lg:col-span-6 rounded-[20px] p-4 space-y-2.5 flex flex-col justify-between ${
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
                  label: 'เช้า',
                  action: () => onScrubHour(6.5),
                  active: !isAutoTime && palette.hour >= 5 && palette.hour < 9,
                },
                {
                  label: 'เที่ยง',
                  action: () => onScrubHour(11.5),
                  active: !isAutoTime && palette.hour >= 9 && palette.hour < 17,
                },
                {
                  label: 'มืด',
                  action: () => onScrubHour(21.5),
                  active: !isAutoTime && (palette.hour >= 19 || palette.hour < 5),
                },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={btn.action}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                    btn.active
                      ? isLight
                        ? 'bg-[#0b2858] text-white'
                        : 'bg-white text-[#0b2858]'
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
              <span>00:00</span>
              <span>06:30 ฟ้า</span>
              <span>12:00 ส้ม-เหลือง</span>
              <span>18:00</span>
              <span>24:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
