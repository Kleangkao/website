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

  const formatted = value >= 100000 ? '100K' : value.toLocaleString('en-US');

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-4 bg-gradient-to-br from-[#071734] to-[#0f2957]">
      <span className="font-mono font-black text-3xl text-[#fde047] tabular-nums tracking-tight leading-none">
        {formatted}
      </span>
      <span className="text-[11px] font-medium text-[#c7dcf2]/80 mt-1.5">
        ยอดวิวใน 24 ชม.
      </span>
    </div>
  );
};

/** Real character-by-character typewriter loop */
const LiveTypewriterDemo: React.FC = () => {
  const target = 'AI ตัดต่อให้จบไวขึ้น 5 เท่า';
  const [len, setLen] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLen((prev) => (prev >= target.length + 6 ? 0 : prev + 1));
    }, 95);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center px-4 bg-[#071734]">
      <div className="font-mono text-sm font-bold text-white tracking-tight">
        {target.slice(0, Math.min(len, target.length))}
        <span className="inline-block w-[2px] h-4 bg-[#fde047] ml-0.5 align-middle animate-pulse" />
      </div>
    </div>
  );
};

/** Real cyberpunk scramble decode loop */
const LiveScrambleDemo: React.FC = () => {
  const target = 'KLEANGKAO';
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
  const [text, setText] = useState(target);

  useEffect(() => {
    let step = 0;
    const id = window.setInterval(() => {
      step = (step + 1) % 28;
      if (step >= 16) {
        setText(target);
        return;
      }
      const locked = Math.floor((step / 16) * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        out += i < locked ? target[i] : glyphs[(step * 7 + i * 13) % glyphs.length];
      }
      setText(out);
    }, 80);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#071734]">
      <span className="font-mono font-black text-xl tracking-[0.16em] text-[#8dc9f6]">
        {text}
      </span>
    </div>
  );
};

/** Word-by-word viral pop demo */
const LiveWordPopDemo: React.FC = () => {
  const words = ['หยุดดู', 'คลิปนี้', '3 วิ!'];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setActive((p) => (p + 1) % words.length), 650);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <div className="w-full h-full flex items-center justify-center gap-2 px-3 bg-[#071734]">
      {words.map((w, i) => {
        const isOn = i === active;
        return (
          <motion.span
            key={w}
            animate={{ scale: isOn ? 1.18 : 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className={`text-base font-black tracking-tight px-1.5 py-0.5 rounded-md ${
              isOn ? 'bg-[#fde047] text-[#0b192c] shadow' : 'text-white/55'
            }`}
          >
            {w}
          </motion.span>
        );
      })}
    </div>
  );
};

/** Full-bleed 16:9 mini camera scene */
const MiniCameraSubject: React.FC<{ badge: string }> = ({ badge }) => (
  <div className="relative h-full w-full bg-gradient-to-b from-[#1e4e8c] via-[#2c6cb0] to-[#0b1f3d] flex items-center justify-center">
    <div className="absolute bottom-0 inset-x-0 h-8 bg-[#071734]/80" />
    <div className="absolute top-2.5 left-3 flex items-center gap-1.5 text-[9px] font-mono text-rose-300">
      <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
      REC 00:04
    </div>
    <div className="flex flex-col items-center translate-y-2">
      <div className="h-8 w-8 rounded-full bg-[#fde047] shadow-md" />
      <div className="h-7 w-14 rounded-t-full bg-[#8dc9f6] mt-1" />
    </div>
    <span className="absolute bottom-2 right-3 font-mono text-[9px] font-bold text-white/80">
      {badge}
    </span>
  </div>
);

/** Full-bleed, high-fill-ratio live preview for all 40 atomic motions */
const MiniMotionDemo: React.FC<{ item: AtomicMotionItem }> = ({ item }) => {
  // === 1. ENTRANCE (100% PURE — zero mixed effects) ===
  if (item.id === 'am-fade') {
    return (
      <motion.div
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="w-[74%] rounded-2xl bg-white text-[#0b2858] py-3.5 text-center font-black text-base shadow-lg"
      >
        เฟดเข้า 0 → 1
      </motion.div>
    );
  }
  if (item.id === 'am-slide-up') {
    return (
      <div className="w-[78%] h-16 overflow-hidden rounded-2xl border border-white/15 bg-[#0b224b] flex items-center justify-center">
        <motion.div
          animate={{ y: [64, 0, 0, 64] }}
          transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[88%] rounded-xl bg-[#8dc9f6] text-[#0b2858] py-2.5 text-center font-black text-sm shadow"
        >
          สไลด์ขึ้น ↑
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-slide-side') {
    return (
      <div className="w-[78%] h-16 overflow-hidden rounded-2xl border border-white/15 bg-[#0b224b] flex items-center justify-center">
        <motion.div
          animate={{ x: [-180, 0, 0, 180] }}
          transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[84%] rounded-xl bg-[#8dc9f6] text-[#0b2858] py-2.5 text-center font-black text-sm shadow"
        >
          สไลด์ข้าง →
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-scale-up') {
    return (
      <motion.div
        animate={{ scale: [0.38, 1.06, 1, 1, 0.38] }}
        transition={{ duration: 2.2, times: [0, 0.28, 0.38, 0.8, 1], ease: 'easeOut', repeat: Infinity }}
        className="w-[72%] rounded-2xl bg-[#fde047] text-[#0b192c] py-3.5 text-center font-black text-base shadow-lg"
      >
        ขยายเข้า!
      </motion.div>
    );
  }
  if (item.id === 'am-rotate') {
    return (
      <motion.div
        animate={{ rotate: [-18, 0, 0, -18] }}
        transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="w-[68%] rounded-2xl bg-white text-[#0b2858] py-3.5 text-center font-black text-sm shadow-lg"
      >
        หมุนพลิกเข้า ↻
      </motion.div>
    );
  }
  if (item.id === 'am-blur') {
    return (
      <motion.div
        animate={{ filter: ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(8px)'] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="w-[74%] rounded-2xl bg-white/15 border border-white/25 text-white py-3.5 text-center font-black text-base"
      >
        โฟกัสคมชัด
      </motion.div>
    );
  }

  // === 2. KINETIC TEXT ===
  if (item.id === 'am-txt-word') return <LiveWordPopDemo />;
  if (item.id === 'am-txt-marker') {
    return (
      <div className="relative px-3 py-1.5">
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-0 rounded-lg bg-[#fde047] origin-left"
        />
        <span className="relative z-10 text-lg font-black text-[#0b192c]">จุดขายสำคัญ</span>
      </div>
    );
  }
  if (item.id === 'am-txt-type') return <LiveTypewriterDemo />;
  if (item.id === 'am-txt-mask') {
    return (
      <div className="w-[82%] space-y-1">
        <div className="overflow-hidden border-b border-white/25 pb-1">
          <motion.div
            animate={{ y: ['115%', '0%', '0%', '115%'] }}
            transition={{ duration: 2.4, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className="text-lg font-black text-white text-center leading-tight"
          >
            เปิดม่านหัวข้อ
          </motion.div>
        </div>
        <div className="text-[10px] font-mono text-center text-[#8dc9f6]">CLIP MASK REVEAL</div>
      </div>
    );
  }
  if (item.id === 'am-txt-underline') {
    return (
      <div className="inline-flex flex-col items-center">
        <span className="text-lg font-black text-white tracking-tight">เนื้อหาต้องหยุดดู</span>
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-1.5 w-full rounded-full bg-[#8dc9f6] origin-left mt-1"
        />
      </div>
    );
  }
  if (item.id === 'am-txt-scramble') return <LiveScrambleDemo />;

  // === 3. TIMING CURVES (Full-width rail so curve difference is unmistakable) ===
  if (item.id === 'am-spring') {
    return (
      <div className="relative w-[86%] h-12 flex items-center">
        <div className="absolute inset-x-0 h-[3px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ left: ['0%', '72%', '60%', '68%', '65%', '65%', '0%'] }}
          transition={{ duration: 2.3, times: [0, 0.28, 0.4, 0.5, 0.58, 0.85, 1], repeat: Infinity }}
          className="absolute h-8 px-3 rounded-xl bg-[#fde047] text-[#0b192c] font-black text-xs flex items-center shadow-lg"
        >
          เด้งเลย
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-smooth') {
    return (
      <div className="relative w-[86%] h-12 flex items-center">
        <div className="absolute inset-x-0 h-[3px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ left: ['0%', '68%', '68%', '0%'] }}
          transition={{ duration: 2.4, times: [0, 0.5, 0.82, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute h-8 px-3.5 rounded-full bg-[#8dc9f6] text-[#0b2858] font-black text-xs flex items-center shadow-[0_0_18px_rgba(141,201,246,0.55)]"
        >
          นุ่ม
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-snap') {
    return (
      <div className="relative w-[86%] h-12 flex items-center">
        <div className="absolute inset-x-0 h-[3px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ left: ['0%', '68%', '68%', '0%'] }}
          transition={{ duration: 1.8, times: [0, 0.12, 0.76, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
          className="absolute h-8 px-3.5 rounded-xl bg-[#a3e635] text-[#0b192c] font-black text-xs flex items-center shadow-lg"
        >
          ฉับ!
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-anticipate') {
    return (
      <div className="relative w-[86%] h-12 flex items-center">
        <div className="absolute inset-x-0 h-[3px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ left: ['16%', '4%', '70%', '70%', '16%'] }}
          transition={{ duration: 2.2, times: [0, 0.18, 0.42, 0.82, 1], ease: 'easeInOut', repeat: Infinity }}
          className="absolute h-8 px-3 rounded-xl bg-amber-400 text-[#0b192c] font-black text-xs flex items-center shadow-lg"
        >
          ถอย→พุ่ง
        </motion.div>
      </div>
    );
  }

  // === 4. IDLE ===
  if (item.id === 'am-float') {
    return (
      <motion.div
        animate={{ y: [-9, 9, -9] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[70%] rounded-2xl bg-white/15 border border-white/25 text-white py-3.5 text-center font-bold text-sm shadow-lg"
      >
        การ์ดลอยตัว ↕
      </motion.div>
    );
  }
  if (item.id === 'am-slow-zoom') {
    return (
      <div className="h-full w-full overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full bg-gradient-to-tr from-[#0f3460] via-[#2668b8] to-[#8dc9f6] flex items-center justify-center text-white font-black text-sm"
        >
          KEN BURNS 1.18×
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tilt') {
    return (
      <motion.div
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[68%] rounded-2xl bg-white text-[#0b192c] py-3.5 text-center font-black text-sm shadow-lg"
      >
        สติกเกอร์โยก
      </motion.div>
    );
  }
  if (item.id === 'am-pulse-glow') {
    return (
      <motion.div
        animate={{
          boxShadow: [
            '0 0 6px rgba(141,201,246,0.2)',
            '0 0 32px rgba(141,201,246,0.95)',
            '0 0 6px rgba(141,201,246,0.2)',
          ],
        }}
        transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[72%] rounded-2xl bg-[#102e63] border border-[#8dc9f6]/60 text-white py-3.5 text-center font-black text-sm"
      >
        GLOW PULSE
      </motion.div>
    );
  }

  // === 5. SCENE TRANSITIONS (Full-bleed Scene A → Scene B) ===
  if (item.id === 'am-tr-whip') {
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
  if (item.id === 'am-tr-zoom') {
    return (
      <div className="relative h-full w-full overflow-hidden">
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
  if (item.id === 'am-tr-wipe') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#f97316] to-[#fbbf24] flex items-center justify-center text-[#0b192c] font-black text-base">
          ฉาก A
        </div>
        <motion.div
          animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
          transition={{ duration: 2.4, times: [0, 0.42, 0.82, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-base"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-glitch') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#071734] flex items-center justify-center">
        <motion.div
          animate={{ x: [0, -7, 7, -4, 0, 0], skewX: [0, 18, -15, 7, 0, 0] }}
          transition={{ duration: 1.6, times: [0, 0.08, 0.16, 0.24, 0.32, 1], repeat: Infinity }}
          style={{ textShadow: '-4px 0 #ff2a85, 4px 0 #38bdf8' }}
          className="font-mono font-black text-xl text-white tracking-widest"
        >
          GLITCH CUT
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-iris') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f97316] to-[#fbbf24] flex items-center justify-center text-[#0b192c] font-black text-base">
          ฉาก A
        </div>
        <motion.div
          animate={{ clipPath: ['circle(0% at 50% 50%)', 'circle(100% at 50% 50%)', 'circle(100% at 50% 50%)', 'circle(0% at 50% 50%)'] }}
          transition={{ duration: 2.6, times: [0, 0.42, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-base"
        >
          ฉาก B
        </motion.div>
      </div>
    );
  }
  if (item.id === 'am-tr-split') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1d4ed8] to-[#38bdf8] flex items-center justify-center text-white font-black text-base">
          ฉาก B
        </div>
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.56, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#f97316] flex items-center justify-end pr-2 text-[#0b192c] font-black text-sm"
        >
          ฉาก
        </motion.div>
        <motion.div
          animate={{ x: ['0%', '0%', '100%', '100%'] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.56, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#fbbf24] flex items-center justify-start pl-2 text-[#0b192c] font-black text-sm"
        >
          A
        </motion.div>
      </div>
    );
  }

  // === 6. DATA & CALLOUTS ===
  if (item.id === 'am-co-counter') return <LiveCountUpDemo />;
  if (item.id === 'am-co-arrow') {
    return (
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ x: [-6, 6, -6] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-full bg-[#fde047] text-[#0b192c] px-4 py-2 font-black text-sm shadow-lg"
        >
          ดูจุดนี้ →
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.45, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="h-6 w-6 rounded-full border-2 border-[#fde047] bg-[#fde047]/30"
        />
      </div>
    );
  }
  if (item.id === 'am-co-title') {
    return (
      <div className="w-[82%] text-center space-y-1.5">
        <div className="font-mono text-[10px] tracking-[0.2em] text-[#8dc9f6]">CHAPTER 01</div>
        <div className="font-black text-base text-white leading-none">เปิดเรื่องให้หยุดดู</div>
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-1 w-full bg-[#fde047] mx-auto origin-center rounded-full"
        />
      </div>
    );
  }
  if (item.id === 'am-co-cta') {
    return (
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-full bg-rose-500 text-white px-6 py-2.5 font-black text-sm shadow-lg"
      >
        <span className="relative z-10">Subscribe 🔔</span>
        <motion.div
          animate={{ x: ['-130%', '220%'] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
        />
      </motion.div>
    );
  }
  if (item.id === 'am-co-bar') {
    return (
      <div className="flex items-end gap-3 h-20 pt-2">
        {[
          { h: '42%', color: 'bg-[#8dc9f6]/60', delay: 0 },
          { h: '68%', color: 'bg-[#8dc9f6]', delay: 0.14 },
          { h: '100%', color: 'bg-[#fde047]', delay: 0.28 },
        ].map((b, i) => (
          <div key={i} className="w-8 h-full flex items-end">
            <motion.div
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, delay: b.delay, times: [0, 0.35, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
              style={{ height: b.h }}
              className={`w-full rounded-t-lg origin-bottom ${b.color}`}
            />
          </div>
        ))}
      </div>
    );
  }

  // === 7. CAMERA MOTION (Full-bleed 16:9 Viewfinder!) ===
  if (item.id === 'am-cam-punch') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.24, 1.24, 1] }}
        transition={{ duration: 2.4, times: [0, 0.38, 0.4, 0.84, 0.86], repeat: Infinity }}
        className="h-full w-full"
      >
        <MiniCameraSubject badge="1.2x CUT" />
      </motion.div>
    );
  }
  if (item.id === 'am-cam-dolly') {
    return (
      <motion.div
        animate={{ scale: [1, 1.22] }}
        transition={{ duration: 3.2, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="h-full w-full"
      >
        <MiniCameraSubject badge="DOLLY IN" />
      </motion.div>
    );
  }
  if (item.id === 'am-cam-shake') {
    return (
      <motion.div
        animate={{
          x: [-3, 2.5, -2, 3, -1, 0],
          y: [2, -2.5, 2.5, -2, 1.5, 0],
          rotate: [-1.2, 1, -0.8, 1.1, -0.5, 0],
        }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="h-full w-full scale-110"
      >
        <MiniCameraSubject badge="HANDHELD" />
      </motion.div>
    );
  }
  if (item.id === 'am-cam-crash') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.42, 1.36, 1.36, 1], x: [0, 0, -5, 5, 0, 0] }}
        transition={{ duration: 2.0, times: [0, 0.25, 0.38, 0.46, 0.82, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        className="h-full w-full"
      >
        <MiniCameraSubject badge="CRASH!" />
      </motion.div>
    );
  }
  if (item.id === 'am-cam-tilt3d') {
    return (
      <div className="h-full w-full flex items-center justify-center" style={{ perspective: 500 }}>
        <motion.div
          animate={{ rotateY: [-22, 22, -22] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[74%] h-20 rounded-xl bg-gradient-to-br from-[#2668b8] to-[#8dc9f6] border border-white/30 flex items-center justify-center font-black text-sm text-white shadow-xl"
        >
          3D SCREEN PAN
        </motion.div>
      </div>
    );
  }

  // === 8. OVERLAYS & ACCENTS ===
  if (item.id === 'am-ov-spotlight') {
    return (
      <div className="relative h-full w-full bg-[#1e4e8c] flex items-center justify-center overflow-hidden">
        <span className="font-black text-base text-white z-10">จุดโฟกัสหลัก</span>
        <motion.div
          animate={{ opacity: [0, 0.85, 0.85, 0] }}
          transition={{ duration: 2.6, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
          style={{
            background: 'radial-gradient(circle at 50% 50%, transparent 24%, rgba(5,12,28,0.88) 64%)',
          }}
          className="absolute inset-0 pointer-events-none"
        />
      </div>
    );
  }
  if (item.id === 'am-ov-progress') {
    return (
      <div className="relative h-full w-full bg-[#071734] flex flex-col justify-between p-3">
        <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
          <motion.div
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
            className="h-full bg-gradient-to-r from-[#8dc9f6] to-[#fde047] rounded-full"
          />
        </div>
        <div className="text-center font-mono text-xs text-[#c7dcf2]">RETENTION BAR 0 → 100%</div>
        <div className="h-1" />
      </div>
    );
  }
  if (item.id === 'am-ov-notify') {
    return (
      <div className="relative h-full w-full bg-[#071734] overflow-hidden flex items-start justify-center pt-3">
        <motion.div
          animate={{ y: [-70, 0, 0, -70] }}
          transition={{ duration: 2.6, times: [0, 0.25, 0.78, 1], type: 'tween', ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[84%] rounded-2xl bg-white/95 text-[#0b192c] px-3.5 py-2.5 shadow-xl flex items-center gap-2.5"
        >
          <span className="h-7 w-7 rounded-lg bg-[#0b2858] text-[#fde047] flex items-center justify-center font-black text-xs shrink-0">
            K
          </span>
          <div className="min-w-0">
            <div className="text-[11px] font-black leading-tight">ยอดขายเข้าใหม่!</div>
            <div className="text-[10px] text-slate-600 truncate">+฿4,900 เมื่อสักครู่</div>
          </div>
        </motion.div>
      </div>
    );
  }
  // Camera Flash Impact
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#143766] to-[#2668b8] flex items-center justify-center overflow-hidden">
      <span className="font-black text-base text-white">FLASH CUT ⚡</span>
      <motion.div
        animate={{ opacity: [0, 0, 0.95, 0, 0] }}
        transition={{ duration: 1.9, times: [0, 0.36, 0.42, 0.56, 1], repeat: Infinity }}
        className="absolute inset-0 bg-white pointer-events-none"
      />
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
        m.agentTerm.toLowerCase().includes(q) ||
        m.anatomy.toLowerCase().includes(q)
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
      <div className="mx-auto max-w-[1160px] px-5 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/12">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-widest text-[#8dc9f6]">
              Atomic Motion Gallery · {ATOMIC_MOTIONS.length} ท่าเดี่ยว
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-tight">
              คลังท่าเดี่ยว — เห็นชัดทุกท่า ติดดาวแล้วนำไปปรุง
            </h1>
            <p className="text-sm text-[#c7dcf2] max-w-2xl">
              รวม {ATOMIC_MOTIONS.length} ท่าพื้นฐานบริสุทธิ์ 8 หมวด (เปิดตัว, ตัวอักษร, จังหวะ, ขยับต่อ, ทรานซิชัน, ตัวเลข/Callout, กล้อง, เอฟเฟกต์เสริม) ชอบท่าไหนติดดาว ⭐ เก็บไว้ผสมในหม้อปรุงได้เลย
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMixingPot}
            className="inline-flex items-center gap-2 rounded-full bg-[#8dc9f6] hover:bg-[#b2daf9] text-[#0b2858] px-5 py-2.5 text-xs sm:text-sm font-bold shadow-lg cursor-pointer self-start md:self-auto shrink-0"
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
                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  groupFilter === g.id
                    ? 'bg-[#8dc9f6] text-[#0b2858] border-transparent shadow'
                    : 'bg-white/8 text-[#c7dcf2] border-white/12 hover:bg-white/14'
                }`}
              >
                {g.labelTh}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 opacity-50" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหา เช่น Punch-In, ไฮไลต์, 3D..."
              className="w-full rounded-xl bg-black/25 border border-white/15 pl-8 pr-3 py-2 text-xs text-white placeholder:text-white/40 outline-none focus:border-[#8dc9f6]"
            />
          </div>
        </div>

        {/* Full-Bleed High-Fill-Ratio Animated Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => {
            const isStarred = starredIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`group rounded-[20px] overflow-hidden border flex flex-col justify-between transition ${
                  isStarred
                    ? 'bg-[#113163] border-[#fde047]/70 shadow-[0_12px_32px_rgba(253,224,71,0.14)]'
                    : 'bg-[#102b56]/80 border-white/12 hover:border-white/30'
                }`}
              >
                {/* Full-bleed Live Stage (zero wasted margin!) */}
                <div className="relative h-36 w-full bg-[#071734] flex items-center justify-center overflow-hidden border-b border-white/10">
                  <MiniMotionDemo item={item} />
                  <button
                    type="button"
                    onClick={() => onToggleStar(item.id)}
                    title={isStarred ? 'เอาดาวออก' : 'ติดดาวเก็บใส่หม้อปรุง'}
                    className={`absolute top-2.5 right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition cursor-pointer ${
                      isStarred
                        ? 'bg-[#fde047] text-[#0b192c] border-transparent shadow'
                        : 'bg-black/45 text-white/75 border-white/20 hover:text-white'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${isStarred ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Compact Info + 60fps-style Motion Anatomy + Copy Agent Term */}
                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-white leading-snug">{item.nameTh}</h3>
                      <span className="font-mono text-[10px] text-[#8dc9f6] shrink-0">
                        {item.nameEn}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#c7dcf2]/90 leading-relaxed">{item.descTh}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {/* Motion Anatomy Pill */}
                    <div className="inline-block rounded-md bg-white/8 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-[#fde047]">
                      {item.anatomy}
                    </div>
                    {/* Copyable Agent Term */}
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-[10px] text-[#cfe6ff]/80 truncate">{item.agentTerm}</code>
                      <button
                        type="button"
                        onClick={() => handleCopyTerm(item.id, item.agentTerm)}
                        className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white/10 hover:bg-white/20 px-2 py-1 text-[10px] font-bold text-[#8dc9f6] cursor-pointer"
                        title="คัดลอกชื่อเทคนิคไปบอก AI"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-300">คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>คัดลอก</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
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
