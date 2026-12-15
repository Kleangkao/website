import { useState, useEffect } from 'react';
import {
  getLocalDecimalHour,
  getSkyPaletteAtHour,
  formatHourToClock,
} from './utils/timeTheme';
import { PixelSky } from './components/PixelSky';
import { HeroSection } from './components/HeroSection';
import { MotionComboBuilder } from './components/MotionComboBuilder';
import { WorksShowcase } from './components/WorksShowcase';

export function App() {
  const [manualHour, setManualHour] = useState<number | null>(null);
  const [liveHour, setLiveHour] = useState<number>(() => getLocalDecimalHour());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setLiveHour(getLocalDecimalHour()), 30000);
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const currentHour = manualHour === null ? liveHour : manualHour;
  const palette = getSkyPaletteAtHour(currentHour);
  const isLight = palette.isDarkText;

  return (
    <div
      className={`relative min-h-screen transition-colors duration-300 ${
        isLight ? 'text-[#0b2858]' : 'text-[#f6faff]'
      }`}
    >
      {/* Continuous 24h Sky + Conic Square-Dot Matrix + Pixel Sun/Moon/Clouds/Stars */}
      <PixelSky palette={palette} />

      {/* Finagotchi-style Adaptive Floating Pill Header */}
      <header className="sticky top-3 z-40 mx-auto max-w-[1120px] px-4">
        <div
          className={`flex items-center justify-between rounded-[20px] px-5 py-3 transition-all duration-300 ${
            isScrolled
              ? 'header-pill-scrolled text-white'
              : isLight
                ? 'text-[#0b2858]'
                : 'text-white'
          }`}
        >
          <a href="#" className="text-2xl font-bold tracking-[-0.046em] flex items-center gap-0.5">
            <span>kleangkao</span>
            <span className="text-[#8dc9f6]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium">
            <a href="#combo-lab" className="opacity-85 hover:opacity-100 transition-opacity">
              Combo Lab
            </a>
            <a href="#works" className="opacity-85 hover:opacity-100 transition-opacity">
              Works
            </a>
            <span className="opacity-55 text-xs font-mono">james.kleangkao.inc</span>
          </nav>

          {/* Compact Live Time Pill */}
          <a
            href="#"
            className={`inline-flex items-center gap-2 rounded-[12px] px-3.5 py-2 text-xs font-semibold transition ${
              isScrolled || !isLight
                ? 'bg-[#8dc9f6] text-[#0b2858] hover:bg-[#b6dcf9]'
                : 'bg-[#0b2858] text-white hover:bg-[#174386]'
            }`}
          >
            <span className="font-mono">{formatHourToClock(palette.hour)}</span>
            <span className="hidden sm:inline opacity-80">· {palette.labelEn}</span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection
          palette={palette}
          isAutoTime={manualHour === null}
          onSelectAuto={() => setManualHour(null)}
          onScrubHour={(h) => setManualHour(h)}
        />
        <MotionComboBuilder palette={palette} />
        <WorksShowcase palette={palette} />
      </main>

      {/* Clean Single-Row Footer */}
      <footer className="relative z-30 mt-10 bg-[#0b2858] text-[#c7dcf2]">
        <div className="mx-auto max-w-[1120px] px-5 min-h-[72px] py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>© 2026 kleangkao.inc — Motion, Video &amp; Craft</div>
          <div className="flex items-center gap-6 font-mono">
            <a href="#combo-lab" className="hover:text-white transition-colors">
              Combo Lab
            </a>
            <a href="#works" className="hover:text-white transition-colors">
              Works
            </a>
            <span className="opacity-70">james.kleangkao.inc</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
