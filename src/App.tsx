import { useState, useEffect } from 'react';
import { Heart, Flame, Sparkles } from 'lucide-react';
import {
  getLocalDecimalHour,
  getSkyPaletteAtHour,
  formatHourToClock,
} from './utils/timeTheme';
import type { ComboMotionConfig, PageTab } from './types/combo';
import type { MasterPresetCategory } from './data/masterPresets';
import { PixelSky } from './components/PixelSky';
import { HeroSection } from './components/HeroSection';
import { MotionComboBuilder } from './components/MotionComboBuilder';
import { WorksShowcase } from './components/WorksShowcase';
import { RoadmapPage } from './components/RoadmapPage';
import { DocsPage } from './components/DocsPage';
import { AtomicGalleryPage } from './components/AtomicGalleryPage';
import { MixingPotBench, type PotRecipePayload } from './components/MixingPotBench';
import { PresetGallerySection } from './components/PresetGallerySection';

const STARRED_STORAGE_KEY = 'kleangkao_starred_motions';
const DEFAULT_STARRED_IDS = ['am-slide-up', 'am-fade', 'am-spring'];

const NAV_TABS: readonly { id: PageTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Atomics' },
  { id: 'studio', label: 'Studio' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'docs', label: 'Docs' },
];

function loadStarredIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STARRED_STORAGE_KEY);
    if (!raw) return DEFAULT_STARRED_IDS;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      return parsed;
    }
    return DEFAULT_STARRED_IDS;
  } catch {
    return DEFAULT_STARRED_IDS;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('home');
  const [studioView, setStudioView] = useState<'presets' | 'pot'>('presets');
  const [starredIds, setStarredIds] = useState<string[]>(() => loadStarredIds());
  const [manualHour, setManualHour] = useState<number | null>(null);
  const [liveHour, setLiveHour] = useState<number>(() => getLocalDecimalHour());
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<{
    config: ComboMotionConfig;
    seq: number;
  } | null>(null);
  const [externalPotRecipe, setExternalPotRecipe] = useState<PotRecipePayload | null>(null);
  const [externalPresetId, setExternalPresetId] = useState<{ id: string; seq: number } | null>(null);
  const [externalCategory, setExternalCategory] = useState<{
    category: MasterPresetCategory;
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

  useEffect(() => {
    try {
      window.localStorage.setItem(STARRED_STORAGE_KEY, JSON.stringify(starredIds));
    } catch {
      // ignore storage quota errors
    }
  }, [starredIds]);

  const toggleStar = (id: string) => {
    setStarredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
    setStudioView('presets');
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBreakDownInPot = (name: string, atomicIds: string[]) => {
    setExternalPotRecipe((prev) => ({
      name,
      atomicIds,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setStudioView('pot');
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

      {/* Finagotchi-style Persistent Header */}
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

          {/* 5-Tab Nav with Finagotchi crisp active bottom underline */}
          <nav className="flex items-center gap-1 sm:gap-4 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id)}
                  className={`relative px-2.5 py-2 whitespace-nowrap inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.id === 'gallery' && starredIds.length > 0 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 px-1.5 py-0.5 text-[10px] font-mono text-rose-200 leading-none">
                      <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400" />
                      {starredIds.length}
                    </span>
                  )}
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
            className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wide shadow transition hover:brightness-105 cursor-pointer"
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
              onSelectPresetId={(id) =>
                setExternalPresetId((prev) => ({ id, seq: (prev?.seq ?? 0) + 1 }))
              }
              onOpenPot={() => {
                setStudioView('pot');
                switchTab('studio');
              }}
            />
            <PresetGallerySection
              palette={palette}
              externalPresetId={externalPresetId}
              externalCategory={externalCategory}
              onCustomizePreset={handleOpenPresetInStudio}
              onBreakDownInPot={handleBreakDownInPot}
              onOpenStudioPot={() => {
                setStudioView('pot');
                switchTab('studio');
              }}
              onOpenAtomicGallery={() => switchTab('gallery')}
            />
            <WorksShowcase
              palette={palette}
              onSelectCategory={(category) =>
                setExternalCategory((prev) => ({ category, seq: (prev?.seq ?? 0) + 1 }))
              }
              onOpenPot={() => {
                setStudioView('pot');
                switchTab('studio');
              }}
            />
          </>
        )}

        {activeTab === 'gallery' && (
          <AtomicGalleryPage
            starredIds={starredIds}
            onToggleStar={toggleStar}
            onOpenMixingPot={() => {
              setStudioView('pot');
              switchTab('studio');
            }}
          />
        )}

        {activeTab === 'studio' && (
          <div className="pt-6">
            {/* Segmented Mode Switch: Studio Presets vs Mixing Pot 1→2→3 */}
            <div className="mx-auto max-w-[1160px] px-4 sm:px-6 flex justify-center">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#0b2858]/80 backdrop-blur-md border border-white/15 p-1.5 shadow-lg">
                <button
                  type="button"
                  onClick={() => setStudioView('presets')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    studioView === 'presets'
                      ? 'bg-white text-[#0b2858] shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Studio Presets (32)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudioView('pot')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    studioView === 'pot'
                      ? 'bg-[#8dc9f6] text-[#0b2858] shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Mixing Pot 1→2→3</span>
                  {starredIds.length > 0 && (
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                        studioView === 'pot'
                          ? 'bg-[#0b2858]/15 text-[#0b2858]'
                          : 'bg-rose-500/20 text-rose-200'
                      }`}
                    >
                      ❤️ {starredIds.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {studioView === 'presets' ? (
              <MotionComboBuilder palette={palette} externalPreset={selectedPreset} />
            ) : (
              <MixingPotBench
                palette={palette}
                starredIds={starredIds}
                externalRecipe={externalPotRecipe}
                onGoToGallery={() => switchTab('gallery')}
              />
            )}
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
