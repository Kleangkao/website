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
} from 'lucide-react';
import { playSfx, type SfxType } from '../utils/sfx';
import type { SkyPalette } from '../utils/timeTheme';

type Category = 'subtitle' | 'insert';
type SubFont = 'clean' | 'bold' | 'mono';
type SubColor = 'ice' | 'gold' | 'white' | 'dark';
type InsertFrame = 'glass' | 'polaroid' | 'floating';

interface MotionAddon {
  id: string;
  group: 'entrance' | 'feel' | 'idle';
  categories: Category[];
  nameEn: string;
  nameTh: string;
  keywords: string;
}

const MOTION_ADDONS: MotionAddon[] = [
  // Entrance
  { id: 'popup', group: 'entrance', categories: ['subtitle', 'insert'], nameEn: 'Pop-up', nameTh: 'ป๊อปอัพขยาย', keywords: 'pop up popup scale เด้ง โผล่' },
  { id: 'popin', group: 'entrance', categories: ['subtitle'], nameEn: 'Pop-in', nameTh: 'ป๊อปอินกระชับ', keywords: 'pop in zoom เข้า กระชับ' },
  { id: 'slideUp', group: 'entrance', categories: ['subtitle', 'insert'], nameEn: 'Slide Up', nameTh: 'สไลด์ขึ้น', keywords: 'slide up bottom เลื่อนขึ้น ล่าง บน' },
  { id: 'slideDown', group: 'entrance', categories: ['subtitle'], nameEn: 'Slide Down', nameTh: 'สไลด์ลง', keywords: 'slide down top เลื่อนลง บน ล่าง' },
  { id: 'slideLeft', group: 'entrance', categories: ['insert'], nameEn: 'Slide Side', nameTh: 'สไลด์เข้าข้าง', keywords: 'slide side left เลื่อนข้าง' },
  { id: 'fadeIn', group: 'entrance', categories: ['subtitle', 'insert'], nameEn: 'Fade In', nameTh: 'เฟดเข้า', keywords: 'fade in opacity เฟด ค่อยๆ' },

  // Feel
  { id: 'bounce', group: 'feel', categories: ['subtitle', 'insert'], nameEn: 'Spring Bounce', nameTh: 'เด้งดึ๋ง', keywords: 'bounce spring เด้ง น่ารัก' },
  { id: 'smooth', group: 'feel', categories: ['subtitle', 'insert'], nameEn: 'Smooth Ease', nameTh: 'นุ่มนวล', keywords: 'smooth ease out นุ่ม ลื่น' },
  { id: 'snap', group: 'feel', categories: ['subtitle', 'insert'], nameEn: 'Fast Snap', nameTh: 'ฉับไว', keywords: 'snap fast quick เร็ว ตัดต่อ' },

  // Idle / After-Entrance
  { id: 'none', group: 'idle', categories: ['subtitle', 'insert'], nameEn: 'Static Hold', nameTh: 'นิ่งหลังเข้า', keywords: 'none static นิ่ง' },
  { id: 'float', group: 'idle', categories: ['subtitle', 'insert'], nameEn: 'Gentle Float', nameTh: 'ลอยเบา ๆ', keywords: 'float hover ลอย ขยับ' },
  { id: 'slowScale', group: 'idle', categories: ['insert'], nameEn: 'Slow Scale-up', nameTh: 'ซูมเข้าช้า ๆ', keywords: 'scale zoom ken burns ช้า ซูม' },
  { id: 'wiggle', group: 'idle', categories: ['subtitle', 'insert'], nameEn: 'Micro Wiggle', nameTh: 'ขยับเอียงนิด ๆ', keywords: 'wiggle tilt เอียง ขยับ' },
];

const SFX_LIST: { id: SfxType; label: string; labelTh: string }[] = [
  { id: 'pop', label: 'Pop!', labelTh: 'เสียงป๊อป' },
  { id: 'whoosh', label: 'Whoosh', labelTh: 'เสียงวูบ' },
  { id: 'click', label: 'Click', labelTh: 'เสียงคลิก' },
  { id: 'spark', label: 'Spark', labelTh: 'เสียงวิ้ง' },
  { id: 'none', label: 'Mute', labelTh: 'ไม่มีเสียง' },
];

const SUB_COLORS: { id: SubColor; label: string; previewBg: string; classes: string }[] = [
  { id: 'ice', label: 'Ice Blue', previewBg: '#8dc9f6', classes: 'bg-[#8dc9f6] text-[#0b2858]' },
  { id: 'gold', label: 'Warm Gold', previewBg: '#fde067', classes: 'bg-[#fde067] text-[#1c1917]' },
  { id: 'white', label: 'Clean White', previewBg: '#ffffff', classes: 'bg-white text-[#0b192c]' },
  { id: 'dark', label: 'Dark Pill', previewBg: '#0f172a', classes: 'bg-[#0f172a]/90 text-white border border-white/20' },
];

interface MotionComboBuilderProps {
  palette: SkyPalette;
}

export const MotionComboBuilder: React.FC<MotionComboBuilderProps> = ({ palette }) => {
  const [category, setCategory] = useState<Category>('subtitle');
  const [search, setSearch] = useState('');

  // Subtitle-specific style state
  const [subText, setSubText] = useState('ตัวอย่างซับไตเติ้ลเด้ง!');
  const [subFont, setSubFont] = useState<SubFont>('clean');
  const [subColor, setSubColor] = useState<SubColor>('ice');

  // Insert-specific style state
  const [insertFrame, setInsertFrame] = useState<InsertFrame>('glass');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Shared Motion Add-ons + SFX
  const [entrance, setEntrance] = useState('popup');
  const [withFade, setWithFade] = useState(true);
  const [feel, setFeel] = useState('bounce');
  const [idle, setIdle] = useState('none');
  const [sfx, setSfx] = useState<SfxType>('pop');

  const [playKey, setPlayKey] = useState(0);
  const [copiedWording, setCopiedWording] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Hydrate shared combo from URL query params on mount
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
      const txt = params.get('txt');
      if (txt) setSubText(txt);
      const sf = params.get('font') as SubFont | null;
      if (sf && ['clean', 'bold', 'mono'].includes(sf)) setSubFont(sf);
      const sc = params.get('color') as SubColor | null;
      if (sc && ['ice', 'gold', 'white', 'dark'].includes(sc)) setSubColor(sc);
      const fr = params.get('frame') as InsertFrame | null;
      if (fr && ['glass', 'polaroid', 'floating'].includes(fr)) setInsertFrame(fr);
    } catch {
      // Ignore URL parse errors in sandboxed iframes
    }
  }, []);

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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomImageUrl(url);
    triggerPlay();
  };

  const filteredAddons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MOTION_ADDONS.filter((a) => {
      if (!a.categories.includes(category)) return false;
      if (!q) return true;
      return (
        a.nameEn.toLowerCase().includes(q) ||
        a.nameTh.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const getInitial = () => ({
    opacity: withFade || entrance === 'fadeIn' ? 0 : 1,
    scale: entrance === 'popup' ? 0.55 : entrance === 'popin' ? 1.28 : 1,
    y: entrance === 'slideUp' ? 60 : entrance === 'slideDown' ? -56 : 0,
    x: entrance === 'slideLeft' ? -68 : 0,
  });

  const getTransition = () => {
    if (feel === 'bounce') return { type: 'spring' as const, stiffness: 300, damping: 14 };
    if (feel === 'snap') return { duration: 0.26, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
    return { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };
  };

  const getIdleAnimation = () => {
    if (idle === 'float') {
      return { y: [0, -8, 0], transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    if (idle === 'slowScale') {
      return {
        scale: [1, 1.07],
        transition: { duration: 3.4, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as const },
      };
    }
    if (idle === 'wiggle') {
      return { rotate: [-1.5, 1.5, -1.5], transition: { duration: 2.1, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    return {};
  };

  const entObj = MOTION_ADDONS.find((a) => a.id === entrance) || MOTION_ADDONS[0];
  const feelObj = MOTION_ADDONS.find((a) => a.id === feel) || MOTION_ADDONS[6];
  const idleObj = MOTION_ADDONS.find((a) => a.id === idle) || MOTION_ADDONS[9];
  const sfxObj = SFX_LIST.find((s) => s.id === sfx) || SFX_LIST[0];

  const summaryWording = [
    category === 'subtitle' ? `[Subtitle · ${subFont}]` : `[Insert · ${insertFrame}]`,
    entObj.nameEn,
    withFade && entrance !== 'fadeIn' ? '+ Fade In' : '',
    `+ ${feelObj.nameEn}`,
    idle !== 'none' ? `→ ${idleObj.nameEn}` : '',
    sfx !== 'none' ? `+ ${sfxObj.label} SFX` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleCopyWording = () => {
    navigator.clipboard.writeText(summaryWording).catch(() => {});
    setCopiedWording(true);
    setTimeout(() => setCopiedWording(false), 1500);
  };

  const handleShareLink = () => {
    const params = new URLSearchParams({
      cat: category,
      ent: entrance,
      feel,
      idle,
      fade: withFade ? '1' : '0',
      sfx,
    });
    if (category === 'subtitle') {
      params.set('txt', subText);
      params.set('font', subFont);
      params.set('color', subColor);
    } else {
      params.set('frame', insertFrame);
    }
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

  const activeSubColor = SUB_COLORS.find((c) => c.id === subColor) || SUB_COLORS[0];
  const subFontClass =
    subFont === 'bold'
      ? 'font-extrabold tracking-tight uppercase'
      : subFont === 'mono'
        ? 'font-mono font-semibold'
        : 'font-bold tracking-tight';

  return (
    <motion.section
      id="combo-lab"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1120px] px-5 py-16"
    >
      {/* Header + Clear 2-Category Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
            <Wand2 className="h-3.5 w-3.5" />
            <span>Motion Combo Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.045em] leading-[1.04]">
            เลือกหมวด แล้วผสมท่า Motion
          </h2>
          <p className="text-sm sm:text-base opacity-80 max-w-xl">
            แยกหมวดซับไตเติ้ลและหมวด Insert ชัดเจน ปรับหน้าตา ผสมเอฟเฟกต์ + เสียงประกอบ แล้วกดแชร์ลิงก์ให้เพื่อนลองได้ทันที
          </p>
        </div>

        {/* Big Clear Category Tabs */}
        <div
          className={`inline-flex rounded-2xl p-1.5 border self-start md:self-auto ${
            isLight ? 'bg-white/70 border-[#0b2858]/14' : 'bg-white/10 border-white/18'
          }`}
        >
          <button
            type="button"
            onClick={() => switchCategory('subtitle')}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
              category === 'subtitle'
                ? 'bg-[#0b2858] text-white shadow-md'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            <Type className="h-4 w-4" />
            หมวดซับไตเติ้ล
          </button>
          <button
            type="button"
            onClick={() => switchCategory('insert')}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
              category === 'insert'
                ? 'bg-[#0b2858] text-white shadow-md'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            หมวด Insert ภาพ/คลิป
          </button>
        </div>
      </div>

      {/* Main Studio Panel */}
      <div className={`rounded-[28px] p-5 sm:p-8 ${panelClass}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Clean Step-by-Step Controls (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Step 1: Category-Specific Style Customization */}
            <div className="space-y-3 pb-5 border-b border-current/10">
              <div className="text-xs font-bold uppercase tracking-wider opacity-70">
                1. ปรับหน้าตา ({category === 'subtitle' ? 'ซับไตเติ้ล' : 'กรอบ Insert'})
              </div>

              {category === 'subtitle' ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={subText}
                    onChange={(e) => setSubText(e.target.value)}
                    placeholder="พิมพ์ข้อความซับไตเติ้ลของคุณ..."
                    className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium outline-none border ${
                      isLight
                        ? 'bg-white/90 border-[#0b2858]/15 text-[#0b2858]'
                        : 'bg-black/25 border-white/15 text-white'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* Font Style */}
                    <div className="flex items-center gap-1.5">
                      {(['clean', 'bold', 'mono'] as SubFont[]).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => {
                            setSubFont(f);
                            triggerPlay();
                          }}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                            subFont === f
                              ? 'bg-[#0b2858] text-white border-transparent'
                              : isLight
                                ? 'bg-white/60 border-[#0b2858]/12'
                                : 'bg-white/8 border-white/12'
                          }`}
                        >
                          {f === 'clean' ? 'Clean' : f === 'bold' ? 'Bold' : 'Mono'}
                        </button>
                      ))}
                    </div>

                    {/* Color Swatches */}
                    <div className="flex items-center gap-2">
                      {SUB_COLORS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setSubColor(c.id);
                            triggerPlay();
                          }}
                          title={c.label}
                          className={`h-7 w-7 rounded-full border-2 transition cursor-pointer ${
                            subColor === c.id ? 'scale-110 border-[#2668b8] ring-2 ring-white/60' : 'border-black/20'
                          }`}
                          style={{ backgroundColor: c.previewBg }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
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
                              ? 'bg-white/60 border-[#0b2858]/12'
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
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                      isLight
                        ? 'bg-white/80 hover:bg-white border-[#0b2858]/15'
                        : 'bg-white/10 hover:bg-white/18 border-white/15'
                    }`}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    อัปโหลดรูปมาลอง
                  </button>
                </div>
              )}
            </div>

            {/* Step 2: Search + Modular Motion Add-ons */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                  2. ผสมท่า Motion (Add-ons)
                </span>
                <div className="relative w-48 sm:w-56">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-50" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ค้นหา: เด้ง, ลอย, ซูม..."
                    className={`w-full rounded-lg pl-8 pr-3 py-1.5 text-xs outline-none border ${
                      isLight
                        ? 'bg-white/85 border-[#0b2858]/14 text-[#0b2858]'
                        : 'bg-black/25 border-white/14 text-white'
                    }`}
                  />
                </div>
              </div>

              {(['entrance', 'feel', 'idle'] as const).map((group) => {
                const items = filteredAddons.filter((a) => a.group === group);
                if (items.length === 0) return null;
                const label =
                  group === 'entrance'
                    ? 'เปิดตัว (Entrance)'
                    : group === 'feel'
                      ? 'จังหวะ (Feel)'
                      : 'ขยับต่อ (Idle)';
                const selected = group === 'entrance' ? entrance : group === 'feel' ? feel : idle;

                return (
                  <div key={group} className="space-y-1.5">
                    <div className="text-[11px] font-semibold opacity-65">{label}</div>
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
                            className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition cursor-pointer ${
                              active
                                ? isLight
                                  ? 'bg-[#0b2858] text-white border-transparent shadow'
                                  : 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                                : isLight
                                  ? 'bg-white/65 hover:bg-white border-[#0b2858]/12'
                                  : 'bg-white/8 hover:bg-white/15 border-white/12'
                            }`}
                          >
                            {item.nameTh}{' '}
                            <span className="font-mono text-[10px] opacity-65">({item.nameEn})</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Fade Toggle + SFX Pill Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-current/10">
                <button
                  type="button"
                  onClick={() => {
                    setWithFade((f) => !f);
                    triggerPlay();
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
                    withFade
                      ? 'bg-[#0b2858] text-white border-transparent'
                      : isLight
                        ? 'bg-white/60 border-[#0b2858]/12 opacity-75'
                        : 'bg-white/8 border-white/12 opacity-75'
                  }`}
                >
                  + Fade In: {withFade ? 'ON' : 'OFF'}
                </button>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <Volume2 className="h-3.5 w-3.5 opacity-65 ml-1" />
                  {SFX_LIST.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSfx(s.id);
                        triggerPlay(s.id);
                      }}
                      className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border cursor-pointer ${
                        sfx === s.id
                          ? isLight
                            ? 'bg-[#0b2858] text-white border-transparent'
                            : 'bg-[#8dc9f6] text-[#0b2858] border-transparent'
                          : isLight
                            ? 'bg-white/60 border-[#0b2858]/12'
                            : 'bg-white/8 border-white/12'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Preview Stage + Share & Copy Bar (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* Stage */}
            <div
              onClick={() => triggerPlay()}
              className="relative flex-1 min-h-[290px] rounded-[24px] bg-[#071734] text-white border border-white/15 flex flex-col items-center justify-center p-6 overflow-hidden cursor-pointer select-none"
            >
              <div
                className="square-dot-matrix pointer-events-none absolute inset-0"
                style={{ '--dot-color': 'rgba(176, 209, 242, 1)', opacity: 0.09 } as React.CSSProperties}
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerPlay();
                }}
                className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-4 py-1.5 text-xs font-bold shadow cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Play
              </button>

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
                      className={`rounded-2xl px-6 py-3.5 text-lg sm:text-2xl shadow-2xl text-center ${activeSubColor.classes} ${subFontClass}`}
                    >
                      {subText || 'ตัวอย่างซับไตเติ้ล'}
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

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] text-white/45">
                <span>CLICK STAGE TO REPLAY</span>
                <span>SFX: {sfxObj.label.toUpperCase()}</span>
              </div>
            </div>

            {/* Action Output Bar: Copy Wording + Share Combo Link */}
            <div
              className={`rounded-2xl p-4 border space-y-3 ${
                isLight ? 'bg-white/85 border-[#0b2858]/12' : 'bg-black/30 border-white/14'
              }`}
            >
              <code className="block text-xs sm:text-sm font-medium leading-relaxed">
                {summaryWording}
              </code>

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
                        แชร์ให้เพื่อน (Copy Link)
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
                        คัดลอกสเปก
                      </>
                    )}
                  </button>
                </div>

                <span className="font-mono text-[10px] opacity-55">
                  TODO: AI Prompt / Export (รอบถัดไป)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
