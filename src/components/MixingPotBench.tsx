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
  ArrowRight,
  Volume2,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { ATOMIC_MOTIONS, type AtomicMotionItem } from '../data/atomicMotions';
import { SFX_META } from '../data/craftPresets';
import { playSfx, type SfxType } from '../utils/sfx';
import type { SkyPalette } from '../utils/timeTheme';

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

export const MixingPotBench: React.FC<MixingPotBenchProps> = ({
  palette,
  starredIds,
  onGoToGallery,
  externalRecipe,
}) => {
  const [sourceFilter, setSourceFilter] = useState<'starred' | 'all'>(
    starredIds.length > 0 ? 'starred' : 'all'
  );
  const [potIds, setPotIds] = useState<string[]>(() =>
    starredIds.length > 0 ? starredIds.slice(0, 4) : ['am-slide-up', 'am-fade', 'am-spring']
  );
  const [loadedTitle, setLoadedTitle] = useState<string | null>(null);
  const [subject, setSubject] = useState<'subtitle' | 'insert'>('subtitle');
  const [sfx, setSfx] = useState<SfxType>('pop');
  const [playKey, setPlayKey] = useState(0);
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
    if (sourceFilter === 'starred') {
      return ATOMIC_MOTIONS.filter((m) => starredIds.includes(m.id));
    }
    return ATOMIC_MOTIONS;
  }, [sourceFilter, starredIds]);

  const potItems: AtomicMotionItem[] = useMemo(
    () =>
      potIds
        .map((id) => ATOMIC_MOTIONS.find((m) => m.id === id))
        .filter((x): x is AtomicMotionItem => Boolean(x)),
    [potIds]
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

  const idleAnim: Record<string, unknown> = {};
  if (has('am-float')) idleAnim.y = [0, -8, 0];
  if (has('am-slow-zoom') || has('am-cam-dolly')) idleAnim.scale = [1, 1.09, 1];
  if (has('am-tilt')) idleAnim.rotate = [-3, 3, -3];
  if (has('am-cam-shake') || has('am-lp-shake')) {
    idleAnim.x = [-2, 2, -1, 2, 0];
    idleAnim.y = [1, -2, 2, -1, 0];
  }
  const hasIdle = Object.keys(idleAnim).length > 0;

  const agentTerms = [
    ...potItems.map((m) => m.agentTerm),
    ...(sfx !== 'none' ? [`${SFX_META.find((s) => s.id === sfx)?.labelEn ?? sfx} SFX`] : []),
  ];

  const handleCopy = () => {
    const text = `[Mixing Pot · ${subject}] ${agentTerms.join(' + ')}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`rounded-[26px] p-4 sm:p-6 space-y-5 ${panelClass}`}>
      {/* Flow Header: 1 -> 2 -> 3 */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-current/10">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
          <span className="rounded-lg bg-[#0b2858] text-white px-2.5 py-1 font-mono text-[11px]">
            1. Ingredients
          </span>
          <ArrowRight className="h-3.5 w-3.5 opacity-50" />
          <span className="rounded-lg bg-[#0b2858] text-white px-2.5 py-1 font-mono text-[11px]">
            2. Mixing Pot
          </span>
          <ArrowRight className="h-3.5 w-3.5 opacity-50" />
          <span className="rounded-lg bg-[#8dc9f6] text-[#0b2858] px-2.5 py-1 font-mono text-[11px]">
            3. Live Result
          </span>
          {loadedTitle && (
            <span className="ml-2 rounded-full bg-amber-400/20 border border-amber-400/40 px-2.5 py-0.5 text-[11px] font-semibold">
              Recipe: {loadedTitle}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onGoToGallery}
          className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-2 opacity-80 hover:opacity-100 cursor-pointer"
        >
          <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
          Browse 81 Atomic Motions ({starredIds.length} liked)
        </button>
      </div>

      {/* 3-COLUMN ALCHEMY BENCH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          className={`lg:col-span-4 rounded-2xl p-3.5 border flex flex-col gap-3 ${
            isLight ? 'bg-white/70 border-[#0b2858]/12' : 'bg-black/25 border-white/12'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold">1. Pick Motions</span>
            <div className="inline-flex rounded-lg p-0.5 bg-black/10 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setSourceFilter('starred')}
                className={`rounded-md px-2 py-1 cursor-pointer ${
                  sourceFilter === 'starred' ? 'bg-[#0b2858] text-white' : 'opacity-70'
                }`}
              >
                ❤️ Liked ({starredIds.length})
              </button>
              <button
                type="button"
                onClick={() => setSourceFilter('all')}
                className={`rounded-md px-2 py-1 cursor-pointer ${
                  sourceFilter === 'all' ? 'bg-[#0b2858] text-white' : 'opacity-70'
                }`}
              >
                All (81)
              </button>
            </div>
          </div>

          <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
            {sourceList.length === 0 ? (
              <div className="py-10 text-center space-y-2 text-xs opacity-70">
                <p>No liked motions yet</p>
                <button
                  type="button"
                  onClick={() => setSourceFilter('all')}
                  className="rounded-lg bg-[#0b2858] text-white px-3 py-1.5 font-bold cursor-pointer"
                >
                  Show all 81 motions
                </button>
              </div>
            ) : (
              sourceList.map((m) => {
                const inPot = potIds.includes(m.id);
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
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{m.nameEn}</div>
                      <div className="font-mono text-[9px] opacity-70 truncate">{m.anatomy}</div>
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

        {/* COLUMN 2 (3 cols): The Mixing Pot */}
        <div
          className={`lg:col-span-3 rounded-2xl p-3.5 border flex flex-col justify-between gap-4 ${
            isLight ? 'bg-white/80 border-[#0b2858]/15' : 'bg-[#071734]/75 border-[#8dc9f6]/25'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                <Flame className="h-4 w-4 text-amber-400" />
                2. Mixing Pot ({potItems.length})
              </span>
              <button
                type="button"
                onClick={clearPot}
                className="inline-flex items-center gap-1 text-[10px] font-bold opacity-65 hover:opacity-100 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" /> Clear
              </button>
            </div>

            <div className="min-h-[160px] rounded-xl border border-dashed border-current/20 p-2.5 flex flex-wrap content-start gap-1.5">
              <AnimatePresence>
                {potItems.length === 0 ? (
                  <div className="w-full py-10 text-center text-[11px] opacity-55">
                    Pick motions from Step 1<br />to drop into the pot
                  </div>
                ) : (
                  potItems.map((m) => (
                    <motion.span
                      key={m.id}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.7, opacity: 0 }}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                        isLight ? 'bg-[#0b2858] text-white' : 'bg-[#8dc9f6] text-[#0b2858]'
                      }`}
                    >
                      <span>{m.nameEn}</span>
                      <button
                        type="button"
                        onClick={() => removeFromPot(m.id)}
                        className="opacity-70 hover:opacity-100 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </motion.span>
                  ))
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-2 gap-1 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setSubject('subtitle');
                    brewAndPlay();
                  }}
                  className={`rounded-lg py-1.5 border cursor-pointer ${
                    subject === 'subtitle'
                      ? 'bg-[#0b2858] text-white border-transparent'
                      : 'border-current/15 opacity-70'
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
                  className={`rounded-lg py-1.5 border cursor-pointer ${
                    subject === 'insert'
                      ? 'bg-[#0b2858] text-white border-transparent'
                      : 'border-current/15 opacity-70'
                  }`}
                >
                  Insert Card
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <Volume2 className="h-3 w-3 opacity-65 mr-0.5" />
                {SFX_META.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSfx(s.id);
                      brewAndPlay(s.id);
                    }}
                    className={`rounded-md px-2 py-1 text-[10px] font-bold border cursor-pointer ${
                      sfx === s.id
                        ? 'bg-[#0b2858] text-white border-transparent'
                        : 'border-current/15 opacity-70'
                    }`}
                  >
                    {s.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => brewAndPlay()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0b2858] hover:bg-[#174386] text-white py-2.5 text-xs font-bold shadow cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Brew &amp; Play
          </button>
        </div>

        {/* COLUMN 3 (5 cols): Live Result + AI-Agent Recipe */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div
            onClick={() => brewAndPlay()}
            className="relative flex-1 min-h-[240px] rounded-2xl bg-[#071734] text-white border border-white/15 flex items-center justify-center p-6 overflow-hidden cursor-pointer select-none"
          >
            <div
              className="square-dot-matrix pointer-events-none absolute inset-0"
              style={{ '--dot-color': 'rgba(176, 209, 242, 1)', opacity: 0.08 } as React.CSSProperties}
            />
            <span className="absolute top-3 left-3 font-mono text-[10px] text-white/60 uppercase">
              3. LIVE RESULT
            </span>

            <motion.div
              key={playKey}
              initial={initialAnim}
              animate={targetAnim}
              transition={transitionAnim}
              className="relative z-10"
            >
              <motion.div
                animate={hasIdle ? { ...idleAnim, transition: { duration: 2.3, repeat: Infinity, ease: 'easeInOut' } } : {}}
              >
                {subject === 'subtitle' ? (
                  <div
                    style={
                      has('am-flt-rgb')
                        ? { textShadow: '-2px 0 #ff2a85, 2px 0 #38bdf8' }
                        : undefined
                    }
                    className="rounded-2xl bg-[#fde047] text-[#0b192c] px-5 py-3 text-xl font-black shadow-2xl text-center"
                  >
                    {has('am-co-counter') ? '100K+ VIEWS' : loadedTitle ?? 'Mixed Motion Output!'}
                  </div>
                ) : (
                  <div className="w-48 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-2.5 shadow-2xl">
                    <div className="h-24 rounded-xl bg-gradient-to-br from-[#8dc9f6] via-[#2668b8] to-[#0b2858] flex items-center justify-center">
                      <Sparkles className="h-7 w-7 text-white" />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px]">
                      <span className="font-bold">Mixed Scene</span>
                      <span className="font-mono text-[#8dc9f6]">{potItems.length} FX</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>

          <div
            className={`rounded-2xl p-3.5 border space-y-2.5 ${
              isLight ? 'bg-white/90 border-[#0b2858]/12' : 'bg-black/35 border-white/14'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold opacity-80">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" />
                AI Agent Recipe
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs font-bold cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="flex flex-wrap gap-1">
              {agentTerms.length > 0 ? (
                agentTerms.map((t) => (
                  <span
                    key={t}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      isLight
                        ? 'bg-[#0b2858] text-white'
                        : 'bg-[#8dc9f6]/20 text-[#cfe6ff] border border-[#8dc9f6]/35'
                    }`}
                  >
                    {t}
                  </span>
                ))
              ) : (
                <span className="text-[11px] opacity-55">No effects in the pot yet</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
