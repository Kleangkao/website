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
} from 'lucide-react';
import { playSfx, type SfxType } from '../utils/sfx';
import { GOOGLE_FONTS, loadGoogleFont, hexToRgbString } from '../utils/fontsAndColor';
import type { SkyPalette } from '../utils/timeTheme';
import {
  MOTION_ADDONS,
  isCategory,
  isEntranceId,
  isFeelId,
  isIdleId,
  isSfxType,
  isInsertFrame,
  type Category,
  type ComboMotionConfig,
  type EntranceId,
  type FeelId,
  type IdleId,
  type InsertFrame,
  type LangMode,
} from '../types/combo';

const SFX_LIST: readonly { id: SfxType; labelTh: string; labelEn: string; myInstantsQuery: string }[] = [
  { id: 'pop', labelTh: 'ป๊อป', labelEn: 'Pop', myInstantsQuery: 'pop' },
  { id: 'whoosh', labelTh: 'วูบ', labelEn: 'Whoosh', myInstantsQuery: 'whoosh' },
  { id: 'click', labelTh: 'คลิก', labelEn: 'Click', myInstantsQuery: 'mouse+click' },
  { id: 'spark', labelTh: 'วิ้ง', labelEn: 'Spark', myInstantsQuery: 'sparkle' },
  { id: 'none', labelTh: 'ปิดเสียง', labelEn: 'Mute', myInstantsQuery: '' },
];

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
  const [combo, setCombo] = useState<ComboMotionConfig>({
    category: 'subtitle',
    entrance: 'popup',
    withFade: true,
    feel: 'bounce',
    idle: 'none',
    sfx: 'pop',
  });
  const [lang, setLang] = useState<LangMode>('th');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [search, setSearch] = useState('');

  // Subtitle 3-Line Continuous Loop
  const [subLines, setSubLines] = useState<[string, string, string]>([
    'สวัสดีทุกคน!',
    'ลองผสมท่า Motion กัน',
    'เด้งนุ่ม ๆ แบบนี้เลย',
  ]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [autoLoopSub, setAutoLoopSub] = useState(true);

  // Subtitle Font & RGB Color
  const [selectedFontId, setSelectedFontId] = useState('noto');
  const [customGoogleFont, setCustomGoogleFont] = useState('');
  const [subBgHex, setSubBgHex] = useState('#8dc9f6');
  const [subTextHex, setSubTextHex] = useState('#0b2858');
  const [copiedColor, setCopiedColor] = useState(false);

  // Insert Media State
  const [insertFrame, setInsertFrame] = useState<InsertFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [playKey, setPlayKey] = useState(0);
  const [copiedWording, setCopiedWording] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Apply preset clicked from Hero 3D Wheel
  useEffect(() => {
    if (!externalPreset) return;
    setCombo(externalPreset.config);
    setPlayKey((k) => k + 1);
    playSfx(externalPreset.config.sfx);
  }, [externalPreset]);

  // Safe URL hydration with runtime type guards (no unsafe `as` casts)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      setCombo((prev) => {
        const cat = params.get('cat');
        const ent = params.get('ent');
        const fl = params.get('feel');
        const idl = params.get('idle');
        const fd = params.get('fade');
        const sx = params.get('sfx');
        return {
          category: isCategory(cat) ? cat : prev.category,
          entrance: isEntranceId(ent) ? ent : prev.entrance,
          feel: isFeelId(fl) ? fl : prev.feel,
          idle: isIdleId(idl) ? idl : prev.idle,
          withFade: fd === '0' ? false : fd === '1' ? true : prev.withFade,
          sfx: isSfxType(sx) ? sx : prev.sfx,
        };
      });
      const bg = params.get('bg');
      if (bg && /^#[0-9a-fA-F]{6}$/.test(bg)) setSubBgHex(bg);
      const tc = params.get('tc');
      if (tc && /^#[0-9a-fA-F]{6}$/.test(tc)) setSubTextHex(tc);
      const fn = params.get('font');
      if (fn) setSelectedFontId(fn);
      const fr = params.get('frame');
      if (isInsertFrame(fr)) setInsertFrame(fr);
    } catch {
      // Ignore URL parse errors in sandboxed iframes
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
    }, 2100);
    return () => clearInterval(interval);
  }, [combo.category, autoLoopSub]);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const triggerPlay = (overrideSfx?: SfxType) => {
    setPlayKey((k) => k + 1);
    playSfx(overrideSfx ?? combo.sfx);
  };

  const switchCategory = (next: Category) => {
    setSearch('');
    const nextConfig: ComboMotionConfig =
      next === 'subtitle'
        ? { category: 'subtitle', entrance: 'popup', withFade: true, feel: 'bounce', idle: 'none', sfx: 'pop' }
        : { category: 'insert', entrance: 'slideUp', withFade: true, feel: 'bounce', idle: 'float', sfx: 'whoosh' };
    setCombo(nextConfig);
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

  const filteredAddons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MOTION_ADDONS.filter((a) => {
      if (!a.categories.includes(combo.category)) return false;
      if (!q) return true;
      return (
        a.nameTh.toLowerCase().includes(q) ||
        a.nameEn.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
      );
    });
  }, [combo.category, search]);

  const getInitial = () => ({
    opacity: combo.withFade || combo.entrance === 'fadeIn' ? 0 : 1,
    scale: combo.entrance === 'popup' ? 0.58 : combo.entrance === 'popin' ? 1.24 : 1,
    y: combo.entrance === 'slideUp' ? 52 : combo.entrance === 'slideDown' ? -48 : 0,
    x: combo.entrance === 'slideLeft' ? -64 : 0,
  });

  const getTransition = () => {
    if (combo.feel === 'bounce') return { type: 'spring' as const, stiffness: 300, damping: 14 };
    if (combo.feel === 'snap') return { duration: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
    return { duration: 0.62, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };
  };

  const getIdleAnimation = () => {
    if (combo.idle === 'float') {
      return { y: [0, -8, 0], transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    if (combo.idle === 'slowScale') {
      return {
        scale: [1, 1.07],
        transition: { duration: 3.4, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as const },
      };
    }
    if (combo.idle === 'wiggle') {
      return { rotate: [-1.5, 1.5, -1.5], transition: { duration: 2.0, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    return {};
  };

  const entObj = MOTION_ADDONS.find((a) => a.id === combo.entrance) ?? MOTION_ADDONS[0];
  const feelObj = MOTION_ADDONS.find((a) => a.id === combo.feel) ?? MOTION_ADDONS[6];
  const idleObj = MOTION_ADDONS.find((a) => a.id === combo.idle) ?? MOTION_ADDONS[9];
  const sfxObj = SFX_LIST.find((s) => s.id === combo.sfx) ?? SFX_LIST[0];

  const summaryWording = [
    combo.category === 'subtitle' ? '[ซับไตเติ้ล]' : '[Insert ภาพ]',
    entObj.nameEn,
    combo.withFade && combo.entrance !== 'fadeIn' ? '+ Fade In' : '',
    `+ ${feelObj.nameEn}`,
    combo.idle !== 'none' ? `→ ${idleObj.nameEn}` : '',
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
      ent: combo.entrance,
      feel: combo.feel,
      idle: combo.idle,
      fade: combo.withFade ? '1' : '0',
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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1120px] px-5 py-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
            <Wand2 className="h-3.5 w-3.5" />
            <span>Motion Combo Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.045em] leading-[1.04]">
            เลือกหมวด แล้วผสมท่า Motion
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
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
              Insert ภาพ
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
        </div>
      </div>

      <div className={`rounded-[28px] p-5 sm:p-8 ${panelClass}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Compact Controls + Advanced Drawer */}
          <div className="lg:col-span-6 space-y-5">
            {(['entrance', 'feel', 'idle'] as const).map((group) => {
              const items = filteredAddons.filter((a) => a.group === group);
              if (items.length === 0) return null;
              const label =
                group === 'entrance'
                  ? lang === 'th' ? '1. จังหวะเปิดตัว' : '1. Entrance'
                  : group === 'feel'
                    ? lang === 'th' ? '2. อารมณ์การขยับ' : '2. Motion Feel'
                    : lang === 'th' ? '3. ขยับต่อเนื่อง' : '3. After Entrance';
              const selected =
                group === 'entrance' ? combo.entrance : group === 'feel' ? combo.feel : combo.idle;

              return (
                <div key={group} className="space-y-2">
                  <div className="text-xs font-bold opacity-70">{label}</div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => {
                      const active = selected === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (group === 'entrance' && isEntranceId(item.id)) {
                              setCombo((c) => ({ ...c, entrance: item.id as EntranceId }));
                            } else if (group === 'feel' && isFeelId(item.id)) {
                              setCombo((c) => ({ ...c, feel: item.id as FeelId }));
                            } else if (group === 'idle' && isIdleId(item.id)) {
                              setCombo((c) => ({ ...c, idle: item.id as IdleId }));
                            }
                            triggerPlay();
                          }}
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
              );
            })}

            {/* Sound Effects + Fade + MyInstants */}
            <div className="space-y-2.5 pt-3 border-t border-current/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold opacity-70 inline-flex items-center gap-1.5">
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

              <div className="flex flex-wrap items-center gap-2">
                {SFX_LIST.map((s) => (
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

                <button
                  type="button"
                  onClick={() => {
                    setCombo((c) => ({ ...c, withFade: !c.withFade }));
                    triggerPlay();
                  }}
                  className={`ml-auto rounded-xl px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    combo.withFade
                      ? 'bg-[#0b2858] text-white border-transparent'
                      : isLight
                        ? 'bg-white/60 border-[#0b2858]/12 opacity-70'
                        : 'bg-white/8 border-white/12 opacity-70'
                  }`}
                >
                  + เฟดเข้า {combo.withFade ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Expandable Advanced Drawer */}
            <div className="pt-2">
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
                  ปรับละเอียด (สี RGB, ฟอนต์ Google, ค้นหา, แก้ข้อความ)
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
                          placeholder="ค้นหาท่า Motion เช่น เด้ง, ลอย, ซูม, สไลด์..."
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
                            <div className="text-xs font-bold opacity-75">
                              แก้ข้อความ 3 ประโยค (วนต่อเนื่องบนเวที)
                            </div>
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
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Live Preview Stage + Deconstruct + Share */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div
              onClick={() => {
                if (combo.category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                triggerPlay();
              }}
              className="relative flex-1 min-h-[280px] rounded-[24px] bg-[#071734] text-white border border-white/15 flex flex-col items-center justify-center p-6 overflow-hidden cursor-pointer select-none"
            >
              <div
                className="square-dot-matrix pointer-events-none absolute inset-0"
                style={{ '--dot-color': 'rgba(176, 209, 242, 1)', opacity: 0.09 } as React.CSSProperties}
              />

              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                {combo.category === 'subtitle' ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAutoLoopSub((v) => !v);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border cursor-pointer ${
                      autoLoopSub
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-black/30 border-white/10 text-white/55'
                    }`}
                  >
                    <Repeat className="h-3 w-3" />
                    วน 3 ประโยค ({activeLineIdx + 1}/3)
                  </button>
                ) : (
                  <span className="font-mono text-[10px] text-white/55 uppercase">INSERT PREVIEW</span>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (combo.category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                    triggerPlay();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-4 py-1.5 text-xs font-bold shadow cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Play + เสียง
                </button>
              </div>

              <motion.div
                key={playKey}
                initial={getInitial()}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={getTransition()}
                className="relative z-10 max-w-full"
              >
                <motion.div animate={getIdleAnimation()}>
                  {combo.category === 'subtitle' ? (
                    <div
                      style={{
                        backgroundColor: subBgHex,
                        color: subTextHex,
                        fontFamily: activeFontCss,
                      }}
                      className="rounded-2xl px-6 py-3.5 text-xl sm:text-2xl font-bold shadow-2xl text-center"
                    >
                      {subLines[activeLineIdx] || 'ตัวอย่างซับไตเติ้ล'}
                    </div>
                  ) : (
                    <div
                      className={
                        insertFrame === 'polaroid'
                          ? 'w-56 rounded-xl bg-white text-[#0b192c] p-2.5 pb-4 shadow-2xl'
                          : insertFrame === 'floating'
                            ? 'w-56 rounded-2xl overflow-hidden shadow-2xl'
                            : 'w-56 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-3 shadow-2xl'
                      }
                    >
                      {customImageUrl ? (
                        <img
                          src={customImageUrl}
                          alt="Uploaded preview"
                          className="h-32 w-full object-cover rounded-xl"
                        />
                      ) : (
                        <div className="h-28 rounded-xl bg-gradient-to-br from-[#8dc9f6] via-[#2668b8] to-[#0b2858] flex items-center justify-center">
                          <Sparkles className="h-8 w-8 text-white" />
                        </div>
                      )}
                      {insertFrame !== 'floating' && (
                        <div className="mt-2.5 flex items-center justify-between text-xs px-0.5">
                          <span className="font-semibold truncate">
                            {customImageUrl ? 'Your Image' : 'Insert Card.png'}
                          </span>
                          <span className="font-mono text-[10px] opacity-65">60 FPS</span>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </motion.div>

              {combo.category === 'subtitle' && (
                <div className="absolute bottom-3.5 flex items-center gap-1.5">
                  {[0, 1, 2].map((idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        activeLineIdx === idx ? 'w-6 bg-[#8dc9f6]' : 'w-1.5 bg-white/25'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div
              className={`rounded-2xl p-4 border space-y-2.5 ${
                isLight ? 'bg-white/85 border-[#0b2858]/12' : 'bg-black/30 border-white/14'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-70">
                <Layers className="h-3.5 w-3.5" />
                แกะสูตรซีนนี้ (Deconstruct)
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className={`rounded-xl p-2.5 ${isLight ? 'bg-[#0b2858]/5' : 'bg-white/6'}`}>
                  <div className="text-[10px] opacity-60">เปิดตัว</div>
                  <div className="font-bold mt-0.5">{entObj.nameTh}</div>
                </div>
                <div className={`rounded-xl p-2.5 ${isLight ? 'bg-[#0b2858]/5' : 'bg-white/6'}`}>
                  <div className="text-[10px] opacity-60">จังหวะ</div>
                  <div className="font-bold mt-0.5">{feelObj.nameTh}</div>
                </div>
                <div className={`rounded-xl p-2.5 ${isLight ? 'bg-[#0b2858]/5' : 'bg-white/6'}`}>
                  <div className="text-[10px] opacity-60">ต่อเนื่อง</div>
                  <div className="font-bold mt-0.5">{idleObj.nameTh}</div>
                </div>
                <div className={`rounded-xl p-2.5 ${isLight ? 'bg-[#0b2858]/5' : 'bg-white/6'}`}>
                  <div className="text-[10px] opacity-60">เสียง SFX</div>
                  <div className="font-bold mt-0.5">{sfxObj.labelTh}</div>
                </div>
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
                  TODO: AI Prompt ไส้ใน (รอทำรอบถัดไป)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
