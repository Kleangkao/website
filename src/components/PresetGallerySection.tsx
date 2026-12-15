import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Sliders, Flame, Sparkles, ArrowRight, Search } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import type { ComboMotionConfig } from '../types/combo';
import { SUBTITLE_PRESETS, INSERT_PRESETS } from '../data/craftPresets';

type ShowcaseCategory = 'all' | 'subtitle' | 'insert' | 'transition' | 'callout' | 'camera';

interface VisualPresetCard {
  id: string;
  category: Exclude<ShowcaseCategory, 'all'>;
  badge: string;
  nameTh: string;
  descTh: string;
  anatomy: readonly string[];
  agentRecipe: string;
  studioCombo?: ComboMotionConfig;
}

const CATEGORY_TABS: readonly { id: ShowcaseCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด (18)' },
  { id: 'subtitle', label: 'ซับไตเติล (5)' },
  { id: 'insert', label: 'อินเสิร์ต 1–4 รูป (5)' },
  { id: 'transition', label: 'ทรานซิชัน (3)' },
  { id: 'callout', label: 'ตัวเลข & Callout (3)' },
  { id: 'camera', label: 'จังหวะกล้อง (2)' },
];

const VISUAL_PRESETS: readonly VisualPresetCard[] = [
  // === SUBTITLES (5) ===
  {
    id: 'vp-hormozi',
    category: 'subtitle',
    badge: 'ซับไวรัล #1',
    nameTh: 'Hormozi เด้งเปลี่ยนสีทีละคำ',
    descTh: 'คำที่กำลังพูดขยายเด้งและเปลี่ยนสีเหลืองเด่นชัด เหมาะกับคลิปสั้น TikTok/Reels',
    anatomy: ['Word-by-Word', 'Scale Pop 1.18×', 'Spring'],
    agentRecipe: 'Hormozi Viral Subtitle: Word-by-Word Active Color Highlight + Spring Scale Pop 1.18x + Heavy Black Stroke',
    studioCombo: SUBTITLE_PRESETS[0]?.combo,
  },
  {
    id: 'vp-pill-box',
    category: 'subtitle',
    badge: 'ซับกล่องวิ่ง',
    nameTh: 'Highlight Box กล่องวิ่งตามคำ',
    descTh: 'กล่องสีฟ้าเลื่อนจับคำที่พูดอัตโนมัติ อ่านง่ายแม้พื้นหลังวิดีโอรก',
    anatomy: ['Sliding Box', 'Shared Layout', 'Fast Snap'],
    agentRecipe: 'Highlight Box Subtitle: Sliding Active Pill Background + Fast Snap Timing (200ms)',
    studioCombo: SUBTITLE_PRESETS[1]?.combo,
  },
  {
    id: 'vp-marker',
    category: 'subtitle',
    badge: 'ไฮไลต์ปากกา',
    nameTh: 'Marker Sweep ปาดไฮไลต์คำสำคัญ',
    descTh: 'ปาดแถบสีไฮไลต์หลังคำคีย์เวิร์ด สไตล์เล่าเรื่องความรู้ / Vox',
    anatomy: ['Marker ScaleX', 'Origin Left', 'Expo Ease-Out'],
    agentRecipe: 'Editorial Marker Sweep Subtitle: Background Highlighter ScaleX (0→1) + Clean Sans Typography',
    studioCombo: SUBTITLE_PRESETS[5]?.combo,
  },
  {
    id: 'vp-editorial',
    category: 'subtitle',
    badge: 'มินิมอลหรู',
    nameTh: 'Editorial เส้นใต้ไหล + เปิดม่าน',
    descTh: 'ข้อความเลื่อนขึ้นจากเส้น Mask พร้อมขีดเส้นใต้ไหลออก สไตล์ Iman / Ali',
    anatomy: ['Line Mask Y', 'Stroke Underline', 'Smooth'],
    agentRecipe: 'Editorial Minimal Subtitle: Overflow-Hidden Line Mask Reveal + Animated Underline Stroke',
    studioCombo: SUBTITLE_PRESETS[6]?.combo,
  },
  {
    id: 'vp-typewriter',
    category: 'subtitle',
    badge: 'สาย Tech / AI',
    nameTh: 'Typewriter พิมพ์สด + เคอร์เซอร์',
    descTh: 'พิมพ์คำทีละตัวพร้อมขีดกะพริบ เหมาะกับคลิป AI, รีวิวโค้ด, เปิดหัวข้อ',
    anatomy: ['Char Step', 'Blink Cursor', 'Mono Font'],
    agentRecipe: 'Typewriter Subtitle: Character-by-Character Reveal + Blinking Accent Caret + Monospace',
    studioCombo: SUBTITLE_PRESETS[7]?.combo,
  },

  // === MULTI-IMAGE INSERTS 1–4 (5) ===
  {
    id: 'vp-ios-notif',
    category: 'insert',
    badge: '1 ภาพ · เด้งแจ้งเตือน',
    nameTh: 'iOS Notification เด้งลงมุมบน',
    descTh: 'การ์ดแจ้งเตือนยอดขาย/ข้อความเด้งลงจากขอบบนด้วยแรงสปริงสมจริง',
    anatomy: ['Drop Y -100%', 'Spring Physics', 'Glass Card'],
    agentRecipe: 'iOS Notification Insert: Top-Edge Spring Drop-In + Frosted Glass Banner + Subtle Pop SFX',
    studioCombo: INSERT_PRESETS[1]?.combo,
  },
  {
    id: 'vp-tilt-3d',
    category: 'insert',
    badge: '1 ภาพ · 3D โชว์แอป',
    nameTh: '3D Perspective โชว์หน้าจอแอป',
    descTh: 'บิดมุมมองภาพสกรีนช็อตเป็น 3 มิติพร้อมเงาลอย สไตล์เปิดตัวโปรดักต์',
    anatomy: ['RotateY 3D', 'Float Loop', 'Soft Shadow'],
    agentRecipe: '3D Product Screen Insert: Perspective RotateY Pan + Gentle Float Loop + Deep Drop Shadow',
    studioCombo: INSERT_PRESETS[0]?.combo,
  },
  {
    id: 'vp-vs-split',
    category: 'insert',
    badge: '2 ภาพ · เทียบซ้ายขวา',
    nameTh: 'Before / After สไลด์ชนกลางจอ',
    descTh: 'ภาพ 2 ฝั่งพุ่งเข้ามาชนกันพร้อมป้าย VS ตรงกลาง ใช้เปรียบเทียบก่อน-หลัง',
    anatomy: ['Dual Slide X', 'Center VS Badge', 'Fast Snap'],
    agentRecipe: '2-Image Before/After Split: Opposing SlideX Entrance + Center VS Pop Badge',
    studioCombo: INSERT_PRESETS[5]?.combo,
  },
  {
    id: 'vp-card-fan',
    category: 'insert',
    badge: '3 ภาพ · คลี่พัด',
    nameTh: 'Card Fan คลี่การ์ด 3 ใบเรียงพัด',
    descTh: 'ภาพ 3 ใบกางออกเป็นรูปพัดทีละใบ (Stagger) โชว์ตัวอย่างหลายชิ้นพร้อมกัน',
    anatomy: ['3 Cards', 'Fan Rotate ±12°', 'Stagger 120ms'],
    agentRecipe: '3-Image Card Fan Insert: Staggered Fan-Out (-12°, 0°, +12°) + Spring Settle',
    studioCombo: INSERT_PRESETS[8]?.combo,
  },
  {
    id: 'vp-bento-4',
    category: 'insert',
    badge: '4 ภาพ · ตาราง Bento',
    nameTh: 'Bento Grid 2×2 ป๊อปเรียง 4 ช่อง',
    descTh: 'ภาพ 4 ช่องโผล่ขยายเรียงจังหวะแบบ Apple Keynote อ่านเป็นระบบสุด ๆ',
    anatomy: ['2×2 Grid', 'Scale Pop', 'Stagger 90ms'],
    agentRecipe: '4-Image Bento 2x2 Grid: Staggered Scale Pop-In (90ms delay) + Rounded Apple-Style Tiles',
    studioCombo: INSERT_PRESETS[12]?.combo,
  },

  // === TRANSITIONS (3) ===
  {
    id: 'vp-whip-pan',
    category: 'transition',
    badge: 'เปลี่ยนฉากเร็ว',
    nameTh: 'Whip Pan สะบัดเบลอข้ามฉาก',
    descTh: 'เหวี่ยงฉากเก่าออกพร้อมโมชันเบลอแล้วดึงฉากใหม่เข้าทันที รักษาจังหวะคลิป',
    anatomy: ['Scene A→B', 'Pan X 100%', 'Motion Blur'],
    agentRecipe: 'Whip Pan Transition: Directional X Pan + 8px Horizontal Motion Blur + Whoosh SFX',
  },
  {
    id: 'vp-cross-zoom',
    category: 'transition',
    badge: 'พุ่งทะลุฉาก',
    nameTh: 'Cross Zoom พุ่งเข้าฉากใหม่',
    descTh: 'ซูมพุ่งเข้าฉาก A จนทะลุแล้วเปิดฉาก B ต่อเนื่อง สไตล์ Vlog & Reels',
    anatomy: ['A Scale 2.6×', 'B Scale 0.5→1', 'Expo Out'],
    agentRecipe: 'Cross Zoom Cut Transition: Outgoing Scale 2.6x + Incoming Scale 0.5x→1x',
  },
  {
    id: 'vp-split-curtain',
    category: 'transition',
    badge: 'เปิดม่านฉาก',
    nameTh: 'Split Curtain แยกม่านเผยฉากใหม่',
    descTh: 'ฉากเก่าแยกออกซ้าย-ขวาเปิดฉากใหม่ตรงกลาง เหมาะกับเปิดตัวผลลัพธ์',
    anatomy: ['Split Left/Right', 'Expo Ease-Out', 'Reveal'],
    agentRecipe: 'Split Curtain Transition: Dual Half-Panel Slide Out (-100% / +100%) Revealing Scene B',
  },

  // === DATA & CALLOUTS (3) ===
  {
    id: 'vp-stat-counter',
    category: 'callout',
    badge: 'โชว์ตัวเลข',
    nameTh: 'Stat Counter ตัวเลขวิ่ง 0→100K',
    descTh: 'ตัวเลขวิ่งขึ้นจริงพร้อมกราฟแท่ง ใช้โชว์ยอดขาย ยอดวิว หรือผลลัพธ์',
    anatomy: ['Count-Up Cubic', 'Tabular Nums', 'Bar Grow'],
    agentRecipe: 'Animated Stat Callout: Cubic Ease-Out Number Counter (0→100K) + Staggered Growth Bars',
  },
  {
    id: 'vp-hook-title',
    category: 'callout',
    badge: 'เปิดหัวข้อ',
    nameTh: 'Chapter Hook การ์ดเปิดตอน',
    descTh: 'เลขตอน + หัวข้อใหญ่ + เส้นคั่นวิ่งขยายจากกลางจอ ช่วยแบ่งช่วงคลิปยาว',
    anatomy: ['Line Mask', 'Divider ScaleX', 'Clean Hierarchy'],
    agentRecipe: 'Chapter Hook Title Card: Center Expanding Divider (ScaleX 0→1) + Masked Headline',
  },
  {
    id: 'vp-cta-shimmer',
    category: 'callout',
    badge: 'ปุ่มกดติดตาม',
    nameTh: 'CTA Pill ปุ่มเด้ง + แสง Shimmer',
    descTh: 'ปุ่ม Subscribe / กดลิงก์ที่มีลำแสงวิ่งพาดดึงสายตาช่วงท้ายคลิป',
    anatomy: ['CTA Pill', 'Shimmer Sweep', 'Soft Pulse'],
    agentRecipe: 'Floating CTA Pill: Diagonal Shimmer Light Sweep + Subtle Pulse Scale',
  },

  // === CAMERA MOTION (2) ===
  {
    id: 'vp-punch-in',
    category: 'camera',
    badge: 'สูตร Ali Abdaal',
    nameTh: 'Punch-In ตัดซูมเน้นคำสำคัญ',
    descTh: 'ตัดซูมเข้า 1.22x ทันทีจังหวะเน้นประเด็น ช่วยรีเซ็ตสมาธิคนดูทุก 5 วิ',
    anatomy: ['0ms Hard Cut', 'Scale 1→1.22×', 'Retention'],
    agentRecipe: 'Jump-Cut Punch-In Camera: Instant Scale 1.0x→1.22x on Key Emphasis Words',
  },
  {
    id: 'vp-crash-zoom',
    category: 'camera',
    badge: 'จังหวะพีค',
    nameTh: 'Crash Zoom พุ่งกระแทก + สั่น',
    descTh: 'ซูมกระแทกเข้าไวมากพร้อมแรงสั่นสั้นๆ ใช้ตอนหักมุมหรือเฉลยคำตอบ',
    anatomy: ['180ms Zoom 1.4×', 'Impact Shake', 'High Energy'],
    agentRecipe: 'Crash Zoom Impact: Fast 180ms Scale 1.4x + Micro Horizontal Impact Shake',
  },
];

/** Live looping mini-renderers for every Visual Preset card (full-bleed!) */
const PresetLiveStage: React.FC<{ id: string }> = ({ id }) => {
  const [tick, setTick] = useState(0);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (id === 'vp-hormozi' || id === 'vp-pill-box' || id === 'vp-typewriter') {
      const ms = id === 'vp-typewriter' ? 90 : 650;
      const timer = window.setInterval(() => setTick((t) => t + 1), ms);
      return () => window.clearInterval(timer);
    }
    if (id === 'vp-stat-counter') {
      let raf = 0;
      const start = performance.now();
      const loop = (now: number) => {
        const el = (now - start) % 2600;
        const t = Math.min(1, el / 1450);
        setCounter(Math.round((1 - Math.pow(1 - t, 3)) * 100000));
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [id]);

  // Subtitles
  if (id === 'vp-hormozi') {
    const words = ['3 วิแรก', 'ต้องหยุด', 'นิ้วคนดู!'];
    const active = tick % words.length;
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#07152e] to-[#132d5e] flex items-center justify-center gap-2 px-3">
        {words.map((w, i) => (
          <motion.span
            key={w}
            animate={{ scale: i === active ? 1.2 : 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            style={{ textShadow: '0 3px 0 #000' }}
            className={`text-lg font-black tracking-tight ${
              i === active ? 'text-[#fde047]' : 'text-white/70'
            }`}
          >
            {w}
          </motion.span>
        ))}
      </div>
    );
  }
  if (id === 'vp-pill-box') {
    const words = ['กล่องสี', 'วิ่งตาม', 'คำพูด'];
    const active = tick % words.length;
    return (
      <div className="h-full w-full bg-[#071734] flex items-center justify-center gap-1.5 px-3">
        {words.map((w, i) => (
          <span
            key={w}
            className={`relative px-2.5 py-1 rounded-lg text-base font-black transition-colors duration-150 ${
              i === active ? 'bg-[#8dc9f6] text-[#0b2858] shadow-md' : 'text-white/65'
            }`}
          >
            {w}
          </span>
        ))}
      </div>
    );
  }
  if (id === 'vp-marker') {
    return (
      <div className="h-full w-full bg-[#0b1f44] flex items-center justify-center px-4">
        <div className="text-base font-black text-white flex items-center gap-1.5">
          <span>สูตรนี้</span>
          <span className="relative inline-block px-2 py-0.5">
            <motion.span
              animate={{ scaleX: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
              className="absolute inset-0 rounded bg-[#fde047] origin-left"
            />
            <span className="relative z-10 text-[#0b192c]">คนดูจบ 80%</span>
          </span>
        </div>
      </div>
    );
  }
  if (id === 'vp-editorial') {
    return (
      <div className="h-full w-full bg-[#071734] flex flex-col items-center justify-center px-4">
        <div className="overflow-hidden">
          <motion.div
            animate={{ y: ['115%', '0%', '0%', '115%'] }}
            transition={{ duration: 2.5, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className="text-lg font-bold text-white tracking-tight"
          >
            เรียบหรูแบบ Editorial
          </motion.div>
        </div>
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.5, times: [0, 0.38, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-1 w-36 bg-[#8dc9f6] rounded-full origin-left mt-1.5"
        />
      </div>
    );
  }
  if (id === 'vp-typewriter') {
    const str = 'สั่ง AI ทำ Motion ได้เลย';
    const len = tick % (str.length + 8);
    return (
      <div className="h-full w-full bg-[#071734] flex items-center justify-center px-4">
        <span className="font-mono text-sm font-bold text-white">
          {str.slice(0, Math.min(len, str.length))}
          <span className="inline-block w-[2px] h-4 bg-[#fde047] ml-0.5 align-middle animate-pulse" />
        </span>
      </div>
    );
  }

  // Inserts (1-4 images)
  if (id === 'vp-ios-notif') {
    return (
      <div className="h-full w-full bg-gradient-to-b from-[#102b56] to-[#071734] flex items-start justify-center pt-5 overflow-hidden">
        <motion.div
          animate={{ y: [-75, 0, 0, -75] }}
          transition={{ duration: 2.6, times: [0, 0.26, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[82%] rounded-2xl bg-white/95 text-[#0b192c] px-3.5 py-2.5 shadow-xl flex items-center gap-2.5"
        >
          <span className="h-8 w-8 rounded-xl bg-[#0b2858] text-[#fde047] flex items-center justify-center font-black text-xs shrink-0">
            🔔
          </span>
          <div className="min-w-0">
            <div className="text-xs font-black leading-tight">ออเดอร์ใหม่เข้า!</div>
            <div className="text-[10px] text-slate-600">+฿2,900 · เมื่อสักครู่</div>
          </div>
        </motion.div>
      </div>
    );
  }
  if (id === 'vp-tilt-3d') {
    return (
      <div className="h-full w-full bg-[#071734] flex items-center justify-center" style={{ perspective: 520 }}>
        <motion.div
          animate={{ rotateY: [-20, 20, -20], y: [-4, 4, -4] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[70%] h-24 rounded-2xl bg-gradient-to-br from-[#2668b8] to-[#8dc9f6] border border-white/30 p-3 flex flex-col justify-between shadow-2xl"
        >
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-white/60" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
          </div>
          <div className="text-xs font-black text-white">3D APP SHOWCASE</div>
        </motion.div>
      </div>
    );
  }
  if (id === 'vp-vs-split') {
    return (
      <div className="relative h-full w-full bg-[#071734] flex items-center justify-center gap-2 px-3 overflow-hidden">
        <motion.div
          animate={{ x: [-80, 0, 0, -80] }}
          transition={{ duration: 2.5, times: [0, 0.3, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-24 flex-1 rounded-xl bg-white/15 border border-white/15 flex items-center justify-center text-xs font-black text-white/80"
        >
          BEFORE
        </motion.div>
        <motion.div
          animate={{ x: [80, 0, 0, 80] }}
          transition={{ duration: 2.5, times: [0, 0.3, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-24 flex-1 rounded-xl bg-gradient-to-br from-[#2668b8] to-[#8dc9f6] flex items-center justify-center text-xs font-black text-[#0b2858]"
        >
          AFTER
        </motion.div>
        <motion.div
          animate={{ scale: [0, 1.15, 1, 1, 0] }}
          transition={{ duration: 2.5, times: [0, 0.34, 0.42, 0.78, 1], repeat: Infinity }}
          className="absolute z-10 h-9 w-9 rounded-full bg-[#fde047] text-[#0b192c] font-black text-xs flex items-center justify-center shadow-lg"
        >
          VS
        </motion.div>
      </div>
    );
  }
  if (id === 'vp-card-fan') {
    return (
      <div className="relative h-full w-full bg-[#071734] flex items-center justify-center">
        {[
          { label: '01', rot: -14, x: -46, bg: 'bg-[#1d4ed8]', delay: 0 },
          { label: '02', rot: 0, x: 0, bg: 'bg-[#8dc9f6] text-[#0b2858]', delay: 0.12 },
          { label: '03', rot: 14, x: 46, bg: 'bg-[#fde047] text-[#0b192c]', delay: 0.24 },
        ].map((c) => (
          <motion.div
            key={c.label}
            animate={{ rotate: [0, c.rot, c.rot, 0], x: [0, c.x, c.x, 0] }}
            transition={{ duration: 2.6, delay: c.delay, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className={`absolute h-24 w-16 rounded-xl border border-white/25 shadow-xl flex items-center justify-center font-black text-sm ${c.bg}`}
          >
            {c.label}
          </motion.div>
        ))}
      </div>
    );
  }
  if (id === 'vp-bento-4') {
    return (
      <div className="h-full w-full bg-[#071734] p-3 grid grid-cols-2 grid-rows-2 gap-2">
        {[
          { t: 'ภาพ 1', cls: 'bg-[#1d4ed8]/80 text-white', d: 0 },
          { t: 'ภาพ 2', cls: 'bg-[#8dc9f6] text-[#0b2858]', d: 0.1 },
          { t: 'ภาพ 3', cls: 'bg-[#fde047] text-[#0b192c]', d: 0.2 },
          { t: 'ภาพ 4', cls: 'bg-white/15 text-white', d: 0.3 },
        ].map((tile) => (
          <motion.div
            key={tile.t}
            animate={{ scale: [0.4, 1, 1, 0.4] }}
            transition={{ duration: 2.5, delay: tile.d, times: [0, 0.26, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className={`rounded-xl flex items-center justify-center font-black text-xs shadow ${tile.cls}`}
          >
            {tile.t}
          </motion.div>
        ))}
      </div>
    );
  }

  // Transitions
  if (id === 'vp-whip-pan') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'], filter: ['blur(0px)', 'blur(0px)', 'blur(8px)', 'blur(0px)'] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#f97316] to-[#facc15] flex items-center justify-center text-[#0b192c] font-black text-base"
        >
          ฉาก A
        </motion.div>
        <motion.div
          animate={{ x: ['100%', '100%', '0%', '0%'], filter: ['blur(8px)', 'blur(8px)', 'blur(0px)', 'blur(0px)'] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-base"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (id === 'vp-cross-zoom') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#071734]">
        <motion.div
          animate={{ scale: [1, 1, 2.6, 2.6], opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#f97316] to-[#fbbf24] flex items-center justify-center text-[#0b192c] font-black text-base"
        >
          ฉาก A
        </motion.div>
        <motion.div
          animate={{ scale: [0.5, 0.5, 1, 1], opacity: [0, 0, 1, 1] }}
          transition={{ duration: 2.4, times: [0, 0.44, 0.58, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-base"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (id === 'vp-split-curtain') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-base">
          ฉากใหม่ B
        </div>
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.56, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#f97316] flex items-center justify-end pr-1.5 text-[#0b192c] font-black text-sm"
        >
          เปิด
        </motion.div>
        <motion.div
          animate={{ x: ['0%', '0%', '100%', '100%'] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.56, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#fbbf24] flex items-center justify-start pl-1.5 text-[#0b192c] font-black text-sm"
        >
          ม่าน
        </motion.div>
      </div>
    );
  }

  // Callouts
  if (id === 'vp-stat-counter') {
    const label = counter >= 100000 ? '100K' : counter.toLocaleString('en-US');
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#071734] to-[#123066] flex items-center justify-center gap-5 px-4">
        <div className="text-left">
          <div className="font-mono font-black text-2xl text-[#fde047] tabular-nums leading-none">
            {label}
          </div>
          <div className="text-[10px] text-[#c7dcf2]/80 mt-1">ยอดวิว 24 ชม.</div>
        </div>
        <div className="flex items-end gap-1.5 h-12">
          {['45%', '72%', '100%'].map((h, i) => (
            <motion.div
              key={i}
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, delay: i * 0.1, times: [0, 0.36, 0.82, 1], repeat: Infinity }}
              style={{ height: h }}
              className={`w-3 rounded-t origin-bottom ${i === 2 ? 'bg-[#fde047]' : 'bg-[#8dc9f6]'}`}
            />
          ))}
        </div>
      </div>
    );
  }
  if (id === 'vp-hook-title') {
    return (
      <div className="h-full w-full bg-[#071734] flex flex-col items-center justify-center px-5 space-y-1.5">
        <div className="font-mono text-[10px] tracking-[0.2em] text-[#8dc9f6]">CHAPTER 01</div>
        <div className="font-black text-base text-white">เปิดเรื่องให้คนหยุดดู</div>
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-1 w-40 bg-[#fde047] rounded-full origin-center"
        />
      </div>
    );
  }
  if (id === 'vp-cta-shimmer') {
    return (
      <div className="h-full w-full bg-[#071734] flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.0, repeat: Infinity }}
          className="relative overflow-hidden rounded-full bg-rose-500 text-white px-6 py-2.5 font-black text-sm shadow-lg"
        >
          <span className="relative z-10">Subscribe 🔔</span>
          <motion.div
            animate={{ x: ['-130%', '220%'] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
          />
        </motion.div>
      </div>
    );
  }

  // Camera Motion
  const isCrash = id === 'vp-crash-zoom';
  return (
    <motion.div
      animate={
        isCrash
          ? { scale: [1, 1, 1.42, 1.36, 1.36, 1], x: [0, 0, -5, 5, 0, 0] }
          : { scale: [1, 1, 1.24, 1.24, 1] }
      }
      transition={
        isCrash
          ? { duration: 2.0, times: [0, 0.25, 0.38, 0.46, 0.82, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }
          : { duration: 2.4, times: [0, 0.38, 0.4, 0.84, 0.86], repeat: Infinity }
      }
      className="relative h-full w-full bg-gradient-to-b from-[#1e4e8c] via-[#2c6cb0] to-[#0b1f3d] flex items-center justify-center"
    >
      <div className="absolute bottom-0 inset-x-0 h-8 bg-[#071734]/80" />
      <div className="absolute top-2.5 left-3 flex items-center gap-1.5 text-[9px] font-mono text-rose-300">
        <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
        REC 00:12
      </div>
      <div className="flex flex-col items-center translate-y-2">
        <div className="h-8 w-8 rounded-full bg-[#fde047] shadow-md" />
        <div className="h-7 w-14 rounded-t-full bg-[#8dc9f6] mt-1" />
      </div>
      <span className="absolute bottom-2 right-3 font-mono text-[9px] font-bold text-white/80">
        {isCrash ? 'CRASH 1.4×' : 'PUNCH 1.22×'}
      </span>
    </motion.div>
  );
};

interface PresetGallerySectionProps {
  palette: SkyPalette;
  onCustomizePreset: (combo: ComboMotionConfig) => void;
  onOpenStudioPot: () => void;
  onOpenAtomicGallery: () => void;
}

export const PresetGallerySection: React.FC<PresetGallerySectionProps> = ({
  palette,
  onCustomizePreset,
  onOpenStudioPot,
  onOpenAtomicGallery,
}) => {
  const [category, setCategory] = useState<ShowcaseCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VISUAL_PRESETS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.nameTh.toLowerCase().includes(q) ||
        p.descTh.toLowerCase().includes(q) ||
        p.agentRecipe.toLowerCase().includes(q) ||
        p.anatomy.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const handleCopy = (id: string, recipe: string) => {
    navigator.clipboard.writeText(recipe).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section id="combo-lab" className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 py-10 space-y-6">
      <div className={`rounded-[28px] p-5 sm:p-7 space-y-6 ${panelClass}`}>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-current/10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest opacity-75">
              <Sparkles className="h-3.5 w-3.5" />
              Visual Preset Gallery · เห็นผลลัพธ์จริงทันที ไม่ต้องตั้งค่าเอง
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight">
              คลังสูตรสำเร็จ — ดูแล้วใช่ ก๊อปชื่อบอก AI ได้เลย
            </h2>
            <p className="text-xs sm:text-sm opacity-80 max-w-2xl">
              รวมสูตรฮิตครบทั้งซับไตเติล อินเสิร์ต 1–4 รูป ทรานซิชัน ตัวเลข Callout และจังหวะกล้อง แสดงผลขยับจริงทุกการ์ด จบในบล็อกเดียว
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAtomicGallery}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold border transition cursor-pointer ${
                isLight
                  ? 'bg-white/80 border-[#0b2858]/15 text-[#0b2858] hover:bg-white'
                  : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
              }`}
            >
              ดูคลังท่าเดี่ยว (40 ท่า)
            </button>
            <button
              type="button"
              onClick={onOpenStudioPot}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0b2858] hover:bg-[#133b7a] text-white px-4 py-2 text-xs font-bold shadow cursor-pointer"
            >
              <Flame className="h-3.5 w-3.5 text-[#fde047]" />
              เปิดหม้อปรุงเอง
            </button>
          </div>
        </div>

        {/* Category Filter + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-[#0b2858] text-white border-transparent shadow'
                      : isLight
                        ? 'bg-white/75 text-[#0b2858] border-[#0b2858]/12 hover:bg-white'
                        : 'bg-white/8 text-white/85 border-white/12 hover:bg-white/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-60 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-55" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหา เช่น Hormozi, 3D, ซูม..."
              className={`w-full rounded-xl pl-8 pr-3 py-2 text-xs outline-none border ${
                isLight
                  ? 'bg-white/90 border-[#0b2858]/15 text-[#0b2858] placeholder:text-[#0b2858]/45'
                  : 'bg-black/25 border-white/15 text-white placeholder:text-white/45'
              }`}
            />
          </div>
        </div>

        {/* Visual-First Live Preset Grid (Self-Contained Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((preset) => (
            <div
              key={preset.id}
              className={`rounded-[22px] overflow-hidden border flex flex-col justify-between transition hover:-translate-y-0.5 ${
                isLight
                  ? 'bg-white/92 border-[#0b2858]/12 shadow-sm hover:shadow-md'
                  : 'bg-[#0b2046]/90 border-white/12 hover:border-white/25'
              }`}
            >
              {/* Full-bleed Live Animated Result Stage */}
              <div className="relative h-40 w-full overflow-hidden border-b border-white/10">
                <PresetLiveStage id={preset.id} />
                <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {preset.badge}
                </span>
              </div>

              {/* Card Body: Title + Motion Anatomy + 1-Click Actions */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold leading-snug">{preset.nameTh}</h3>
                  <p className="text-xs opacity-75 leading-relaxed">{preset.descTh}</p>
                </div>

                <div className="space-y-3">
                  {/* Motion Anatomy Badges (60fps.design style) */}
                  <div className="flex flex-wrap gap-1">
                    {preset.anatomy.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          isLight
                            ? 'bg-[#0b2858]/8 text-[#0b2858]'
                            : 'bg-white/10 text-[#fde047]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="flex items-center gap-2 pt-2 border-t border-current/10">
                    <button
                      type="button"
                      onClick={() => handleCopy(preset.id, preset.agentRecipe)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                        copiedId === preset.id
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#0b2858] hover:bg-[#133b7a] text-white'
                      }`}
                    >
                      {copiedId === preset.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>คัดลอกชื่อแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>คัดลอกชื่อบอก AI</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        preset.studioCombo
                          ? onCustomizePreset(preset.studioCombo)
                          : onOpenStudioPot()
                      }
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold border transition cursor-pointer ${
                        isLight
                          ? 'bg-white border-[#0b2858]/15 text-[#0b2858] hover:bg-[#0b2858]/5'
                          : 'bg-white/10 border-white/15 text-white hover:bg-white/15'
                      }`}
                      title="ปรับแต่งฟอนต์ สี เสียง หรือแกะเข้าหม้อปรุง"
                    >
                      <Sliders className="h-3.5 w-3.5" />
                      <span>ปรับต่อ</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Studio Handoff Strip */}
        <div
          className={`rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border ${
            isLight
              ? 'bg-[#0b2858]/5 border-[#0b2858]/10'
              : 'bg-white/6 border-white/10'
          }`}
        >
          <div className="text-xs sm:text-sm font-medium text-center sm:text-left">
            อยากปรับฟอนต์ สี RGB เสียงเอฟเฟกต์ หรือผสมสูตรเองจากท่าเดี่ยว 40 ท่า?
          </div>
          <button
            type="button"
            onClick={onOpenStudioPot}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-4 py-2 text-xs font-black shadow cursor-pointer shrink-0"
          >
            <span>ไปที่ Combo Studio</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
