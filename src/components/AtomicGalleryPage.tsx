import React, { useState, useMemo } from 'react';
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

const MiniMotionDemo: React.FC<{ item: AtomicMotionItem }> = ({ item }) => {
  // Dedicated looping mini-preview for every atomic motion
  if (item.id === 'am-fade') {
    return (
      <motion.div
        animate={{ opacity: [0.1, 1, 1, 0.1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="h-9 w-20 rounded-xl bg-[#8dc9f6] text-[#0b2858] font-bold text-xs flex items-center justify-center shadow"
      >
        FADE
      </motion.div>
    );
  }
  if (item.id === 'am-slide-up') {
    return (
      <motion.div
        animate={{ y: [22, 0, 0, 22], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="h-9 w-20 rounded-xl bg-[#8dc9f6] text-[#0b2858] font-bold text-xs flex items-center justify-center shadow"
      >
        UP ↑
      </motion.div>
    );
  }
  if (item.id === 'am-slide-side') {
    return (
      <motion.div
        animate={{ x: [-34, 0, 0, 34], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="h-9 w-20 rounded-xl bg-[#8dc9f6] text-[#0b2858] font-bold text-xs flex items-center justify-center shadow"
      >
        SIDE →
      </motion.div>
    );
  }
  if (item.id === 'am-scale-up') {
    return (
      <motion.div
        animate={{ scale: [0.45, 1.08, 1, 0.45], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="h-9 w-20 rounded-xl bg-[#fde047] text-[#0b192c] font-bold text-xs flex items-center justify-center shadow"
      >
        POP
      </motion.div>
    );
  }
  if (item.id === 'am-rotate') {
    return (
      <motion.div
        animate={{ rotate: [-18, 0, 0, 18], scale: [0.8, 1, 1, 0.8] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="h-9 w-20 rounded-xl bg-[#8dc9f6] text-[#0b2858] font-bold text-xs flex items-center justify-center shadow"
      >
        ROTATE
      </motion.div>
    );
  }
  if (item.id === 'am-blur') {
    return (
      <motion.div
        animate={{ filter: ['blur(7px)', 'blur(0px)', 'blur(0px)', 'blur(7px)'] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="h-9 w-24 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-xs flex items-center justify-center"
      >
        FOCUS
      </motion.div>
    );
  }
  if (item.id === 'am-spring') {
    return (
      <motion.div
        animate={{ scale: [0.7, 1.22, 0.94, 1.04, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.6 }}
        className="h-9 w-20 rounded-xl bg-[#fde047] text-[#0b192c] font-black text-xs flex items-center justify-center shadow"
      >
        SPRING
      </motion.div>
    );
  }
  if (item.id === 'am-smooth') {
    return (
      <motion.div
        animate={{ x: [-28, 28, -28] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
        className="h-7 w-7 rounded-full bg-[#8dc9f6] shadow-[0_0_16px_#8dc9f6]"
      />
    );
  }
  if (item.id === 'am-snap') {
    return (
      <motion.div
        animate={{ x: [-28, 28, 28, -28] }}
        transition={{ duration: 1.5, times: [0, 0.16, 0.7, 1], repeat: Infinity }}
        className="h-7 w-14 rounded-lg bg-[#a3e635] text-[#0b192c] font-black text-[10px] flex items-center justify-center"
      >
        SNAP
      </motion.div>
    );
  }
  if (item.id === 'am-float') {
    return (
      <motion.div
        animate={{ y: [-7, 7, -7] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="h-9 w-20 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-xs flex items-center justify-center"
      >
        FLOAT
      </motion.div>
    );
  }
  if (item.id === 'am-slow-zoom') {
    return (
      <motion.div
        animate={{ scale: [0.95, 1.15, 0.95] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="h-10 w-24 rounded-xl bg-gradient-to-br from-[#8dc9f6] to-[#2668b8] text-white font-bold text-[10px] flex items-center justify-center"
      >
        KEN BURNS
      </motion.div>
    );
  }
  if (item.id === 'am-tilt') {
    return (
      <motion.div
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        className="h-9 w-20 rounded-xl bg-white text-[#0b192c] font-bold text-xs flex items-center justify-center shadow"
      >
        TILT
      </motion.div>
    );
  }
  // Transitions
  if (item.id === 'am-tr-whip') {
    return (
      <div className="relative h-11 w-28 overflow-hidden rounded-lg bg-[#143766] border border-white/15">
        <motion.div
          animate={{ x: ['-100%', '0%', '100%'], filter: ['blur(6px)', 'blur(0px)', 'blur(6px)'] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#8dc9f6] to-[#fde047] flex items-center justify-center text-[#0b192c] font-black text-[10px]"
        >
          WHIP →
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-zoom') {
    return (
      <div className="relative h-11 w-28 overflow-hidden rounded-lg bg-[#143766] border border-white/15 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 2.2, 0.5, 1], opacity: [1, 0, 0, 1] }}
          transition={{ duration: 2.0, repeat: Infinity }}
          className="h-8 w-16 rounded bg-[#8dc9f6] text-[#0b2858] font-black text-[10px] flex items-center justify-center"
        >
          ZOOM
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-wipe') {
    return (
      <div className="relative h-11 w-28 overflow-hidden rounded-lg bg-[#143766] border border-white/15">
        <motion.div
          animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 100%)'] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="absolute inset-0 bg-[#8dc9f6] text-[#0b2858] font-black text-[10px] flex items-center justify-center"
        >
          WIPE
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-glitch') {
    return (
      <motion.div
        animate={{ x: [0, -4, 4, -2, 0], skewX: [0, 12, -10, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.7 }}
        style={{ textShadow: '-2px 0 #ff2a85, 2px 0 #38bdf8' }}
        className="font-mono font-black text-sm text-white"
      >
        GLITCH
      </motion.div>
    );
  }
  // Callouts & Data
  if (item.id === 'am-co-counter') {
    return (
      <motion.div
        animate={{ scale: [0.95, 1.08, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="font-mono font-black text-xl text-[#fde047]"
      >
        100K+
      </motion.div>
    );
  }
  if (item.id === 'am-co-arrow') {
    return (
      <motion.div
        animate={{ x: [-5, 5, -5] }}
        transition={{ duration: 1.1, repeat: Infinity }}
        className="rounded-full bg-[#fde047] text-[#0b192c] px-3 py-1 font-bold text-xs shadow"
      >
        ดูตรงนี้ →
      </motion.div>
    );
  }
  if (item.id === 'am-co-title') {
    return (
      <div className="text-center space-y-1">
        <div className="font-bold text-xs text-white">CHAPTER 01</div>
        <motion.div
          animate={{ scaleX: [0, 1, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="h-0.5 w-20 bg-[#8dc9f6] mx-auto"
        />
      </div>
    );
  }
  if (item.id === 'am-co-cta') {
    return (
      <motion.div
        animate={{ scale: [1, 1.09, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="rounded-full bg-rose-500 text-white px-3.5 py-1 font-bold text-[11px] shadow-lg"
      >
        Subscribe 🔔
      </motion.div>
    );
  }
  // Camera Motion
  if (item.id === 'am-cam-punch') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.22, 1.22, 1] }}
        transition={{ duration: 2.2, times: [0, 0.35, 0.4, 0.85, 1], repeat: Infinity }}
        className="h-11 w-24 rounded-lg border-2 border-[#8dc9f6] bg-white/10 text-white font-mono text-[10px] flex items-center justify-center"
      >
        1.16x PUNCH
      </motion.div>
    );
  }
  if (item.id === 'am-cam-dolly') {
    return (
      <motion.div
        animate={{ scale: [0.92, 1.14] }}
        transition={{ duration: 3.0, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="h-11 w-24 rounded-lg border border-white/30 bg-white/10 text-white font-mono text-[10px] flex items-center justify-center"
      >
        DOLLY IN
      </motion.div>
    );
  }
  if (item.id === 'am-cam-shake') {
    return (
      <motion.div
        animate={{ x: [-2, 2, -1, 2, 0], y: [1, -2, 2, -1, 0], rotate: [-0.8, 0.8, -0.5, 0.5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="h-11 w-24 rounded-lg border border-white/30 bg-white/10 text-white font-mono text-[10px] flex items-center justify-center"
      >
        HANDHELD
      </motion.div>
    );
  }
  return (
    <motion.div
      animate={{ scale: [0.85, 1.3, 1.24, 0.85], x: [0, -3, 3, 0] }}
      transition={{ duration: 1.6, repeat: Infinity }}
      className="h-11 w-24 rounded-lg border-2 border-[#fde047] bg-white/10 text-[#fde047] font-mono text-[10px] font-bold flex items-center justify-center"
    >
      CRASH ZOOM
    </motion.div>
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
