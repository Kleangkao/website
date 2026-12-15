import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Search, Flame, Copy, Check, ArrowRight } from 'lucide-react';
import {
  ATOMIC_MOTIONS,
  ATOMIC_GROUP_META,
  type AtomicGroup,
  type AtomicMotionItem,
} from '../data/atomicMotions';

interface AtomicGalleryPageProps {
  starredIds: string[];
  onToggleStar: (id: string) => void;
  onOpenMixingPot: () => void;
}

/** Real ease-out 0 → 100,000 animated counter loop */
const LiveCountUpDemo: React.FC = () => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const COUNT_MS = 1500;
    const HOLD_MS = 1100;
    const TOTAL_MS = COUNT_MS + HOLD_MS;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) % TOTAL_MS;
      if (elapsed <= COUNT_MS) {
        const t = elapsed / COUNT_MS;
        // Cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * 100000));
      } else {
        setValue(100000);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const formatted =
    value >= 100000 ? '100K' : value.toLocaleString('en-US');

  return (
    <div className="flex flex-col items-center justify-center rounded-xl bg-[#071734] border border-white/15 px-3.5 py-2 min-w-[116px] shadow">
      <span className="font-mono font-black text-lg text-[#fde047] tabular-nums leading-none">
        {formatted}
      </span>
      <span className="text-[9px] text-[#c7dcf2]/80 mt-0.5">ยอดวิว 24 ชม.</span>
    </div>
  );
};

/** Reusable 16:9 mini video scene for Camera Motion previews */
const MiniCameraSubject: React.FC<{ badge: string }> = ({ badge }) => (
  <div className="relative h-full w-full bg-gradient-to-b from-[#1e4e8c] via-[#2c6cb0] to-[#0b1f3d] flex items-center justify-center">
    {/* Horizon / studio lights */}
    <div className="absolute bottom-0 inset-x-0 h-4 bg-[#071734]/75" />
    <div className="absolute top-1.5 left-2 flex items-center gap-1 text-[7px] font-mono text-rose-300">
      <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
      REC
    </div>
    {/* Subject silhouette (talking head in frame) */}
    <div className="flex flex-col items-center translate-y-1">
      <div className="h-4 w-4 rounded-full bg-[#fde047] shadow" />
      <div className="h-3.5 w-7 rounded-t-full bg-[#8dc9f6] mt-0.5" />
    </div>
    <span className="absolute bottom-1 right-1.5 font-mono text-[7px] text-white/75">
      {badge}
    </span>
  </div>
);

const MiniMotionDemo: React.FC<{ item: AtomicMotionItem }> = ({ item }) => {
  // === ENTRANCE (100% PURE — no mixed properties!) ===
  if (item.id === 'am-fade') {
    // Pure Opacity ONLY (0 → 1)
    return (
      <motion.div
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="rounded-xl bg-white text-[#0b2858] px-3.5 py-2 font-bold text-xs shadow"
      >
        “ซับไตเติล”
      </motion.div>
    );
  }
  if (item.id === 'am-slide-up') {
    // Pure TranslateY ONLY inside clip mask (NO opacity fade!)
    return (
      <div className="h-11 w-32 overflow-hidden rounded-xl border border-white/15 bg-[#071734]/70 flex items-center justify-center">
        <motion.div
          animate={{ y: [44, 0, 0, 44] }}
          transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="rounded-lg bg-[#8dc9f6] text-[#0b2858] px-3 py-1 font-bold text-xs shadow"
        >
          เลื่อนขึ้น ↑
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-slide-side') {
    // Pure TranslateX ONLY inside clip mask (NO opacity fade!)
    return (
      <div className="h-11 w-32 overflow-hidden rounded-xl border border-white/15 bg-[#071734]/70 flex items-center justify-center">
        <motion.div
          animate={{ x: [-110, 0, 0, 110] }}
          transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="rounded-lg bg-[#8dc9f6] text-[#0b2858] px-3 py-1 font-bold text-xs shadow"
        >
          เลื่อนข้าง →
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-scale-up') {
    // Pure Scale ONLY (NO opacity fade!)
    return (
      <motion.div
        animate={{ scale: [0.42, 1.06, 1, 1, 0.42] }}
        transition={{ duration: 2.2, times: [0, 0.28, 0.38, 0.8, 1], ease: 'easeOut', repeat: Infinity }}
        className="rounded-xl bg-[#fde047] text-[#0b192c] px-3.5 py-2 font-black text-xs shadow"
      >
        ขยายเข้า!
      </motion.div>
    );
  }
  if (item.id === 'am-rotate') {
    // Pure Rotate ONLY (NO scale, NO fade!)
    return (
      <motion.div
        animate={{ rotate: [-20, 0, 0, -20] }}
        transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="rounded-xl bg-white text-[#0b2858] px-3.5 py-2 font-bold text-xs shadow border border-white/30"
      >
        ภาพอินเสิร์ต
      </motion.div>
    );
  }
  if (item.id === 'am-blur') {
    // Pure Gaussian Blur ONLY (NO opacity fade!)
    return (
      <motion.div
        animate={{ filter: ['blur(7px)', 'blur(0px)', 'blur(0px)', 'blur(7px)'] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="rounded-xl bg-white/15 border border-white/25 text-white px-3.5 py-2 font-bold text-xs"
      >
        โฟกัสชัด
      </motion.div>
    );
  }

  // === TIMING (Same horizontal track so user sees exact curve difference!) ===
  if (item.id === 'am-spring') {
    return (
      <div className="relative w-36 h-9 flex items-center">
        <div className="absolute inset-x-2 h-[2px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ x: [0, 108, 92, 101, 98, 98, 0] }}
          transition={{ duration: 2.3, times: [0, 0.28, 0.4, 0.5, 0.58, 0.85, 1], repeat: Infinity }}
          className="relative z-10 h-6 w-11 rounded-lg bg-[#fde047] text-[#0b192c] font-black text-[9px] flex items-center justify-center shadow"
        >
          เด้งเลย
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-smooth') {
    return (
      <div className="relative w-36 h-9 flex items-center">
        <div className="absolute inset-x-2 h-[2px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ x: [0, 104, 104, 0] }}
          transition={{ duration: 2.4, times: [0, 0.48, 0.82, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="relative z-10 h-6 w-10 rounded-full bg-[#8dc9f6] text-[#0b2858] font-bold text-[9px] flex items-center justify-center shadow-[0_0_12px_rgba(141,201,246,0.6)]"
        >
          นุ่ม
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-snap') {
    return (
      <div className="relative w-36 h-9 flex items-center">
        <div className="absolute inset-x-2 h-[2px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ x: [0, 104, 104, 0] }}
          transition={{ duration: 1.8, times: [0, 0.14, 0.76, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
          className="relative z-10 h-6 w-10 rounded-lg bg-[#a3e635] text-[#0b192c] font-black text-[9px] flex items-center justify-center shadow"
        >
          ฉับ!
        </motion.div>
      </div>
    );
  }

  // === IDLE ===
  if (item.id === 'am-float') {
    return (
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-xl bg-white/15 border border-white/25 text-white px-3.5 py-2 font-bold text-xs shadow"
      >
        การ์ดลอยตัว
      </motion.div>
    );
  }
  if (item.id === 'am-slow-zoom') {
    return (
      <div className="h-12 w-28 overflow-hidden rounded-lg border border-white/20 shadow">
        <motion.div
          animate={{ scale: [1, 1.16, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full bg-gradient-to-tr from-[#0f3460] via-[#2668b8] to-[#8dc9f6] flex items-center justify-center text-white font-bold text-[10px]"
        >
          ภาพนิ่งซูมช้า
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tilt') {
    return (
      <motion.div
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-xl bg-white text-[#0b192c] px-3.5 py-2 font-bold text-xs shadow"
      >
        สติกเกอร์โยก
      </motion.div>
    );
  }

  // === SCENE TRANSITIONS (Real Scene A → Scene B!) ===
  if (item.id === 'am-tr-whip') {
    return (
      <div className="relative h-12 w-32 overflow-hidden rounded-lg border border-white/20 bg-[#143766]">
        {/* Scene A */}
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'], filter: ['blur(0px)', 'blur(0px)', 'blur(7px)', 'blur(0px)'] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#f97316] to-[#facc15] flex items-center justify-center text-[#0b192c] font-black text-[10px]"
        >
          ฉาก A
        </motion.div>
        {/* Scene B */}
        <motion.div
          animate={{ x: ['100%', '100%', '0%', '0%'], filter: ['blur(7px)', 'blur(7px)', 'blur(0px)', 'blur(0px)'] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-[10px]"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-zoom') {
    return (
      <div className="relative h-12 w-32 overflow-hidden rounded-lg border border-white/20 bg-[#071734]">
        {/* Scene A zooms in past camera */}
        <motion.div
          animate={{ scale: [1, 1, 2.6, 2.6], opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#f97316] to-[#fbbf24] flex items-center justify-center text-[#0b192c] font-black text-[10px]"
        >
          ฉาก A
        </motion.div>
        {/* Scene B punches in from small */}
        <motion.div
          animate={{ scale: [0.5, 0.5, 1, 1], opacity: [0, 0, 1, 1] }}
          transition={{ duration: 2.4, times: [0, 0.44, 0.58, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-[10px]"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-wipe') {
    return (
      <div className="relative h-12 w-32 overflow-hidden rounded-lg border border-white/20">
        {/* Scene A underneath */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f97316] to-[#fbbf24] flex items-center justify-center text-[#0b192c] font-black text-[10px]">
          ฉาก A
        </div>
        {/* Scene B wipes over from left to right */}
        <motion.div
          animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
          transition={{ duration: 2.4, times: [0, 0.42, 0.82, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-[10px]"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-glitch') {
    return (
      <div className="relative h-12 w-32 overflow-hidden rounded-lg border border-white/20 bg-[#071734] flex items-center justify-center">
        <motion.div
          animate={{
            x: [0, -5, 5, -3, 0, 0],
            skewX: [0, 16, -14, 6, 0, 0],
          }}
          transition={{ duration: 1.6, times: [0, 0.08, 0.16, 0.24, 0.32, 1], repeat: Infinity }}
          style={{ textShadow: '-3px 0 #ff2a85, 3px 0 #38bdf8' }}
          className="font-mono font-black text-xs text-white tracking-wider"
        >
          SCENE CUT
        </motion.div>
      </div>
    );
  }

  // === DATA & CALLOUTS (Real content objects!) ===
  if (item.id === 'am-co-counter') {
    return <LiveCountUpDemo />;
  }
  if (item.id === 'am-co-arrow') {
    return (
      <div className="flex items-center gap-2">
        <motion.div
          animate={{ x: [-4, 4, -4] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-full bg-[#fde047] text-[#0b192c] px-2.5 py-1 font-bold text-[11px] shadow"
        >
          ดูจุดนี้ →
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="h-4 w-4 rounded-full border-2 border-[#fde047] bg-[#fde047]/30"
        />
      </div>
    );
  }
  if (item.id === 'am-co-title') {
    return (
      <div className="text-center space-y-1">
        <div className="font-mono text-[9px] tracking-widest text-[#8dc9f6]">CHAPTER 01</div>
        <div className="font-bold text-xs text-white leading-none">เปิดเรื่องให้หยุดดู</div>
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-0.5 w-24 bg-[#fde047] mx-auto origin-center"
        />
      </div>
    );
  }
  if (item.id === 'am-co-cta') {
    return (
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-full bg-rose-500 text-white px-4 py-1.5 font-bold text-[11px] shadow-lg"
      >
        <span className="relative z-10">Subscribe 🔔</span>
        {/* Real Shimmer Light Sweep */}
        <motion.div
          animate={{ x: ['-130%', '220%'] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-8 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      </motion.div>
    );
  }

  // === CAMERA MOTION (Real 16:9 Mini Viewfinder Frame!) ===
  if (item.id === 'am-cam-punch') {
    return (
      <div className="h-14 w-28 overflow-hidden rounded-lg border border-white/25 shadow">
        <motion.div
          animate={{ scale: [1, 1, 1.24, 1.24, 1] }}
          transition={{ duration: 2.4, times: [0, 0.38, 0.4, 0.84, 0.86], repeat: Infinity }}
          className="h-full w-full"
        >
          <MiniCameraSubject badge="1.18x CUT" />
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-cam-dolly') {
    return (
      <div className="h-14 w-28 overflow-hidden rounded-lg border border-white/25 shadow">
        <motion.div
          animate={{ scale: [1, 1.22] }}
          transition={{ duration: 3.2, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          className="h-full w-full"
        >
          <MiniCameraSubject badge="DOLLY IN" />
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-cam-shake') {
    return (
      <div className="h-14 w-28 overflow-hidden rounded-lg border border-white/25 shadow">
        <motion.div
          animate={{
            x: [-2.5, 2, -1.5, 2.5, -1, 0],
            y: [1.5, -2, 2, -1.5, 1, 0],
            rotate: [-1.1, 0.9, -0.7, 1, -0.5, 0],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full scale-110"
        >
          <MiniCameraSubject badge="HANDHELD" />
        </motion.div>
      </div>
    );
  }
  return (
    <div className="h-14 w-28 overflow-hidden rounded-lg border border-[#fde047]/60 shadow">
      <motion.div
        animate={{
          scale: [1, 1, 1.42, 1.36, 1.36, 1],
          x: [0, 0, -4, 4, 0, 0],
        }}
        transition={{ duration: 2.0, times: [0, 0.25, 0.38, 0.46, 0.82, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        className="h-full w-full"
      >
        <MiniCameraSubject badge="CRASH!" />
      </motion.div>
    </div>
  );
};

export const AtomicGalleryPage: React.FC<AtomicGalleryPageProps> = ({
  starredIds,
  onToggleStar,
  onOpenMixingPot,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | AtomicGroup>('all');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ATOMIC_MOTIONS.filter((m) => {
      if (groupFilter !== 'all' && m.group !== groupFilter) return false;
      if (!q) return true;
      return (
        m.nameTh.toLowerCase().includes(q) ||
        m.nameEn.toLowerCase().includes(q) ||
        m.descTh.toLowerCase().includes(q) ||
        m.agentTerm.toLowerCase().includes(q)
      );
    });
  }, [groupFilter, search]);

  const handleCopyTerm = (id: string, term: string) => {
    navigator.clipboard.writeText(term).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1400);
  };

  return (
    <div className="min-h-screen bg-[#0b2858] text-[#f6faff] pt-8 pb-28">
      <div className="mx-auto max-w-[1160px] px-5 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/12">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-widest text-[#8dc9f6]">
              Atomic Motion Gallery · 24 ท่าเดี่ยว
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.045em] leading-[1.04]">
              คลังท่าเดี่ยว — ติดดาว ⭐ แล้วนำไปปรุง
            </h1>
            <p className="text-sm text-[#c7dcf2] max-w-2xl">
              ดูท่าเดี่ยวแต่ละแบบขยับสด ๆ ทีละชิ้น ครอบคลุมทั้งเปิดตัว จังหวะ ขยับต่อ ทรานซิชัน ตัวเลข Callout และจังหวะกล้อง ชอบอันไหนกดติดดาวเก็บไว้ผสมในหม้อปรุงได้เลย
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMixingPot}
            className="inline-flex items-center gap-2 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-5 py-3 text-xs sm:text-sm font-bold shadow-lg cursor-pointer self-start md:self-auto"
          >
            <Flame className="h-4 w-4" />
            เปิดหม้อปรุง ({starredIds.length} ดาว)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Search & Group Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {ATOMIC_GROUP_META.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupFilter(g.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  groupFilter === g.id
                    ? 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                    : 'bg-white/8 text-[#c7dcf2] border-white/12 hover:bg-white/14'
                }`}
              >
                {g.labelTh}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-50" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาท่า เช่น Punch-In, Whip, เบลอ..."
              className="w-full rounded-xl bg-black/25 border border-white/15 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/40 outline-none focus:border-[#8dc9f6]"
            />
          </div>
        </div>

        {/* Live Animated Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => {
            const isStarred = starredIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`rounded-[22px] p-4 border flex flex-col justify-between gap-3.5 transition ${
                  isStarred
                    ? 'bg-[#143766]/80 border-[#fde047]/60 shadow-[0_12px_32px_rgba(253,224,71,0.12)]'
                    : 'bg-[#143766]/40 border-white/12 hover:border-white/25'
                }`}
              >
                {/* Live Mini Stage */}
                <div className="relative h-28 rounded-2xl bg-[#071734] border border-white/10 flex items-center justify-center overflow-hidden">
                  <MiniMotionDemo item={item} />
                  <button
                    type="button"
                    onClick={() => onToggleStar(item.id)}
                    title={isStarred ? 'เอาดาวออก' : 'ติดดาวเก็บใส่หม้อปรุง'}
                    className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
                      isStarred
                        ? 'bg-[#fde047] text-[#0b192c] border-transparent shadow'
                        : 'bg-black/40 text-white/65 border-white/15 hover:text-white'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${isStarred ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Info + Exact Agent Term */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{item.nameTh}</h3>
                    <span className="font-mono text-[10px] text-[#8dc9f6]">{item.nameEn}</span>
                  </div>
                  <p className="text-xs text-[#c7dcf2] leading-relaxed">{item.descTh}</p>
                </div>

                {/* Copyable Agent Term Footer */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <code className="text-[10px] text-[#cfe6ff]/80 truncate">{item.agentTerm}</code>
                  <button
                    type="button"
                    onClick={() => handleCopyTerm(item.id, item.agentTerm)}
                    className="shrink-0 text-[#8dc9f6] hover:text-white cursor-pointer"
                    title="คัดลอกชื่อเทคนิค"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Bottom Bar when items are starred */}
      {starredIds.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
          <button
            type="button"
            onClick={onOpenMixingPot}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#fde047] hover:bg-[#fef08a] text-[#0b192c] px-6 py-3 text-xs sm:text-sm font-black shadow-[0_14px_36px_rgba(0,0,0,0.45)] cursor-pointer transition hover:scale-105"
          >
            <Star className="h-4 w-4 fill-current" />
            <span>ติดดาวไว้ {starredIds.length} ท่า — นำไปใส่หม้อปรุง 1→2→3</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
