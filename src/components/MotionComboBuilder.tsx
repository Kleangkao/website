import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  Copy,
  Check,
  Share2,
  Sparkles,
  Type,
  Image as ImageIcon,
  Upload,
  Repeat,
  RotateCcw,
  Monitor,
  Smartphone,
  Scan,
  Terminal,
  FileText,
  Code2,
  Volume2,
} from 'lucide-react';
import { playSfx, type SfxType } from '../utils/sfx';
import { GOOGLE_FONTS, loadGoogleFont, hexToRgbString } from '../utils/fontsAndColor';
import type { SkyPalette } from '../utils/timeTheme';
import {
  ENTRANCE_EFFECTS,
  TIMING_CURVES,
  IDLE_EFFECTS,
  EMPTY_COMBO,
  isCategory,
  isEntranceId,
  isTimingId,
  isIdleId,
  isSfxType,
  isInsertFrame,
  type Category,
  type ComboMotionConfig,
  type EntranceId,
  type IdleId,
  type InsertFrame,
} from '../types/combo';
import {
  SUBTITLE_PRESETS,
  INSERT_PRESETS,
  SFX_META,
  type CraftPreset,
  type InsertCount,
  type InsertLayout,
} from '../data/craftPresets';
import { InsertStage, type VideoAspect } from './InsertStage';
import { SubtitleStage, type SubtitleStyleMode } from './SubtitleStage';
import type { ExportFormat } from '../utils/recipeExport';

const COLOR_SWATCHES = [
  { bg: '#fde047', text: '#0b192c', name: 'Viral Yellow' },
  { bg: '#8dc9f6', text: '#0b2858', name: 'Ice Blue' },
  { bg: '#a3e635', text: '#0b192c', name: 'Electric Lime' },
  { bg: '#ffffff', text: '#0b2858', name: 'Clean White' },
] as const;

interface MotionComboBuilderProps {
  palette: SkyPalette;
  externalPreset?: { config: ComboMotionConfig; seq: number } | null;
}

export const MotionComboBuilder: React.FC<MotionComboBuilderProps> = ({
  palette,
  externalPreset,
}) => {
  const [combo, setCombo] = useState<ComboMotionConfig>(SUBTITLE_PRESETS[0].combo);
  const [activePresetId, setActivePresetId] = useState<string | null>(SUBTITLE_PRESETS[0].id);
  const [subtitleStyle, setSubtitleStyle] = useState<SubtitleStyleMode>(
    SUBTITLE_PRESETS[0].subtitleStyle ?? 'popHighlight'
  );
  const [aspect, setAspect] = useState<VideoAspect>('16:9');
  const [showSafeZone, setShowSafeZone] = useState(true);

  // Subtitle 3-Line Continuous Loop (100% English defaults)
  const [subLines, setSubLines] = useState<[string, string, string]>([
    'Stop scrolling. Watch this.',
    'Crisp kinetic captions.',
    'Built for Shorts & Reels.',
  ]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [autoLoopSub, setAutoLoopSub] = useState(true);

  // Subtitle Font & RGB Color
  const [selectedFontId, setSelectedFontId] = useState('inter');
  const [customGoogleFont, setCustomGoogleFont] = useState('');
  const [subBgHex, setSubBgHex] = useState(SUBTITLE_PRESETS[0].defaultAccentHex ?? '#fde047');
  const [subTextHex, setSubTextHex] = useState(SUBTITLE_PRESETS[0].defaultTextHex ?? '#0b192c');

  // Multi-Image Insert State (1..4 photos)
  const [imageCount, setImageCount] = useState<InsertCount>(3);
  const [insertLayout, setInsertLayout] = useState<InsertLayout>('podium');
  const [staggerMs, setStaggerMs] = useState<number>(130);
  const [insertFrame, setInsertFrame] = useState<InsertFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [playKey, setPlayKey] = useState(0);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('prompt');
  const [copiedExport, setCopiedExport] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (!externalPreset) return;
    setCombo(externalPreset.config);
    setActivePresetId(null);
    setPlayKey((k) => k + 1);
    playSfx(externalPreset.config.sfx);
  }, [externalPreset]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('cat');
      const entRaw = params.get('ent');
      const tim = params.get('tim');
      const idlRaw = params.get('idle');
      const sx = params.get('sfx');

      if (cat || entRaw !== null || tim || idlRaw !== null || sx) {
        setCombo((prev) => ({
          category: isCategory(cat) ? cat : prev.category,
          entrances: entRaw !== null ? entRaw.split(',').filter(isEntranceId) : prev.entrances,
          timing: isTimingId(tim) ? tim : prev.timing,
          idles: idlRaw !== null ? idlRaw.split(',').filter(isIdleId) : prev.idles,
          sfx: isSfxType(sx) ? sx : prev.sfx,
        }));
        setActivePresetId(null);
      }
      const cnt = Number(params.get('cnt'));
      if (cnt === 1 || cnt === 2 || cnt === 3 || cnt === 4) setImageCount(cnt);
      const bg = params.get('bg');
      if (bg && /^#[0-9a-fA-F]{6}$/.test(bg)) setSubBgHex(bg);
      const tc = params.get('tc');
      if (tc && /^#[0-9a-fA-F]{6}$/.test(tc)) setSubTextHex(tc);
      const fn = params.get('font');
      if (fn) setSelectedFontId(fn);
      const fr = params.get('frame');
      if (isInsertFrame(fr)) setInsertFrame(fr);
    } catch {
      // Ignore in sandboxed iframe
    }
  }, []);

  useEffect(() => {
    const found = GOOGLE_FONTS.find((f) => f.id === selectedFontId);
    if (found) loadGoogleFont(found.googleFamily);
  }, [selectedFontId]);

  useEffect(() => {
    if (combo.category !== 'subtitle' || !autoLoopSub) return;
    const interval = setInterval(() => {
      setActiveLineIdx((prev) => (prev + 1) % 3);
      setPlayKey((k) => k + 1);
    }, 2400);
    return () => clearInterval(interval);
  }, [combo.category, autoLoopSub]);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const triggerPlay = (overrideSfx?: SfxType) => {
    setPlayKey((k) => k + 1);
    playSfx(overrideSfx ?? combo.sfx);
  };

  const applyCraftPreset = (preset: CraftPreset) => {
    setActivePresetId(preset.id);
    setCombo(preset.combo);
    if (preset.subtitleStyle) setSubtitleStyle(preset.subtitleStyle);
    if (preset.defaultAccentHex) setSubBgHex(preset.defaultAccentHex);
    if (preset.defaultTextHex) setSubTextHex(preset.defaultTextHex);
    if (preset.imageCount) setImageCount(preset.imageCount);
    if (preset.insertLayout) setInsertLayout(preset.insertLayout);
    if (preset.insertFrame) setInsertFrame(preset.insertFrame);
    if (preset.staggerMs !== undefined) setStaggerMs(preset.staggerMs);
    setPlayKey((k) => k + 1);
    playSfx(preset.combo.sfx);
  };

  const switchCategory = (next: Category) => {
    if (next === 'subtitle') {
      applyCraftPreset(SUBTITLE_PRESETS[0]);
    } else {
      const target = INSERT_PRESETS.find((p) => p.imageCount === imageCount) ?? INSERT_PRESETS[0];
      applyCraftPreset(target);
    }
  };

  const toggleEntrance = (id: EntranceId) => {
    setActivePresetId(null);
    setCombo((prev) => {
      const exists = prev.entrances.includes(id);
      let next = exists ? prev.entrances.filter((e) => e !== id) : [...prev.entrances, id];
      if (!exists) {
        if (id === 'slideUp') next = next.filter((e) => e !== 'slideDown');
        if (id === 'slideDown') next = next.filter((e) => e !== 'slideUp');
        if (id === 'scaleUp') next = next.filter((e) => e !== 'scaleDown');
        if (id === 'scaleDown') next = next.filter((e) => e !== 'scaleUp');
      }
      return { ...prev, entrances: next };
    });
    triggerPlay();
  };

  const toggleIdle = (id: IdleId) => {
    setActivePresetId(null);
    setCombo((prev) => {
      const exists = prev.idles.includes(id);
      const next = exists ? prev.idles.filter((i) => i !== id) : [...prev.idles, id];
      return { ...prev, idles: next };
    });
    triggerPlay();
  };

  const resetAll = () => {
    setActivePresetId(null);
    setCombo((prev) => ({ ...EMPTY_COMBO, category: prev.category }));
    setPlayKey((k) => k + 1);
  };

  const handleApplyCustomFont = () => {
    if (!customGoogleFont.trim()) return;
    loadGoogleFont(`${customGoogleFont.trim()}:wght@400;700`);
    setSelectedFontId(`custom:${customGoogleFont.trim()}`);
    triggerPlay();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomImageUrl(URL.createObjectURL(file));
    triggerPlay();
  };

  const activeFontCss = selectedFontId.startsWith('custom:')
    ? `"${selectedFontId.replace('custom:', '')}", "Inter", sans-serif`
    : (GOOGLE_FONTS.find((f) => f.id === selectedFontId)?.cssFamily ?? '"Inter", sans-serif');

  const quickStyles = useMemo(
    () => (combo.category === 'subtitle' ? SUBTITLE_PRESETS.slice(0, 6) : INSERT_PRESETS.slice(0, 6)),
    [combo.category]
  );

  const timingObj = TIMING_CURVES.find((t) => t.id === combo.timing) ?? TIMING_CURVES[0];
  const sfxObj = SFX_META.find((s) => s.id === combo.sfx) ?? SFX_META[0];

  const exportOutputs = useMemo((): Record<ExportFormat, string> => {
    const entrancesText =
      combo.entrances
        .map((id) => ENTRANCE_EFFECTS.find((e) => e.id === id)?.nameEn ?? id)
        .join(' + ') || 'Instant';
    const idlesText =
      combo.idles
        .map((id) => IDLE_EFFECTS.find((i) => i.id === id)?.nameEn ?? id)
        .join(' + ') || 'Static Hold';

    const styleDetail =
      combo.category === 'subtitle'
        ? `Font: ${selectedFontId.replace('custom:', '')}, Highlight: ${subBgHex} (${hexToRgbString(subBgHex)}), Text: ${subTextHex}, Style: ${subtitleStyle}`
        : `Photos: ${imageCount} cards, Layout: ${insertLayout}, Frame: ${insertFrame}, Stagger: ${staggerMs}ms`;

    const prompt = [
      `Style a ${aspect} ${combo.category === 'subtitle' ? 'kinetic subtitle' : 'multi-image insert'} (${showSafeZone ? 'with safe zone' : 'full frame'}).`,
      `1. Look: ${styleDetail}.`,
      `2. Motion: ${entrancesText} using ${timingObj.nameEn} curve -> ${idlesText}.`,
      `3. Audio: ${combo.sfx !== 'none' ? `${sfxObj.labelEn} SFX` : 'Silent'}.`,
    ].join('\n');

    const skill = [
      '---',
      `name: kleangkao-${combo.category}-style`,
      `description: ${aspect} ${combo.category} style (${entrancesText} + ${timingObj.nameEn})`,
      '---',
      '',
      `# ${combo.category === 'subtitle' ? 'Subtitle Style Spec' : 'Multi-Image Insert Spec'}`,
      `- **Aspect**: \`${aspect}\` (Safe Zone: ${showSafeZone ? 'ON' : 'OFF'})`,
      `- **Styling**: ${styleDetail}`,
      `- **Entrance**: ${entrancesText}`,
      `- **Timing**: ${timingObj.nameEn}`,
      `- **Ambient Loop**: ${idlesText}`,
      `- **SFX**: ${sfxObj.labelEn}`,
    ].join('\n');

    const code = [
      `// ${aspect} ${combo.category} — Framer Motion Spec`,
      `<motion.div`,
      `  style={{ ${combo.category === 'subtitle' ? `background: '${subBgHex}', color: '${subTextHex}', fontFamily: '${selectedFontId}'` : `display: 'grid', gap: '12px'`} }}`,
      `  initial={{ opacity: ${combo.entrances.includes('fadeIn') ? 0 : 1}, y: ${combo.entrances.includes('slideUp') ? 40 : 0}, scale: ${combo.entrances.includes('scaleUp') ? 0.8 : 1} }}`,
      `  animate={{ opacity: 1, y: 0, scale: 1 }}`,
      `  transition={${combo.timing === 'spring' ? '{ type: "spring", stiffness: 320, damping: 16 }' : '{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }'}}`,
      `/>`,
    ].join('\n');

    return { prompt, skill, code };
  }, [
    combo,
    aspect,
    showSafeZone,
    selectedFontId,
    subBgHex,
    subTextHex,
    subtitleStyle,
    imageCount,
    insertLayout,
    insertFrame,
    staggerMs,
    timingObj,
    sfxObj,
  ]);

  const handleCopyExport = () => {
    navigator.clipboard.writeText(exportOutputs[exportFormat]).catch(() => {});
    setCopiedExport(true);
    setTimeout(() => setCopiedExport(false), 1600);
  };

  const handleCopyShareLink = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('cat', combo.category);
      url.searchParams.set('ent', combo.entrances.join(','));
      url.searchParams.set('tim', combo.timing);
      url.searchParams.set('idle', combo.idles.join(','));
      url.searchParams.set('sfx', combo.sfx);
      url.searchParams.set('bg', subBgHex);
      url.searchParams.set('tc', subTextHex);
      url.searchParams.set('font', selectedFontId);
      url.searchParams.set('cnt', String(imageCount));
      url.searchParams.set('frame', insertFrame);
      navigator.clipboard.writeText(url.toString()).catch(() => {});
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-[1220px] px-4 sm:px-6 pt-5 pb-16">
      <div className={`rounded-[26px] p-4 sm:p-6 space-y-5 ${panelClass}`}>
        {/* Top Bar: Subject Switch + Quick Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-current/10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] text-white px-3 py-1.5 font-mono text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-[#8dc9f6]" />
              Style &amp; Frame Studio
            </span>
            <span className="text-xs opacity-70 hidden sm:inline">
              Customize fonts, RGB colors, safe zones &amp; multi-image layouts
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl p-0.5 bg-black/10 text-xs font-bold">
              <button
                type="button"
                onClick={() => switchCategory('subtitle')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 cursor-pointer transition ${
                  combo.category === 'subtitle'
                    ? 'bg-[#0b2858] text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Type className="h-3.5 w-3.5" />
                Subtitle
              </button>
              <button
                type="button"
                onClick={() => switchCategory('insert')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 cursor-pointer transition ${
                  combo.category === 'insert'
                    ? 'bg-[#0b2858] text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Multi-Image
              </button>
            </div>

            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold opacity-65 hover:opacity-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* 2-COLUMN CONCEPT B LAYOUT: Left Controls (5 cols) | Right Big Stage + 3-Format Export (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT COLUMN: Clean 1 -> 2 -> 3 Styling Controls */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {/* 1. Quick Starting Look */}
            <div
              className={`rounded-2xl p-3.5 border space-y-2.5 ${
                isLight ? 'bg-white/75 border-[#0b2858]/15' : 'bg-[#071734]/80 border-[#8dc9f6]/25'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#8dc9f6] text-[#0b2858] font-mono text-[11px] font-bold">
                  1
                </span>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Starting Look
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {quickStyles.map((preset) => {
                  const active = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyCraftPreset(preset)}
                      className={`rounded-xl px-2.5 py-2 text-left border transition cursor-pointer ${
                        active
                          ? isLight
                            ? 'bg-[#0b2858] text-white border-transparent'
                            : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                          : isLight
                            ? 'bg-white hover:bg-white/90 border-[#0b2858]/10'
                            : 'bg-white/8 hover:bg-white/14 border-white/10'
                      }`}
                    >
                      <div className="text-[11px] font-bold truncate">{preset.sourceTag}</div>
                      <div className="text-[10px] opacity-70 truncate">{preset.agentTerms[0] ?? preset.id}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Typography & Color OR Multi-Image Layout */}
            <div
              className={`rounded-2xl p-3.5 border space-y-3 ${
                isLight ? 'bg-white/75 border-[#0b2858]/15' : 'bg-[#071734]/80 border-[#8dc9f6]/25'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#8dc9f6] text-[#0b2858] font-mono text-[11px] font-bold">
                  2
                </span>
                <span className="text-xs font-bold uppercase tracking-wider">
                  {combo.category === 'subtitle' ? 'Text, Font & Colors' : 'Photo Count & Layout'}
                </span>
              </div>

              {combo.category === 'subtitle' ? (
                <div className="space-y-3">
                  {/* 3-line subtitle editor */}
                  <div className="space-y-1.5">
                    {subLines.map((line, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] opacity-55 w-4">#{i + 1}</span>
                        <input
                          type="text"
                          value={line}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSubLines((prev) => {
                              const next: [string, string, string] = [...prev];
                              next[i] = val;
                              return next;
                            });
                          }}
                          className={`flex-1 rounded-lg px-2.5 py-1 text-xs border outline-none ${
                            activeLineIdx === i ? 'border-[#8dc9f6]' : 'border-current/15'
                          } ${isLight ? 'bg-white text-[#0b2858]' : 'bg-white/10 text-white'}`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Color swatches + hex pickers */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {COLOR_SWATCHES.map((sw) => (
                        <button
                          key={sw.name}
                          type="button"
                          onClick={() => {
                            setSubBgHex(sw.bg);
                            setSubTextHex(sw.text);
                            triggerPlay();
                          }}
                          title={sw.name}
                          className={`h-6 w-6 rounded-full border-2 cursor-pointer transition hover:scale-110 ${
                            subBgHex === sw.bg ? 'border-[#0b2858] ring-2 ring-[#8dc9f6]' : 'border-white/40'
                          }`}
                          style={{ backgroundColor: sw.bg }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px]">
                      <input
                        type="color"
                        value={subBgHex}
                        onChange={(e) => setSubBgHex(e.target.value)}
                        aria-label="Highlight color"
                        className="h-6 w-6 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <span>{subBgHex}</span>
                    </div>
                  </div>

                  {/* Google Font Picker */}
                  <div className="flex items-center gap-1.5">
                    <select
                      value={selectedFontId.startsWith('custom:') ? 'custom' : selectedFontId}
                      onChange={(e) => {
                        if (e.target.value !== 'custom') {
                          setSelectedFontId(e.target.value);
                          triggerPlay();
                        }
                      }}
                      className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs border outline-none cursor-pointer ${
                        isLight ? 'bg-white border-[#0b2858]/15 text-[#0b2858]' : 'bg-[#0b2858] border-white/15 text-white'
                      }`}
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
                      placeholder="Any Google Font..."
                      className={`w-32 rounded-lg px-2 py-1.5 text-xs border outline-none ${
                        isLight ? 'bg-white border-[#0b2858]/15 text-[#0b2858]' : 'bg-white/10 border-white/15 text-white'
                      }`}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Photo count 1..4 */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold opacity-75">Photos</span>
                    <div className="flex items-center gap-1">
                      {([1, 2, 3, 4] as const).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => {
                            setImageCount(cnt);
                            triggerPlay();
                          }}
                          className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
                            imageCount === cnt
                              ? 'bg-[#8dc9f6] text-[#0b2858]'
                              : isLight
                                ? 'bg-black/8 hover:bg-black/15'
                                : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          {cnt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Frame Style */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold opacity-75">Frame</span>
                    <div className="flex items-center gap-1">
                      {(['glass', 'polaroid', 'floating'] as const).map((fr) => (
                        <button
                          key={fr}
                          type="button"
                          onClick={() => {
                            setInsertFrame(fr);
                            triggerPlay();
                          }}
                          className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize cursor-pointer ${
                            insertFrame === fr
                              ? 'bg-[#0b2858] text-white'
                              : isLight
                                ? 'bg-black/8 hover:bg-black/15'
                                : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          {fr}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Upload Custom Photo */}
                  <div className="flex items-center gap-2">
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
                      className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold border cursor-pointer ${
                        isLight
                          ? 'bg-white border-[#0b2858]/15 hover:bg-white/90'
                          : 'bg-white/10 border-white/15 hover:bg-white/20'
                      }`}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {customImageUrl ? 'Replace Uploaded Photo' : 'Upload Your Photo'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Motion Feel + SFX */}
            <div
              className={`rounded-2xl p-3.5 border space-y-2.5 ${
                isLight ? 'bg-white/75 border-[#0b2858]/15' : 'bg-[#071734]/80 border-[#8dc9f6]/25'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#8dc9f6] text-[#0b2858] font-mono text-[11px] font-bold">
                  3
                </span>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Motion Feel &amp; Sound
                </span>
              </div>

              <div className="flex flex-wrap gap-1">
                {ENTRANCE_EFFECTS.slice(0, 6).map((e) => {
                  const active = combo.entrances.includes(e.id);
                  return (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => toggleEntrance(e.id)}
                      className={`rounded-lg px-2 py-1 text-[11px] font-semibold cursor-pointer transition ${
                        active
                          ? 'bg-[#0b2858] text-white'
                          : isLight
                            ? 'bg-black/8 hover:bg-black/15'
                            : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      {e.nameEn}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-current/10">
                <div className="flex flex-wrap gap-1">
                  {IDLE_EFFECTS.map((idle) => {
                    const active = combo.idles.includes(idle.id);
                    return (
                      <button
                        key={idle.id}
                        type="button"
                        onClick={() => toggleIdle(idle.id)}
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                          active
                            ? 'bg-[#8dc9f6] text-[#0b2858]'
                            : isLight
                              ? 'bg-black/6 hover:bg-black/12'
                              : 'bg-white/8 hover:bg-white/16'
                        }`}
                      >
                        {idle.nameEn}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1">
                  <Volume2 className="h-3 w-3 opacity-60" />
                  {SFX_META.slice(0, 4).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setCombo((prev) => ({ ...prev, sfx: s.id }));
                        triggerPlay(s.id);
                      }}
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                        combo.sfx === s.id
                          ? 'bg-[#8dc9f6] text-[#0b2858]'
                          : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      {s.labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Big 60fps Stage + Safe Zone + 3-Format AI Export */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {/* Aspect Ratio + Safe Zone Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl p-0.5 bg-black/15 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setAspect('16:9')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 cursor-pointer ${
                    aspect === '16:9' ? 'bg-[#0b2858] text-white' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  16:9 Landscape
                </button>
                <button
                  type="button"
                  onClick={() => setAspect('9:16')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 cursor-pointer ${
                    aspect === '9:16' ? 'bg-[#0b2858] text-white' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  9:16 Vertical
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowSafeZone((s) => !s)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                  showSafeZone
                    ? 'bg-[#0b2858] text-white border-transparent'
                    : isLight
                      ? 'bg-white/70 border-[#0b2858]/14 opacity-75'
                      : 'bg-white/10 border-white/15 opacity-75'
                }`}
              >
                <Scan className="h-3.5 w-3.5" />
                Safe Zone {showSafeZone ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Live Stage Container */}
            <div className="flex items-center justify-center rounded-[22px] bg-[#040e22]/65 border border-white/12 p-4 min-h-[330px] flex-1">
              <div
                onClick={() => {
                  if (combo.category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                  triggerPlay();
                }}
                className={`relative bg-[#071734] text-white border border-white/20 flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none shadow-2xl transition-all duration-300 ${
                  aspect === '9:16'
                    ? 'w-[216px] h-[384px] rounded-[26px] px-3 pt-12 pb-24'
                    : 'w-full min-h-[280px] aspect-video rounded-[18px] p-6'
                }`}
              >
                <div
                  className="square-dot-matrix pointer-events-none absolute inset-0"
                  style={{ '--dot-color': 'rgba(176, 209, 242, 1)', opacity: 0.08 } as React.CSSProperties}
                />

                {showSafeZone && aspect === '9:16' && (
                  <div className="pointer-events-none absolute inset-0 z-20">
                    <div className="absolute inset-x-0 top-0 h-[14%] bg-rose-500/12 border-b border-dashed border-rose-300/45 flex items-end justify-center pb-0.5">
                      <span className="font-mono text-[8px] text-rose-200/80">TOP 14%</span>
                    </div>
                    <div className="absolute top-[42%] right-0 bottom-[28%] w-[15%] bg-rose-500/12 border-l border-dashed border-rose-300/45" />
                    <div className="absolute inset-x-0 bottom-0 h-[28%] bg-rose-500/14 border-t border-dashed border-rose-300/45 flex items-start justify-center pt-1">
                      <span className="font-mono text-[8px] text-rose-200/85">BOTTOM 30% UI</span>
                    </div>
                  </div>
                )}

                {showSafeZone && aspect === '16:9' && (
                  <div className="pointer-events-none absolute inset-[5%] z-20 border border-dashed border-[#8dc9f6]/35 rounded-lg" />
                )}

                <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2">
                  {combo.category === 'subtitle' ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAutoLoopSub((v) => !v);
                      }}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold border cursor-pointer ${
                        autoLoopSub
                          ? 'bg-white/15 border-white/25 text-white'
                          : 'bg-black/30 border-white/10 text-white/55'
                      }`}
                    >
                      <Repeat className="h-3 w-3" />
                      Line {activeLineIdx + 1}/3
                    </button>
                  ) : (
                    <span className="font-mono text-[9px] text-white/75 uppercase bg-black/35 px-2 py-1 rounded-full">
                      {imageCount} Photos · {aspect}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (combo.category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                      triggerPlay();
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-3 py-1 text-[11px] font-bold shadow cursor-pointer"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Replay
                  </button>
                </div>

                {combo.category === 'subtitle' ? (
                  <SubtitleStage
                    playKey={playKey}
                    text={subLines[activeLineIdx] || 'Crisp kinetic captions.'}
                    styleMode={subtitleStyle}
                    combo={combo}
                    accentColor={subBgHex}
                    textColor={subTextHex}
                    fontFamily={activeFontCss}
                    aspect={aspect}
                  />
                ) : (
                  <InsertStage
                    playKey={playKey}
                    imageCount={imageCount}
                    layout={insertLayout}
                    staggerMs={staggerMs}
                    frame={insertFrame}
                    combo={combo}
                    customImageUrl={customImageUrl}
                    aspect={aspect}
                  />
                )}
              </div>
            </div>

            {/* Unified 3-Format AI Export + Share Bar */}
            <div
              className={`rounded-2xl p-3.5 border space-y-2.5 ${
                isLight ? 'bg-white/75 border-[#0b2858]/15' : 'bg-[#040c1b]/85 border-white/15'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'prompt', label: 'Prompt Ready', icon: Sparkles },
                      { id: 'skill', label: 'Agent SKILL.md', icon: FileText },
                      { id: 'code', label: 'Framer / Remotion', icon: Code2 },
                    ] as const
                  ).map((tab) => {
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

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                      isLight
                        ? 'bg-white border-[#0b2858]/15 hover:bg-white/90'
                        : 'bg-white/10 border-white/15 hover:bg-white/20'
                    }`}
                  >
                    {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
                    {copiedShare ? 'Link Copied' : 'Share'}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyExport}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer hover:brightness-110 shadow-sm"
                  >
                    {copiedExport ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedExport ? 'Copied!' : 'Copy Export'}
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#040c1b] border border-white/10 p-3 font-mono text-[11px] text-[#c7dcf2] whitespace-pre-wrap max-h-[135px] overflow-y-auto leading-relaxed">
                <div className="flex items-center gap-1.5 text-[10px] text-[#8dc9f6] mb-1">
                  <Terminal className="h-3 w-3" />
                  <span>{exportFormat.toUpperCase()} OUTPUT</span>
                </div>
                {exportOutputs[exportFormat]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
