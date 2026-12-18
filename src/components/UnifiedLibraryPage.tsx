import React, { useState, useMemo, useEffect } from 'react';
import {
  Heart,
  Search,
  Copy,
  Check,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Film,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import {
  MOTION_LIBRARY,
  MOTION_SCENES,
  MOTION_MODIFIERS,
  SCENE_CATEGORY_META,
  getMotionById,
  getModifierById,
  getSceneModifiers,
  getScenesUsingModifier,
  type MotionEntry,
  type MotionScene,
  type MotionModifier,
  type SceneCategory,
  type ModifierStage,
  type AspectTag,
} from '../data/motionLibrary';
import { PresetLiveRenderer } from './PresetLiveRenderer';
import { AtomicLiveRenderer } from './AtomicLiveRenderer';
import { ViewportStage } from './ViewportStage';
import {
  buildRecipeExport,
  mapSceneCategoryToSubject,
  type ExportFormat,
  type StudioSubject,
} from '../utils/recipeExport';

type LibraryScope = 'all' | 'scene' | 'modifier' | 'saved';

export interface StudioLaunchPayload {
  name: string;
  modifierIds: string[];
  sceneId?: string;
  subject?: StudioSubject;
}

interface UnifiedLibraryPageProps {
  palette: SkyPalette;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  externalMotionId?: { id: string; seq: number } | null;
  onUnpackInStudio: (payload: StudioLaunchPayload) => void;
}

const FEATURED_TOP_ORDER: readonly string[] = [
  'mp-25', // Vox Paper Cutout 12fps (5-col feature)
  'mp-01', // Hormozi Pop Highlight (3-col tall 9:16)
  'mp-53', // Map Pin & Route Draw (4-col wide)
  'mp-48', // Staggered Bar Race (4-col wide)
  'mp-24', // 3D Screen Tilt Showcase
  'mp-38', // Whip Pan Blur
  'mp-77', // Jump-Cut Punch-In
];

function getFeaturedRank(id: string): number {
  const idx = FEATURED_TOP_ORDER.indexOf(id);
  return idx === -1 ? 999 : idx;
}

const ASPECT_FILTERS: readonly { id: 'all' | AspectTag; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: '16:9', label: '16:9' },
  { id: '9:16', label: '9:16' },
];

const STAGE_FILTERS: readonly { id: 'all' | ModifierStage; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 1, label: '01 · In' },
  { id: 2, label: '02 · Feel' },
  { id: 3, label: '03 · Loop' },
];

function getDefaultModifierStackForModifier(mod: MotionModifier): string[] {
  if (mod.stage === 1) return [mod.id, 'am-smooth'];
  if (mod.stage === 2) return ['am-slide-up', mod.id];
  return ['am-slide-up', 'am-spring', mod.id];
}

/** Asymmetric Cinema Masonry rhythm (Direct Heir to Home's Cinema Wall) */
function getMasonrySpanClass(index: number, entry: MotionEntry, useMasonry: boolean): string {
  if (!useMasonry) {
    return 'md:col-span-6 lg:col-span-4 min-h-[218px]';
  }
  const mod = index % 7;
  if (mod === 0) return 'md:col-span-6 lg:col-span-5 lg:row-span-2 min-h-[260px] lg:min-h-[388px]';
  if (mod === 1) {
    return entry.kind === 'scene' && entry.aspect === '9:16'
      ? 'md:col-span-6 lg:col-span-3 lg:row-span-2 min-h-[260px] lg:min-h-[388px]'
      : 'md:col-span-6 lg:col-span-3 lg:row-span-2 min-h-[260px] lg:min-h-[388px]';
  }
  if (mod === 2 || mod === 3) return 'md:col-span-6 lg:col-span-4 lg:row-span-1 min-h-[186px]';
  return 'md:col-span-6 lg:col-span-4 min-h-[214px]';
}

function getCinemaTint(index: number, isModifier: boolean): string {
  if (isModifier) {
    return 'radial-gradient(ellipse at 32% 30%, rgba(141,201,246,0.20), transparent 58%), radial-gradient(ellipse at 74% 72%, rgba(196,181,253,0.16), transparent 54%), linear-gradient(145deg, #09152e 0%, #122448 54%, #070f22 100%)';
  }
  const paletteIdx = index % 4;
  if (paletteIdx === 1) {
    return 'radial-gradient(ellipse at 50% 24%, rgba(112,118,255,0.22), transparent 58%), linear-gradient(155deg, #0d163b 0%, #171f4f 52%, #091028 100%)';
  }
  if (paletteIdx === 2) {
    return 'radial-gradient(ellipse at 64% 30%, rgba(56,189,248,0.20), transparent 58%), linear-gradient(150deg, #081b2d 0%, #0f2c46 52%, #061321 100%)';
  }
  if (paletteIdx === 3) {
    return 'radial-gradient(ellipse at 30% 30%, rgba(251,191,36,0.18), transparent 56%), linear-gradient(145deg, #141528 0%, #201f36 55%, #0b0d1b 100%)';
  }
  return 'radial-gradient(ellipse at 28% 30%, rgba(68,146,255,0.20), transparent 58%), radial-gradient(ellipse at 78% 72%, rgba(253,212,92,0.12), transparent 52%), linear-gradient(135deg, #0c1a36 0%, #15294e 55%, #081124 100%)';
}

export const UnifiedLibraryPage: React.FC<UnifiedLibraryPageProps> = ({
  palette,
  savedIds,
  onToggleSave,
  externalMotionId,
  onUnpackInStudio,
}) => {
  const { surface } = palette;

  const [scope, setScope] = useState<LibraryScope>('all');
  const [sceneCategory, setSceneCategory] = useState<'all' | SceneCategory>('all');
  const [modifierStage, setModifierStage] = useState<'all' | ModifierStage>('all');
  const [aspectFilter, setAspectFilter] = useState<'all' | AspectTag>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MotionEntry | null>(() =>
    externalMotionId ? (getMotionById(externalMotionId.id) ?? null) : null
  );
  const [exportFormat, setExportFormat] = useState<ExportFormat>('prompt');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalFootageBg, setModalFootageBg] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MOTION_LIBRARY.filter((entry) => {
      if (scope === 'saved' && !savedIds.includes(entry.id)) return false;
      if (scope === 'scene' && entry.kind !== 'scene') return false;
      if (scope === 'modifier' && entry.kind !== 'modifier') return false;

      if (scope === 'scene' && sceneCategory !== 'all' && entry.kind === 'scene') {
        if (entry.category !== sceneCategory) return false;
      }
      if (scope === 'modifier' && modifierStage !== 'all' && entry.kind === 'modifier') {
        if (entry.stage !== modifierStage) return false;
      }
      if (aspectFilter !== 'all' && entry.kind === 'scene') {
        if (entry.aspect !== aspectFilter && entry.aspect !== 'both') return false;
      } else if (aspectFilter !== 'all' && entry.kind === 'modifier') {
        return false;
      }

      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.nameTh.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q) ||
        entry.badge.toLowerCase().includes(q) ||
        entry.agentSpec.toLowerCase().includes(q)
      );
    });

    if (q || scope === 'modifier') return list;
    return [...list].sort((a, b) => getFeaturedRank(a.id) - getFeaturedRank(b.id));
  }, [scope, sceneCategory, modifierStage, aspectFilter, query, savedIds]);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = filtered.findIndex((m) => m.id === selected.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % filtered.length
            : (idx - 1 + filtered.length) % filtered.length;
        const nextItem = filtered[nextIdx];
        if (nextItem) setSelected(nextItem);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, filtered]);

  const navigateModal = (dir: -1 | 1) => {
    if (!selected || filtered.length === 0) return;
    const idx = filtered.findIndex((m) => m.id === selected.id);
    if (idx === -1) return;
    const nextItem = filtered[(idx + dir + filtered.length) % filtered.length];
    if (nextItem) setSelected(nextItem);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const launchInStudio = (entry: MotionEntry) => {
    if (entry.kind === 'scene') {
      onUnpackInStudio({
        name: entry.name,
        modifierIds: [...entry.modifierIds],
        sceneId: entry.id,
        subject: mapSceneCategoryToSubject(entry.category),
      });
    } else {
      onUnpackInStudio({
        name: entry.name,
        modifierIds: getDefaultModifierStackForModifier(entry),
        subject: 'subtitle',
      });
    }
  };

  const buildSelectedExports = (entry: MotionEntry) => {
    if (entry.kind === 'scene') {
      const mods = getSceneModifiers(entry);
      return buildRecipeExport({
        id: entry.id,
        kind: 'scene',
        title: entry.name,
        subject: mapSceneCategoryToSubject(entry.category),
        aspect: entry.aspect === 'both' ? '9:16 · 16:9' : entry.aspect,
        items: mods,
        sfx: entry.studioCombo?.sfx ?? 'pop',
        editUseCase: entry.editUseCase,
        footageSafe: entry.footageSafe,
        proof: entry.proof,
        extraNotes: entry.agentSpec,
        mcpParams: entry.mcpParams,
      });
    }
    return buildRecipeExport({
      id: entry.id,
      kind: 'modifier',
      title: entry.name,
      subject: 'subtitle',
      aspect: '16:9 · 9:16',
      items: [entry],
      sfx: 'none',
      editUseCase: entry.editUseCase,
      footageSafe: 'high',
      proof: entry.proof,
      extraNotes: entry.agentSpec,
    });
  };

  const useMasonry = scope === 'all' || scope === 'scene';

  return (
    <div className="relative z-10 min-h-screen pt-6 pb-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 space-y-5">
        {/* Minimal Title Row */}
        <div className="flex items-end justify-between gap-4">
          <h1
            className="text-3xl sm:text-[38px] font-semibold tracking-[-0.042em] text-white leading-none"
            style={{ textShadow: surface.skyHeadingShadow }}
          >
            Library
          </h1>
          <span className="font-mono text-xs text-white/75 rounded-full px-3 py-1 backdrop-blur-md bg-[#060f22]/45 border border-white/15">
            {filtered.length} motions
          </span>
        </div>

        {/* Floating Minimal Filter Dock */}
        <div className="space-y-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Primary Scope Pill Dock */}
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full p-1 backdrop-blur-xl border self-start"
              style={{
                backgroundColor: surface.timelineBg,
                borderColor: surface.stageRim,
              }}
            >
              {(
                [
                  { id: 'all', label: `All (${MOTION_LIBRARY.length})` },
                  { id: 'scene', label: `Scenes (${MOTION_SCENES.length})` },
                  { id: 'modifier', label: `Modifiers (${MOTION_MODIFIERS.length})` },
                ] as const
              ).map((tab) => {
                const active = scope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setScope(tab.id);
                      if (tab.id === 'modifier') setAspectFilter('all');
                    }}
                    style={
                      active
                        ? {
                            backgroundColor: surface.priBg,
                            color: surface.priText,
                          }
                        : undefined
                    }
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active ? 'shadow-sm' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setScope((prev) => (prev === 'saved' ? 'all' : 'saved'))}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  scope === 'saved'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <Heart className={`h-3 w-3 ${scope === 'saved' ? 'fill-current' : 'text-rose-400'}`} />
                <span>Saved</span>
                {savedIds.length > 0 && (
                  <span className="font-mono text-[10px] opacity-85">{savedIds.length}</span>
                )}
              </button>
            </div>

            {/* Aspect + Search */}
            <div className="flex items-center gap-2.5">
              {scope !== 'modifier' && (
                <div
                  className="inline-flex items-center gap-0.5 rounded-full p-1 backdrop-blur-xl border"
                  style={{
                    backgroundColor: surface.timelineBg,
                    borderColor: surface.stageRim,
                  }}
                >
                  {ASPECT_FILTERS.map((af) => {
                    const active = aspectFilter === af.id;
                    return (
                      <button
                        key={af.id}
                        type="button"
                        onClick={() => setAspectFilter(af.id)}
                        style={
                          active
                            ? { backgroundColor: surface.priBg, color: surface.priText }
                            : undefined
                        }
                        className={`rounded-full px-3 py-1 text-[11px] font-mono font-bold transition cursor-pointer ${
                          active ? '' : 'text-white/70 hover:text-white'
                        }`}
                      >
                        {af.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                className="relative flex-1 sm:w-56 rounded-full backdrop-blur-xl border"
                style={{
                  backgroundColor: surface.timelineBg,
                  borderColor: surface.stageRim,
                }}
              >
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/55" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search motion..."
                  className="w-full rounded-full bg-transparent pl-9 pr-3.5 py-2 text-xs text-white placeholder:text-white/45 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Slim Contextual Sub-Filters */}
          {scope === 'scene' && (
            <div className="flex flex-wrap gap-1.5">
              {SCENE_CATEGORY_META.map((cat) => {
                const active = sceneCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSceneCategory(cat.id)}
                    style={
                      active
                        ? { backgroundColor: surface.priBg, color: surface.priText }
                        : { backgroundColor: surface.timelineBg }
                    }
                    className={`rounded-full px-3.5 py-1 text-[11px] font-semibold border transition cursor-pointer backdrop-blur-md ${
                      active
                        ? 'border-transparent shadow-sm'
                        : 'text-white/80 border-white/15 hover:border-white/35'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          )}

          {scope === 'modifier' && (
            <div className="flex flex-wrap gap-1.5">
              {STAGE_FILTERS.map((st) => {
                const active = modifierStage === st.id;
                return (
                  <button
                    key={String(st.id)}
                    type="button"
                    onClick={() => setModifierStage(st.id)}
                    style={
                      active
                        ? { backgroundColor: surface.priBg, color: surface.priText }
                        : { backgroundColor: surface.timelineBg }
                    }
                    className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold border transition cursor-pointer backdrop-blur-md ${
                      active
                        ? 'border-transparent shadow-sm'
                        : 'text-white/80 border-white/15 hover:border-white/35'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* L1 · Cinema Masonry Wall floating directly on 24h Pixel Sky */}
        {filtered.length === 0 ? (
          <div
            className="rounded-[24px] border py-16 text-center space-y-3 backdrop-blur-xl"
            style={{
              backgroundColor: surface.timelineBg,
              borderColor: surface.stageRim,
            }}
          >
            <p className="text-sm text-white/80">No motions match this filter.</p>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setSceneCategory('all');
                setModifierStage('all');
                setAspectFilter('all');
                setQuery('');
              }}
              style={{ backgroundColor: surface.priBg, color: surface.priText }}
              className="rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              Reset
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {filtered.map((entry, idx) => {
              const isSaved = savedIds.includes(entry.id);
              const isScene = entry.kind === 'scene';
              const spanClass = getMasonrySpanClass(idx, entry, useMasonry);

              const ratioLabel = isScene
                ? entry.aspect === 'both'
                  ? '16:9 · 9:16'
                  : entry.aspect
                : entry.stage === 1
                  ? '01 · IN'
                  : entry.stage === 2
                    ? '02 · FEEL'
                    : '03 · LOOP';

              return (
                <article
                  key={entry.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setModalFootageBg(false);
                    setSelected(entry);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setModalFootageBg(false);
                      setSelected(entry);
                    }
                  }}
                  className={`group relative rounded-[22px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer ${spanClass}`}
                  style={{
                    background: getCinemaTint(idx, !isScene),
                    border: `1px solid ${isSaved ? 'rgba(251,113,133,0.75)' : surface.stageRim}`,
                    boxShadow: `0 24px 52px -18px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.24)`,
                  }}
                >
                  {/* Diagonal Cinema Glass Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity"
                    style={{
                      background:
                        'linear-gradient(128deg, rgba(255,255,255,0.11) 0%, transparent 34%, transparent 78%, rgba(255,255,255,0.04) 100%)',
                    }}
                  />

                  {/* Subtle Hover Actions Only (Heart + Open Studio) */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(entry.id);
                      }}
                      aria-label={isSaved ? 'Remove from saved' : 'Save motion'}
                      className={`h-8 w-8 rounded-full border backdrop-blur-md flex items-center justify-center transition cursor-pointer ${
                        isSaved
                          ? 'bg-rose-500 text-white border-rose-400 opacity-100'
                          : 'bg-[#060f22]/70 text-white/85 border-white/20 hover:bg-white hover:text-[#0b2858]'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        launchInStudio(entry);
                      }}
                      aria-label={`Open ${entry.name} in Studio`}
                      title="Open in Studio"
                      className="h-8 w-8 rounded-full border border-white/20 bg-[#060f22]/70 backdrop-blur-md text-white/90 hover:bg-[#fde067] hover:text-[#0b192c] hover:border-transparent flex items-center justify-center transition cursor-pointer"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Saved Heart Indicator when not hovering */}
                  {isSaved && (
                    <span className="absolute top-3 right-3 z-10 h-2.5 w-2.5 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.9)] group-hover:opacity-0 transition-opacity" />
                  )}

                  {/* Pure Live Motion Stage — Dark Cinema Glass native (zero white box clutter) */}
                  <ViewportStage className="relative z-10 flex-1 w-full flex items-center justify-center p-5 pb-2">
                    {isScene ? (
                      <div className="cinema-dark-stage w-full h-full min-h-[136px] flex items-center justify-center">
                        <PresetLiveRenderer preset={entry} />
                      </div>
                    ) : (
                      <div className="w-full h-full min-h-[136px] flex items-center justify-center">
                        <AtomicLiveRenderer item={entry} />
                      </div>
                    )}
                  </ViewportStage>

                  {/* Minimal Footer — Title + Ratio/Stage Only (Zero Clutter) */}
                  <div className="relative z-10 flex items-center justify-between gap-3 px-4 pb-3.5 pt-1.5">
                    <h2 className="text-[14px] font-semibold tracking-[-0.02em] text-white truncate group-hover:text-[#fff3c4] transition-colors">
                      {entry.name}
                    </h2>
                    <span className="shrink-0 rounded-md bg-[#060f22]/65 border border-white/14 px-2 py-0.5 font-mono text-[10px] font-medium text-white/75">
                      {ratioLabel}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* === CLEAN DARK CINEMA GLASS INSPECTOR MODAL (Zero Proof Bloat) === */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#040a18]/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[26px] bg-[#0a1730]/95 backdrop-blur-2xl text-white shadow-[0_32px_80px_rgba(0,0,0,0.72)] grid grid-cols-1 md:grid-cols-12"
            style={{ border: `1px solid ${surface.stageRim}` }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close + Save */}
            <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(selected.id);
                }}
                aria-label="Save motion"
                className={`h-9 w-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  savedIds.includes(selected.id)
                    ? 'bg-rose-500 text-white border-rose-400 shadow'
                    : 'bg-white/10 hover:bg-white/20 border-white/15 text-white/80'
                }`}
              >
                <Heart className={`h-4 w-4 ${savedIds.includes(selected.id) ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/80 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Left: Live Cinema Stage */}
            <div className="md:col-span-6 relative bg-[#071226] flex flex-col items-center justify-center gap-3 p-6 min-h-[300px] sm:min-h-[420px]">
              {selected.kind === 'scene' && (
                <button
                  type="button"
                  onClick={() => setModalFootageBg((v) => !v)}
                  className={`absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold border transition cursor-pointer ${
                    modalFootageBg
                      ? 'bg-[#fde067] text-[#0b192c] border-transparent'
                      : 'bg-white/10 text-white/85 border-white/15 hover:bg-white/18'
                  }`}
                >
                  <Film className="h-3.5 w-3.5" />
                  <span>{modalFootageBg ? 'Footage: ON' : 'Over Footage'}</span>
                </button>
              )}

              {selected.kind === 'scene' ? (
                <div
                  className={`cinema-dark-stage relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl ${
                    selected.aspect === '9:16'
                      ? 'w-[216px] h-[346px]'
                      : 'w-full max-w-[420px] h-[250px]'
                  }`}
                  style={
                    modalFootageBg
                      ? {
                          background:
                            'radial-gradient(ellipse at 28% 34%, rgba(56,189,248,0.34), transparent 55%), radial-gradient(ellipse at 76% 68%, rgba(251,146,60,0.34), transparent 55%), linear-gradient(155deg, #0b162d 0%, #1d2f52 55%, #0a1224 100%)',
                        }
                      : {
                          background:
                            'radial-gradient(ellipse at 28% 30%, rgba(68,146,255,0.20), transparent 58%), linear-gradient(145deg, #0c1a36 0%, #15294e 55%, #081124 100%)',
                        }
                  }
                >
                  <PresetLiveRenderer preset={selected} />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c1b38] w-full max-w-[360px] h-[240px] flex items-center justify-center shadow-2xl">
                  <AtomicLiveRenderer item={selected} />
                </div>
              )}

              <button
                type="button"
                onClick={() => navigateModal(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white shadow cursor-pointer"
                aria-label="Previous motion"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateModal(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white shadow cursor-pointer"
                aria-label="Next motion"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right: Clean Layers, Export & Studio Launch */}
            <div className="md:col-span-6 p-6 flex flex-col justify-between gap-5 border-t md:border-t-0 md:border-l border-white/12">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 pr-20">
                  <span className="rounded-md bg-white/10 border border-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#8dc9f6]">
                    {selected.kind === 'scene'
                      ? selected.aspect === 'both'
                        ? '16:9 · 9:16'
                        : selected.aspect
                      : `0${selected.stage} · ${selected.anatomy}`}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-white leading-tight">
                    {selected.name}
                  </h3>
                  <p className="text-xs text-white/68 leading-relaxed">{selected.desc}</p>
                </div>

                {/* Interactive Recipe Layers */}
                {selected.kind === 'scene' ? (
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
                      <Layers className="h-3 w-3 text-[#8dc9f6]" />
                      <span>Motion Layers</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.modifierIds.map((mid) => {
                        const mod = getModifierById(mid);
                        if (!mod) return null;
                        const stageColor =
                          mod.stage === 1
                            ? 'text-[#8dc9f6]'
                            : mod.stage === 2
                              ? 'text-[#fde067]'
                              : 'text-[#c4b5fd]';
                        return (
                          <button
                            key={mid}
                            type="button"
                            onClick={() => {
                              setModalFootageBg(false);
                              setSelected(mod);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/14 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-white transition cursor-pointer"
                          >
                            <span className={`text-[9.5px] font-bold ${stageColor}`}>0{mod.stage}</span>
                            <span>{mod.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
                      <Sparkles className="h-3 w-3 text-[#fde067]" />
                      <span>Used in Scenes</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {getScenesUsingModifier(selected.id).map((scene: MotionScene) => (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => {
                            setModalFootageBg(false);
                            setSelected(scene);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/8 hover:bg-white/15 border border-white/14 px-2.5 py-1.5 text-[11px] font-semibold text-white transition cursor-pointer"
                        >
                          <span>{scene.name}</span>
                          <ArrowUpRight className="h-3 w-3 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Compact Export Spec */}
                {(() => {
                  const exportMap = buildSelectedExports(selected);
                  const activeText = exportMap[exportFormat];
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                          Export
                        </span>
                        <div className="inline-flex rounded-lg bg-black/35 border border-white/10 p-0.5 text-[10px] font-bold">
                          {(
                            [
                              { id: 'prompt', label: 'Prompt' },
                              { id: 'skill', label: 'SKILL.md' },
                              { id: 'code', label: 'Code' },
                              { id: 'mcp', label: 'MCP' },
                            ] as const
                          ).map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setExportFormat(tab.id)}
                              className={`rounded-md px-2 py-0.5 cursor-pointer transition ${
                                exportFormat === tab.id
                                  ? 'bg-[#8dc9f6] text-[#0b2858]'
                                  : 'text-white/65 hover:text-white'
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="thin-scroll rounded-xl bg-[#040c1b] border border-white/12 p-3 font-mono text-[10.5px] text-[#c7dcf2] leading-relaxed whitespace-pre-wrap max-h-[120px] overflow-y-auto">
                        {activeText}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Clean Dual Actions */}
              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/12">
                <button
                  type="button"
                  onClick={() => {
                    const exportMap = buildSelectedExports(selected);
                    handleCopy(selected.id, exportMap[exportFormat]);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold border transition cursor-pointer ${
                    copiedId === selected.id
                      ? 'bg-emerald-500 text-white border-transparent'
                      : 'bg-white/10 hover:bg-white/16 text-white border-white/15'
                  }`}
                >
                  {copiedId === selected.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy {exportFormat.toUpperCase()}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const current = selected;
                    setSelected(null);
                    launchInStudio(current);
                  }}
                  style={{
                    backgroundColor: surface.priBg,
                    color: surface.priText,
                    borderColor: surface.priBorder,
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold shadow transition hover:brightness-105 cursor-pointer"
                >
                  <span>Open in Studio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
