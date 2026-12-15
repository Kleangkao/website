import { useState, useEffect } from 'react';
import {
  getLocalDecimalHour,
  getSkyPaletteAtHour,
  formatHourToClock,
} from './utils/timeTheme';
import type { ComboMotionConfig, PageTab } from './types/combo';
import { PixelSky } from './components/PixelSky';
import { HeroSection } from './components/HeroSection';
import { MotionComboBuilder } from './components/MotionComboBuilder';
import { WorksShowcase } from './components/WorksShowcase';
import { RoadmapPage } from './components/RoadmapPage';
import { DocsPage } from './components/DocsPage';

const NAV_TABS: readonly { id: PageTab; label: string }[] = [
  { id: 'home', label: 'หน้าแรก' },
  { id: 'studio', label: 'Combo Studio' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'docs', label: 'คู่มือ Motion' },
];

export function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('home');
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
  const isAtmosphericTab = activeTab === 'home' || activeTab === 'studio';

  const switchTab = (tab: PageTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPresetInStudio = (config: ComboMotionConfig) => {
    setSelectedPreset((prev) => ({ config, seq: (prev?.seq ?? 0) + 1 }));
    if (activeTab === 'home') {
      const el = document.getElementById('combo-lab');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-300 ${
        isAtmosphericTab
          ? isLight
            ? 'text-[#0b2858]'
            : 'text-[#f6faff]'
          : 'bg-[#0b2858] text-[#f6faff]'
      }`}
    >
      {/* Persistent 24h Atmospheric Sky on Home & Studio */}
      {isAtmosphericTab && <PixelSky palette={palette} />}

      {/* Finagotchi-style 4-Tab Persistent Header */}
      <header
        className={`sticky z-40 transition-all duration-300 ${
          isAtmosphericTab
            ? 'top-3 mx-auto max-w-[1160px] px-4'
            : 'top-0 bg-[#0b2858]/95 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div
          className={`mx-auto max-w-[1160px] flex items-center justify-between px-5 py-3 transition-all duration-300 ${
            isAtmosphericTab
              ? isScrolled
                ? 'rounded-[20px] header-pill-scrolled text-white'
                : 'rounded-[20px] text-white'
              : 'text-white'
          }`}
        >
          <button
            type="button"
            onClick={() => switchTab('home')}
            className="text-2xl font-bold tracking-[-0.046em] flex items-center gap-0.5 cursor-pointer"
          >
            <span>kleangkao</span>
            <span style={{ color: accent.dotAccent }}>.</span>
          </button>

          {/* 4-Tab Nav with Finagotchi crisp active bottom underline */}
          <nav className="flex items-center gap-1 sm:gap-5 text-xs sm:text-sm font-medium">
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id)}
                  className={`relative px-2.5 py-2 transition-colors cursor-pointer ${
                    active ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-[#8dc9f6]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Live Local Clock CTA Pill */}
          <button
            type="button"
            onClick={() => switchTab('studio')}
            style={{ backgroundColor: accent.ctaBg, color: accent.ctaText }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wide shadow transition hover:brightness-105 cursor-pointer"
          >
            <span className="font-mono">{formatHourToClock(palette.hour)}</span>
            <span className="opacity-80">· {palette.labelEn}</span>
          </button>
        </div>
      </header>

      {/* Active Page View */}
      <main className="relative z-10">
        {activeTab === 'home' && (
          <>
            <HeroSection
              palette={palette}
              isAutoTime={manualHour === null}
              onSelectAuto={() => setManualHour(null)}
              onScrubHour={(h) => setManualHour(h)}
              onSelectPreset={handleOpenPresetInStudio}
            />
            <MotionComboBuilder palette={palette} externalPreset={selectedPreset} />
            <WorksShowcase palette={palette} />
          </>
        )}

        {activeTab === 'studio' && (
          <div className="pt-4">
            <MotionComboBuilder palette={palette} externalPreset={selectedPreset} />
          </div>
        )}

        {activeTab === 'roadmap' && <RoadmapPage />}

        {activeTab === 'docs' && <DocsPage onTryInStudio={handleOpenPresetInStudio} />}
      </main>

      {/* Shared Compact Footer */}
      <footer className="relative z-30 bg-[#0b2858] text-[#c7dcf2] border-t border-white/10">
        <div className="mx-auto max-w-[1160px] px-5 min-h-[72px] py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>© 2026 kleangkao.inc</div>
          <div className="flex items-center gap-5 font-mono">
            {NAV_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => switchTab(t.id)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.label}
              </button>
            ))}
            <span className="opacity-65 hidden md:inline">james.kleangkao.inc</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
