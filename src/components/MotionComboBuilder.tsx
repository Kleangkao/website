import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Play,
  Volume2,
  Copy,
  Check,
  Share2,
  Sparkles,
  Type,
  Image as ImageIcon,
  Upload,
  Wand2,
  SlidersHorizontal,
  ExternalLink,
  Repeat,
  Layers,
  RotateCcw,
  Monitor,
  Smartphone,
  Scan,
  Terminal,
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
  type LangMode,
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

const COLOR_SWATCHES = [
  { bg: '#fde047', text: '#0b192c', name: 'Viral Yellow' },
  { bg: '#8dc9f6', text: '#0b2858', name: 'Ice Blue' },
  { bg: '#a3e635', text: '#0b192c', name: 'Electric Lime' },
  { bg: '#ffffff', text: '#0b2858', name: 'Clean White' },
] as const;

type LeftMode = 'presets' | 'custom';

interface MotionComboBuilderProps {
  palette: SkyPalette;
  externalPreset?: { config: ComboMotionConfig; seq: number } | null;
}

export const MotionComboBuilder: React.FC<MotionComboBuilderProps> = ({
  palette,
  externalPreset,
}) => {
  const [leftMode, setLeftMode] = useState<LeftMode>('presets');
  const [combo, setCombo] = useState<ComboMotionConfig>(SUBTITLE_PRESETS[0].combo);
  const [activePresetId, setActivePresetId] = useState<string | null>(SUBTITLE_PRESETS[0].id);
  const [subtitleStyle, setSubtitleStyle] = useState<SubtitleStyleMode>(
    SUBTITLE_PRESETS[0].subtitleStyle ?? 'popHighlight'
  );
  const [aspect, setAspect] = useState<VideoAspect>('16:9');
  const [showSafeZone, setShowSafeZone] = useState(true);
  const [lang, setLang] = useState<LangMode>('th');
  const [search, setSearch] = useState('');

  // Subtitle 3-Line Continuous Loop
  const [subLines, setSubLines] = useState<[string, string, string]>([
    'หยุดเลื่อนนิ้ว ดูท่านี้ ก่อน!',
    'ซับไตเติ้ล เด้งชัด ทุกคำ',
    'ปรับใช้จริง ได้ทั้ง Long & Short',
  ]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [autoLoopSub, setAutoLoopSub] = useState(true);

  // Subtitle Font & RGB Color
  const [selectedFontId, setSelectedFontId] = useState('kanit');
  const [customGoogleFont, setCustomGoogleFont] = useState('');
  const [subBgHex, setSubBgHex] = useState(SUBTITLE_PRESETS[0].defaultAccentHex ?? '#fde047');
  const [subTextHex, setSubTextHex] = useState(SUBTITLE_PRESETS[0].defaultTextHex ?? '#0b192c');
  const [copiedColor, setCopiedColor] = useState(false);

  // Multi-Image Insert State (All or 1..4)
  const [insertFilter, setInsertFilter] = useState<'all' | InsertCount>('all');
  const [imageCount, setImageCount] = useState<InsertCount>(3);
  const [insertLayout, setInsertLayout] = useState<InsertLayout>('podium');
  const [staggerMs, setStaggerMs] = useState<number>(130);
  const [insertFrame, setInsertFrame] = useState<InsertFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [playKey, setPlayKey] = useState(0);
  const [copiedWording, setCopiedWording] = useState(false);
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
    setSearch('');
    if (next === 'subtitle') {
      applyCraftPreset(SUBTITLE_PRESETS[0]);
    } else {
      const target =
        insertFilter === 'all'
          ? INSERT_PRESETS[0]
          : (INSERT_PRESETS.find((p) => p.imageCount === insertFilter) ?? INSERT_PRESETS[0]);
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
    ? `"${selectedFontId.replace('custom:', '')}", "Noto Sans Thai", sans-serif`
    : (GOOGLE_FONTS.find((f) => f.id === selectedFontId)?.cssFamily ?? '"Noto Sans Thai", sans-serif');

  const q = search.trim().toLowerCase();

  const visiblePresets = useMemo(() => {
    const base =
      combo.category === 'subtitle'
        ? SUBTITLE_PRESETS
        : insertFilter === 'all'
          ? INSERT_PRESETS
          : INSERT_PRESETS.filter((p) => p.imageCount === insertFilter);

    if (!q) return base;
    return base.filter(
      (p) =>
        p.nameTh.toLowerCase().includes(q) ||
        p.sourceTag.toLowerCase().includes(q) ||
        p.useCaseTh.toLowerCase().includes(q) ||
        p.agentTerms.some((t) => t.toLowerCase().includes(q))
    );
  }, [combo.category, insertFilter, q]);

  const activePresetObj = useMemo(
    () => [...SUBTITLE_PRESETS, ...INSERT_PRESETS].find((p) => p.id === activePresetId) ?? null,
    [activePresetId]
  );

  const timingObj = TIMING_CURVES.find((t) => t.id === combo.timing) ?? TIMING_CURVES[0];
  const sfxObj = SFX_META.find((s) => s.id === combo.sfx) ?? SFX_META[0];

  // Exact Effect Names to tell AI Agents / Editors
  const effectTermsToTellAgent: string[] = useMemo(() => {
    if (activePresetObj) return [...activePresetObj.agentTerms];
    const terms: string[] = [];
    if (combo.category === 'subtitle') {
      terms.push(`Subtitle Style: ${subtitleStyle}`);
    } else {
      terms.push(`${imageCount}-Image ${insertLayout} (${aspect})`);
      if (staggerMs > 0 && imageCount > 1) terms.push(`Stagger ${staggerMs}ms`);
    }
    combo.entrances.forEach((id) => {
      const e = ENTRANCE_EFFECTS.find((x) => x.id === id);
      if (e) terms.push(e.nameEn);
    });
    if (combo.entrances.length > 0) terms.push(`${timingObj.nameEn} Curve`);
    combo.idles.forEach((id) => {
      const i = IDLE_EFFECTS.find((x) => x.id === id);
      if (i) terms.push(`${i.nameEn} Loop`);
    });
    if (combo.sfx !== 'none') terms.push(`${sfxObj.labelEn} SFX`);
    return terms.length > 0 ? terms : ['Static (No Animation)'];
  }, [activePresetObj, combo, subtitleStyle, imageCount, insertLayout, aspect, staggerMs, timingObj, sfxObj]);

  const copyPayload = `${combo.category === 'subtitle' ? '[Subtitle]' : `[Insert ${imageCount} Images · ${aspect}]`} ${effectTermsToTellAgent.join(' + ')}`;

  const handleCopyWording = () => {
    navigator.clipboard.writeText(copyPayload).catch(() => {});
    setCopiedWording(true);
    setTimeout(() => setCopiedWording(false), 1500);
  };

  const handleCopyColor = () => {
    const code = `BG: ${subBgHex} (${hexToRgbString(subBgHex)}) | Text: ${subTextHex} (${hexToRgbString(subTextHex)})`;
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedColor(true);
    setTimeout(() => setCopiedColor(false), 1500);
  };

  const handleShareLink = () => {
    const params = new URLSearchParams({
      cat: combo.category,
      cnt: String(imageCount),
      ent: combo.entrances.join(','),
      tim: combo.timing,
      idle: combo.idles.join(','),
      sfx: combo.sfx,
      bg: subBgHex,
      tc: subTextHex,
      font: selectedFontId,
      frame: insertFrame,
    });
    const base =
      window.location.origin && window.location.origin !== 'null'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://kleangkao.inc/';
    const shareUrl = `${base}?${params.toString()}#combo-lab`;
    try {
      window.history.replaceState(null, '', `?${params.toString()}#combo-lab`);
    } catch {
      // Ignore in file:// preview
    }
    navigator.clipboard.writeText(shareUrl).catch(() => {});
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
  };

  const myInstantsHref = sfxObj.myInstantsQuery
    ? `https://www.myinstants.com/en/search/?name=${sfxObj.myInstantsQuery}`
    : 'https://www.myinstants.com/en/categories/sound%20effects/us/';

  const totalCount = SUBTITLE_PRESETS.length + INSERT_PRESETS.length;

  return (
    <motion.section
      id="combo-lab"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1180px] px-4 sm:px-5 py-10"
    >
      {/* Compact Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
            <Wand2 className="h-3.5 w-3.5" />
            <span>Motion Playground · {totalCount} สูตรสำเร็จ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.04em] leading-tight">
            เห็นผลลัพธ์ด้านบน ปรับสูตรด้านล่างทันที
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Switch */}
          <div
            className={`inline-flex rounded-xl p-1 border ${
              isLight ? 'bg-white/75 border-[#0b2858]/14' : 'bg-white/10 border-white/18'
            }`}
          >
            <button
              type="button"
              onClick={() => switchCategory('subtitle')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                combo.category === 'subtitle'
                  ? 'bg-[#0b2858] text-white shadow'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <Type className="h-3.5 w-3.5" />
              ซับไตเติ้ล ({SUBTITLE_PRESETS.length})
            </button>
            <button
              type="button"
              onClick={() => switchCategory('insert')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                combo.category === 'insert'
                  ? 'bg-[#0b2858] text-white shadow'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Insert 1–4 ภาพ ({INSERT_PRESETS.length})
            </button>
          </div>

          {/* TH / EN Switch */}
          <div
            className={`inline-flex rounded-xl p-1 border text-xs font-bold ${
              isLight ? 'bg-white/75 border-[#0b2858]/14' : 'bg-white/10 border-white/18'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('th')}
              className={`rounded-lg px-2.5 py-1.5 cursor-pointer ${
                lang === 'th' ? 'bg-[#0b2858] text-white' : 'opacity-65 hover:opacity-100'
              }`}
            >
              ไทย
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-lg px-2.5 py-1.5 cursor-pointer ${
                lang === 'en' ? 'bg-[#0b2858] text-white' : 'opacity-65 hover:opacity-100'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* TOP RESULT STAGE / BOTTOM CONTROL DECK (CapCut / Editor Style) */}
      <div className={`rounded-[26px] p-4 sm:p-6 ${panelClass}`}>
        <div className="flex flex-col-reverse gap-6">
          {/* BOTTOM PANEL: Compact Control Deck (Presets Browser / Custom Mix) */}
          <div className="flex flex-col gap-3.5 pt-5 border-t border-current/10">
            {/* Panel Mode Tabs */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl p-1 bg-black/10 border border-current/10 max-w-md">
              <button
                type="button"
                onClick={() => setLeftMode('presets')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  leftMode === 'presets'
                    ? isLight
                      ? 'bg-[#0b2858] text-white shadow'
                      : 'bg-[#8dc9f6] text-[#0b2858] shadow'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                คลังสูตร ({combo.category === 'subtitle' ? SUBTITLE_PRESETS.length : INSERT_PRESETS.length})
              </button>
              <button
                type="button"
                onClick={() => setLeftMode('custom')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  leftMode === 'custom'
                    ? isLight
                      ? 'bg-[#0b2858] text-white shadow'
                      : 'bg-[#8dc9f6] text-[#0b2858] shadow'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                ผสมท่าเอง &amp; ปรับสี
              </button>
            </div>

            {leftMode === 'presets' ? (
              <>
                {/* Search + Image Count Filter in one compact row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-50" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="ค้นหาสูตร เช่น Hormozi, 3D, พิมพ์ดีด, Polaroid..."
                      className={`w-full rounded-xl pl-8 pr-3 py-2 text-xs outline-none border ${
                        isLight
                          ? 'bg-white/90 border-[#0b2858]/14 text-[#0b2858]'
                          : 'bg-black/25 border-white/14 text-white'
                      }`}
                    />
                  </div>

                  {combo.category === 'insert' && (
                    <div className="flex flex-wrap gap-1.5">
                      {(['all', 1, 2, 3, 4] as const).map((cnt) => (
                        <button
                          key={String(cnt)}
                          type="button"
                          onClick={() => setInsertFilter(cnt)}
                          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold border cursor-pointer ${
                            insertFilter === cnt
                              ? isLight
                                ? 'bg-[#0b2858] text-white border-transparent'
                                : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                              : isLight
                                ? 'bg-white/65 border-[#0b2858]/12'
                                : 'bg-white/8 border-white/12'
                          }`}
                        >
                          {cnt === 'all' ? 'ทั้งหมด' : `${cnt} ภาพ`}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Compact 3-Column Scrollable Preset Grid directly below Stage */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[260px] overflow-y-auto pr-1">
                  {visiblePresets.map((preset) => {
                    const active = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyCraftPreset(preset)}
                        className={`w-full rounded-xl p-3 text-left border transition cursor-pointer ${
                          active
                            ? isLight
                              ? 'bg-[#0b2858] text-white border-transparent shadow-md'
                              : 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow-md'
                            : isLight
                              ? 'bg-white/75 hover:bg-white border-[#0b2858]/12'
                              : 'bg-white/8 hover:bg-white/15 border-white/12'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold leading-snug">
                            {preset.nameTh}
                          </span>
                          <span className="font-mono text-[9px] font-bold opacity-65 shrink-0">
                            {preset.sourceTag}
                          </span>
                        </div>
                        <div className="text-[11px] opacity-75 mt-0.5 leading-snug">
                          {preset.useCaseTh}
                        </div>
                      </button>
                    );
                  })}
                  {visiblePresets.length === 0 && (
                    <div className="py-8 text-center text-xs opacity-60">
                      ไม่พบสูตรที่ค้นหา ลองพิมพ์คำอื่นหรือล้างช่องค้นหา
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* CUSTOM MIX & FINE-TUNE PANE (Compact scrollable) */
              <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold opacity-75">ผสมเอฟเฟกต์อิสระ (0 ถึงหลายท่า)</span>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1 text-[11px] font-bold opacity-75 hover:opacity-100 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    ล้างเป็น 0
                  </button>
                </div>

                {/* 1. Entrances */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold opacity-70">
                    1. การเปิดตัว ({combo.entrances.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ENTRANCE_EFFECTS.map((item) => {
                      const active = combo.entrances.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleEntrance(item.id)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                            active
                              ? isLight
                                ? 'bg-[#0b2858] text-white border-transparent'
                                : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                              : isLight
                                ? 'bg-white/70 border-[#0b2858]/12'
                                : 'bg-white/8 border-white/12'
                          }`}
                        >
                          {active ? '✓ ' : ''}
                          {lang === 'th' ? item.nameTh : item.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Timing */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold opacity-70">2. น้ำหนักจังหวะ</div>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMING_CURVES.map((item) => {
                      const active = combo.timing === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActivePresetId(null);
                            setCombo((c) => ({ ...c, timing: item.id }));
                            triggerPlay();
                          }}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                            active
                              ? isLight
                                ? 'bg-[#0b2858] text-white border-transparent'
                                : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                              : isLight
                                ? 'bg-white/70 border-[#0b2858]/12'
                                : 'bg-white/8 border-white/12'
                          }`}
                        >
                          {lang === 'th' ? item.nameTh : item.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Idles */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold opacity-70">
                    3. ขยับต่อเนื่อง ({combo.idles.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {IDLE_EFFECTS.map((item) => {
                      const active = combo.idles.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleIdle(item.id)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                            active
                              ? isLight
                                ? 'bg-[#0b2858] text-white border-transparent'
                                : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                              : isLight
                                ? 'bg-white/70 border-[#0b2858]/12'
                                : 'bg-white/8 border-white/12'
                          }`}
                        >
                          {active ? '✓ ' : ''}
                          {lang === 'th' ? item.nameTh : item.nameEn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. SFX + MyInstants */}
                <div className="space-y-1.5 pt-2 border-t border-current/10">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold opacity-70 inline-flex items-center gap-1">
                      <Volume2 className="h-3 w-3" /> 4. เสียงประกอบ
                    </span>
                    <a
                      href={myInstantsHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold underline opacity-80 hover:opacity-100"
                    >
                      MyInstants <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SFX_META.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setCombo((c) => ({ ...c, sfx: s.id }));
                          triggerPlay(s.id);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold border cursor-pointer ${
                          combo.sfx === s.id
                            ? isLight
                              ? 'bg-[#0b2858] text-white border-transparent'
                              : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                            : isLight
                              ? 'bg-white/70 border-[#0b2858]/12'
                              : 'bg-white/8 border-white/12'
                        }`}
                      >
                        {lang === 'th' ? s.labelTh : s.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Style Customization (Subtitle Fonts & RGB / Insert Frame & Upload) */}
                <div className="space-y-3 pt-2 border-t border-current/10">
                  {combo.category === 'subtitle' ? (
                    <>
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold opacity-70">แก้ข้อความ 3 ประโยค</div>
                        <div className="space-y-1.5">
                          {subLines.map((line, i) => (
                            <input
                              key={i}
                              type="text"
                              value={line}
                              onChange={(e) => {
                                const next: [string, string, string] = [
                                  subLines[0],
                                  subLines[1],
                                  subLines[2],
                                ];
                                next[i] = e.target.value;
                                setSubLines(next);
                              }}
                              className={`w-full rounded-lg px-2.5 py-1.5 text-xs outline-none border ${
                                isLight
                                  ? 'bg-white border-[#0b2858]/14 text-[#0b2858]'
                                  : 'bg-black/30 border-white/14 text-white'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold opacity-70">ฟอนต์ (Google Fonts)</div>
                        <div className="flex flex-wrap gap-1">
                          {GOOGLE_FONTS.map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => {
                                setSelectedFontId(f.id);
                                triggerPlay();
                              }}
                              className={`rounded-lg px-2 py-1 text-[11px] font-semibold border cursor-pointer ${
                                selectedFontId === f.id
                                  ? 'bg-[#0b2858] text-white border-transparent'
                                  : isLight
                                    ? 'bg-white border-[#0b2858]/12'
                                    : 'bg-white/8 border-white/12'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={customGoogleFont}
                            onChange={(e) => setCustomGoogleFont(e.target.value)}
                            placeholder="ชื่อ Google Font อื่น เช่น Sarabun..."
                            className={`flex-1 rounded-lg px-2.5 py-1 text-xs outline-none border ${
                              isLight
                                ? 'bg-white border-[#0b2858]/14 text-[#0b2858]'
                                : 'bg-black/30 border-white/14 text-white'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={handleApplyCustomFont}
                            className="rounded-lg bg-[#0b2858] text-white px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                          >
                            โหลด
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold opacity-70">สีไฮไลต์ / RGB</span>
                          <button
                            type="button"
                            onClick={handleCopyColor}
                            className="inline-flex items-center gap-1 font-semibold opacity-80 hover:opacity-100 cursor-pointer"
                          >
                            {copiedColor ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                            {copiedColor ? 'คัดลอกแล้ว' : 'คัดลอก RGB'}
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {COLOR_SWATCHES.map((sw) => (
                            <button
                              key={sw.name}
                              type="button"
                              onClick={() => {
                                setSubBgHex(sw.bg);
                                setSubTextHex(sw.text);
                              }}
                              className="h-5 w-5 rounded-full border border-black/20 cursor-pointer"
                              style={{ backgroundColor: sw.bg }}
                            />
                          ))}
                          <input
                            type="color"
                            value={subBgHex}
                            onChange={(e) => setSubBgHex(e.target.value)}
                            className="h-6 w-6 rounded cursor-pointer border-0 bg-transparent"
                          />
                          <span className="font-mono text-[10px] opacity-75">
                            {hexToRgbString(subBgHex)}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex gap-1">
                          {(['glass', 'polaroid', 'floating'] as const).map((fr) => (
                            <button
                              key={fr}
                              type="button"
                              onClick={() => {
                                setInsertFrame(fr);
                                triggerPlay();
                              }}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold border cursor-pointer ${
                                insertFrame === fr
                                  ? 'bg-[#0b2858] text-white border-transparent'
                                  : isLight
                                    ? 'bg-white border-[#0b2858]/12'
                                    : 'bg-white/8 border-white/12'
                              }`}
                            >
                              {fr === 'glass' ? 'Glass' : fr === 'polaroid' ? 'Polaroid' : 'Clean'}
                            </button>
                          ))}
                        </div>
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
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0b2858] text-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
                        >
                          <Upload className="h-3 w-3" /> รูปตัวเอง
                        </button>
                      </div>

                      {imageCount > 1 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="opacity-75">Stagger ทีละใบ</span>
                            <span className="font-mono font-semibold">{staggerMs}ms</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={260}
                            step={10}
                            value={staggerMs}
                            onChange={(e) => {
                              setStaggerMs(Number(e.target.value));
                              triggerPlay();
                            }}
                            className="w-full accent-[#0b2858] cursor-pointer"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* TOP PANEL: Full-Focus Live Result Stage + Exact Effect Names for AI Agents */}
          <div className="flex flex-col gap-3.5">
            {/* Aspect Ratio & Safe Zone Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className={`inline-flex rounded-xl p-1 border text-xs font-bold ${
                  isLight ? 'bg-white/75 border-[#0b2858]/14' : 'bg-white/10 border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setAspect('16:9');
                    triggerPlay();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    aspect === '16:9'
                      ? 'bg-[#0b2858] text-white shadow'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  16:9 แนวนอน
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAspect('9:16');
                    triggerPlay();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    aspect === '9:16'
                      ? 'bg-[#0b2858] text-white shadow'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  9:16 แนวตั้ง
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
            <div className="flex items-center justify-center rounded-[22px] bg-[#040e22]/55 border border-white/10 p-3.5 min-h-[300px]">
              <div
                onClick={() => {
                  if (combo.category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                  triggerPlay();
                }}
                className={`relative bg-[#071734] text-white border border-white/20 flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none shadow-2xl transition-all duration-300 ${
                  aspect === '9:16'
                    ? 'w-[216px] h-[384px] rounded-[26px] px-3 pt-12 pb-24'
                    : 'w-full min-h-[270px] aspect-video rounded-[18px] p-6'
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
                      {activeLineIdx + 1}/3
                    </button>
                  ) : (
                    <span className="font-mono text-[9px] text-white/75 uppercase bg-black/35 px-2 py-1 rounded-full">
                      {imageCount} ภาพ · {aspect}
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
                    Play
                  </button>
                </div>

                {combo.category === 'subtitle' ? (
                  <SubtitleStage
                    playKey={playKey}
                    text={subLines[activeLineIdx] || 'ตัวอย่าง ซับไตเติ้ล เด้งชัด'}
                    styleMode={subtitleStyle}
                    combo={combo}
                    aspect={aspect}
                    accentColor={subBgHex}
                    textColor={subTextHex}
                    fontFamily={activeFontCss}
                  />
                ) : (
                  <InsertStage
                    playKey={playKey}
                    combo={combo}
                    aspect={aspect}
                    imageCount={imageCount}
                    layout={insertLayout}
                    frame={insertFrame}
                    staggerMs={staggerMs}
                    customImageUrl={customImageUrl}
                  />
                )}
              </div>
            </div>

            {/* EXACT EFFECT NAMES FOR AI AGENTS / SELF-LEARNING */}
            <div
              className={`rounded-2xl p-4 border space-y-3 ${
                isLight ? 'bg-white/90 border-[#0b2858]/12' : 'bg-black/35 border-white/14'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-80">
                  <Terminal className="h-3.5 w-3.5" />
                  ชื่อเอฟเฟกต์ที่ซีนนี้ใช้ (นำไปบอก AI Agent / ทำเป็นสกิลต่อได้)
                </span>
                <span className="font-mono text-[10px] opacity-55">
                  <Layers className="inline h-3 w-3 mr-1" />
                  {effectTermsToTellAgent.length} ส่วนประกอบ
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {effectTermsToTellAgent.map((term) => (
                  <span
                    key={term}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      isLight
                        ? 'bg-[#0b2858] text-white'
                        : 'bg-[#8dc9f6]/20 text-[#cfe6ff] border border-[#8dc9f6]/35'
                    }`}
                  >
                    {term}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-current/10">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyWording}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] hover:bg-[#174386] text-white px-4 py-2 text-xs font-bold shadow cursor-pointer"
                  >
                    {copiedWording ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8dc9f6]" />
                        คัดลอกชื่อเอฟเฟกต์แล้ว!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        คัดลอกชื่อเอฟเฟกต์
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleShareLink}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                      isLight
                        ? 'bg-white border-[#0b2858]/15 hover:bg-[#0b2858]/5'
                        : 'bg-white/10 border-white/15 hover:bg-white/18'
                    }`}
                  >
                    {copiedShare ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        คัดลอกลิงก์แล้ว
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        แชร์ให้เพื่อน
                      </>
                    )}
                  </button>
                </div>

                <span className="font-mono text-[10px] opacity-55">
                  TODO: Format Export / Prompt ไส้ใน
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
