import React, { useState, useMemo, useEffect } from 'react';
import {
  Copy,
  Check,
  Sliders,
  Flame,
  ArrowRight,
  Search,
  ChevronDown,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Heart,
} from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import type { ComboMotionConfig } from '../types/combo';
import {
  MASTER_PRESETS,
  MASTER_CATEGORY_META,
  getPresetAtomicIds,
  type MasterPreset,
  type MasterPresetCategory,
  type AspectTag,
} from '../data/masterPresets';
import { PresetLiveRenderer } from './PresetLiveRenderer';
import { ViewportStage } from './ViewportStage';
import { ATOMIC_MOTIONS } from '../data/atomicMotions';
import { buildRecipeExport, type ExportFormat } from '../utils/recipeExport';

interface PresetGallerySectionProps {
  palette: SkyPalette;
  externalPresetId?: { id: string; seq: number } | null;
  externalCategory?: { category: MasterPresetCategory; seq: number } | null;
  onCustomizePreset: (combo: ComboMotionConfig) => void;
  onBreakDownInPot: (presetName: string, atomicIds: string[]) => void;
  onOpenStudioPot: () => void;
  onOpenAtomicGallery: () => void;
}

const LIKED_PRESETS_KEY = 'kleangkao_liked_presets';

const ASPECT_FILTERS: readonly { id: 'all' | AspectTag; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: '9:16', label: '9:16' },
  { id: '16:9', label: '16:9' },
];

function loadLikedPresets(): string[] {
  try {
    const raw = window.localStorage.getItem(LIKED_PRESETS_KEY);
    if (!raw) return ['mp-01', 'mp-24', 'mp-47'];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((x) => typeof x === 'string')) return parsed;
    return ['mp-01', 'mp-24', 'mp-47'];
  } catch {
    return ['mp-01', 'mp-24', 'mp-47'];
  }
}

/** Organic masonry card heights matching ChatGPT Images variable-size rhythm */
function getMasonryHeightClass(preset: MasterPreset, index: number): string {
  if (preset.aspect === '9:16') return 'h-[280px]';
  if (preset.aspect === '16:9') return index % 2 === 0 ? 'h-[176px]' : 'h-[196px]';
  const pattern = ['h-[210px]', 'h-[256px]', 'h-[188px]', 'h-[236px]'];
  return pattern[index % pattern.length] ?? 'h-[210px]';
}

export const PresetGallerySection: React.FC<PresetGallerySectionProps> = ({
  palette,
  externalPresetId,
  externalCategory,
  onCustomizePreset,
  onBreakDownInPot,
  onOpenStudioPot,
  onOpenAtomicGallery,
}) => {
  const [category, setCategory] = useState<MasterPresetCategory>('all');
  const [aspectFilter, setAspectFilter] = useState<'all' | AspectTag>('all');
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>(() => loadLikedPresets());
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedPreset, setSelectedPreset] = useState<MasterPreset | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('prompt');

  useEffect(() => {
    if (!externalPresetId) return;
    const found = MASTER_PRESETS.find((p) => p.id === externalPresetId.id);
    if (found) {
      setSelectedPreset(found);
    }
  }, [externalPresetId]);

  useEffect(() => {
    if (!externalCategory) return;
    setCategory(externalCategory.category);
    setOnlyLiked(false);
    setVisibleCount(24);
  }, [externalCategory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LIKED_PRESETS_KEY, JSON.stringify(likedIds));
    } catch {
      // ignore storage errors
    }
  }, [likedIds]);

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_PRESETS.filter((p) => {
      if (onlyLiked && !likedIds.includes(p.id)) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (aspectFilter !== 'all' && p.aspect !== aspectFilter && p.aspect !== 'both') return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.agentRecipe.toLowerCase().includes(q) ||
        p.anatomy.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [category, aspectFilter, query, onlyLiked, likedIds]);

  const showItems =
    category === 'all' && !query.trim() && aspectFilter === 'all' && !onlyLiked
      ? filtered.slice(0, visibleCount)
      : filtered;
  const remaining = filtered.length - showItems.length;

  useEffect(() => {
    if (!selectedPreset) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPreset(null);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = showItems.findIndex((p) => p.id === selectedPreset.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % showItems.length
            : (idx - 1 + showItems.length) % showItems.length;
        const nextItem = showItems[nextIdx];
        if (nextItem) setSelectedPreset(nextItem);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPreset, showItems]);

  const handleCopy = (id: string, recipe: string) => {
    navigator.clipboard.writeText(recipe).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const navigateModal = (dir: -1 | 1) => {
    if (!selectedPreset || showItems.length === 0) return;
    const idx = showItems.findIndex((p) => p.id === selectedPreset.id);
    if (idx === -1) return;
    const nextItem = showItems[(idx + dir + showItems.length) % showItems.length];
    if (nextItem) setSelectedPreset(nextItem);
  };

  return (
    <section id="combo-lab" className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 py-8 space-y-5">
      <div className={`rounded-[28px] p-4 sm:p-6 space-y-5 ${panelClass}`}>
        {/* ChatGPT Images-inspired Minimal Top Navigation & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-current/10">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-0.5">
            <span className="text-base sm:text-lg font-bold tracking-tight shrink-0 pr-1">
              Presets
            </span>
            <button
              type="button"
              onClick={() => setOnlyLiked((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
                onlyLiked
                  ? 'bg-rose-500 text-white shadow-sm'
                  : isLight
                    ? 'bg-white/60 text-[#0b2858]/80 hover:bg-white/85'
                    : 'bg-white/10 text-white/80 hover:bg-white/15'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${onlyLiked ? 'fill-current' : 'text-rose-500'}`} />
              <span>Saved ({likedIds.length})</span>
            </button>
            <div className="flex items-center gap-1">
              {MASTER_CATEGORY_META.map((tab) => {
                const active = category === tab.id && !onlyLiked;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setOnlyLiked(false);
                      setCategory(tab.id);
                      setVisibleCount(24);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[#0b2858] text-white shadow-sm'
                        : isLight
                          ? 'text-[#0b2858]/75 hover:bg-white/65 hover:text-[#0b2858]'
                          : 'text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-full p-0.5 bg-black/10">
              {ASPECT_FILTERS.map((af) => (
                <button
                  key={af.id}
                  type="button"
                  onClick={() => setAspectFilter(af.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                    aspectFilter === af.id
                      ? 'bg-[#0b2858] text-white shadow-sm'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {af.label}
                </button>
              ))}
            </div>

            <div className="relative flex-1 sm:w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-55" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search presets..."
                className={`w-full rounded-full pl-8 pr-3 py-1.5 text-xs outline-none border ${
                  isLight
                    ? 'bg-white/80 border-[#0b2858]/15 text-[#0b2858] placeholder:text-[#0b2858]/45'
                    : 'bg-black/25 border-white/15 text-white placeholder:text-white/45'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Pure Visual Masonry Wall — Translucent Frosted Glass Cards */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-3.5 space-y-3.5">
          {showItems.map((preset, index) => {
            const isLiked = likedIds.includes(preset.id);
            return (
              <div
                key={preset.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPreset(preset)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPreset(preset);
                  }
                }}
                className={`group relative block w-full text-left break-inside-avoid rounded-[18px] overflow-hidden border backdrop-blur-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer ${
                  isLight
                    ? 'bg-white/42 border-white/55 hover:bg-white/62 hover:border-white'
                    : 'bg-white/62 border-white/30 hover:bg-white/78 hover:border-[#8dc9f6]'
                } ${getMasonryHeightClass(preset, index)}`}
              >
                <ViewportStage className="h-full w-full">
                  <PresetLiveRenderer preset={preset} />
                </ViewportStage>

                {/* Heart ❤️ Favorite Button (Always visible when liked, reveals on hover otherwise) */}
                <button
                  type="button"
                  onClick={(e) => toggleLike(preset.id, e)}
                  aria-label={isLiked ? 'Remove from favorites' : 'Save preset'}
                  className={`absolute top-2.5 right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition cursor-pointer ${
                    isLiked
                      ? 'bg-rose-500 text-white border-rose-400 shadow-md opacity-100 scale-100'
                      : 'bg-white/80 text-slate-600 border-slate-200/80 opacity-0 group-hover:opacity-100 hover:text-rose-500 hover:bg-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>

                {/* Subtle Hover Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2858]/90 via-[#0b2858]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3">
                  <div className="flex items-center gap-1.5 pr-9">
                    <span className="rounded-full bg-[#0b2858]/80 backdrop-blur-sm border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {preset.badge}
                    </span>
                    <span className="rounded-md bg-[#0b2858]/80 backdrop-blur-sm border border-white/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#8dc9f6]">
                      {preset.aspect === 'both' ? '9:16 · 16:9' : preset.aspect}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-white leading-snug line-clamp-1">
                      {preset.name}
                    </div>
                    <div className="text-[10px] text-[#8dc9f6] font-semibold">
                      Click to inspect & edit style →
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        {remaining > 0 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold border transition cursor-pointer ${
                isLight
                  ? 'bg-white/75 border-[#0b2858]/15 text-[#0b2858] hover:bg-white'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
              }`}
            >
              <ChevronDown className="h-4 w-4" />
              <span>Load 24 more ({remaining} left)</span>
            </button>
          </div>
        )}

        {/* Compact Footer Strip */}
        <div
          className={`rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border ${
            isLight
              ? 'bg-white/40 border-white/50'
              : 'bg-white/6 border-white/10'
          }`}
        >
          <div className="text-xs font-medium opacity-85">
            Click any preset tile to inspect its motion anatomy or mix your own from 81 atomic primitives.
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenAtomicGallery}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                isLight
                  ? 'bg-white/80 border-[#0b2858]/15 text-[#0b2858]'
                  : 'bg-white/10 border-white/15 text-white'
              }`}
            >
              81 Atomic Motions
            </button>
            <button
              type="button"
              onClick={onOpenStudioPot}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0b2858] text-white px-4 py-1.5 text-xs font-bold shadow cursor-pointer"
            >
              <Flame className="h-3.5 w-3.5 text-[#fde047]" />
              <span>Mixing Pot 1→2→3</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* === LIGHTBOX INSPECTOR MODAL === */}
      {selectedPreset && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPreset(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-[26px] bg-white/95 backdrop-blur-xl border border-white/60 text-[#0f172a] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close + Heart */}
            <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => toggleLike(selectedPreset.id, e)}
                aria-label="Favorite preset"
                className={`h-9 w-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  likedIds.includes(selectedPreset.id)
                    ? 'bg-rose-500 text-white border-rose-400 shadow'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${likedIds.includes(selectedPreset.id) ? 'fill-current' : ''}`}
                />
              </button>
              <button
                type="button"
                onClick={() => setSelectedPreset(null)}
                className="h-9 w-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Left: Large Live Stage */}
            <div className="md:col-span-7 relative bg-slate-100/90 flex items-center justify-center p-6 min-h-[300px] sm:min-h-[380px]">
              <div
                className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl ${
                  selectedPreset.aspect === '9:16'
                    ? 'w-[210px] h-[340px]'
                    : 'w-full max-w-[440px] h-[250px]'
                }`}
              >
                <PresetLiveRenderer preset={selectedPreset} />
              </div>

              <button
                type="button"
                onClick={() => navigateModal(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow cursor-pointer"
                aria-label="Previous preset"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateModal(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow cursor-pointer"
                aria-label="Next preset"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right: Breakdown, Anatomy, Copy & Edit Style */}
            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-5 border-t md:border-t-0 md:border-l border-slate-200">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pr-20">
                  <span className="rounded-full bg-[#0b2858]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#0b2858]">
                    {selectedPreset.badge}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                    {selectedPreset.aspect === 'both' ? '9:16 · 16:9' : selectedPreset.aspect}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold leading-snug text-[#0f172a]">
                    {selectedPreset.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {selectedPreset.desc}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    <Sparkles className="h-3 w-3 text-[#2563eb]" />
                    <span>Motion Anatomy</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPreset.anatomy.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0b2858]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {(() => {
                  const ids = getPresetAtomicIds(selectedPreset);
                  const items = ids
                    .map((id) => ATOMIC_MOTIONS.find((m) => m.id === id))
                    .filter((x): x is (typeof ATOMIC_MOTIONS)[number] => Boolean(x));
                  const exportMap = buildRecipeExport({
                    title: selectedPreset.name,
                    subject: selectedPreset.category === 'subtitle' || selectedPreset.category === 'title' ? 'subtitle' : 'insert',
                    aspect: selectedPreset.aspect === 'both' ? '9:16 · 16:9' : selectedPreset.aspect,
                    items,
                    sfx: selectedPreset.studioCombo?.sfx ?? 'pop',
                    extraNotes: selectedPreset.agentRecipe,
                  });
                  const activeText = exportMap[exportFormat];

                  return (
                    <>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            AI Export Format
                          </span>
                          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[10px] font-bold">
                            {(
                              [
                                { id: 'prompt', label: 'Prompt' },
                                { id: 'skill', label: 'SKILL.md' },
                                { id: 'code', label: 'Code' },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setExportFormat(tab.id)}
                                className={`rounded-md px-2 py-0.5 cursor-pointer transition ${
                                  exportFormat === tab.id
                                    ? 'bg-[#0b2858] text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 font-mono text-[11px] text-slate-700 leading-relaxed whitespace-pre-wrap max-h-[120px] overflow-y-auto">
                          {activeText}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    const ids = getPresetAtomicIds(selectedPreset);
                    const items = ids
                      .map((id) => ATOMIC_MOTIONS.find((m) => m.id === id))
                      .filter((x): x is (typeof ATOMIC_MOTIONS)[number] => Boolean(x));
                    const exportMap = buildRecipeExport({
                      title: selectedPreset.name,
                      subject: selectedPreset.category === 'subtitle' || selectedPreset.category === 'title' ? 'subtitle' : 'insert',
                      aspect: selectedPreset.aspect === 'both' ? '9:16 · 16:9' : selectedPreset.aspect,
                      items,
                      sfx: selectedPreset.studioCombo?.sfx ?? 'pop',
                      extraNotes: selectedPreset.agentRecipe,
                    });
                    handleCopy(selectedPreset.id, exportMap[exportFormat]);
                  }}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                    copiedId === selectedPreset.id
                      ? 'bg-emerald-500 text-white'
                      : 'bg-[#0b2858] hover:bg-[#133b7a] text-white'
                  }`}
                >
                  {copiedId === selectedPreset.id ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied {exportFormat.toUpperCase()}!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy {exportFormat === 'prompt' ? 'AI Prompt' : exportFormat === 'skill' ? 'Agent SKILL.md' : 'Framer Code'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const ids = getPresetAtomicIds(selectedPreset);
                    const title = selectedPreset.name;
                    setSelectedPreset(null);
                    onBreakDownInPot(title, ids);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#0f172a] transition cursor-pointer"
                >
                  <Flame className="h-4 w-4 text-amber-500" />
                  <span>Break Down in Mixing Pot (1→2→3)</span>
                </button>

                {selectedPreset.studioCombo && (
                  <button
                    type="button"
                    onClick={() => {
                      const combo = selectedPreset.studioCombo;
                      setSelectedPreset(null);
                      if (combo) onCustomizePreset(combo);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2 text-xs font-bold text-[#0b2858] transition cursor-pointer"
                  >
                    <Sliders className="h-3.5 w-3.5 text-[#2563eb]" />
                    <span>Customize Font, Color & SFX in Studio</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
