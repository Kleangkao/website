import { useState, useEffect, lazy, Suspense } from 'react';
import { Heart, X, Copy, Check, ExternalLink } from 'lucide-react';
import { getLocalDecimalHour, getSkyPaletteAtHour } from './utils/timeTheme';
import type { PageTab } from './types/combo';
import { isValidMotionId, MOTION_LIBRARY, type MotionScene } from './data/motionLibrary';
import { PixelSky } from './components/PixelSky';
import { HeroSection } from './components/HeroSection';
import { HomeCuratedPresets } from './components/HomeCuratedPresets';
import type { StudioLaunchPayload } from './components/UnifiedLibraryPage';
import type { PotRecipePayload } from './components/MixingPotBench';

const UnifiedLibraryPage = lazy(() =>
  import('./components/UnifiedLibraryPage').then((m) => ({ default: m.UnifiedLibraryPage }))
);
const MixingPotBench = lazy(() =>
  import('./components/MixingPotBench').then((m) => ({ default: m.MixingPotBench }))
);

const SAVED_STORAGE_KEY = 'kleangkao_saved_library_v2';
const DEFAULT_SAVED_IDS = ['mp-25', 'mp-01', 'am-slide-up', 'am-spring'];

const NAV_TABS: readonly { id: PageTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'library', label: 'Library' },
  { id: 'studio', label: 'Studio' },
];

const MCP_STATIC_FEED_URL = 'https://kleangkao.ink/mcp.json';

const MCP_PREVIEW_CONFIG = JSON.stringify(
  {
    mcpServers: {
      kleangkao: {
        url: 'https://kleangkao.ink/mcp',
        schema: 'kleangkao.library.v2',
      },
    },
  },
  null,
  2
);

function loadInitialUrlHour(): number | null {
  try {
    const raw = new URLSearchParams(window.location.search).get('h');
    if (raw === null) return null;
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function parseTabFromHash(): PageTab {
  try {
    const clean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    if (clean === 'library') return 'library';
    if (clean === 'studio') return 'studio';
    return 'home';
  } catch {
    return 'home';
  }
}

function syncUrlHash(tab: PageTab) {
  try {
    const base = window.location.pathname + window.location.search;
    const nextUrl = tab === 'home' ? base : `${base}#${tab}`;
    const currentUrl = window.location.pathname + window.location.search + window.location.hash;
    if (currentUrl !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  } catch {
    // ignore history errors
  }
}

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return DEFAULT_SAVED_IDS;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      const sanitized = parsed.filter(isValidMotionId);
      return sanitized.length > 0 ? sanitized : DEFAULT_SAVED_IDS;
    }
    return DEFAULT_SAVED_IDS;
  } catch {
    return DEFAULT_SAVED_IDS;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<PageTab>(() => parseTabFromHash());
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedIds());
  const [urlHour] = useState<number | null>(() => loadInitialUrlHour());
  const [liveHour, setLiveHour] = useState<number>(() => getLocalDecimalHour());
  const [mcpOpen, setMcpOpen] = useState(false);
  const [copiedFeed, setCopiedFeed] = useState(false);
  const [copiedMcp, setCopiedMcp] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [externalPotRecipe, setExternalPotRecipe] = useState<PotRecipePayload | null>(null);
  const [externalMotionId, setExternalMotionId] = useState<{ id: string; seq: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setLiveHour(getLocalDecimalHour()), 30000);
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMcpOpen(false);
    };
    const onRouteChange = () => {
      setActiveTab(parseTabFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onEsc);
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onEsc);
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentHour = urlHour === null ? liveHour : urlHour;
  const palette = getSkyPaletteAtHour(currentHour);
  const { accent, surface } = palette;
  const isLight = palette.isDarkText;

  const switchTab = (tab: PageTab) => {
    setExternalMotionId(null);
    setActiveTab(tab);
    syncUrlHash(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInStudio = (payload: StudioLaunchPayload) => {
    setExternalPotRecipe((prev) => ({
      name: payload.name,
      modifierIds: payload.modifierIds,
      sceneId: payload.sceneId,
      subject: payload.subject,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setActiveTab('studio');
    syncUrlHash('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectSceneFromHome = (scene: MotionScene) => {
    setExternalMotionId((prev) => ({ id: scene.id, seq: (prev?.seq ?? 0) + 1 }));
    setActiveTab('library');
    syncUrlHash('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyFeedUrl = () => {
    navigator.clipboard.writeText(MCP_STATIC_FEED_URL).catch(() => {});
    setCopiedFeed(true);
    setTimeout(() => setCopiedFeed(false), 1500);
  };

  const handleCopyMcp = () => {
    navigator.clipboard.writeText(MCP_PREVIEW_CONFIG).catch(() => {});
    setCopiedMcp(true);
    setTimeout(() => setCopiedMcp(false), 1500);
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${
        isLight ? 'text-[#0b2858]' : 'text-[#f6faff]'
      }`}
    >
      {/* Persistent 24h Atmospheric Pixel Sky across ALL 3 Pages (quietly follows real local time) */}
      <PixelSky palette={palette} />

      {/* Floating Header — Pure kleangkao. wordmark, 3 clean tabs, compact MCP pill */}
      <header className="sticky top-2.5 sm:top-3 z-40 mx-auto max-w-[1440px] px-3 sm:px-8 lg:px-10 transition-all duration-300">
        <div
          className={`mx-auto flex items-center justify-between gap-2 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-[18px] sm:rounded-[20px] text-white transition-all duration-300 ${
            isScrolled || activeTab !== 'home'
              ? 'backdrop-blur-xl shadow-[0_16px_40px_-10px_rgba(4,15,38,0.38)] border'
              : ''
          }`}
          style={
            isScrolled || activeTab !== 'home'
              ? {
                  backgroundColor: surface.headerScrolledBg,
                  borderColor: surface.headerScrolledBorder,
                }
              : undefined
          }
        >
          <button
            type="button"
            onClick={() => switchTab('home')}
            className="text-xl sm:text-2xl font-bold tracking-[-0.046em] flex items-center gap-0.5 cursor-pointer shrink-0"
          >
            <span>kleangkao</span>
            <span style={{ color: accent.dotAccent }}>.</span>
          </button>

          <nav className="flex items-center gap-1 sm:gap-6 text-xs sm:text-sm font-medium">
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id)}
                  className={`relative px-2 sm:px-2.5 py-1.5 sm:py-2 whitespace-nowrap inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.id === 'library' && savedIds.length > 0 && (
                    <span className="hidden sm:inline-flex items-center gap-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 px-1.5 py-0.5 text-[10px] font-mono text-rose-200 leading-none">
                      <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400" />
                      {savedIds.length}
                    </span>
                  )}
                  {active && (
                    <span
                      className="absolute left-2 sm:left-2.5 right-2 sm:right-2.5 bottom-0.5 h-[2px] rounded-full"
                      style={{
                        backgroundColor: surface.navUnderline,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Control: Compact MCP Trigger */}
          <button
            type="button"
            onClick={() => setMcpOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/10 hover:bg-white/18 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition cursor-pointer shrink-0"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]" />
            <span>MCP</span>
          </button>
        </div>
      </header>

      {/* Active Page View (3 Pages Only: Home · Library · Studio) */}
      <main className="relative z-10">
        {activeTab === 'home' && (
          <>
            <HeroSection
              palette={palette}
              onExploreLibrary={() => switchTab('library')}
              onOpenMixInStudio={handleOpenInStudio}
            />

            <HomeCuratedPresets
              palette={palette}
              onSelectScene={handleInspectSceneFromHome}
              onOpenLibrary={() => switchTab('library')}
            />
          </>
        )}

        <Suspense
          fallback={
            <div className="min-h-[70vh] flex items-center justify-center">
              <div className="rounded-full bg-[#060f22]/55 border border-white/15 backdrop-blur-md px-4 py-2 font-mono text-xs text-white/80">
                Loading {activeTab}…
              </div>
            </div>
          }
        >
          {activeTab === 'library' && (
            <UnifiedLibraryPage
              key={externalMotionId?.seq ?? 0}
              palette={palette}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              externalMotionId={externalMotionId}
              onUnpackInStudio={handleOpenInStudio}
            />
          )}

          {activeTab === 'studio' && (
            <MixingPotBench
              key={externalPotRecipe?.seq ?? 0}
              palette={palette}
              savedIds={savedIds}
              externalRecipe={externalPotRecipe}
            />
          )}
        </Suspense>
      </main>

      {/* Compact MCP Connect Sheet (Honest status: Live static JSON feed + Coming soon hosted MCP) */}
      {mcpOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#040a18]/72 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={() => setMcpOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[22px] sm:rounded-[24px] bg-[#0a1730]/96 text-white p-5 sm:p-6 shadow-[0_32px_80px_rgba(0,0,0,0.72)] space-y-4 my-auto"
            style={{ border: `1px solid ${surface.stageRim}` }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold tracking-[-0.02em]">
                    AI Agent Feed &amp; MCP
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    JSON Feed Live
                  </span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Fetch all {MOTION_LIBRARY.length} motion recipes today via static JSON (
                  <code className="font-mono text-white/90">kleangkao.library.v2</code>) for Claude,
                  Cursor, or OpenBot.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMcpOpen(false)}
                aria-label="Close MCP modal"
                className="h-8 w-8 shrink-0 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/80 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Live Static JSON Feed (Works immediately on GitHub Pages) */}
            <div className="rounded-2xl bg-[#040c1b] border border-emerald-400/25 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-300 font-semibold">
                  Live Static Catalog
                </span>
                <a
                  href="/mcp.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#8dc9f6] hover:text-white transition"
                >
                  <span>Open JSON</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <code className="flex-1 rounded-xl bg-white/6 border border-white/10 px-3 py-2 font-mono text-[11px] text-[#e5f1ff] truncate">
                  {MCP_STATIC_FEED_URL}
                </code>
                <button
                  type="button"
                  onClick={handleCopyFeedUrl}
                  style={{
                    backgroundColor: copiedFeed ? '#10b981' : surface.priBg,
                    color: copiedFeed ? '#ffffff' : surface.priText,
                    borderColor: copiedFeed ? 'transparent' : surface.priBorder,
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold shadow cursor-pointer transition hover:brightness-105 shrink-0"
                >
                  {copiedFeed ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedFeed ? 'Copied URL' : 'Copy URL'}</span>
                </button>
              </div>
            </div>

            {/* Hosted MCP Server Preview (Coming Soon) */}
            <div className="rounded-2xl bg-[#040c1b]/80 border border-white/12 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-white/70 font-semibold">
                  Hosted MCP Server
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-300/35 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                  Preview · Coming Soon
                </span>
              </div>

              <pre className="rounded-xl bg-[#020814] border border-white/10 p-3 font-mono text-[11px] text-[#c7dcf2]/85 overflow-x-auto leading-relaxed">
                {MCP_PREVIEW_CONFIG}
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {['search_motions', 'get_motion', 'compose_motion'].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg bg-white/8 border border-white/12 px-2 py-0.5 font-mono text-[10px] text-[#8dc9f6]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopyMcp}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white/90 cursor-pointer transition"
                >
                  {copiedMcp ? (
                    <Check className="h-3 w-3 text-emerald-300" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>{copiedMcp ? 'Copied' : 'Copy Preview'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shared Compact Footer adapting cleanly to 4-period sky */}
      <footer
        className="relative z-30 border-t border-white/10 transition-colors duration-300"
        style={{
          backgroundColor: surface.footerBg,
          color: surface.footerText,
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 min-h-[72px] py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>© 2026 kleangkao.ink</div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-mono">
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
            <button
              type="button"
              onClick={() => setMcpOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              MCP
            </button>
            <a
              href="/mcp.json"
              target="_blank"
              rel="noreferrer"
              className="opacity-70 hover:opacity-100 hover:text-white transition-opacity"
            >
              mcp.json
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
