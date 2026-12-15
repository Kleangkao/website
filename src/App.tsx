import { useState, useEffect } from 'react';
import {
  getLocalDecimalHour,
  getSkyPaletteAtHour,
  formatHourToClock,
} from './utils/timeTheme';
import type { ComboMotionConfig } from './types/combo';
import { PixelSky } from './components/PixelSky';
import { HeroSection } from './components/HeroSection';
import { MotionComboBuilder } from './components/MotionComboBuilder';
import { WorksShowcase } from './components/WorksShowcase';

export function App() {
  const [manualHour, setManualHour] = useState<number | null>(null);
  const [liveHour, setLiveHour] = useState<number>(() => getLocalDecimalHour());
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<{
    config: ComboMotionConfig;
    seq: number;
  } | null>(null);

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
  const { accent } = palette;
  const isLight = palette.isDarkText;

  const handleSelectWheelPreset = (config: ComboMotionConfig) => {
    setSelectedPreset((prev) => ({ config, seq: (prev?.seq ?? 0) + 1 }));
    const el = document.getElementById('combo-lab');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-300 ${
        isLight ? 'text-[#0b2858]' : 'text-[#f6faff]'
      }`}
    >
      <PixelSky palette={palette} />

      <header className="sticky top-3 z-40 mx-auto max-w-[1160px] px-4">
        <div
          className={`flex items-center justify-between rounded-[20px] px-5 py-3 transition-all duration-300 ${
            isScrolled ? 'header-pill-scrolled text-white' : 'text-white'
          }`}
        >
          <a href="#" className="text-2xl font-bold tracking-[-0.046em] flex items-center gap-0.5">
            <span>kleangkao</span>
            <span style={{ color: accent.dotAccent }}>.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider">
            <a href="#combo-lab" className="opacity-85 hover:opacity-100 transition-opacity">
              Combo Lab
            </a>
            <a href="#works" className="opacity-85 hover:opacity-100 transition-opacity">
              Works
            </a>
            <span className="opacity-55 font-mono normal-case">james.kleangkao.inc</span>
          </nav>

          <a
            href="#combo-lab"
            style={{ backgroundColor: accent.ctaBg, color: accent.ctaText }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wide shadow transition hover:brightness-105"
          >
            <span className="font-mono">{formatHourToClock(palette.hour)}</span>
            <span className="hidden sm:inline opacity-80">· {palette.labelEn}</span>
          </a>
        </div>
      </header>

      <main className="relative z-10">
        <HeroSection
          palette={palette}
          isAutoTime={manualHour === null}
          onSelectAuto={() => setManualHour(null)}
          onScrubHour={(h) => setManualHour(h)}
          onSelectPreset={handleSelectWheelPreset}
        />
        <MotionComboBuilder palette={palette} externalPreset={selectedPreset} />
        <WorksShowcase palette={palette} />
      </main>

      <footer className="relative z-30 mt-10 bg-[#0b2858] text-[#c7dcf2]">
        <div className="mx-auto max-w-[1160px] px-5 min-h-[72px] py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>© 2026 kleangkao.inc</div>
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
