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
} from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import type { ComboMotionConfig } from '../types/combo';
import {
  MASTER_PRESETS,
  MASTER_CATEGORY_META,
  type MasterPreset,
  type MasterPresetCategory,
  type AspectTag,
} from '../data/masterPresets';
import { PresetLiveRenderer } from './PresetLiveRenderer';
import { ViewportStage } from './ViewportStage';

interface PresetGallerySectionProps {
  palette: SkyPalette;
  onCustomizePreset: (combo: ComboMotionConfig) => void;
  onOpenStudioPot: () => void;
  onOpenAtomicGallery: () => void;
}

const ASPECT_FILTERS: readonly { id: 'all' | AspectTag; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: '9:16', label: '9:16' },
  { id: '16:9', label: '16:9' },
];

/** Organic masonry card heights matching ChatGPT Images variable-size rhythm */
function getMasonryHeightClass(preset: MasterPreset, index: number): string {
  if (preset.aspect === '9:16') return 'h-[280px]';
  if (preset.aspect === '16:9') return index % 2 === 0 ? 'h-[176px]' : 'h-[196px]';
  const pattern = ['h-[210px]', 'h-[256px]', 'h-[188px]', 'h-[236px]'];
  return pattern[index % pattern.length] ?? 'h-[210px]';
}

export const PresetGallerySection: React.FC<PresetGallerySectionProps> = ({
  palette,
  onCustomizePreset,
  onOpenStudioPot,
  onOpenAtomicGallery,
}) => {
  const [category, setCategory] = useState<MasterPresetCategory>('all');
  const [aspectFilter, setAspectFilter] = useState<'all' | AspectTag>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedPreset, setSelectedPreset] = useState<MasterPreset | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_PRESETS.filter((p) => {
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
  }, [category, aspectFilter, query]);

  const showItems =
    category === 'all' && !query.trim() && aspectFilter === 'all'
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
            <div className="flex items-center gap-1">
              {MASTER_CATEGORY_META.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCategory(tab.id);
                      setVisibleCount(24);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[#0b2858] text-white shadow-sm'
                        : isLight
                          ? 'text-[#0b2858]/75 hover:bg-white/70 hover:text-[#0b2858]'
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

            <div className="relative flex-1 sm:w-52">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-55" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search presets..."
                className={`w-full rounded-full pl-8 pr-3 py-1.5 text-xs outline-none border ${
                  isLight
                    ? 'bg-white/95 border-[#0b2858]/15 text-[#0b2858] placeholder:text-[#0b2858]/45'
                    : 'bg-black/25 border-white/15 text-white placeholder:text-white/45'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Pure Visual Masonry Wall (Bright white/adaptive cards that harmonize with every sky phase!) */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-3.5 space-y-3.5">
          {showItems.map((preset, index) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedPreset(preset)}
              className={`group relative block w-full text-left break-inside-avoid rounded-[18px] overflow-hidden border bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer ${
                isLight
                  ? 'border-[#0b2858]/10 hover:border-[#0b2858]/30'
                  : 'border-white/20 hover:border-[#8dc9f6]'
              } ${getMasonryHeightClass(preset, index)}`}
            >
              <ViewportStage className="h-full w-full">
                <PresetLiveRenderer preset={preset} />
              </ViewportStage>

              {/* Subtle Hover Scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2858]/90 via-[#0b2858]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3">
                <div className="flex items-center justify-between">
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
            </button>
          ))}
        </div>

        {/* Load More */}
        {remaining > 0 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold border transition cursor-pointer ${
                isLight
                  ? 'bg-white border-[#0b2858]/20 text-[#0b2858] hover:bg-[#0b2858]/5'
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
              ? 'bg-[#0b2858]/5 border-[#0b2858]/10'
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
                  ? 'bg-white border-[#0b2858]/15 text-[#0b2858]'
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

      {/* === LIGHTBOX INSPECTOR MODAL (Clean White/Navy Studio Inspector) === */}
      {selectedPreset && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPreset(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-[26px] bg-white border border-slate-200 text-[#0f172a] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setSelectedPreset(null)}
              className="absolute top-3.5 right-3.5 z-30 h-9 w-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Large Live Stage */}
            <div className="md:col-span-7 relative bg-[#f1f5f9] flex items-center justify-center p-6 min-h-[300px] sm:min-h-[380px]">
              <div
                className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl ${
                  selectedPreset.aspect === '9:16'
                    ? 'w-[210px] h-[340px]'
                    : 'w-full max-w-[440px] h-[250px]'
                }`}
              >
                <PresetLiveRenderer preset={selectedPreset} />
              </div>

              {/* Prev / Next */}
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
                <div className="flex items-center gap-2 pr-8">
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

                {/* Anatomy Breakdown */}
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

                {/* Exact AI Agent Recipe Box */}
                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    AI Agent Recipe
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 font-mono text-[11px] text-slate-700 leading-relaxed">
                    {selectedPreset.agentRecipe}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => handleCopy(selectedPreset.id, selectedPreset.agentRecipe)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                    copiedId === selectedPreset.id
                      ? 'bg-emerald-500 text-white'
                      : 'bg-[#0b2858] hover:bg-[#133b7a] text-white'
                  }`}
                >
                  {copiedId === selectedPreset.id ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied AI Recipe!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy AI Agent Recipe</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const combo = selectedPreset.studioCombo;
                    setSelectedPreset(null);
                    if (combo) {
                      onCustomizePreset(combo);
                    } else {
                      onOpenStudioPot();
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#0f172a] transition cursor-pointer"
                >
                  <Sliders className="h-4 w-4 text-[#2563eb]" />
                  <span>Edit Style in Studio</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
