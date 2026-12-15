import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Repeat,
  Layers,
  RotateCcw,
  Monitor,
  Smartphone,
  Scan,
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

const COLOR_SWATCHES = [
  { bg: '#8dc9f6', text: '#0b2858', name: 'Ice Blue' },
  { bg: '#fde067', text: '#1c1917', name: 'Warm Gold' },
  { bg: '#ffffff', text: '#0b192c', name: 'Clean White' },
  { bg: '#0f172a', text: '#ffffff', name: 'Dark Pill' },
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
  const [aspect, setAspect] = useState<VideoAspect>('16:9');
  const [showSafeZone, setShowSafeZone] = useState(true);
  const [lang, setLang] = useState<LangMode>('th');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [search, setSearch] = useState('');

  // Subtitle 3-Line Continuous Loop
  const [subLines, setSubLines] = useState<[string, string, string]>([
    'สวัสดีทุกคน!',
    'เลือกสูตรสำเร็จพร้อมใช้ได้เลย',
    'หรือปรับผสมเพิ่มเองได้อิสระ',
  ]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [autoLoopSub, setAutoLoopSub] = useState(true);

  // Subtitle Font & RGB Color
  const [selectedFontId, setSelectedFontId] = useState('noto');
  const [customGoogleFont, setCustomGoogleFont] = useState('');
  const [subBgHex, setSubBgHex] = useState('#8dc9f6');
  const [subTextHex, setSubTextHex] = useState('#0b2858');
  const [copiedColor, setCopiedColor] = useState(false);

  // Multi-Image Insert State (1, 2, 3, or 4 images!)
  const [imageCount, setImageCount] = useState<InsertCount>(3);
  const [insertLayout, setInsertLayout] = useState<InsertLayout>('cascade');
  const [staggerMs, setStaggerMs] = useState<number>(120);
  const [insertFrame, setInsertFrame] = useState<InsertFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [playKey, setPlayKey] = useState(0);
  const [copiedWording, setCopiedWording] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Apply preset clicked from Hero 3D Wheel or Docs
  useEffect(() => {
    if (!externalPreset) return;
    setCombo(externalPreset.config);
    setActivePresetId(null);
    setPlayKey((k) => k + 1);
    playSfx(externalPreset.config.sfx);
  }, [externalPreset]);

  // Safe URL hydration for shared combos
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
    }, 2200);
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
    if (preset.imageCount) setImageCount(preset.imageCount);
    if (preset.insertLayout) setInsertLayout(preset.insertLayout);
    if (preset.insertFrame) setInsertFrame(preset.insertFrame);
    if (preset.staggerMs !== undefined) setStaggerMs(preset.staggerMs);
    setPlayKey((k) => k + 1);
    playSfx(preset.combo.sfx);
  };

  const handleSelectImageCount = (cnt: InsertCount) => {
    setImageCount(cnt);
    const firstForCount = INSERT_PRESETS.find((p) => p.imageCount === cnt);
    if (firstForCount) {
      applyCraftPreset(firstForCount);
    } else {
      triggerPlay();
    }
  };

  const switchCategory = (next: Category) => {
    setSearch('');
    if (next === 'subtitle') {
      applyCraftPreset(SUBTITLE_PRESETS[0]);
    } else {
      const firstForCount = INSERT_PRESETS.find((p) => p.imageCount === imageCount) ?? INSERT_PRESETS[0];
      applyCraftPreset(firstForCount);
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
  const visibleEntrances = useMemo(
    () =>
      !q
        ? ENTRANCE_EFFECTS
        : ENTRANCE_EFFECTS.filter(
            (e) =>
              e.nameTh.toLowerCase().includes(q) ||
              e.nameEn.toLowerCase().includes(q) ||
              e.keywords.toLowerCase().includes(q)
          ),
    [q]
  );

  const visibleIdles = useMemo(
    () =>
      !q
        ? IDLE_EFFECTS
        : IDLE_EFFECTS.filter(
            (i) =>
              i.nameTh.toLowerCase().includes(q) ||
              i.nameEn.toLowerCase().includes(q) ||
              i.keywords.toLowerCase().includes(q)
          ),
    [q]
  );

  const getSubInitial = () => {
    const ent = combo.entrances;
    if (ent.length === 0) {
      return { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)' };
    }
    return {
      opacity: ent.includes('fadeIn') ? 0 : 1,
      scale: ent.includes('scaleUp') ? 0.56 : ent.includes('scaleDown') ? 1.28 : 1,
      y: ent.includes('slideUp') ? 54 : ent.includes('slideDown') ? -54 : 0,
      x: ent.includes('slideLeft') ? -72 : 0,
      rotate: ent.includes('rotateIn') ? -10 : 0,
      filter: ent.includes('blurIn') ? 'blur(10px)' : 'blur(0px)',
    };
  };

  const getSubTransition = () => {
    if (combo.entrances.length === 0) return { duration: 0 };
    if (combo.timing === 'spring') return { type: 'spring' as const, stiffness: 300, damping: 14 };
    if (combo.timing === 'snap') return { duration: 0.24, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
    if (combo.timing === 'smooth') return { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };
    return { duration: 0.5, ease: 'linear' as const };
  };

  const getSubIdle = () => {
    const idl = combo.idles;
    if (idl.length === 0) return {};
    const anim: Record<string, unknown> = {};
    if (idl.includes('float')) anim.y = [0, -9, 0];
    if (idl.includes('slowZoom')) anim.scale = [1, 1.08, 1];
    else if (idl.includes('pulse')) anim.scale = [1, 1.045, 1];
    if (idl.includes('tilt')) anim.rotate = [-2, 2, -2];
    return {
      ...anim,
      transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const },
    };
  };

  const timingObj = TIMING_CURVES.find((t) => t.id === combo.timing) ?? TIMING_CURVES[0];
  const sfxObj = SFX_META.find((s) => s.id === combo.sfx) ?? SFX_META[0];

  const visiblePresets =
    combo.category === 'subtitle'
      ? SUBTITLE_PRESETS
      : INSERT_PRESETS.filter((p) => p.imageCount === imageCount);

  const activeEntranceLabels = combo.entrances.map((id) => {
    const f = ENTRANCE_EFFECTS.find((e) => e.id === id)!;
    return lang === 'th' ? f.nameTh : f.nameEn;
  });

  const activeIdleLabels = combo.idles.map((id) => {
    const f = IDLE_EFFECTS.find((i) => i.id === id)!;
    return lang === 'th' ? f.nameTh : f.nameEn;
  });

  const summaryWording = [
    combo.category === 'subtitle'
      ? '[Subtitle]'
      : `[Insert ${imageCount} ภาพ · ${insertLayout}${staggerMs > 0 ? ` · Stagger ${staggerMs}ms` : ''}]`,
    combo.entrances.length > 0
      ? combo.entrances.map((id) => ENTRANCE_EFFECTS.find((e) => e.id === id)!.nameEn).join(' + ')
      : 'Static',
    combo.entrances.length > 0 ? `(${timingObj.nameEn})` : '',
    combo.idles.length > 0
      ? `→ ${combo.idles.map((id) => IDLE_EFFECTS.find((i) => i.id === id)!.nameEn).join(' + ')}`
      : '',
    combo.sfx !== 'none' ? `+ ${sfxObj.labelEn} SFX` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleCopyWording = () => {
    navigator.clipboard.writeText(summaryWording).catch(() => {});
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

  return (
    <motion.section
      id="combo-lab"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1140px] px-5 py-14"
    >
      {/* Header + Category / Language / Reset */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
            <Wand2 className="h-3.5 w-3.5" />
            <span>Craft Presets &amp; Motion Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.045em] leading-[1.04]">
            สูตรสำเร็จพร้อมใช้ หรือผสมเอง
          </h2>
          <p className="text-sm opacity-80">
            คัดสูตรที่ลงตัวจาก Remotion, HyperFrames และงานตัดต่อจริง (รองรับ Insert 1–4 ภาพ) เลือกใช้ทันทีหรือปรับต่อได้
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex rounded-2xl p-1 border ${
              isLight ? 'bg-white/75 border-[#0b2858]/14' : 'bg-white/10 border-white/18'
            }`}
          >
            <button
              type="button"
              onClick={() => switchCategory('subtitle')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                combo.category === 'subtitle'
                  ? 'bg-[#0b2858] text-white shadow'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <Type className="h-4 w-4" />
              ซับไตเติ้ล
            </button>
            <button
              type="button"
              onClick={() => switchCategory('insert')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                combo.category === 'insert'
                  ? 'bg-[#0b2858] text-white shadow'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <ImageIcon className="h-4 w-4" />
              Insert ภาพ (1–4)
            </button>
          </div>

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

          <button
            type="button"
            onClick={resetAll}
            title="ล้างเอฟเฟกต์ทั้งหมด (เริ่มจาก 0)"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border cursor-pointer ${
              isLight
                ? 'bg-white/75 hover:bg-white border-[#0b2858]/14'
                : 'bg-white/10 hover:bg-white/18 border-white/18'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            ล้างทั้งหมด
          </button>
        </div>
      </div>

      {/* Main Studio Panel */}
      <div className={`rounded-[28px] p-5 sm:p-8 space-y-7 ${panelClass}`}>
        {/* TOP BAND: Curated Craft Presets Library (+ 1/2/3/4 Image Count Picker for Insert) */}
        <div className="space-y-3 pb-6 border-b border-current/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-80">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {combo.category === 'subtitle'
                  ? 'สูตรสำเร็จซับไตเติ้ล (คลิกเพื่อดูและแกะสูตร)'
                  : 'สูตรสำเร็จ Insert ภาพ (เลือกจำนวนภาพ 1–4 ใบ)'}
              </span>
            </div>

            {combo.category === 'insert' && (
              <div className="inline-flex items-center gap-1 rounded-xl p-1 bg-black/10 border border-current/10">
                {([1, 2, 3, 4] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => handleSelectImageCount(cnt)}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer ${
                      imageCount === cnt
                        ? isLight
                          ? 'bg-[#0b2858] text-white shadow'
                          : 'bg-[#8dc9f6] text-[#0b2858] shadow'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    {cnt} ภาพ
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {visiblePresets.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyCraftPreset(preset)}
                  className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                    active
                      ? isLight
                        ? 'bg-[#0b2858] text-white border-transparent shadow-lg'
                        : 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow-lg'
                      : isLight
                        ? 'bg-white/75 hover:bg-white border-[#0b2858]/12'
                        : 'bg-white/8 hover:bg-white/14 border-white/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold opacity-70">
                      {preset.sourceTag}
                    </span>
                    {preset.staggerMs ? (
                      <span className="font-mono text-[10px] opacity-65">
                        +{preset.staggerMs}ms
                      </span>
                    ) : null}
                  </div>
                  <div className="text-sm font-bold mt-1">{preset.nameTh}</div>
                  <div className="text-[11px] opacity-75 mt-0.5 leading-snug">
                    {preset.useCaseTh}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* BOTTOM BAND: Fine-tune Multi-Select Chips + Live Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Multi-select Controls (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            {/* 1. Entrance Multi-Select */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold opacity-80">
                  {lang === 'th' ? '1. การเปิดตัว (เลือกผสมหรือเอาออกได้อิสระ)' : '1. Entrance (Multi-select)'}
                </span>
                <span className="font-mono text-[11px] opacity-60">
                  เลือกอยู่ {combo.entrances.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {visibleEntrances.map((item) => {
                  const active = combo.entrances.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleEntrance(item.id)}
                      title={item.descTh}
                      className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                        active
                          ? isLight
                            ? 'bg-[#0b2858] text-white border-transparent shadow'
                            : 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                          : isLight
                            ? 'bg-white/70 hover:bg-white border-[#0b2858]/12'
                            : 'bg-white/8 hover:bg-white/15 border-white/12'
                      }`}
                    >
                      {active ? '✓ ' : ''}
                      {lang === 'th' ? item.nameTh : item.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Timing Curve */}
            <div className="space-y-2">
              <div className="text-xs font-bold opacity-80">
                {lang === 'th' ? '2. น้ำหนักจังหวะ' : '2. Timing Feel'}
              </div>
              <div className="flex flex-wrap gap-2">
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
                      title={item.descTh}
                      className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                        active
                          ? isLight
                            ? 'bg-[#0b2858] text-white border-transparent shadow'
                            : 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                          : isLight
                            ? 'bg-white/70 hover:bg-white border-[#0b2858]/12'
                            : 'bg-white/8 hover:bg-white/15 border-white/12'
                      }`}
                    >
                      {lang === 'th' ? item.nameTh : item.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Idle Multi-Select */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold opacity-80">
                  {lang === 'th' ? '3. ขยับต่อเนื่องหลังเข้า (เว้นว่างได้)' : '3. Continuous Loop (Optional)'}
                </span>
                <span className="font-mono text-[11px] opacity-60">
                  เลือกอยู่ {combo.idles.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {visibleIdles.map((item) => {
                  const active = combo.idles.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleIdle(item.id)}
                      title={item.descTh}
                      className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                        active
                          ? isLight
                            ? 'bg-[#0b2858] text-white border-transparent shadow'
                            : 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                          : isLight
                            ? 'bg-white/70 hover:bg-white border-[#0b2858]/12'
                            : 'bg-white/8 hover:bg-white/15 border-white/12'
                      }`}
                    >
                      {active ? '✓ ' : ''}
                      {lang === 'th' ? item.nameTh : item.nameEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Sound Effects + MyInstants */}
            <div className="space-y-2 pt-3 border-t border-current/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold opacity-80 inline-flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5" />
                  {lang === 'th' ? '4. เสียงประกอบ' : '4. Sound Effect'}
                </span>
                <a
                  href={myInstantsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold opacity-75 hover:opacity-100 underline underline-offset-2"
                >
                  โหลดเสียงฟรี MyInstants
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                {SFX_META.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setCombo((c) => ({ ...c, sfx: s.id }));
                      triggerPlay(s.id);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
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

            {/* Expandable Advanced Drawer */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className={`w-full flex items-center justify-between rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold border transition cursor-pointer ${
                  isLight
                    ? 'bg-white/75 hover:bg-white border-[#0b2858]/15'
                    : 'bg-white/8 hover:bg-white/14 border-white/15'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 opacity-75" />
                  ปรับละเอียด (สี RGB, ฟอนต์ Google, ค้นหา, รูปตัวเอง)
                </span>
                {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              <AnimatePresence initial={false}>
                {showAdvanced && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`mt-3 rounded-2xl p-4 space-y-4 border ${
                        isLight ? 'bg-white/75 border-[#0b2858]/12' : 'bg-black/25 border-white/12'
                      }`}
                    >
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-50" />
                        <input
                          type="text"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder="ค้นหาท่า Motion เช่น เฟด, เบลอ, หมุน, ลอย, ซูม..."
                          className={`w-full rounded-xl pl-8 pr-3 py-2 text-xs outline-none border ${
                            isLight
                              ? 'bg-white border-[#0b2858]/15 text-[#0b2858]'
                              : 'bg-black/30 border-white/15 text-white'
                          }`}
                        />
                      </div>

                      {combo.category === 'subtitle' ? (
                        <>
                          <div className="space-y-2">
                            <div className="text-xs font-bold opacity-75">แก้ข้อความ 3 ประโยค</div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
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
                                  placeholder={`ประโยค ${i + 1}`}
                                  className={`rounded-xl px-3 py-2 text-xs font-medium outline-none border ${
                                    isLight
                                      ? 'bg-white border-[#0b2858]/15 text-[#0b2858]'
                                      : 'bg-black/30 border-white/15 text-white'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="text-xs font-bold opacity-75">ฟอนต์ (Google Fonts)</div>
                            <div className="flex flex-wrap gap-1.5">
                              {GOOGLE_FONTS.map((f) => (
                                <button
                                  key={f.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedFontId(f.id);
                                    triggerPlay();
                                  }}
                                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border cursor-pointer ${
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
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={customGoogleFont}
                                onChange={(e) => setCustomGoogleFont(e.target.value)}
                                placeholder="พิมพ์ชื่อ Google Font อื่น เช่น Sarabun, Pridi..."
                                className={`flex-1 rounded-xl px-3 py-1.5 text-xs outline-none border ${
                                  isLight
                                    ? 'bg-white border-[#0b2858]/15 text-[#0b2858]'
                                    : 'bg-black/30 border-white/15 text-white'
                                }`}
                              />
                              <button
                                type="button"
                                onClick={handleApplyCustomFont}
                                className="rounded-xl bg-[#0b2858] text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
                              >
                                โหลดฟอนต์
                              </button>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold opacity-75">สีซับไตเติ้ล (HEX / RGB)</span>
                              <button
                                type="button"
                                onClick={handleCopyColor}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold opacity-80 hover:opacity-100 cursor-pointer"
                              >
                                {copiedColor ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                                {copiedColor ? 'คัดลอกโค้ดสีแล้ว' : 'คัดลอก RGB / HEX'}
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              {COLOR_SWATCHES.map((sw) => (
                                <button
                                  key={sw.name}
                                  type="button"
                                  onClick={() => {
                                    setSubBgHex(sw.bg);
                                    setSubTextHex(sw.text);
                                  }}
                                  title={sw.name}
                                  className="h-6 w-6 rounded-full border border-black/20 cursor-pointer"
                                  style={{ backgroundColor: sw.bg }}
                                />
                              ))}

                              <label className="inline-flex items-center gap-1.5 text-xs font-mono">
                                <span>พื้น:</span>
                                <input
                                  type="color"
                                  value={subBgHex}
                                  onChange={(e) => setSubBgHex(e.target.value)}
                                  className="h-7 w-7 rounded cursor-pointer border-0 bg-transparent"
                                />
                                <span className="opacity-75">{hexToRgbString(subBgHex)}</span>
                              </label>

                              <label className="inline-flex items-center gap-1.5 text-xs font-mono">
                                <span>อักษร:</span>
                                <input
                                  type="color"
                                  value={subTextHex}
                                  onChange={(e) => setSubTextHex(e.target.value)}
                                  className="h-7 w-7 rounded cursor-pointer border-0 bg-transparent"
                                />
                              </label>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-1.5">
                              {(['glass', 'polaroid', 'floating'] as const).map((fr) => (
                                <button
                                  key={fr}
                                  type="button"
                                  onClick={() => {
                                    setInsertFrame(fr);
                                    triggerPlay();
                                  }}
                                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                                    insertFrame === fr
                                      ? 'bg-[#0b2858] text-white border-transparent'
                                      : isLight
                                        ? 'bg-white border-[#0b2858]/12'
                                        : 'bg-white/8 border-white/12'
                                  }`}
                                >
                                  {fr === 'glass' ? 'Glass Card' : fr === 'polaroid' ? 'Polaroid' : 'Clean'}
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
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] text-white px-3.5 py-2 text-xs font-semibold cursor-pointer"
                            >
                              <Upload className="h-3.5 w-3.5" />
                              อัปโหลดรูปตัวเอง
                            </button>
                          </div>

                          {imageCount > 1 && (
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="opacity-75">ระยะห่างการเด้งทีละใบ (Stagger)</span>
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Aspect-Aware Live Preview Stage (16:9 Long / 9:16 Short) + Deconstruct + Share */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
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
                  16:9 แนวนอน (Long)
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
                  9:16 แนวตั้ง (Short)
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

            {/* Aspect-Aware Preview Container */}
            <div className="flex items-center justify-center rounded-[24px] bg-[#040e22]/55 border border-white/10 p-4 min-h-[340px]">
              <div
                onClick={() => {
                  if (combo.category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                  triggerPlay();
                }}
                className={`relative bg-[#071734] text-white border border-white/20 flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none shadow-2xl transition-all duration-300 ${
                  aspect === '9:16'
                    ? 'w-[228px] h-[405px] rounded-[28px] px-3 pt-14 pb-28'
                    : 'w-full min-h-[290px] aspect-video rounded-[20px] p-6'
                }`}
              >
                <div
                  className="square-dot-matrix pointer-events-none absolute inset-0"
                  style={{ '--dot-color': 'rgba(176, 209, 242, 1)', opacity: 0.08 } as React.CSSProperties}
                />

                {/* Authentic Safe Zone Overlay Guides */}
                {showSafeZone && aspect === '9:16' && (
                  <div className="pointer-events-none absolute inset-0 z-20">
                    {/* Top 14% platform tabs zone */}
                    <div className="absolute inset-x-0 top-0 h-[14%] bg-rose-500/12 border-b border-dashed border-rose-300/45 flex items-end justify-center pb-1">
                      <span className="font-mono text-[8px] text-rose-200/80">TOP 14% UI</span>
                    </div>
                    {/* Right 14% TikTok/Reels action buttons */}
                    <div className="absolute top-[42%] right-0 bottom-[28%] w-[15%] bg-rose-500/12 border-l border-dashed border-rose-300/45 flex flex-col items-center justify-center gap-2">
                      <span className="h-3.5 w-3.5 rounded-full bg-white/20" />
                      <span className="h-3.5 w-3.5 rounded-full bg-white/20" />
                      <span className="h-3.5 w-3.5 rounded-full bg-white/20" />
                    </div>
                    {/* Bottom 30% caption & username zone */}
                    <div className="absolute inset-x-0 bottom-0 h-[28%] bg-rose-500/14 border-t border-dashed border-rose-300/45 flex items-start justify-center pt-1.5">
                      <span className="font-mono text-[8px] text-rose-200/85">BOTTOM 30% CAPTION ZONE</span>
                    </div>
                  </div>
                )}

                {showSafeZone && aspect === '16:9' && (
                  <div className="pointer-events-none absolute inset-[5%] z-20 border border-dashed border-[#8dc9f6]/35 rounded-lg">
                    <span className="absolute bottom-1.5 right-2 font-mono text-[8px] text-[#8dc9f6]/65">
                      16:9 TITLE SAFE (5%)
                    </span>
                  </div>
                )}

                {/* Top Stage Action Controls */}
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

                {/* Live Animated Content */}
                {combo.category === 'subtitle' ? (
                  <motion.div
                    key={`${playKey}-${aspect}`}
                    initial={getSubInitial()}
                    animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)' }}
                    transition={getSubTransition()}
                    className={`relative z-10 max-w-full ${aspect === '9:16' ? 'mt-auto mb-2' : ''}`}
                  >
                    <motion.div animate={getSubIdle()}>
                      <div
                        style={{
                          backgroundColor: subBgHex,
                          color: subTextHex,
                          fontFamily: activeFontCss,
                        }}
                        className={`rounded-2xl font-bold shadow-2xl text-center ${
                          aspect === '9:16'
                            ? 'px-4 py-2.5 text-sm leading-snug'
                            : 'px-6 py-3.5 text-xl sm:text-2xl'
                        }`}
                      >
                        {subLines[activeLineIdx] || 'ตัวอย่างซับไตเติ้ล'}
                      </div>
                    </motion.div>
                  </motion.div>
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

            {/* Format-Specific Video Editing Craft Tip */}
            <div
              className={`rounded-xl px-3.5 py-2.5 text-[11px] leading-relaxed border ${
                isLight
                  ? 'bg-[#0b2858]/6 border-[#0b2858]/10 text-[#0b2858]'
                  : 'bg-white/8 border-white/12 text-[#d8e9f8]'
              }`}
            >
              <strong>ทิปตัดต่อ ({aspect}):</strong>{' '}
              {aspect === '9:16'
                ? combo.category === 'subtitle'
                  ? 'วิดีโอแนวตั้งควรวางซับให้อยู่เหนือโซนล่าง 30% และเว้นขอบขวา 15% เพื่อไม่ให้โดนปุ่ม TikTok/Reels บัง'
                  : imageCount === 2
                    ? 'Insert 2 ภาพบนมือถือควรวางซ้อนบน-ล่างแทนซ้าย-ขวา ภาพจะใหญ่และอ่านง่ายกว่า'
                    : imageCount === 3
                      ? 'Insert 3 ภาพบนมือถือควรเรียงแนวตั้งไล่ทีละใบ หรือกางพัดกระชับให้ใบกลางเด่นอยู่ใน Safe Zone'
                      : imageCount === 4
                        ? 'Insert 4 ภาพบนมือถือใช้ตาราง 2×2 ทรงกระชับเหนือโซนล่าง จะไม่โดนชื่อช่องบัง'
                        : 'Insert 1 ภาพบนมือถือวางช่วงกลางค่อนบน เหลือพื้นที่ด้านล่างให้ซับไตเติ้ลหายใจ'
                : combo.category === 'subtitle'
                  ? 'วิดีโอแนวนอน 16:9 วางซับช่วงล่างได้เต็มพื้นที่ เว้นขอบปลอดภัย 5% รอบกรอบ'
                  : imageCount === 2
                    ? 'Insert 2 ภาพบน 16:9 ใช้ซ้าย-ขวาชนกันเหมาะที่สุดสำหรับเทียบ Before/After'
                    : imageCount === 3
                      ? 'Insert 3 ภาพบน 16:9 เรียงแถวแนวนอน 1→2→3 ไล่จังหวะ +120ms ดูเป็นลำดับเรื่องราว'
                      : imageCount === 4
                        ? 'Insert 4 ภาพบน 16:9 กางเป็นตาราง 2×2 หรือโปรย Polaroid กว้างเต็มเฟรมได้เต็มที่'
                        : 'Insert 1 ภาพบน 16:9 ใช้ขนาดใหญ่พร้อมลอยเบา ๆ หรือซูมช้าแบบ Ken Burns'}
            </div>

            {/* Active Multi-Layer Deconstruct Strip */}
            <div
              className={`rounded-2xl p-4 border space-y-3 ${
                isLight ? 'bg-white/85 border-[#0b2858]/12' : 'bg-black/30 border-white/14'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-70">
                  <Layers className="h-3.5 w-3.5" />
                  แกะสูตรที่ผสมอยู่
                </span>
                <span className="font-mono text-[10px] opacity-60">
                  {combo.entrances.length + combo.idles.length} เอฟเฟกต์
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 text-xs">
                {activeEntranceLabels.length > 0 ? (
                  activeEntranceLabels.map((lbl) => (
                    <span
                      key={lbl}
                      className={`rounded-lg px-2.5 py-1 font-semibold ${
                        isLight ? 'bg-[#0b2858] text-white' : 'bg-[#8dc9f6] text-[#0b2858]'
                      }`}
                    >
                      {lbl}
                    </span>
                  ))
                ) : (
                  <span className="rounded-lg px-2.5 py-1 opacity-60 border border-current/15">
                    ไม่ใส่ท่าเปิดตัว (นิ่ง)
                  </span>
                )}

                {combo.entrances.length > 0 && (
                  <span className="rounded-lg px-2.5 py-1 font-semibold border border-current/20">
                    จังหวะ: {lang === 'th' ? timingObj.nameTh : timingObj.nameEn}
                  </span>
                )}

                {activeIdleLabels.map((lbl) => (
                  <span
                    key={lbl}
                    className={`rounded-lg px-2.5 py-1 font-semibold ${
                      isLight ? 'bg-[#0b2858]/12 text-[#0b2858]' : 'bg-white/15 text-white'
                    }`}
                  >
                    → {lbl}
                  </span>
                ))}

                {combo.sfx !== 'none' && (
                  <span className="rounded-lg px-2.5 py-1 font-semibold border border-current/20">
                    เสียง: {lang === 'th' ? sfxObj.labelTh : sfxObj.labelEn}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-current/10">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShareLink}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b2858] hover:bg-[#174386] text-white px-4 py-2 text-xs font-bold shadow cursor-pointer"
                  >
                    {copiedShare ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8dc9f6]" />
                        คัดลอกลิงก์แชร์แล้ว!
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        แชร์ให้เพื่อน
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyWording}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                      isLight
                        ? 'bg-white border-[#0b2858]/15 hover:bg-[#0b2858]/5'
                        : 'bg-white/10 border-white/15 hover:bg-white/18'
                    }`}
                  >
                    {copiedWording ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        คัดลอกแล้ว
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        คัดลอกสูตร
                      </>
                    )}
                  </button>
                </div>

                <span className="font-mono text-[10px] opacity-55">
                  TODO: AI Prompt ไส้ใน (รอบถัดไป)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
