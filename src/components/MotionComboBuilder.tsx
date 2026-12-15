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

type Category = 'subtitle' | 'insert';
type InsertFrame = 'glass' | 'polaroid' | 'floating';
type LangMode = 'th' | 'en';

interface MotionAddon {
  id: string;
  group: 'entrance' | 'feel' | 'idle';
  categories: Category[];
  nameTh: string;
  nameEn: string;
  keywords: string;
  explainTh: string;
}

const MOTION_ADDONS: MotionAddon[] = [
  // Entrance
  { id: 'popup', group: 'entrance', categories: ['subtitle', 'insert'], nameTh: 'ป๊อปอัพ', nameEn: 'Pop-up', keywords: 'pop up popup scale เด้ง โผล่ ขยาย', explainTh: 'ขยายตัวขึ้นมาจากขนาดเล็ก' },
  { id: 'popin', group: 'entrance', categories: ['subtitle'], nameTh: 'ป๊อปอิน', nameEn: 'Pop-in', keywords: 'pop in zoom เข้า กระชับ', explainTh: 'หดจากใหญ่ลงมาพอดีกรอบ' },
  { id: 'slideUp', group: 'entrance', categories: ['subtitle', 'insert'], nameTh: 'สไลด์ขึ้น', nameEn: 'Slide Up', keywords: 'slide up bottom เลื่อนขึ้น ล่าง บน', explainTh: 'เลื่อนขึ้นมาจากด้านล่าง' },
  { id: 'slideDown', group: 'entrance', categories: ['subtitle'], nameTh: 'สไลด์ลง', nameEn: 'Slide Down', keywords: 'slide down top เลื่อนลง บน ล่าง', explainTh: 'เลื่อนลงมาจากด้านบน' },
  { id: 'slideLeft', group: 'entrance', categories: ['insert'], nameTh: 'สไลด์ข้าง', nameEn: 'Slide Side', keywords: 'slide side left เลื่อนข้าง', explainTh: 'สไลด์พุ่งเข้ามาจากด้านข้าง' },
  { id: 'fadeIn', group: 'entrance', categories: ['subtitle', 'insert'], nameTh: 'เฟดเข้า', nameEn: 'Fade In', keywords: 'fade in opacity เฟด ค่อยๆ', explainTh: 'ค่อย ๆ ปรากฏจากโปร่งใส' },

  // Feel
  { id: 'bounce', group: 'feel', categories: ['subtitle', 'insert'], nameTh: 'เด้งดึ๋ง', nameEn: 'Spring Bounce', keywords: 'bounce spring เด้ง น่ารัก', explainTh: 'เลยจุดหมายเล็กน้อยแล้วเด้งกลับ' },
  { id: 'smooth', group: 'feel', categories: ['subtitle', 'insert'], nameTh: 'นุ่มนวล', nameEn: 'Smooth Ease', keywords: 'smooth ease out นุ่ม ลื่น', explainTh: 'เข้าไวแล้วค่อย ๆ ชะลอหยุดนิ่ง' },
  { id: 'snap', group: 'feel', categories: ['subtitle', 'insert'], nameTh: 'ฉับไว', nameEn: 'Fast Snap', keywords: 'snap fast quick เร็ว ตัดต่อ', explainTh: 'เข้าจุดหมายรวดเร็วทันใจ' },

  // Idle
  { id: 'none', group: 'idle', categories: ['subtitle', 'insert'], nameTh: 'นิ่งหลังเข้า', nameEn: 'Static Hold', keywords: 'none static นิ่ง', explainTh: 'หยุดนิ่งหลังแอนิเมชันเข้าเสร็จ' },
  { id: 'float', group: 'idle', categories: ['subtitle', 'insert'], nameTh: 'ลอยเบา ๆ', nameEn: 'Gentle Float', keywords: 'float hover ลอย ขยับ', explainTh: 'ลอยขึ้นลงเบา ๆ ต่อเนื่อง' },
  { id: 'slowScale', group: 'idle', categories: ['insert'], nameTh: 'ซูมเข้าช้า ๆ', nameEn: 'Slow Scale-up', keywords: 'scale zoom ken burns ช้า ซูม', explainTh: 'ค่อย ๆ ซูมขยายช้า ๆ แบบภาพยนตร์' },
  { id: 'wiggle', group: 'idle', categories: ['subtitle', 'insert'], nameTh: 'ขยับเอียง', nameEn: 'Micro Wiggle', keywords: 'wiggle tilt เอียง ขยับ', explainTh: 'เอียงซ้ายขวาเบา ๆ เพิ่มลูกเล่น' },
];

const SFX_LIST: { id: SfxType; labelTh: string; labelEn: string; myInstantsQuery: string }[] = [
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
];

interface MotionComboBuilderProps {
  palette: SkyPalette;
}

export const MotionComboBuilder: React.FC<MotionComboBuilderProps> = ({ palette }) => {
  const [category, setCategory] = useState<Category>('subtitle');
  const [lang, setLang] = useState<LangMode>('th');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [search, setSearch] = useState('');

  // Subtitle 3-Line Continuous Loop State
  const [subLines, setSubLines] = useState<[string, string, string]>([
    'สวัสดีทุกคน!',
    'ลองผสมท่า Motion กัน',
    'เด้งนุ่ม ๆ แบบนี้เลย',
  ]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [autoLoopSub, setAutoLoopSub] = useState(true);

  // Subtitle Font & RGB Color State
  const [selectedFontId, setSelectedFontId] = useState('noto');
  const [customGoogleFont, setCustomGoogleFont] = useState('');
  const [subBgHex, setSubBgHex] = useState('#8dc9f6');
  const [subTextHex, setSubTextHex] = useState('#0b2858');
  const [copiedColor, setCopiedColor] = useState(false);

  // Insert Media State
  const [insertFrame, setInsertFrame] = useState<InsertFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Motion Add-ons + SFX
  const [entrance, setEntrance] = useState('popup');
  const [withFade, setWithFade] = useState(true);
  const [feel, setFeel] = useState('bounce');
  const [idle, setIdle] = useState('none');
  const [sfx, setSfx] = useState<SfxType>('pop');

  const [playKey, setPlayKey] = useState(0);
  const [copiedWording, setCopiedWording] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Hydrate shared combo from URL query params
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('cat');
      if (cat === 'subtitle' || cat === 'insert') setCategory(cat);
      const ent = params.get('ent');
      if (ent) setEntrance(ent);
      const fl = params.get('feel');
      if (fl) setFeel(fl);
      const idl = params.get('idle');
      if (idl) setIdle(idl);
      const fd = params.get('fade');
      if (fd === '0' || fd === '1') setWithFade(fd === '1');
      const sx = params.get('sfx') as SfxType | null;
      if (sx && SFX_LIST.some((s) => s.id === sx)) setSfx(sx);
      const bg = params.get('bg');
      if (bg && /^#[0-9a-fA-F]{6}$/.test(bg)) setSubBgHex(bg);
      const tc = params.get('tc');
      if (tc && /^#[0-9a-fA-F]{6}$/.test(tc)) setSubTextHex(tc);
      const fn = params.get('font');
      if (fn) setSelectedFontId(fn);
    } catch {
      // Ignore in sandboxed iframe
    }
  }, []);

  // Load selected Google Font dynamically
  useEffect(() => {
    const found = GOOGLE_FONTS.find((f) => f.id === selectedFontId);
    if (found) loadGoogleFont(found.googleFamily);
  }, [selectedFontId]);

  // Continuous 3-line subtitle loop timer (shows continuity!)
  useEffect(() => {
    if (category !== 'subtitle' || !autoLoopSub) return;
    const interval = setInterval(() => {
      setActiveLineIdx((prev) => (prev + 1) % 3);
      setPlayKey((k) => k + 1);
    }, 2100);
    return () => clearInterval(interval);
  }, [category, autoLoopSub]);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const switchCategory = (next: Category) => {
    setCategory(next);
    setSearch('');
    if (next === 'subtitle') {
      setEntrance('popup');
      setFeel('bounce');
      setIdle('none');
      setSfx('pop');
    } else {
      setEntrance('slideUp');
      setFeel('bounce');
      setIdle('float');
      setSfx('whoosh');
    }
    setPlayKey((k) => k + 1);
  };

  const triggerPlay = (overrideSfx?: SfxType) => {
    setPlayKey((k) => k + 1);
    playSfx(overrideSfx ?? sfx);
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
      if (!a.categories.includes(category)) return false;
      if (!q) return true;
      return (
        a.nameTh.toLowerCase().includes(q) ||
        a.nameEn.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const getInitial = () => ({
    opacity: withFade || entrance === 'fadeIn' ? 0 : 1,
    scale: entrance === 'popup' ? 0.58 : entrance === 'popin' ? 1.24 : 1,
    y: entrance === 'slideUp' ? 52 : entrance === 'slideDown' ? -48 : 0,
    x: entrance === 'slideLeft' ? -64 : 0,
  });

  const getTransition = () => {
    if (feel === 'bounce') return { type: 'spring' as const, stiffness: 300, damping: 14 };
    if (feel === 'snap') return { duration: 0.25, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
    return { duration: 0.62, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };
  };

  const getIdleAnimation = () => {
    if (idle === 'float') {
      return { y: [0, -8, 0], transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    if (idle === 'slowScale') {
      return {
        scale: [1, 1.07],
        transition: { duration: 3.4, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as const },
      };
    }
    if (idle === 'wiggle') {
      return { rotate: [-1.5, 1.5, -1.5], transition: { duration: 2.0, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    return {};
  };

  const entObj = MOTION_ADDONS.find((a) => a.id === entrance) || MOTION_ADDONS[0];
  const feelObj = MOTION_ADDONS.find((a) => a.id === feel) || MOTION_ADDONS[6];
  const idleObj = MOTION_ADDONS.find((a) => a.id === idle) || MOTION_ADDONS[9];
  const sfxObj = SFX_LIST.find((s) => s.id === sfx) || SFX_LIST[0];

  const summaryWording = [
    category === 'subtitle' ? '[ซับไตเติ้ล]' : '[Insert ภาพ]',
    entObj.nameEn,
    withFade && entrance !== 'fadeIn' ? '+ Fade In' : '',
    `+ ${feelObj.nameEn}`,
    idle !== 'none' ? `→ ${idleObj.nameEn}` : '',
    sfx !== 'none' ? `+ ${sfxObj.labelEn} SFX` : '',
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
      cat: category,
      ent: entrance,
      feel,
      idle,
      fade: withFade ? '1' : '0',
      sfx,
      bg: subBgHex,
      tc: subTextHex,
      font: selectedFontId,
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
      {/* Header + Clean Category & Language Switch */}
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
          {/* Category Tabs */}
          <div
            className={`inline-flex rounded-2xl p-1 border ${
              isLight ? 'bg-white/75 border-[#0b2858]/14' : 'bg-white/10 border-white/18'
            }`}
          >
            <button
              type="button"
              onClick={() => switchCategory('subtitle')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                category === 'subtitle'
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
                category === 'insert'
                  ? 'bg-[#0b2858] text-white shadow'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <ImageIcon className="h-4 w-4" />
              Insert ภาพ
            </button>
          </div>

          {/* Clean TH / EN Toggle */}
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

      {/* Main Compact Studio Panel */}
      <div className={`rounded-[28px] p-5 sm:p-8 ${panelClass}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Compact Controls + Expandable Advanced Drawer (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            {/* Motion Add-ons (Clean single-language pills!) */}
            {(['entrance', 'feel', 'idle'] as const).map((group) => {
              const items = filteredAddons.filter((a) => a.group === group);
              if (items.length === 0) return null;
              const label =
                group === 'entrance'
                  ? lang === 'th' ? '1. จังหวะเปิดตัว' : '1. Entrance'
                  : group === 'feel'
                    ? lang === 'th' ? '2. อารมณ์การขยับ' : '2. Motion Feel'
                    : lang === 'th' ? '3. ขยับต่อเนื่อง' : '3. After Entrance';
              const selected = group === 'entrance' ? entrance : group === 'feel' ? feel : idle;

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
                            if (group === 'entrance') setEntrance(item.id);
                            if (group === 'feel') setFeel(item.id);
                            if (group === 'idle') setIdle(item.id);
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

            {/* Fade Toggle + Sound Effects + MyInstants Link */}
            <div className="space-y-2.5 pt-3 border-t border-current/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold opacity-70 inline-flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5" />
                  {lang === 'th' ? '4. เสียงประกอบ (SFX)' : '4. Sound Effect'}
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
                      setSfx(s.id);
                      triggerPlay(s.id);
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                      sfx === s.id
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
                    setWithFade((f) => !f);
                    triggerPlay();
                  }}
                  className={`ml-auto rounded-xl px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    withFade
                      ? 'bg-[#0b2858] text-white border-transparent'
                      : isLight
                        ? 'bg-white/60 border-[#0b2858]/12 opacity-70'
                        : 'bg-white/8 border-white/12 opacity-70'
                  }`}
                >
                  + เฟดเข้า {withFade ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Expandable Advanced Button */}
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
                  ปรับละเอียด (Advanced: สี RGB, ฟอนต์ Google, ค้นหา, แก้ประโยค)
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
                      {/* Search filter */}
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

                      {category === 'subtitle' ? (
                        <>
                          {/* 3 Continuous Subtitle Lines */}
                          <div className="space-y-2">
                            <div className="text-xs font-bold opacity-75">
                              แก้ข้อความ 3 จังหวะ (วนต่อเนื่องให้เห็นจังหวะจริง)
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {subLines.map((line, i) => (
                                <input
                                  key={i}
                                  type="text"
                                  value={line}
                                  onChange={(e) => {
                                    const next: [string, string, string] = [...subLines] as [string, string, string];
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

                          {/* Google Fonts Picker */}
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
                                placeholder="หรือพิมพ์ชื่อ Google Font อื่น เช่น Sarabun, Pridi..."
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

                          {/* Custom RGB / HEX Color Picker + Copy */}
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
                        /* Insert Advanced: Frame & Image Upload */
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-1.5">
                            {(['glass', 'polaroid', 'floating'] as InsertFrame[]).map((fr) => (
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

          {/* RIGHT: Live Preview Stage + Remotion-style Deconstruct + Share (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* Live Stage */}
            <div
              onClick={() => {
                if (category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                triggerPlay();
              }}
              className="relative flex-1 min-h-[280px] rounded-[24px] bg-[#071734] text-white border border-white/15 flex flex-col items-center justify-center p-6 overflow-hidden cursor-pointer select-none"
            >
              <div
                className="square-dot-matrix pointer-events-none absolute inset-0"
                style={{ '--dot-color': 'rgba(176, 209, 242, 1)', opacity: 0.09 } as React.CSSProperties}
              />

              {/* Top Stage Controls */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                {category === 'subtitle' ? (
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
                    if (category === 'subtitle') setActiveLineIdx((i) => (i + 1) % 3);
                    triggerPlay();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-4 py-1.5 text-xs font-bold shadow cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Play + เสียง
                </button>
              </div>

              {/* Animated Element */}
              <motion.div
                key={playKey}
                initial={getInitial()}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={getTransition()}
                className="relative z-10 max-w-full"
              >
                <motion.div animate={getIdleAnimation()}>
                  {category === 'subtitle' ? (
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

              {/* Progress dots for 3-line subtitle continuity */}
              {category === 'subtitle' && (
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

            {/* Remotion / Hyperframe-style Deconstruct (แกะสูตรว่าซีนนี้ใช้อะไรบ้าง) */}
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
