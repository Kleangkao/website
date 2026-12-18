import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Volume2,
  Search,
  Film,
  Grid2x2,
  Sun,
  Monitor,
  Smartphone,
  Scan,
  Upload,
  Plus,
  X,
  Sliders,
  Palette,
  Code2,
  Sparkles,
  ArrowRight,
  Video,
  BarChart3,
  Layers,
  Type,
  Image as ImageIcon,
  Wand2,
} from 'lucide-react';
import {
  MOTION_MODIFIERS,
  MOTION_SCENES,
  isValidModifierId,
  getSceneById,
  type ModifierId,
  type ModifierStage,
  type MotionScene,
} from '../data/motionLibrary';
import { SFX_META } from '../data/craftPresets';
import { playSfx, type SfxType } from '../utils/sfx';
import type { SkyPalette } from '../utils/timeTheme';
import { GOOGLE_FONTS, loadGoogleFont } from '../utils/fontsAndColor';
import { compileMotionMix, toggleModifierInMix } from '../utils/motionEngine';
import {
  buildRecipeExport,
  mapSceneCategoryToSubject,
  type ExportFormat,
  type StudioSubject,
} from '../utils/recipeExport';

export interface PotRecipePayload {
  name: string;
  modifierIds: string[];
  sceneId?: string;
  subject?: StudioSubject;
  seq: number;
}

interface MixingPotBenchProps {
  palette: SkyPalette;
  savedIds: string[];
  externalRecipe?: PotRecipePayload | null;
}

type StageBackdrop = 'cinema' | 'daylight' | 'dark';
type AspectMode = '16:9' | '9:16';
type InspectorTab = 'mix' | 'look' | 'export';
type MediaFrame = 'glass' | 'polaroid' | 'cutout';
type DataVariant = 'bars' | 'counter' | 'map';
type CameraOverlay = 'guides' | 'rec' | 'clean';

const SUBJECT_TABS: readonly {
  id: StudioSubject;
  label: string;
  icon: typeof Type;
}[] = [
  { id: 'subtitle', label: 'Subtitle', icon: Type },
  { id: 'title', label: 'Title', icon: Sparkles },
  { id: 'insert', label: 'Media', icon: ImageIcon },
  { id: 'data', label: 'Data', icon: BarChart3 },
  { id: 'transition', label: 'Transition', icon: Layers },
  { id: 'camera', label: 'Camera FX', icon: Video },
];

const BACKDROP_TABS: readonly {
  id: StageBackdrop;
  label: string;
  icon: typeof Film;
}[] = [
  { id: 'cinema', label: 'Footage', icon: Film },
  { id: 'daylight', label: 'Bright', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Grid2x2 },
];

const ACCENT_SWATCHES = [
  { bg: '#fde067', text: '#0b192c', name: 'Gold' },
  { bg: '#8dc9f6', text: '#0b2858', name: 'Ice' },
  { bg: '#a3e635', text: '#0b192c', name: 'Lime' },
  { bg: '#fb923c', text: '#160b04', name: 'Amber' },
  { bg: '#ffffff', text: '#0b2858', name: 'White' },
] as const;

const LANE_QUICK_PICKS: Record<1 | 2 | 3, readonly ModifierId[]> = {
  1: ['am-slide-up', 'am-scale-up', 'am-blur', 'am-tr-wipe', 'am-rotate'],
  2: ['am-spring', 'am-tm-12fps', 'am-smooth', 'am-snap', 'am-tm-cut'],
  3: ['am-float', 'am-tilt', 'am-slow-zoom', 'am-lp-shimmer', 'am-scale-pulse'],
};

const DEFAULT_POT: ModifierId[] = ['am-slide-up', 'am-spring', 'am-float'];

function sanitizeIds(ids: readonly string[]): ModifierId[] {
  const valid = ids.filter(isValidModifierId);
  return valid.length > 0 ? valid : DEFAULT_POT;
}

export const MixingPotBench: React.FC<MixingPotBenchProps> = ({
  palette,
  savedIds,
  externalRecipe,
}) => {
  const { surface } = palette;
  const validSavedModifiers = useMemo(() => savedIds.filter(isValidModifierId), [savedIds]);

  // Core Mixing Pot state (initialized directly from externalRecipe when launched from Home/Library)
  const initialScene = externalRecipe?.sceneId ? getSceneById(externalRecipe.sceneId) : undefined;
  const [potIds, setPotIds] = useState<ModifierId[]>(() =>
    externalRecipe ? sanitizeIds(externalRecipe.modifierIds) : DEFAULT_POT
  );
  const [loadedTitle, setLoadedTitle] = useState<string | null>(() => externalRecipe?.name ?? null);
  const [loadedSceneId, setLoadedSceneId] = useState<string | null>(
    () => externalRecipe?.sceneId ?? null
  );
  const [subject, setSubject] = useState<StudioSubject>(() => {
    if (externalRecipe?.subject) return externalRecipe.subject;
    if (initialScene) return mapSceneCategoryToSubject(initialScene.category);
    return 'subtitle';
  });
  const [aspect, setAspect] = useState<AspectMode>(() =>
    initialScene?.aspect === '9:16' ? '9:16' : '16:9'
  );
  const [safeZone, setSafeZone] = useState(false);
  const [backdrop, setBackdrop] = useState<StageBackdrop>('cinema');
  const [sfx, setSfx] = useState<SfxType>('pop');
  const [playKey, setPlayKey] = useState(0);

  // S4 Inspector state
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('mix');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'saved'>('all');
  const [stageFilter, setStageFilter] = useState<'all' | ModifierStage>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('prompt');
  const [copied, setCopied] = useState(false);

  // Unified Look controls (absorbed cleanly from legacy Style & Frame)
  const [subPrefix, setSubPrefix] = useState('Cut with');
  const [subHighlight, setSubHighlight] = useState('craft');
  const [subSuffix, setSubSuffix] = useState('not noise.');
  const [titleKicker, setTitleKicker] = useState('CHAPTER 01');
  const [titleHeadline, setTitleHeadline] = useState('MOTION THAT HOLDS');
  const [accentHex, setAccentHex] = useState('#fde067');
  const [accentTextHex, setAccentTextHex] = useState('#0b192c');
  const [selectedFontId, setSelectedFontId] = useState('inter');
  const [customGoogleFont, setCustomGoogleFont] = useState('');

  // Media / Data / Transition / Camera Look controls
  const [mediaCount, setMediaCount] = useState<1 | 2 | 3 | 4>(3);
  const [mediaFrame, setMediaFrame] = useState<MediaFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const [dataVariant, setDataVariant] = useState<DataVariant>('bars');
  const [cameraOverlay, setCameraOverlay] = useState<CameraOverlay>('guides');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadedScene: MotionScene | undefined = loadedSceneId
    ? getSceneById(loadedSceneId)
    : undefined;

  useEffect(() => {
    const found = GOOGLE_FONTS.find((f) => f.id === selectedFontId);
    if (found) loadGoogleFont(found.googleFamily);
  }, [selectedFontId]);

  const activeFontCss = selectedFontId.startsWith('custom:')
    ? `"${selectedFontId.replace('custom:', '')}", "DM Sans", sans-serif`
    : (GOOGLE_FONTS.find((f) => f.id === selectedFontId)?.cssFamily ?? '"DM Sans", sans-serif');

  const compiled = useMemo(() => compileMotionMix(potIds), [potIds]);

  const sourceList = useMemo(() => {
    const base =
      sourceFilter === 'saved'
        ? MOTION_MODIFIERS.filter((m) => validSavedModifiers.includes(m.id))
        : MOTION_MODIFIERS;

    return base.filter((m) => {
      if (stageFilter !== 'all' && m.stage !== stageFilter) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.trim().toLowerCase();
        return (
          m.name.toLowerCase().includes(q) ||
          m.nameTh.toLowerCase().includes(q) ||
          m.anatomy.toLowerCase().includes(q) ||
          m.group.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [sourceFilter, validSavedModifiers, stageFilter, searchQuery]);

  const triggerReplay = (overrideSfx?: SfxType) => {
    setPlayKey((k) => k + 1);
    playSfx(overrideSfx ?? sfx);
  };

  const handleToggleModifier = (id: ModifierId) => {
    setPotIds((prev) => toggleModifierInMix(prev, id));
    setLoadedSceneId(null);
    setLoadedTitle(null);
    setPlayKey((k) => k + 1);
    playSfx(sfx);
  };

  const handleLoadScene = (sceneId: string) => {
    if (!sceneId) return;
    const sc = getSceneById(sceneId);
    if (!sc) return;
    setPotIds([...sc.modifierIds]);
    setLoadedTitle(sc.name);
    setLoadedSceneId(sc.id);
    setSubject(mapSceneCategoryToSubject(sc.category));
    if (sc.aspect === '9:16') setAspect('9:16');
    else if (sc.aspect === '16:9') setAspect('16:9');
    setPlayKey((k) => k + 1);
    playSfx(sc.studioCombo?.sfx ?? sfx);
  };

  const handleReset = () => {
    setPotIds(DEFAULT_POT);
    setLoadedTitle(null);
    setLoadedSceneId(null);
    setAccentHex('#fde067');
    setAccentTextHex('#0b192c');
    setSelectedFontId('inter');
    setPlayKey((k) => k + 1);
  };

  const handleApplyCustomFont = () => {
    if (!customGoogleFont.trim()) return;
    loadGoogleFont(`${customGoogleFont.trim()}:wght@400;700;800`);
    setSelectedFontId(`custom:${customGoogleFont.trim()}`);
    triggerReplay();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomImageUrl(URL.createObjectURL(file));
    setSubject('insert');
    triggerReplay();
  };

  const exportsMap = useMemo(() => {
    const lookMeta: Record<string, string | number | boolean> = {
      aspect,
      safeZone,
      accentHex,
      font: selectedFontId.replace('custom:', ''),
    };
    if (subject === 'insert') {
      lookMeta.mediaCount = mediaCount;
      lookMeta.mediaFrame = mediaFrame;
    } else if (subject === 'data') {
      lookMeta.dataVariant = dataVariant;
    } else if (subject === 'camera') {
      lookMeta.cameraOverlay = cameraOverlay;
    }

    return buildRecipeExport({
      id: loadedScene?.id,
      kind: loadedScene ? 'scene' : 'custom-mix',
      title: loadedTitle ?? compiled.summaryLabel,
      subject,
      aspect,
      items: compiled.items,
      sfx,
      editUseCase: loadedScene?.editUseCase,
      footageSafe: loadedScene?.footageSafe,
      proof: loadedScene?.proof,
      mcpParams: loadedScene?.mcpParams,
      look: lookMeta,
    });
  }, [
    loadedScene,
    loadedTitle,
    compiled,
    subject,
    aspect,
    safeZone,
    accentHex,
    selectedFontId,
    mediaCount,
    mediaFrame,
    dataVariant,
    cameraOverlay,
    sfx,
  ]);

  const handleCopy = () => {
    navigator.clipboard.writeText(exportsMap[exportFormat]).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const renderShimmerOverlay = () =>
    compiled.stageFlags.specularShimmer ? (
      <motion.div
        animate={{ x: ['-140%', '260%'] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.7, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent z-20"
      />
    ) : null;

  /** Live 6-Mode Cinema Subject Renderer (Subtitle · Title · Media · Data · Transition · Camera FX) */
  const renderSubjectContent = () => {
    if (subject === 'subtitle') {
      return (
        <div
          style={{ fontFamily: activeFontCss }}
          className="relative overflow-hidden rounded-2xl bg-[#07142b]/82 border border-white/22 px-6 py-4 text-center shadow-[0_24px_56px_-14px_rgba(0,0,0,0.72)] backdrop-blur-md max-w-[92%]"
        >
          <div
            className={`flex flex-wrap items-center justify-center gap-2 font-extrabold text-white tracking-tight ${
              aspect === '9:16' ? 'text-xl' : 'text-2xl sm:text-[30px]'
            }`}
          >
            {subPrefix && <span>{subPrefix}</span>}
            {subHighlight && (
              <span
                className="rounded-lg px-2.5 py-0.5 shadow-sm"
                style={{ backgroundColor: accentHex, color: accentTextHex }}
              >
                {subHighlight}
              </span>
            )}
            {subSuffix && <span>{subSuffix}</span>}
          </div>
          {renderShimmerOverlay()}
        </div>
      );
    }

    if (subject === 'title') {
      return (
        <div
          style={{ fontFamily: activeFontCss }}
          className="relative overflow-hidden rounded-2xl bg-[#07142b]/76 border border-white/20 px-7 py-6 text-center shadow-2xl backdrop-blur-md max-w-[92%]"
        >
          <div
            className="font-mono text-[10px] uppercase tracking-[0.22em] mb-1.5 font-bold"
            style={{ color: accentHex }}
          >
            {titleKicker}
          </div>
          <div
            className={`font-black text-white leading-[1.06] tracking-[-0.03em] ${
              aspect === '9:16' ? 'text-2xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {titleHeadline}
          </div>
          <div
            className="mt-3.5 mx-auto h-[3px] w-24 rounded-full"
            style={{ background: `linear-gradient(90deg, #8dc9f6, ${accentHex})` }}
          />
          {renderShimmerOverlay()}
        </div>
      );
    }

    if (subject === 'insert') {
      const cards = Array.from({ length: mediaCount }, (_, idx) => idx);
      const cardTone = [
        'from-[#2a86e2]/70 via-[#153466] to-[#08152e]',
        'from-[#f59e0b]/60 via-[#472512] to-[#120b09]',
        'from-[#8b5cf6]/60 via-[#241b54] to-[#0c0a24]',
        'from-[#06b6d4]/60 via-[#0e394c] to-[#061722]',
      ];

      return (
        <div className="relative flex items-center justify-center gap-2.5 px-3">
          {cards.map((idx) => {
            const tilt = mediaCount === 1 ? 0 : (idx - (mediaCount - 1) / 2) * 4;
            const frameClass =
              mediaFrame === 'polaroid'
                ? 'bg-[#faf7f0] p-2 pb-5 text-[#111827] rounded-md shadow-2xl'
                : mediaFrame === 'cutout'
                  ? 'bg-[#f5b935] p-1.5 text-[#151310] rounded-xl shadow-[0_18px_36px_rgba(0,0,0,0.55)]'
                  : 'bg-[#0a1a38]/85 p-1.5 text-white rounded-2xl border border-white/25 backdrop-blur-md shadow-2xl';
            const cardW =
              aspect === '9:16'
                ? mediaCount >= 3
                  ? 'w-20 h-24'
                  : 'w-28 h-32'
                : mediaCount >= 3
                  ? 'w-28 h-32'
                  : 'w-40 h-36';

            return (
              <motion.div
                key={`${playKey}-card-${idx}`}
                initial={{ opacity: 0, y: 20, rotate: tilt - 4 }}
                animate={{ opacity: 1, y: 0, rotate: tilt }}
                transition={{
                  delay: idx * 0.08,
                  ...(compiled.transition as object),
                }}
                className={`relative overflow-hidden flex flex-col ${frameClass} ${cardW}`}
              >
                <div
                  className={`flex-1 w-full rounded-lg overflow-hidden bg-gradient-to-br ${
                    cardTone[idx % cardTone.length]
                  } flex items-center justify-center relative`}
                >
                  {customImageUrl ? (
                    <img
                      src={customImageUrl}
                      alt="Uploaded preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-mono text-[10px] font-bold text-white/85">
                      SHOT 0{idx + 1}
                    </span>
                  )}
                </div>
                {mediaFrame === 'polaroid' && (
                  <span className="mt-1.5 text-center font-mono text-[9px] font-bold text-slate-600">
                    B-ROLL 0{idx + 1}
                  </span>
                )}
                {renderShimmerOverlay()}
              </motion.div>
            );
          })}
        </div>
      );
    }

    if (subject === 'data') {
      if (dataVariant === 'counter') {
        return (
          <div className="relative overflow-hidden rounded-2xl bg-[#07142b]/84 border border-white/20 px-8 py-6 text-center backdrop-blur-md shadow-2xl">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8dc9f6] mb-1">
              RETENTION LIFT
            </div>
            <div
              className="text-4xl sm:text-5xl font-black tracking-[-0.04em]"
              style={{ color: accentHex }}
            >
              +340%
            </div>
            <div className="mt-2 h-1.5 w-36 mx-auto rounded-full bg-white/12 overflow-hidden">
              <motion.div
                key={`bar-${playKey}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={compiled.transition}
                style={{ originX: 0, backgroundColor: accentHex }}
                className="h-full w-full rounded-full"
              />
            </div>
            {renderShimmerOverlay()}
          </div>
        );
      }

      if (dataVariant === 'map') {
        return (
          <div className="relative overflow-hidden rounded-2xl bg-[#07142b]/84 border border-white/20 px-6 py-5 backdrop-blur-md shadow-2xl">
            <svg viewBox="0 0 260 96" className="w-[230px] sm:w-[270px] h-[88px]" fill="none">
              <motion.path
                key={`route-${playKey}`}
                d="M28 68 Q 130 6, 232 42"
                stroke={accentHex}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="7 5"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              <circle cx="28" cy="68" r="6" fill="#8dc9f6" />
              <circle cx="232" cy="42" r="6" fill={accentHex} />
              <text x="18" y="88" fill="#8dc9f6" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                BKK
              </text>
              <text x="218" y="26" fill={accentHex} fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                TYO
              </text>
            </svg>
            {renderShimmerOverlay()}
          </div>
        );
      }

      const bars = [
        { label: 'Q1', h: 36, color: '#476086' },
        { label: 'Q2', h: 58, color: '#60a5fa' },
        { label: 'Q3', h: 78, color: '#8dc9f6' },
        { label: 'Q4', h: 102, color: accentHex },
      ];
      return (
        <div className="relative overflow-hidden rounded-2xl bg-[#07142b]/84 border border-white/20 px-7 py-5 backdrop-blur-md shadow-2xl">
          <div className="flex items-end gap-3.5 h-[112px]">
            {bars.map((bar, idx) => (
              <div key={bar.label} className="flex flex-col items-center gap-1.5">
                <motion.div
                  key={`${playKey}-b-${idx}`}
                  initial={{ scaleY: 0.12 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: idx * 0.07, ...(compiled.transition as object) }}
                  style={{
                    height: `${bar.h}px`,
                    backgroundColor: bar.color,
                    transformOrigin: 'bottom',
                  }}
                  className="w-7 rounded-t-md rounded-b-[2px]"
                />
                <span className="font-mono text-[9.5px] text-white/70">{bar.label}</span>
              </div>
            ))}
          </div>
          {renderShimmerOverlay()}
        </div>
      );
    }

    if (subject === 'transition') {
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="relative overflow-hidden rounded-2xl border border-white/25 w-[86%] max-w-[380px] h-[190px] shadow-2xl flex items-center justify-center"
            style={{
              background:
                'radial-gradient(ellipse at 25% 30%, rgba(251,146,60,0.42), transparent 55%), linear-gradient(135deg, #25152b 0%, #3b1d36 52%, #140c1e 100%)',
            }}
          >
            <div className="text-center">
              <div className="font-mono text-[10px] tracking-[0.2em] text-white/65 mb-1">
                INCOMING CLIP
              </div>
              <div className="text-2xl sm:text-3xl font-black tracking-[-0.03em] text-white">
                SCENE B
              </div>
              <div
                className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                style={{ backgroundColor: accentHex, color: accentTextHex }}
              >
                <span>CUT IN</span>
                <ArrowRight className="h-3 w-3" />
              </div>
            </div>
            {renderShimmerOverlay()}
          </div>
        </div>
      );
    }

    // Camera FX Subject (Live B-Roll Camera Frame)
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/25 w-[88%] max-w-[400px] h-[200px] bg-gradient-to-br from-[#14284d] via-[#1c3866] to-[#0a162c] shadow-2xl flex items-center justify-center">
        {/* Simulated Cinema Footage Lighting + Subject */}
        <div
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 28% 36%, rgba(251,191,36,0.34), transparent 44%), radial-gradient(circle at 74% 62%, rgba(96,165,250,0.38), transparent 48%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center translate-y-2">
          <div className="h-12 w-12 rounded-full bg-white/85 shadow-lg" />
          <div className="h-14 w-28 rounded-t-full bg-[#8dc9f6]/75 mt-1.5" />
        </div>

        {/* Optional Camera Guides */}
        {cameraOverlay !== 'clean' && (
          <>
            <div className="pointer-events-none absolute top-3 left-3.5 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-rose-400">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              <span>REC · {compiled.stageFlags.stepped12fps ? '12FPS' : '24FPS'}</span>
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3.5 font-mono text-[10px] text-white/70">
              35MM · F/1.8
            </div>
          </>
        )}
        {cameraOverlay === 'guides' && (
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
            <div className="border-r border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-b border-white" />
            <div className="border-r border-white" />
            <div className="border-r border-white" />
            <div />
          </div>
        )}
        {renderShimmerOverlay()}
      </div>
    );
  };

  return (
    <div className="relative z-10 min-h-screen pt-6 pb-24">
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10 space-y-5">
        {/* Minimal Studio Header: Title + Load Scene + Quick Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1
              className="text-3xl sm:text-[38px] font-semibold tracking-[-0.042em] text-white leading-none"
              style={{ textShadow: surface.skyHeadingShadow }}
            >
              Studio
            </h1>

            <select
              value={loadedSceneId ?? ''}
              onChange={(e) => handleLoadScene(e.target.value)}
              aria-label="Load a Scene preset into Studio"
              style={{
                backgroundColor: surface.timelineBg,
                borderColor: surface.stageRim,
              }}
              className="rounded-full border px-3.5 py-1.5 text-xs font-semibold text-white outline-none backdrop-blur-xl cursor-pointer max-w-[230px]"
            >
              <option value="" className="bg-[#0b1833] text-white">
                Load Scene preset...
              </option>
              {MOTION_SCENES.map((sc) => (
                <option key={sc.id} value={sc.id} className="bg-[#0b1833] text-white">
                  {sc.name}
                </option>
              ))}
            </select>
          </div>

          {/* 6 Real Video Subject Pills (Not just subtitles!) */}
          <div
            className="inline-flex flex-wrap items-center gap-0.5 rounded-2xl sm:rounded-full p-1 backdrop-blur-xl border"
            style={{
              backgroundColor: surface.timelineBg,
              borderColor: surface.stageRim,
            }}
          >
            {SUBJECT_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = subject === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSubject(tab.id);
                    triggerReplay();
                  }}
                  style={
                    active
                      ? { backgroundColor: surface.priBg, color: surface.priText }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active ? 'shadow-sm' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* HYBRID S1 + S4 WORKBENCH (Left 7 cols: Floating Cinema Stage + 3-Track Timeline | Right 5 cols: 3-Tab Inspector) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT (7 cols): S1 · Hero Twin-Rig Expanded */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* 1. Floating Cinema Stage */}
            <div
              className="relative rounded-[26px] overflow-hidden flex flex-col justify-between p-4 sm:p-5 min-h-[370px] flex-1"
              style={{
                background:
                  backdrop === 'daylight'
                    ? 'linear-gradient(145deg, #bae6fd 0%, #fde68a 52%, #fb923c 100%)'
                    : backdrop === 'cinema'
                      ? 'radial-gradient(ellipse at 26% 30%, rgba(56,189,248,0.28), transparent 55%), radial-gradient(ellipse at 76% 68%, rgba(249,115,22,0.26), transparent 52%), linear-gradient(155deg, #0b162d 0%, #172748 54%, #091022 100%)'
                      : '#060f22',
                border: `1px solid ${surface.stageRim}`,
                boxShadow: `0 28px 62px -18px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.26)`,
              }}
            >
              {/* Transition Outgoing Shot A Backdrop when subject === 'transition' */}
              {subject === 'transition' && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50">
                  <div className="text-center">
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#8dc9f6]">
                      OUTGOING CLIP
                    </div>
                    <div className="text-3xl font-black text-white/40 tracking-tight">SCENE A</div>
                  </div>
                </div>
              )}

              {/* Subtle Animated Footage Orbs */}
              {backdrop === 'cinema' && subject !== 'transition' && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <motion.div
                    animate={{ x: [-12, 12, -12], scale: [1.02, 1.07, 1.02] }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 opacity-45"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 40%, rgba(251,191,36,0.30), transparent 38%), radial-gradient(circle at 72% 58%, rgba(96,165,250,0.34), transparent 44%)',
                    }}
                  />
                </div>
              )}

              {backdrop === 'dark' && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(141,201,246,0.45) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />
              )}

              {/* Backdrop Dim Flag */}
              <motion.div
                key={`dim-${playKey}-${compiled.stageFlags.backdropDim}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: compiled.stageFlags.backdropDim ? 0.65 : 0 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 bg-[#030916] z-[5]"
              />

              {/* Top Stage HUD */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-0.5 rounded-full bg-[#050d1e]/75 border border-white/15 backdrop-blur-md p-1">
                  <button
                    type="button"
                    onClick={() => setAspect('16:9')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition cursor-pointer ${
                      aspect === '16:9'
                        ? 'bg-[#fde067] text-[#0b192c]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3 w-3" /> 16:9
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspect('9:16')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition cursor-pointer ${
                      aspect === '9:16'
                        ? 'bg-[#fde067] text-[#0b192c]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3 w-3" /> 9:16
                  </button>
                  <button
                    type="button"
                    onClick={() => setSafeZone((s) => !s)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition cursor-pointer ${
                      safeZone ? 'bg-rose-500 text-white' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <Scan className="h-3 w-3" /> Safe
                  </button>
                </div>

                <div className="inline-flex items-center gap-0.5 rounded-full bg-[#050d1e]/75 border border-white/15 backdrop-blur-md p-1">
                  {BACKDROP_TABS.map((b) => {
                    const Icon = b.icon;
                    const active = backdrop === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBackdrop(b.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold transition cursor-pointer ${
                          active
                            ? 'bg-white text-[#0b192c]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{b.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Live Stage Frame (Respects 16:9 or 9:16 + Safe Zone) */}
              <div className="relative z-10 flex-1 flex items-center justify-center py-5">
                <div
                  onClick={() => triggerReplay()}
                  title="Click stage to replay"
                  className={`relative flex items-center justify-center cursor-pointer select-none transition-all duration-300 ${
                    aspect === '9:16'
                      ? 'w-[216px] h-[344px] rounded-[24px] border border-white/25 bg-[#061226]/55 overflow-hidden shadow-2xl px-2'
                      : 'w-full min-h-[220px]'
                  }`}
                  style={compiled.stageFlags.perspective3d ? { perspective: 900 } : undefined}
                >
                  {/* Real Safe Zone Guides */}
                  {safeZone && (
                    <div className="pointer-events-none absolute inset-0 z-30">
                      {aspect === '9:16' ? (
                        <>
                          <div className="absolute inset-x-0 top-0 h-[14%] bg-rose-500/15 border-b border-dashed border-rose-300/60 flex items-end justify-center pb-0.5">
                            <span className="font-mono text-[8px] text-rose-200">TOP 14%</span>
                          </div>
                          <div className="absolute top-[42%] right-0 bottom-[26%] w-[16%] bg-rose-500/15 border-l border-dashed border-rose-300/60" />
                          <div className="absolute inset-x-0 bottom-0 h-[26%] bg-rose-500/15 border-t border-dashed border-rose-300/60 flex items-start justify-center pt-1">
                            <span className="font-mono text-[8px] text-rose-200">BOTTOM UI</span>
                          </div>
                        </>
                      ) : (
                        <div className="absolute inset-[8%] border border-dashed border-rose-300/60 rounded-xl flex items-start justify-end p-1.5">
                          <span className="font-mono text-[9px] text-rose-200 bg-rose-500/25 px-1.5 py-0.5 rounded">
                            TITLE SAFE 84%
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className={compiled.stageFlags.overflowClip ? 'overflow-hidden p-1' : 'w-full flex justify-center'}>
                    <motion.div
                      key={`${playKey}-${potIds.join(',')}-${subject}-${dataVariant}`}
                      initial={compiled.initial}
                      animate={compiled.animate}
                      transition={compiled.transition}
                      style={
                        compiled.stageFlags.originLeft
                          ? { transformOrigin: 'left center' }
                          : undefined
                      }
                      className="w-full flex justify-center"
                    >
                      <motion.div
                        animate={compiled.hasLoop ? compiled.loop : {}}
                        transition={compiled.hasLoop ? compiled.loopTransition : undefined}
                        className="w-full flex justify-center"
                      >
                        {renderSubjectContent()}
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Bottom Stage HUD: Quick Swatches + Live Replay Scrubber */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-1.5">
                  {ACCENT_SWATCHES.map((sw) => (
                    <button
                      key={sw.name}
                      type="button"
                      title={sw.name}
                      onClick={() => {
                        setAccentHex(sw.bg);
                        setAccentTextHex(sw.text);
                        triggerReplay();
                      }}
                      className={`h-5 w-5 rounded-full border-2 cursor-pointer transition hover:scale-110 ${
                        accentHex === sw.bg ? 'border-white scale-110' : 'border-white/30'
                      }`}
                      style={{ backgroundColor: sw.bg }}
                    />
                  ))}
                  <span className="ml-1.5 font-mono text-[10px] text-white/75 rounded-md bg-[#050d1e]/65 border border-white/12 px-2 py-0.5">
                    {compiled.stageFlags.stepped12fps ? '12 FPS' : '60 FPS'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => triggerReplay()}
                  style={{
                    backgroundColor: surface.priBg,
                    color: surface.priText,
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow cursor-pointer hover:brightness-105"
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>Replay</span>
                </button>
              </div>
            </div>

            {/* 2. Hero-DNA 3-Track Floating Timeline Deck (01 IN · 02 FEEL · 03 LOOP) */}
            <div
              className="relative rounded-[22px] p-4 backdrop-blur-xl space-y-2.5 overflow-hidden"
              style={{
                backgroundColor: surface.timelineBg,
                border: `1px solid ${surface.stageRim}`,
                boxShadow: `0 22px 48px -16px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.20)`,
              }}
            >
              {/* Animated Playhead Needle */}
              <motion.div
                key={`needle-${playKey}`}
                initial={{ left: '16%' }}
                animate={{ left: '94%' }}
                transition={{ duration: 2.8, ease: 'linear' }}
                className="hidden sm:block pointer-events-none absolute top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#fde067] via-[#fde067]/70 to-transparent z-10"
              >
                <span
                  className="absolute -top-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 bg-[#fde067] rounded-[2px]"
                  style={{ transform: 'translateX(-50%) rotate(45deg)' }}
                />
              </motion.div>

              {(
                [
                  {
                    stage: 1 as const,
                    label: '01 · IN',
                    labelColor: '#8dc9f6',
                    activeClass: 'bg-[#8dc9f6] text-[#091d3e] border-transparent',
                    idleClass: 'bg-[#8dc9f6]/12 text-[#cfe8ff] border-[#8dc9f6]/25 hover:bg-[#8dc9f6]/22',
                  },
                  {
                    stage: 2 as const,
                    label: '02 · FEEL',
                    labelColor: '#fde067',
                    activeClass: 'bg-[#fde067] text-[#1b1506] border-transparent',
                    idleClass: 'bg-[#fde067]/12 text-[#fce89a] border-[#fde067]/25 hover:bg-[#fde067]/22',
                  },
                  {
                    stage: 3 as const,
                    label: '03 · LOOP',
                    labelColor: '#c4b5fd',
                    activeClass: 'bg-[#c4b5fd] text-[#1b1038] border-transparent',
                    idleClass: 'bg-[#c4b5fd]/12 text-[#e0d8ff] border-[#c4b5fd]/25 hover:bg-[#c4b5fd]/22',
                  },
                ] as const
              ).map((track) => {
                // Show active items on this stage + quick picks (deduplicated)
                const activeOnStage = compiled.items.filter((m) => m.stage === track.stage);
                const quickIds = LANE_QUICK_PICKS[track.stage];
                const mergedIds = Array.from(
                  new Set<ModifierId>([
                    ...activeOnStage.map((m) => m.id as ModifierId),
                    ...quickIds,
                  ])
                );

                return (
                  <div
                    key={track.stage}
                    className="flex flex-col sm:grid sm:grid-cols-[72px_1fr] sm:items-center gap-1.5 sm:gap-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setInspectorTab('mix');
                        setStageFilter(track.stage);
                      }}
                      className="text-left font-mono text-[10.5px] font-bold tracking-[0.07em] cursor-pointer hover:underline"
                      style={{ color: track.labelColor }}
                    >
                      {track.label}
                    </button>

                    <div className="relative flex flex-wrap items-center gap-1.5 rounded-xl bg-black/35 border border-white/8 p-1.5 min-h-[38px]">
                      {mergedIds.map((mid) => {
                        const mod = MOTION_MODIFIERS.find((m) => m.id === mid);
                        if (!mod) return null;
                        const isActive = potIds.includes(mid);
                        return (
                          <button
                            key={mid}
                            type="button"
                            onClick={() => handleToggleModifier(mid)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                              isActive ? track.activeClass : track.idleClass
                            }`}
                          >
                            <span>{mod.name}</span>
                            {isActive && <X className="h-3 w-3 opacity-75" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT (5 cols): S4 · Clean 3-Tab Split Inspector (Mix · Look · Export) */}
          <aside
            className="lg:col-span-5 rounded-[26px] p-4 sm:p-5 backdrop-blur-2xl flex flex-col justify-between gap-4"
            style={{
              backgroundColor: surface.timelineBg,
              border: `1px solid ${surface.stageRim}`,
              boxShadow: `0 28px 60px -18px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
            }}
          >
            <div className="space-y-4 flex-1 flex flex-col min-h-0">
              {/* 3-Tab Segmented Switcher */}
              <div className="grid grid-cols-3 gap-1 rounded-full bg-black/35 border border-white/12 p-1">
                {(
                  [
                    { id: 'mix', label: 'Mix', icon: Sliders },
                    { id: 'look', label: 'Look', icon: Palette },
                    { id: 'export', label: 'Export', icon: Code2 },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = inspectorTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setInspectorTab(tab.id)}
                      style={
                        active
                          ? { backgroundColor: surface.priBg, color: surface.priText }
                          : undefined
                      }
                      className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition cursor-pointer ${
                        active ? 'shadow-sm' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: MIX (All 24 Executable Modifiers + Impact SFX) */}
              {inspectorTab === 'mix' && (
                <div className="flex-1 flex flex-col gap-3 min-h-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-lg bg-black/30 p-0.5 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setSourceFilter('all')}
                        className={`rounded-md px-2.5 py-1 cursor-pointer ${
                          sourceFilter === 'all' ? 'bg-white text-[#0b192c]' : 'text-white/65'
                        }`}
                      >
                        All ({MOTION_MODIFIERS.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setSourceFilter('saved')}
                        className={`rounded-md px-2.5 py-1 cursor-pointer ${
                          sourceFilter === 'saved' ? 'bg-rose-500 text-white' : 'text-white/65'
                        }`}
                      >
                        ♥ ({validSavedModifiers.length})
                      </button>
                    </div>

                    <div className="flex items-center gap-1 font-mono text-[10.5px]">
                      {(['all', 1, 2, 3] as const).map((st) => (
                        <button
                          key={String(st)}
                          type="button"
                          onClick={() => setStageFilter(st)}
                          className={`rounded-md px-2 py-1 font-bold cursor-pointer transition ${
                            stageFilter === st
                              ? 'bg-[#8dc9f6] text-[#0b2858]'
                              : 'text-white/60 hover:text-white'
                          }`}
                        >
                          {st === 'all' ? 'All' : `0${st}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/45" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter modifiers..."
                      className="w-full rounded-xl bg-black/30 border border-white/12 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/40 outline-none focus:border-[#8dc9f6]"
                    />
                  </div>

                  <div className="thin-scroll space-y-1.5 flex-1 max-h-[300px] overflow-y-auto pr-1">
                    {sourceList.map((m) => {
                      const inPot = potIds.includes(m.id as ModifierId);
                      const stageTint =
                        m.stage === 1
                          ? 'text-[#8dc9f6]'
                          : m.stage === 2
                            ? 'text-[#fde067]'
                            : 'text-[#c4b5fd]';

                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleToggleModifier(m.id as ModifierId)}
                          className={`w-full rounded-xl px-3 py-2 text-left border flex items-center justify-between gap-2 transition cursor-pointer ${
                            inPot
                              ? 'bg-white text-[#0b192c] border-transparent shadow-sm'
                              : 'bg-white/6 hover:bg-white/12 text-white border-white/10'
                          }`}
                        >
                          <div className="min-w-0 flex items-center gap-2.5">
                            <span
                              className={`font-mono text-[10px] font-bold shrink-0 ${
                                inPot ? 'text-[#0b2858]/70' : stageTint
                              }`}
                            >
                              0{m.stage}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">{m.name}</div>
                              <div
                                className={`font-mono text-[10px] truncate ${
                                  inPot ? 'text-[#0b2858]/65' : 'text-white/55'
                                }`}
                              >
                                {m.anatomy}
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0">
                            {inPot ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5 opacity-60" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Impact SFX Strip */}
                  <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-white/65">
                      <Volume2 className="h-3.5 w-3.5" /> SFX
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {SFX_META.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setSfx(s.id);
                            triggerReplay(s.id);
                          }}
                          className={`rounded-md px-2 py-1 text-[10.5px] font-bold cursor-pointer transition ${
                            sfx === s.id
                              ? 'bg-[#8dc9f6] text-[#0b2858]'
                              : 'bg-white/8 text-white/70 hover:text-white'
                          }`}
                        >
                          {s.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: LOOK (Context-Aware Visual Controls for All 6 Canvas Modes) */}
              {inspectorTab === 'look' && (
                <div className="space-y-4">
                  {(subject === 'subtitle' || subject === 'title') && (
                    <>
                      <div className="space-y-2">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                          Text
                        </div>
                        {subject === 'subtitle' ? (
                          <div className="grid grid-cols-3 gap-1.5">
                            <input
                              type="text"
                              value={subPrefix}
                              onChange={(e) => setSubPrefix(e.target.value)}
                              placeholder="Before"
                              className="rounded-xl bg-black/30 border border-white/15 px-2.5 py-2 text-xs text-white outline-none focus:border-[#8dc9f6]"
                            />
                            <input
                              type="text"
                              value={subHighlight}
                              onChange={(e) => setSubHighlight(e.target.value)}
                              placeholder="Highlight"
                              className="rounded-xl bg-black/30 border border-[#fde067]/50 px-2.5 py-2 text-xs text-[#fde067] font-bold outline-none"
                            />
                            <input
                              type="text"
                              value={subSuffix}
                              onChange={(e) => setSubSuffix(e.target.value)}
                              placeholder="After"
                              className="rounded-xl bg-black/30 border border-white/15 px-2.5 py-2 text-xs text-white outline-none focus:border-[#8dc9f6]"
                            />
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={titleKicker}
                              onChange={(e) => setTitleKicker(e.target.value)}
                              placeholder="Kicker"
                              className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 text-xs font-mono text-[#fde067] outline-none"
                            />
                            <input
                              type="text"
                              value={titleHeadline}
                              onChange={(e) => setTitleHeadline(e.target.value)}
                              placeholder="Headline"
                              className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 text-xs font-bold text-white outline-none"
                            />
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                          Typography
                        </div>
                        <div className="flex gap-1.5">
                          <select
                            value={selectedFontId.startsWith('custom:') ? 'custom' : selectedFontId}
                            onChange={(e) => {
                              if (e.target.value !== 'custom') {
                                setSelectedFontId(e.target.value);
                                triggerReplay();
                              }
                            }}
                            className="flex-1 rounded-xl bg-[#091836] border border-white/15 px-3 py-2 text-xs text-white outline-none cursor-pointer"
                          >
                            {GOOGLE_FONTS.map((f) => (
                              <option key={f.id} value={f.id}>
                                {f.label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={customGoogleFont}
                            onChange={(e) => setCustomGoogleFont(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleApplyCustomFont()}
                            placeholder="Google Font..."
                            className="w-32 rounded-xl bg-black/30 border border-white/15 px-2.5 py-2 text-xs text-white placeholder:text-white/40 outline-none"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {subject === 'insert' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                          Cards
                        </span>
                        <div className="flex gap-1.5">
                          {([1, 2, 3, 4] as const).map((cnt) => (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() => {
                                setMediaCount(cnt);
                                triggerReplay();
                              }}
                              className={`h-8 w-8 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                                mediaCount === cnt
                                  ? 'bg-[#fde067] text-[#0b192c]'
                                  : 'bg-white/10 text-white/75 hover:bg-white/18'
                              }`}
                            >
                              {cnt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] uppercase tracking-wider text-white/60">
                          Frame
                        </span>
                        <div className="flex gap-1.5">
                          {(['glass', 'polaroid', 'cutout'] as const).map((fr) => (
                            <button
                              key={fr}
                              type="button"
                              onClick={() => {
                                setMediaFrame(fr);
                                triggerReplay();
                              }}
                              className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize cursor-pointer ${
                                mediaFrame === fr
                                  ? 'bg-[#8dc9f6] text-[#0b2858]'
                                  : 'bg-white/10 text-white/75 hover:bg-white/18'
                              }`}
                            >
                              {fr}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/16 border border-white/15 py-2.5 text-xs font-bold text-white cursor-pointer"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>{customImageUrl ? 'Replace Photo' : 'Upload Photo'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {subject === 'data' && (
                    <div className="space-y-2.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                        Visual Type
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: 'bars', label: 'Bar Race' },
                            { id: 'counter', label: 'Counter' },
                            { id: 'map', label: 'Route Map' },
                          ] as const
                        ).map((dv) => (
                          <button
                            key={dv.id}
                            type="button"
                            onClick={() => {
                              setDataVariant(dv.id);
                              triggerReplay();
                            }}
                            className={`rounded-xl py-2.5 text-xs font-bold cursor-pointer transition ${
                              dataVariant === dv.id
                                ? 'bg-[#fde067] text-[#0b192c]'
                                : 'bg-white/8 text-white/75 hover:bg-white/15'
                            }`}
                          >
                            {dv.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {subject === 'camera' && (
                    <div className="space-y-2.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                        Viewfinder Overlay
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: 'guides', label: 'Rule of 3rds' },
                            { id: 'rec', label: 'REC Only' },
                            { id: 'clean', label: 'Clean' },
                          ] as const
                        ).map((co) => (
                          <button
                            key={co.id}
                            type="button"
                            onClick={() => setCameraOverlay(co.id)}
                            className={`rounded-xl py-2.5 text-xs font-bold cursor-pointer transition ${
                              cameraOverlay === co.id
                                ? 'bg-[#8dc9f6] text-[#0b2858]'
                                : 'bg-white/8 text-white/75 hover:bg-white/15'
                            }`}
                          >
                            {co.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {subject === 'transition' && (
                    <div className="rounded-xl bg-white/6 border border-white/12 p-3.5 space-y-2">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#fde067]">
                        <Wand2 className="h-3.5 w-3.5" />
                        <span>Transition Tip</span>
                      </div>
                      <p className="text-xs text-white/72 leading-relaxed">
                        Try mixing Mask Wipe, Scale Slam, or Rack Focus on track 01 with Fast Snap or 12fps Step on track 02 to feel Scene A cut into Scene B.
                      </p>
                    </div>
                  )}

                  {/* Shared Accent Color Picker */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                      Accent Color
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {ACCENT_SWATCHES.map((sw) => (
                          <button
                            key={sw.name}
                            type="button"
                            onClick={() => {
                              setAccentHex(sw.bg);
                              setAccentTextHex(sw.text);
                              triggerReplay();
                            }}
                            className={`h-7 w-7 rounded-full border-2 cursor-pointer transition ${
                              accentHex === sw.bg ? 'border-white scale-110' : 'border-white/30'
                            }`}
                            style={{ backgroundColor: sw.bg }}
                          />
                        ))}
                      </div>
                      <label className="inline-flex items-center gap-1.5 rounded-lg bg-black/30 border border-white/15 px-2.5 py-1 font-mono text-[11px] text-white/80 cursor-pointer">
                        <input
                          type="color"
                          value={accentHex}
                          onChange={(e) => setAccentHex(e.target.value)}
                          className="h-4 w-4 bg-transparent border-0 cursor-pointer"
                        />
                        <span>{accentHex}</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: EXPORT (Prompt · SKILL.md · Code · MCP v2) */}
              {inspectorTab === 'export' && (
                <div className="flex-1 flex flex-col gap-3">
                  <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/30 border border-white/10 p-1">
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
                        className={`rounded-lg py-1.5 text-[11px] font-bold transition cursor-pointer ${
                          exportFormat === tab.id
                            ? 'bg-[#8dc9f6] text-[#0b2858]'
                            : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <pre className="thin-scroll flex-1 rounded-2xl bg-[#040c1b] border border-white/12 p-3.5 font-mono text-[11px] text-[#c7dcf2] leading-relaxed whitespace-pre-wrap overflow-auto max-h-[320px]">
                    {exportsMap[exportFormat]}
                  </pre>
                </div>
              )}
            </div>

            {/* Clean Persistent Bottom Action Bar */}
            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/12">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/14 py-2.5 text-xs font-bold text-white cursor-pointer transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                style={{
                  backgroundColor: copied ? '#10b981' : surface.priBg,
                  color: copied ? '#ffffff' : surface.priText,
                  borderColor: copied ? 'transparent' : surface.priBorder,
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold shadow cursor-pointer transition hover:brightness-105"
              >
                {copied ? (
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
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
