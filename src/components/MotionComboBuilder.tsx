import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Play,
  Volume2,
  Copy,
  Check,
  Sparkles,
  Type,
  Image as ImageIcon,
  Layers,
  Wand2,
} from 'lucide-react';
import { playSfx, type SfxType } from '../utils/sfx';
import type { TimePhase } from '../utils/timeTheme';

type LayerTarget = 'subtitle' | 'insert';

interface EffectOption {
  id: string;
  category: 'entrance' | 'feel' | 'idle';
  nameEn: string;
  nameTh: string;
  keywords: string;
  descTh: string;
}

const EFFECTS: EffectOption[] = [
  // Entrance
  {
    id: 'popup',
    category: 'entrance',
    nameEn: 'Pop-up',
    nameTh: 'ป๊อปอัพ (โผล่ขยาย)',
    keywords: 'pop up popup scale เด้ง โผล่ ขยาย',
    descTh: 'ขยายตัวขึ้นมาจากขนาดเล็ก เหมาะกับซับไตเติ้ลหรือสติกเกอร์',
  },
  {
    id: 'slideUp',
    category: 'entrance',
    nameEn: 'Slide Up',
    nameTh: 'สไลด์ขึ้นจากล่าง',
    keywords: 'slide up bottom เลื่อนขึ้น ล่าง บน insert',
    descTh: 'เลื่อนขึ้นมาจากด้านล่างอย่างนุ่มนวล เหมาะกับการ Insert ภาพหรือการ์ด',
  },
  {
    id: 'fadeIn',
    category: 'entrance',
    nameEn: 'Fade In',
    nameTh: 'เฟดเข้า (ค่อย ๆ ชัด)',
    keywords: 'fade in opacity เฟด ค่อยๆ ชัด',
    descTh: 'ค่อย ๆ ปรากฏขึ้นจากโปร่งใส ช่วยให้ไม่ดูโผล่แข็งเกินไป',
  },
  {
    id: 'slideLeft',
    category: 'entrance',
    nameEn: 'Slide In',
    nameTh: 'สไลด์เข้าด้านข้าง',
    keywords: 'slide left side เลื่อน ข้าง whip',
    descTh: 'พุ่งเข้ามาจากด้านข้าง ใช้เปลี่ยนหัวข้อหรือแทรกข้อมูล',
  },
  // Feel
  {
    id: 'bounce',
    category: 'feel',
    nameEn: 'Spring Bounce',
    nameTh: 'เด้งดึ๋ง (Bounce)',
    keywords: 'bounce spring เด้ง ดึ๋ง น่ารัก',
    descTh: 'เลยจุดหมายนิดหน่อยแล้วเด้งกลับมา ดูมีชีวิตชีวาและน่ารัก',
  },
  {
    id: 'smooth',
    category: 'feel',
    nameEn: 'Smooth Ease-Out',
    nameTh: 'นุ่มนวล (Ease-Out)',
    keywords: 'smooth ease out นุ่ม ลื่น',
    descTh: 'เข้าเร็วแล้วค่อย ๆ ชะลอหยุดนิ่ง ดูแพงและสบายตา',
  },
  {
    id: 'snap',
    category: 'feel',
    nameEn: 'Fast Snap',
    nameTh: 'ฉับไว (Snap)',
    keywords: 'snap fast quick เร็ว ฉับไว ตัดต่อ',
    descTh: 'เข้าจุดหมายรวดเร็วทันใจ เหมาะกับคลิปสั้น/Reels/TikTok',
  },
  // Idle / Loop
  {
    id: 'none',
    category: 'idle',
    nameEn: 'Static Hold',
    nameTh: 'นิ่งหลังเข้าเสร็จ',
    keywords: 'none static นิ่ง หยุด',
    descTh: 'หยุดนิ่งหลังแอนิเมชันเข้าเสร็จ',
  },
  {
    id: 'float',
    category: 'idle',
    nameEn: 'Gentle Float',
    nameTh: 'ลอยตัวเบา ๆ (Float)',
    keywords: 'float hover ลอย ขยับ',
    descTh: 'ลอยขึ้นลงเบา ๆ ต่อเนื่อง ทำให้ภาพที่ Insert ดูไม่นิ่งแข็ง',
  },
  {
    id: 'slowScale',
    category: 'idle',
    nameEn: 'Slow Scale-up',
    nameTh: 'ค่อย ๆ ซูมเข้า (Ken Burns)',
    keywords: 'scale up zoom ช้า ซูม ขยาย ken burns',
    descTh: 'ค่อย ๆ ขยายขนาดขึ้นช้า ๆ ให้ความรู้สึกมีมิติแบบภาพยนตร์',
  },
  {
    id: 'wiggle',
    category: 'idle',
    nameEn: 'Micro Wiggle',
    nameTh: 'ขยับเอียงเล็กน้อย',
    keywords: 'wiggle tilt เอียง ขยับ นิดหน่อย',
    descTh: 'เอียงซ้ายขวาเบา ๆ เพิ่มความขี้เล่นให้ซับหรือไอคอน',
  },
];

const SFX_OPTIONS: { id: SfxType; label: string; labelTh: string }[] = [
  { id: 'none', label: 'No SFX', labelTh: 'ไม่มีเสียง' },
  { id: 'pop', label: 'Pop!', labelTh: 'เสียงป๊อป' },
  { id: 'click', label: 'Mouse Click', labelTh: 'เสียงคลิก' },
  { id: 'whoosh', label: 'Whoosh', labelTh: 'เสียงวูบ' },
  { id: 'spark', label: 'Spark Chime', labelTh: 'เสียงวิ้ง' },
];

interface ComboPreset {
  name: string;
  target: LayerTarget;
  entrance: string;
  withFade: boolean;
  feel: string;
  idle: string;
  sfx: SfxType;
}

const QUICK_COMBOS: ComboPreset[] = [
  {
    name: 'ซับไตเติ้ลป๊อปเด้ง + เฟด',
    target: 'subtitle',
    entrance: 'popup',
    withFade: true,
    feel: 'bounce',
    idle: 'none',
    sfx: 'pop',
  },
  {
    name: 'Insert ภาพสไลด์ขึ้น + เด้ง + ลอย',
    target: 'insert',
    entrance: 'slideUp',
    withFade: true,
    feel: 'bounce',
    idle: 'float',
    sfx: 'whoosh',
  },
  {
    name: 'Insert ภาพซูมช้า + เสียงคลิก',
    target: 'insert',
    entrance: 'fadeIn',
    withFade: true,
    feel: 'smooth',
    idle: 'slowScale',
    sfx: 'click',
  },
];

interface MotionComboBuilderProps {
  phase: TimePhase;
}

export const MotionComboBuilder: React.FC<MotionComboBuilderProps> = ({ phase }) => {
  const [search, setSearch] = useState('');
  const [target, setTarget] = useState<LayerTarget>('insert');
  const [entrance, setEntrance] = useState('slideUp');
  const [withFade, setWithFade] = useState(true);
  const [feel, setFeel] = useState('bounce');
  const [idle, setIdle] = useState('float');
  const [sfx, setSfx] = useState<SfxType>('whoosh');
  const [playKey, setPlayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const isNight = phase === 'night';
  const panelClass = isNight ? 'glass-panel-dark text-white' : 'glass-panel-light text-[#0b2858]';

  const filteredEffects = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return EFFECTS;
    return EFFECTS.filter(
      (e) =>
        e.nameEn.toLowerCase().includes(q) ||
        e.nameTh.toLowerCase().includes(q) ||
        e.keywords.toLowerCase().includes(q)
    );
  }, [search]);

  const triggerCombo = (overrideSfx?: SfxType) => {
    setPlayKey((k) => k + 1);
    playSfx(overrideSfx ?? sfx);
  };

  const applyQuickCombo = (c: ComboPreset) => {
    setTarget(c.target);
    setEntrance(c.entrance);
    setWithFade(c.withFade);
    setFeel(c.feel);
    setIdle(c.idle);
    setSfx(c.sfx);
    setPlayKey((k) => k + 1);
    playSfx(c.sfx);
  };

  // Build Motion initial & animate props
  const getInitial = () => {
    const base: Record<string, number> = {
      opacity: withFade || entrance === 'fadeIn' ? 0 : 1,
      scale: entrance === 'popup' ? 0.55 : 1,
      y: entrance === 'slideUp' ? 64 : 0,
      x: entrance === 'slideLeft' ? -72 : 0,
    };
    return base;
  };

  const getTransition = () => {
    if (feel === 'bounce') return { type: 'spring' as const, stiffness: 300, damping: 14 };
    if (feel === 'snap') return { duration: 0.28, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
    return { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };
  };

  const getIdleAnimation = () => {
    if (idle === 'float') {
      return { y: [0, -8, 0], transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    if (idle === 'slowScale') {
      return { scale: [1, 1.07], transition: { duration: 3.5, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as const } };
    }
    if (idle === 'wiggle') {
      return { rotate: [-1.5, 1.5, -1.5], transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const } };
    }
    return {};
  };

  const entranceObj = EFFECTS.find((e) => e.id === entrance)!;
  const feelObj = EFFECTS.find((e) => e.id === feel)!;
  const idleObj = EFFECTS.find((e) => e.id === idle)!;
  const sfxObj = SFX_OPTIONS.find((s) => s.id === sfx)!;

  const wordingPrompt = [
    target === 'subtitle' ? 'Subtitle:' : 'Insert Media:',
    entranceObj.nameEn,
    withFade && entrance !== 'fadeIn' ? '+ Fade In' : '',
    `+ ${feelObj.nameEn}`,
    idle !== 'none' ? `then ${idleObj.nameEn}` : '',
    sfx !== 'none' ? `+ ${sfxObj.label} SFX` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleCopy = () => {
    navigator.clipboard.writeText(wordingPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="combo-lab" className="mx-auto max-w-[1100px] px-5 py-16">
      {/* Section Headline */}
      <div className="mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
          <Wand2 className="h-3.5 w-3.5" />
          <span>Motion Combo Builder &amp; Dictionary</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
          ไม่รู้ชื่อท่า Motion?{' '}
          <span className="opacity-65 font-medium">ลองผสมและกดฟังผลลัพธ์เลย</span>
        </h2>
        <p className="text-sm sm:text-base opacity-75 max-w-2xl">
          ค้นหาคำสั่งที่อยากได้ ผสมเอฟเฟกต์เข้าด้วยกัน 2–3 อย่าง พร้อมเสียงประกอบ แล้วดูผลลัพธ์จริงพร้อมคำศัพท์ภาษาอังกฤษเอาไปสั่งงานต่อได้ทันที
        </p>
      </div>

      {/* Quick Combos Bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-6">
        <span className="text-xs font-semibold opacity-70 mr-1">ตัวอย่าง Combo ยอดฮิต:</span>
        {QUICK_COMBOS.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => applyQuickCombo(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              isNight
                ? 'bg-white/12 hover:bg-white/20 text-white border border-white/15'
                : 'bg-[#0b2858]/10 hover:bg-[#0b2858]/18 text-[#0b2858] border border-[#0b2858]/15'
            }`}
          >
            ✨ {c.name}
          </button>
        ))}
      </div>

      <div className={`rounded-[28px] p-5 sm:p-8 ${panelClass}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left: Search + Effect Stacker (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหาคำสั่ง เช่น เด้ง, ลอย, ซูม, slide, fade..."
                className={`w-full rounded-2xl pl-10 pr-4 py-2.5 text-sm outline-none transition border ${
                  isNight
                    ? 'bg-black/25 border-white/15 text-white placeholder:text-white/40 focus:border-[#91bee9]'
                    : 'bg-white/80 border-[#0b2858]/15 text-[#0b2858] placeholder:text-[#0b2858]/40 focus:border-[#2668b8]'
                }`}
              />
            </div>

            {/* Category Groups */}
            {(['entrance', 'feel', 'idle'] as const).map((cat) => {
              const items = filteredEffects.filter((e) => e.category === cat);
              if (items.length === 0) return null;
              const catTitle =
                cat === 'entrance'
                  ? '1. จังหวะเปิดตัว (Entrance)'
                  : cat === 'feel'
                    ? '2. อารมณ์การเคลื่อนที่ (Feel / Curve)'
                    : '3. ขยับต่อเนื่องหลังเข้า (Idle / Loop)';
              const selectedVal = cat === 'entrance' ? entrance : cat === 'feel' ? feel : idle;

              return (
                <div key={cat} className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider opacity-70">
                    {catTitle}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {items.map((item) => {
                      const active = selectedVal === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (cat === 'entrance') setEntrance(item.id);
                            if (cat === 'feel') setFeel(item.id);
                            if (cat === 'idle') setIdle(item.id);
                            triggerCombo();
                          }}
                          className={`rounded-2xl p-3 text-left transition cursor-pointer border ${
                            active
                              ? isNight
                                ? 'bg-[#91bee9] text-[#0b2858] border-transparent shadow-lg'
                                : 'bg-[#0b2858] text-white border-transparent shadow-lg'
                              : isNight
                                ? 'bg-white/6 hover:bg-white/12 border-white/10'
                                : 'bg-white/60 hover:bg-white border-[#0b2858]/10'
                          }`}
                        >
                          <div className="font-mono text-[11px] font-bold opacity-80">
                            {item.nameEn}
                          </div>
                          <div className="text-xs font-semibold mt-0.5">{item.nameTh}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Fade Toggle + Sound Effect Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setWithFade((f) => !f);
                  triggerCombo();
                }}
                className={`rounded-2xl px-4 py-3 text-left text-xs font-semibold border transition cursor-pointer flex items-center justify-between ${
                  withFade
                    ? isNight
                      ? 'bg-[#91bee9]/25 border-[#91bee9] text-white'
                      : 'bg-[#2668b8]/15 border-[#2668b8] text-[#0b2858]'
                    : isNight
                      ? 'bg-white/5 border-white/10 opacity-70'
                      : 'bg-white/50 border-[#0b2858]/10 opacity-70'
                }`}
              >
                <span>+ ผสม Fade In (ค่อย ๆ ชัด)</span>
                <span className="font-mono">{withFade ? 'ON' : 'OFF'}</span>
              </button>

              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 shrink-0 opacity-70" />
                <select
                  value={sfx}
                  onChange={(e) => {
                    const next = e.target.value as SfxType;
                    setSfx(next);
                    triggerCombo(next);
                  }}
                  className={`w-full rounded-2xl px-3 py-3 text-xs font-semibold border outline-none cursor-pointer ${
                    isNight
                      ? 'bg-black/30 border-white/15 text-white'
                      : 'bg-white/80 border-[#0b2858]/15 text-[#0b2858]'
                  }`}
                >
                  {SFX_OPTIONS.map((s) => (
                    <option key={s.id} value={s.id} className="bg-[#0b2858] text-white">
                      SFX: {s.label} ({s.labelTh})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right: Live Final Result Stage & Wording Output (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* Layer Target Tabs */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-full p-1 bg-black/15 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setTarget('subtitle');
                    triggerCombo();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    target === 'subtitle'
                      ? 'bg-white text-[#0b2858] shadow'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <Type className="h-3.5 w-3.5" />
                  ซับไตเติ้ล
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTarget('insert');
                    triggerCombo();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    target === 'insert'
                      ? 'bg-white text-[#0b2858] shadow'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Insert ภาพ/คลิป
                </button>
              </div>

              <button
                type="button"
                onClick={() => triggerCombo()}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-md transition active:scale-95 cursor-pointer ${
                  isNight
                    ? 'bg-[#91bee9] text-[#0b2858] hover:bg-[#a9cff2]'
                    : 'bg-[#0b2858] text-white hover:bg-[#123d77]'
                }`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Play Final Result
              </button>
            </div>

            {/* Live Stage */}
            <div
              onClick={() => triggerCombo()}
              className="relative flex-1 min-h-[260px] rounded-[24px] bg-[#071734] text-white border border-white/12 flex flex-col items-center justify-center p-6 overflow-hidden cursor-pointer select-none"
            >
              <div className="pixel-grid-overlay pointer-events-none absolute inset-0 opacity-70" />

              <motion.div
                key={playKey}
                initial={getInitial()}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={getTransition()}
                className="relative z-10"
              >
                <motion.div animate={getIdleAnimation()}>
                  {target === 'subtitle' ? (
                    <div className="rounded-2xl bg-[#91bee9] text-[#0b2858] px-6 py-3.5 text-lg sm:text-2xl font-bold tracking-tight shadow-[0_14px_34px_rgba(145,190,233,0.35)]">
                      &ldquo;ตัวอย่างซับไตเติ้ลเด้ง!&rdquo;
                    </div>
                  ) : (
                    <div className="w-56 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3 shadow-2xl">
                      <div className="h-24 rounded-xl bg-gradient-to-br from-[#91bee9] via-[#2668b8] to-[#0b2858] flex items-center justify-center">
                        <Sparkles className="h-8 w-8 text-white" />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="font-semibold">Insert Card.png</span>
                        <span className="font-mono text-[10px] text-[#91bee9]">60 FPS</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] text-white/45">
                <span>CLICK STAGE TO REPLAY</span>
                <span>SFX: {sfxObj.label.toUpperCase()}</span>
              </div>
            </div>

            {/* Output Wording / Prompt Box */}
            <div
              className={`rounded-2xl p-4 border space-y-2 ${
                isNight ? 'bg-black/30 border-white/12' : 'bg-white/80 border-[#0b2858]/12'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-70">
                  <Layers className="h-3.5 w-3.5" />
                  คำสั่ง / Wording สำหรับนำไปใช้ต่อ
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-semibold opacity-80 hover:opacity-100 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      คัดลอกแล้ว
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      คัดลอกคำสั่ง
                    </>
                  )}
                </button>
              </div>
              <code className="block text-xs sm:text-sm font-medium leading-relaxed">
                {wordingPrompt}
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
