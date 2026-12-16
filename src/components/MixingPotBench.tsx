import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Plus,
  X,
  Play,
  RotateCcw,
  Copy,
  Check,
  Flame,
  Volume2,
  Terminal,
  Sparkles,
  Search,
  ChevronDown,
  Code2,
  FileText,
} from 'lucide-react';
import { ATOMIC_MOTIONS, type AtomicMotionItem } from '../data/atomicMotions';
import { SFX_META } from '../data/craftPresets';
import { playSfx, type SfxType } from '../utils/sfx';
import type { SkyPalette } from '../utils/timeTheme';
import {
  buildRecipeExport,
  classifyAtomicStage,
  type ExportFormat,
} from '../utils/recipeExport';

export interface PotRecipePayload {
  name: string;
  atomicIds: string[];
  seq: number;
}

interface MixingPotBenchProps {
  palette: SkyPalette;
  starredIds: string[];
  onGoToGallery: () => void;
  externalRecipe?: PotRecipePayload | null;
}

const STAGE_META: readonly {
  stage: 1 | 2 | 3;
  title: string;
  subtitle: string;
  emptyHint: string;
}[] = [
  {
    stage: 1,
    title: 'Entrance & Mask',
    subtitle: 'How the element enters',
    emptyHint: 'Pick an entrance motion below',
  },
  {
    stage: 2,
    title: 'Timing & Curve',
    subtitle: 'Speed, spring & frame feel',
    emptyHint: 'Default Ease-Out (500ms)',
  },
  {
    stage: 3,
    title: 'Loop & Camera',
    subtitle: 'Ambient hold & lens feel',
    emptyHint: 'Optional continuous loop',
  },
];

const EXPORT_TABS: readonly { id: ExportFormat; label: string; icon: typeof Sparkles }[] = [
  { id: 'prompt', label: 'Prompt Ready', icon: Sparkles },
  { id: 'skill', label: 'Agent SKILL.md', icon: FileText },
  { id: 'code', label: 'Framer / Remotion', icon: Code2 },
];

export const MixingPotBench: React.FC<MixingPotBenchProps> = ({
  palette,
  starredIds,
  onGoToGallery,
  externalRecipe,
}) => {
  const [sourceFilter, setSourceFilter] = useState<'starred' | 'all'>(
    starredIds.length > 0 ? 'starred' : 'all'
  );
  const [stageFilter, setStageFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [potIds, setPotIds] = useState<string[]>(() =>
    starredIds.length > 0 ? starredIds.slice(0, 4) : ['am-slide-up', 'am-fade', 'am-spring']
  );
  const [loadedTitle, setLoadedTitle] = useState<string | null>(null);
  const [subject, setSubject] = useState<'subtitle' | 'insert'>('subtitle');
  const [sfx, setSfx] = useState<SfxType>('pop');
  const [playKey, setPlayKey] = useState(0);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('prompt');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!externalRecipe) return;
    setPotIds(externalRecipe.atomicIds);
    setLoadedTitle(externalRecipe.name);
    setSourceFilter('all');
    setPlayKey((k) => k + 1);
  }, [externalRecipe]);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const sourceList = useMemo(() => {
    const base =
      sourceFilter === 'starred'
        ? ATOMIC_MOTIONS.filter((m) => starredIds.includes(m.id))
        : ATOMIC_MOTIONS;

    return base.filter((m) => {
      if (stageFilter !== 'all' && classifyAtomicStage(m) !== stageFilter) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.trim().toLowerCase();
        return (
          m.nameEn.toLowerCase().includes(q) ||
          m.anatomy.toLowerCase().includes(q) ||
          m.agentTerm.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [sourceFilter, starredIds, stageFilter, searchQuery]);

  const potItems: AtomicMotionItem[] = useMemo(
    () =>
      potIds
        .map((id) => ATOMIC_MOTIONS.find((m) => m.id === id))
        .filter((x): x is AtomicMotionItem => Boolean(x)),
    [potIds]
  );

  const stageItems = useMemo(
    () => ({
      1: potItems.filter((m) => classifyAtomicStage(m) === 1),
      2: potItems.filter((m) => classifyAtomicStage(m) === 2),
      3: potItems.filter((m) => classifyAtomicStage(m) === 3),
    }),
    [potItems]
  );

  const addToPot = (id: string) => {
    setPotIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setPlayKey((k) => k + 1);
    playSfx(sfx);
  };

  const removeFromPot = (id: string) => {
    setPotIds((prev) => prev.filter((x) => x !== id));
    setPlayKey((k) => k + 1);
  };

  const clearPot = () => {
    setPotIds([]);
    setLoadedTitle(null);
    setPlayKey((k) => k + 1);
  };

  const brewAndPlay = (overrideSfx?: SfxType) => {
    setPlayKey((k) => k + 1);
    playSfx(overrideSfx ?? sfx);
  };

  const has = (id: string) => potIds.includes(id);

  const initialAnim = {
    opacity: has('am-fade') ? 0 : 1,
    y: has('am-slide-up') || has('am-slide-mask') ? 50 : 0,
    x: has('am-tr-whip') || has('am-pos-diag') ? -72 : 0,
    scale: has('am-scale-up') ? 0.45 : has('am-scale-down') ? 1.55 : has('am-cam-crash') ? 0.72 : 1,
    rotate: has('am-rotate') ? -16 : 0,
    filter: has('am-blur') || has('am-tr-whip') || has('am-flt-mblur') ? 'blur(9px)' : 'blur(0px)',
    clipPath: has('am-tr-wipe') ? 'inset(0 100% 0 0)' : 'inset(0 0% 0 0)',
  };

  const targetAnim = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: has('am-cam-punch') ? 1.15 : has('am-cam-crash') ? 1.2 : 1,
    rotate: 0,
    filter: 'blur(0px)',
    clipPath: 'inset(0 0% 0 0)',
  };

  const transitionAnim = has('am-spring')
    ? { type: 'spring' as const, stiffness: 300, damping: 14 }
    : has('am-snap') || has('am-cam-crash')
      ? { duration: 0.22, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
      : has('am-smooth')
        ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
        : { duration: 0.5, ease: 'easeOut' as const };

  const idleAnim: Record<string, number[]> = {};
  if (has('am-float')) idleAnim.y = [0, -8, 0];
  if (has('am-slow-zoom') || has('am-cam-dolly')) idleAnim.scale = [1, 1.09, 1];
  if (has('am-tilt')) idleAnim.rotate = [-3, 3, -3];
  if (has('am-cam-shake') || has('am-lp-shake')) {
    idleAnim.x = [-2, 2, -1, 2, 0];
    idleAnim.y = [1, -2, 2, -1, 0];
  }
  const hasIdle = Object.keys(idleAnim).length > 0;

  const exportsMap = useMemo(
    () =>
      buildRecipeExport({
        title: loadedTitle ?? `Custom ${subject === 'subtitle' ? 'Subtitle' : 'Insert'} Mix`,
        subject,
        items: potItems,
        sfx,
      }),
    [loadedTitle, subject, potItems, sfx]
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(exportsMap[exportFormat]).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`rounded-[26px] p-4 sm:p-6 space-y-5 ${panelClass}`}>
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-current/10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] text-white px-3 py-1.5 font-mono text-xs font-bold">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            Mixing Pot 1 → 2 → 3
          </span>
          {loadedTitle && (
            <span className="rounded-full bg-amber-400/20 border border-amber-400/40 px-3 py-1 text-xs font-semibold">
              Loaded: {loadedTitle}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Subject Toggle */}
          <div className="inline-flex rounded-xl p-0.5 bg-black/10 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setSubject('subtitle');
                brewAndPlay();
              }}
              className={`rounded-lg px-3 py-1 cursor-pointer transition ${
                subject === 'subtitle' ? 'bg-[#0b2858] text-white' : 'opacity-70 hover:opacity-100'
              }`}
            >
              Subtitle
            </button>
            <button
              type="button"
              onClick={() => {
                setSubject('insert');
                brewAndPlay();
              }}
              className={`rounded-lg px-3 py-1 cursor-pointer transition ${
                subject === 'insert' ? 'bg-[#0b2858] text-white' : 'opacity-70 hover:opacity-100'
              }`}
            >
              Insert Card
            </button>
          </div>

          <button
            type="button"
            onClick={onGoToGallery}
            className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-2 opacity-80 hover:opacity-100 cursor-pointer"
          >
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            81 Atomics ({starredIds.length} liked)
          </button>
        </div>
      </div>

      {/* HYBRID A+B WORKBENCH: Left 1->2->3 Pipeline + Picker | Right Big Live Preview + 3-Format Export */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT (5 cols): 1 -> 2 -> 3 Connected Pipeline + ❤️ Ingredient Drawer */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          {/* 1 -> 2 -> 3 Connected Recipe Stack */}
          <div
            className={`rounded-2xl p-3.5 border space-y-2 ${
              isLight ? 'bg-white/75 border-[#0b2858]/15' : 'bg-[#071734]/80 border-[#8dc9f6]/25'
            }`}
          >
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                Active Recipe Pipeline ({potItems.length})
              </span>
              <button
                type="button"
                onClick={clearPot}
                className="inline-flex items-center gap-1 text-[11px] font-bold opacity-65 hover:opacity-100 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" /> Clear
              </button>
            </div>

            {STAGE_META.map((meta, idx) => {
              const items = stageItems[meta.stage];
              return (
                <React.Fragment key={meta.stage}>
                  <div
                    className={`rounded-xl p-2.5 border transition ${
                      items.length > 0
                        ? isLight
                          ? 'bg-white border-[#0b2858]/20 shadow-xs'
                          : 'bg-white/10 border-[#8dc9f6]/35'
                        : isLight
                          ? 'bg-black/[0.03] border-dashed border-[#0b2858]/15'
                          : 'bg-white/[0.03] border-dashed border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                            items.length > 0
                              ? 'bg-[#8dc9f6] text-[#0b2858]'
                              : 'bg-current/15 opacity-70'
                          }`}
                        >
                          {meta.stage}
                        </span>
                        <span className="text-xs font-bold">{meta.title}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStageFilter(meta.stage)}
                        className="text-[10px] font-mono opacity-60 hover:opacity-100 cursor-pointer"
                      >
                        {meta.subtitle}
                      </button>
                    </div>

                    {items.length === 0 ? (
                      <div className="text-[11px] opacity-50 pl-7">{meta.emptyHint}</div>
                    ) : (
                      <div className="flex flex-wrap gap-1.5 pl-7">
                        <AnimatePresence>
                          {items.map((m) => (
                            <motion.span
                              key={m.id}
                              initial={{ scale: 0.85, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                                isLight ? 'bg-[#0b2858] text-white' : 'bg-[#8dc9f6] text-[#0b2858]'
                              }`}
                            >
                              <span>{m.nameEn}</span>
                              <button
                                type="button"
                                onClick={() => removeFromPot(m.id)}
                                aria-label={`Remove ${m.nameEn}`}
                                className="opacity-70 hover:opacity-100 cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </motion.span>
                          ))}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>

                  {idx < STAGE_META.length - 1 && (
                    <div className="flex justify-center -my-1">
                      <ChevronDown className="h-3.5 w-3.5 opacity-40" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {/* SFX Strip inside Pipeline */}
            <div className="pt-2 border-t border-current/10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold opacity-75">
                <Volume2 className="h-3 w-3" /> Impact SFX
              </span>
              <div className="flex flex-wrap gap-1">
                {SFX_META.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSfx(s.id);
                      brewAndPlay(s.id);
                    }}
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold cursor-pointer transition ${
                      sfx === s.id
                        ? 'bg-[#8dc9f6] text-[#0b2858]'
                        : isLight
                          ? 'bg-black/8 hover:bg-black/15'
                          : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {s.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ingredient Drawer: ❤️ Liked / All (81) + Stage Filter */}
          <div
            className={`rounded-2xl p-3.5 border flex flex-col gap-2.5 flex-1 ${
              isLight ? 'bg-white/70 border-[#0b2858]/12' : 'bg-black/25 border-white/12'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-lg p-0.5 bg-black/10 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setSourceFilter('starred')}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    sourceFilter === 'starred' ? 'bg-[#0b2858] text-white' : 'opacity-70'
                  }`}
                >
                  ❤️ Liked ({starredIds.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSourceFilter('all')}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    sourceFilter === 'all' ? 'bg-[#0b2858] text-white' : 'opacity-70'
                  }`}
                >
                  All (81)
                </button>
              </div>

              <div className="flex items-center gap-1 text-[10px] font-mono">
                {(['all', 1, 2, 3] as const).map((st) => (
                  <button
                    key={String(st)}
                    type="button"
                    onClick={() => setStageFilter(st)}
                    className={`rounded-md px-1.5 py-1 cursor-pointer ${
                      stageFilter === st
                        ? 'bg-[#8dc9f6] text-[#0b2858] font-bold'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {st === 'all' ? 'All' : `#${st}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 opacity-50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search motions (e.g. spring, blur, whip)..."
                className={`w-full rounded-lg pl-8 pr-3 py-1.5 text-xs outline-none border ${
                  isLight
                    ? 'bg-white border-[#0b2858]/15 text-[#0b2858] placeholder:text-[#0b2858]/45'
                    : 'bg-white/10 border-white/15 text-white placeholder:text-white/45'
                }`}
              />
            </div>

            <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-1">
              {sourceList.length === 0 ? (
                <div className="py-6 text-center space-y-2 text-xs opacity-70">
                  <p>No matching motions</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSourceFilter('all');
                      setStageFilter('all');
                      setSearchQuery('');
                    }}
                    className="rounded-lg bg-[#0b2858] text-white px-3 py-1.5 font-bold cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                sourceList.map((m) => {
                  const inPot = potIds.includes(m.id);
                  const st = classifyAtomicStage(m);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => (inPot ? removeFromPot(m.id) : addToPot(m.id))}
                      className={`w-full rounded-xl px-3 py-2 text-left border flex items-center justify-between gap-2 transition cursor-pointer ${
                        inPot
                          ? isLight
                            ? 'bg-[#0b2858] text-white border-transparent'
                            : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                          : isLight
                            ? 'bg-white hover:bg-white/90 border-[#0b2858]/10'
                            : 'bg-white/8 hover:bg-white/14 border-white/10'
                      }`}
                    >
                      <div className="min-w-0 flex items-center gap-2">
                        <span className="font-mono text-[10px] opacity-60 shrink-0">#{st}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{m.nameEn}</div>
                          <div className="font-mono text-[9px] opacity-70 truncate">{m.anatomy}</div>
                        </div>
                      </div>
                      <span className="shrink-0">
                        {inPot ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5 opacity-70" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT (7 cols): Big Live Preview Stage (Concept B) + 3-Format AI Export */}
        <div className="lg:col-span-7 flex flex-col gap-3.5">
          <div className="relative rounded-2xl bg-[#040c1b] border border-white/15 overflow-hidden flex-1 min-h-[340px] flex flex-col items-center justify-center p-6">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(141,201,246,0.45) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />

            <div className="relative z-10 w-full flex items-center justify-between pb-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#8dc9f6]">
                LIVE 60FPS STAGE · {subject.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => brewAndPlay()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#8dc9f6] text-[#0b2858] px-3.5 py-1.5 text-xs font-bold shadow cursor-pointer hover:brightness-105"
              >
                <Play className="h-3.5 w-3.5 fill-current" /> Replay Mix
              </button>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center w-full py-6">
              <motion.div
                key={`${playKey}-${potIds.join(',')}-${subject}`}
                initial={initialAnim}
                animate={targetAnim}
                transition={transitionAnim}
              >
                <motion.div
                  animate={hasIdle ? idleAnim : {}}
                  transition={
                    hasIdle
                      ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                      : undefined
                  }
                >
                  {subject === 'subtitle' ? (
                    <div className="rounded-2xl bg-black/80 border border-white/20 px-6 py-4 text-center shadow-2xl">
                      <div className="flex flex-wrap items-center justify-center gap-2 text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                        <span>Motion</span>
                        <span className="rounded-lg bg-[#8dc9f6] text-[#0b2858] px-2.5 py-0.5">
                          Craft
                        </span>
                        <span>Ready.</span>
                      </div>
                      <div className="font-mono text-[10px] text-white/55 mt-2">
                        {potItems.length} active primitives · {sfx !== 'none' ? `${sfx} sfx` : 'silent'}
                      </div>
                    </div>
                  ) : (
                    <div className="w-60 sm:w-64 rounded-2xl bg-white/12 backdrop-blur-md border border-white/25 p-4 text-white shadow-2xl space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#8dc9f6]">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5" /> INSERT CARD
                        </span>
                        <span>60 FPS</span>
                      </div>
                      <div className="h-24 rounded-xl bg-gradient-to-br from-[#2a86e2]/45 to-[#0b2858]/70 border border-white/15 flex items-center justify-center font-mono text-xs text-white/85">
                        Visual Media Slot
                      </div>
                      <div className="text-xs font-semibold">Custom Motion Mix</div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* 3-Format AI Export Bar */}
          <div
            className={`rounded-2xl p-3.5 border space-y-2.5 ${
              isLight ? 'bg-white/75 border-[#0b2858]/15' : 'bg-[#040c1b]/85 border-white/15'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                {EXPORT_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = exportFormat === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setExportFormat(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition ${
                        active
                          ? isLight
                            ? 'bg-[#0b2858] text-white'
                            : 'bg-[#8dc9f6] text-[#0b2858]'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer hover:brightness-110 shadow-sm"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Export'}
              </button>
            </div>

            <div className="rounded-xl bg-[#040c1b] border border-white/10 p-3 font-mono text-[11px] text-[#c7dcf2] whitespace-pre-wrap max-h-[150px] overflow-y-auto leading-relaxed">
              <div className="flex items-center gap-1.5 text-[10px] text-[#8dc9f6] mb-1">
                <Terminal className="h-3 w-3" />
                <span>{exportFormat.toUpperCase()} OUTPUT</span>
              </div>
              {exportsMap[exportFormat]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
