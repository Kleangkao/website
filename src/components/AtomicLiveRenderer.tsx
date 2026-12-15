import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { AtomicMotionItem } from '../data/atomicMotions';

const LiveCounter: React.FC = () => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const el = (now - start) % 2500;
      const t = Math.min(1, el / 1450);
      setVal(Math.round((1 - Math.pow(1 - t, 3)) * 100000));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono font-black text-3xl text-[#fde047] tabular-nums">
        {val >= 100000 ? '100K' : val.toLocaleString('en-US')}
      </span>
      <span className="text-[10px] text-[#c7dcf2]/80">ยอดวิว 24 ชม.</span>
    </div>
  );
};

const LiveTypeStep: React.FC = () => {
  const str = 'AI Motion Lab 2026';
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((p) => (p >= str.length + 6 ? 0 : p + 1)), 90);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="font-mono font-bold text-sm text-white">
      {str.slice(0, Math.min(n, str.length))}
    </span>
  );
};

const LiveScramble: React.FC = () => {
  const target = 'KLEANGKAO';
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%';
  const [out, setOut] = useState(target);
  useEffect(() => {
    let s = 0;
    const id = window.setInterval(() => {
      s = (s + 1) % 26;
      const locked = s >= 15 ? target.length : Math.floor((s / 15) * target.length);
      setOut(
        target
          .split('')
          .map((c, i) => (i < locked ? c : glyphs[(s * 7 + i * 11) % glyphs.length]))
          .join('')
      );
    }, 80);
    return () => window.clearInterval(id);
  }, []);
  return <span className="font-mono font-black text-xl tracking-[0.14em] text-[#8dc9f6]">{out}</span>;
};

const LiveWordHighlight: React.FC = () => {
  const words = ['หยุดดู', 'คลิปนี้', '3 วิ!'];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIdx((p) => (p + 1) % words.length), 600);
    return () => window.clearInterval(id);
  }, [words.length]);
  return (
    <div className="flex items-center gap-1.5">
      {words.map((w, i) => (
        <span
          key={w}
          className={`px-2 py-0.5 rounded-md text-sm font-black transition-colors ${
            i === idx ? 'bg-[#fde047] text-[#0b192c]' : 'text-white/55'
          }`}
        >
          {w}
        </span>
      ))}
    </div>
  );
};

const LivePhraseFlip: React.FC = () => {
  const words = ['เร็วกว่า', 'คมกว่า', 'ชัดกว่า'];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIdx((p) => (p + 1) % words.length), 1000);
    return () => window.clearInterval(id);
  }, [words.length]);
  return (
    <div style={{ perspective: 400 }}>
      <motion.div
        key={idx}
        initial={{ rotateX: 85, opacity: 0 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="rounded-xl bg-[#fde047] text-[#0b192c] px-4 py-2 font-black text-base"
      >
        {words[idx]}
      </motion.div>
    </div>
  );
};

const CamFrame: React.FC<{ label: string }> = ({ label }) => (
  <div className="relative h-full w-full bg-gradient-to-b from-[#1e4e8c] via-[#2c6cb0] to-[#0b1f3d] flex items-center justify-center">
    <div className="absolute bottom-0 inset-x-0 h-7 bg-[#071734]/80" />
    <div className="absolute top-2 left-2.5 flex items-center gap-1 text-[8px] font-mono text-rose-300">
      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
      REC
    </div>
    <div className="flex flex-col items-center translate-y-1.5">
      <div className="h-7 w-7 rounded-full bg-[#fde047]" />
      <div className="h-6 w-12 rounded-t-full bg-[#8dc9f6] mt-0.5" />
    </div>
    <span className="absolute bottom-1.5 right-2.5 font-mono text-[8px] font-bold text-white/80">
      {label}
    </span>
  </div>
);

/** Dedicated 100% pure live demo for each of the 81 audited atomic motions */
export const AtomicLiveRenderer: React.FC<{ item: AtomicMotionItem }> = ({ item }) => {
  const { id } = item;

  // === 1. POSITION & SLIDE (6) ===
  if (id === 'am-slide-up') {
    return (
      <motion.div
        animate={{ y: [36, 0, 0, 36] }}
        transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="w-[70%] rounded-xl bg-[#8dc9f6] text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        SLIDE Y ↑
      </motion.div>
    );
  }
  if (id === 'am-slide-mask') {
    return (
      <div className="w-[78%] h-14 overflow-hidden rounded-xl border border-white/20 bg-[#0b224b] flex items-center justify-center">
        <motion.div
          animate={{ y: [56, 0, 0, 56] }}
          transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[88%] rounded-lg bg-[#fde047] text-[#0b192c] py-2 text-center font-black text-xs"
        >
          MASKED SLIDE
        </motion.div>
      </div>
    );
  }
  if (id === 'am-pos-diag') {
    return (
      <motion.div
        animate={{ x: [-55, 0, 0, -55], y: [36, 0, 0, 36] }}
        transition={{ duration: 2.2, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="rounded-xl bg-[#8dc9f6] text-[#0b2858] px-4 py-2.5 font-black text-xs shadow"
      >
        DIAGONAL ↗
      </motion.div>
    );
  }
  if (id === 'am-pos-arc') {
    return (
      <motion.div
        animate={{ x: [-56, 0, 56, -56], y: [24, -22, 24, 24] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.7, 1], ease: 'easeInOut', repeat: Infinity }}
        className="h-9 w-9 rounded-full bg-[#fde047] text-[#0b192c] font-black text-[10px] flex items-center justify-center shadow-lg"
      >
        ARC
      </motion.div>
    );
  }
  if (id === 'am-pos-stagger') {
    return (
      <div className="w-[76%] space-y-1.5">
        {['01', '02', '03'].map((n, i) => (
          <motion.div
            key={n}
            animate={{ x: [-80, 0, 0, -80] }}
            transition={{ duration: 2.4, delay: i * 0.1, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className="h-5 rounded-md bg-[#8dc9f6]/90 text-[#0b2858] px-2.5 flex items-center font-mono font-black text-[10px]"
          >
            ITEM {n}
          </motion.div>
        ))}
      </div>
    );
  }
  if (id === 'am-pos-parallax') {
    return (
      <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ x: [-14, 14, -14] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-20 w-36 rounded-xl bg-white/10 border border-white/15 flex items-start p-2 text-[9px] font-mono text-white/60"
        >
          BG 0.4×
        </motion.div>
        <motion.div
          animate={{ x: [-38, 38, -38] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-xl bg-[#fde047] text-[#0b192c] px-3.5 py-2 font-black text-xs shadow-xl"
        >
          FG 1.4×
        </motion.div>
      </div>
    );
  }

  // === 2. SCALE & ZOOM (6) ===
  if (id === 'am-scale-up') {
    return (
      <motion.div
        animate={{ scale: [0.38, 1.06, 1, 1, 0.38] }}
        transition={{ duration: 2.2, times: [0, 0.28, 0.38, 0.8, 1], repeat: Infinity }}
        className="w-[68%] rounded-2xl bg-[#fde047] text-[#0b192c] py-3 text-center font-black text-sm shadow"
      >
        SCALE POP
      </motion.div>
    );
  }
  if (id === 'am-scale-down') {
    return (
      <motion.div
        animate={{ scale: [1.65, 1, 1, 1.65] }}
        transition={{ duration: 2.2, times: [0, 0.24, 0.8, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        className="w-[64%] rounded-2xl bg-[#8dc9f6] text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        SLAM 1.6→1
      </motion.div>
    );
  }
  if (id === 'am-scale-squash') {
    return (
      <motion.div
        animate={{ scaleX: [1, 1.32, 0.82, 1.08, 1], scaleY: [1, 0.72, 1.24, 0.94, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.5 }}
        className="rounded-2xl bg-[#a3e635] text-[#0b192c] px-5 py-3 font-black text-xs shadow"
      >
        SQUASH
      </motion.div>
    );
  }
  if (id === 'am-slow-zoom') {
    return (
      <div className="h-full w-full overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full bg-gradient-to-tr from-[#0f3460] via-[#2668b8] to-[#8dc9f6] flex items-center justify-center text-white font-black text-sm"
        >
          KEN BURNS
        </motion.div>
      </div>
    );
  }
  if (id === 'am-scale-pulse') {
    return (
      <motion.div
        animate={{ scale: [1, 1.14, 1] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-full bg-rose-500 text-white px-5 py-2.5 font-black text-xs shadow-lg"
      >
        PULSE BEAT
      </motion.div>
    );
  }
  if (id === 'am-scale-axis') {
    return (
      <div className="w-[78%] space-y-2">
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.35, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-4 w-full rounded-full bg-[#fde047] origin-left"
        />
        <div className="text-[10px] font-mono text-white/70 text-center">ScaleX 0 → 1</div>
      </div>
    );
  }

  // === 3. ROTATION & 3D (7) ===
  if (id === 'am-rotate') {
    return (
      <motion.div
        animate={{ rotate: [-22, 0, 0, -22] }}
        transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="w-[66%] rounded-2xl bg-white text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        ROTATE IN
      </motion.div>
    );
  }
  if (id === 'am-rot-flip3d') {
    return (
      <div style={{ perspective: 500 }}>
        <motion.div
          animate={{ rotateY: [0, 180, 180, 0] }}
          transition={{ duration: 2.6, times: [0, 0.4, 0.8, 1], repeat: Infinity }}
          className="w-32 h-16 rounded-xl bg-gradient-to-r from-[#8dc9f6] to-[#fde047] text-[#0b192c] font-black text-xs flex items-center justify-center shadow-lg"
        >
          FLIP 180°
        </motion.div>
      </div>
    );
  }
  if (id === 'am-rot-tilt3d') {
    return (
      <div style={{ perspective: 500 }}>
        <motion.div
          animate={{ rotateY: [-22, 22, -22] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-36 h-16 rounded-xl bg-gradient-to-br from-[#2668b8] to-[#8dc9f6] border border-white/30 text-white font-black text-xs flex items-center justify-center shadow-xl"
        >
          3D TILT ±22°
        </motion.div>
      </div>
    );
  }
  if (id === 'am-rot-cube') {
    return (
      <div className="relative h-full w-full overflow-hidden" style={{ perspective: 500 }}>
        <motion.div
          animate={{ rotateY: [0, 0, -90, -90], opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.58, 1], repeat: Infinity }}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-0 bg-[#f97316] flex items-center justify-center text-[#0b192c] font-black text-sm"
        >
          FACE A
        </motion.div>
        <motion.div
          animate={{ rotateY: [90, 90, 0, 0], opacity: [0, 0, 1, 1] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.58, 1], repeat: Infinity }}
          style={{ transformOrigin: 'right center' }}
          className="absolute inset-0 bg-[#2668b8] flex items-center justify-center text-white font-black text-sm"
        >
          FACE B
        </motion.div>
      </div>
    );
  }
  if (id === 'am-rot-swing') {
    return (
      <motion.div
        animate={{ rotate: [16, -12, 8, -4, 0, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.4 }}
        style={{ transformOrigin: 'top center' }}
        className="rounded-xl bg-[#fde047] text-[#0b192c] px-5 py-2.5 font-black text-xs shadow"
      >
        PENDULUM
      </motion.div>
    );
  }
  if (id === 'am-rot-hinge') {
    return (
      <motion.div
        animate={{ rotate: [0, 62, 48, 72, 0], y: [0, 0, 0, 50, 0], opacity: [1, 1, 1, 0, 1] }}
        transition={{ duration: 2.5, times: [0, 0.3, 0.45, 0.78, 1], repeat: Infinity }}
        style={{ transformOrigin: 'top left' }}
        className="rounded-xl bg-white text-[#0b2858] px-4 py-2 font-black text-xs shadow"
      >
        HINGE DROP
      </motion.div>
    );
  }
  if (id === 'am-rot-roll') {
    return (
      <motion.div
        animate={{ x: [-90, 0, 0, 90], rotate: [-180, 0, 0, 180] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.76, 1], repeat: Infinity }}
        className="h-12 w-12 rounded-2xl bg-[#8dc9f6] text-[#0b2858] font-black text-[10px] flex items-center justify-center shadow"
      >
        ROLL
      </motion.div>
    );
  }

  // === 4. OPACITY, BLUR & FILTER (8) ===
  if (id === 'am-fade') {
    return (
      <motion.div
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="w-[70%] rounded-2xl bg-white text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        OPACITY 0→1
      </motion.div>
    );
  }
  if (id === 'am-blur') {
    return (
      <motion.div
        animate={{ filter: ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(8px)'] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="w-[70%] rounded-2xl bg-white/15 border border-white/25 text-white py-3 text-center font-black text-sm"
      >
        RACK FOCUS
      </motion.div>
    );
  }
  if (id === 'am-flt-mblur') {
    return (
      <motion.div
        animate={{ x: [-95, 0, 0, 95], filter: ['blur(7px)', 'blur(0px)', 'blur(0px)', 'blur(7px)'] }}
        transition={{ duration: 2.0, times: [0, 0.25, 0.75, 1], repeat: Infinity }}
        className="rounded-xl bg-[#fde047] text-[#0b192c] px-4 py-2.5 font-black text-xs shadow"
      >
        SPEED BLUR →
      </motion.div>
    );
  }
  if (id === 'am-flt-contrast') {
    return (
      <motion.div
        animate={{ filter: ['contrast(1) brightness(1)', 'contrast(1.8) brightness(1.35)', 'contrast(1) brightness(1)'] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="w-[72%] rounded-xl bg-gradient-to-r from-[#2668b8] to-[#f97316] py-3 text-center font-black text-xs text-white"
      >
        CONTRAST POP
      </motion.div>
    );
  }
  if (id === 'am-flt-gray') {
    return (
      <motion.div
        animate={{ filter: ['grayscale(100%)', 'grayscale(0%)', 'grayscale(0%)', 'grayscale(100%)'] }}
        transition={{ duration: 2.6, times: [0, 0.4, 0.8, 1], repeat: Infinity }}
        className="h-full w-full bg-gradient-to-br from-[#f97316] via-[#ec4899] to-[#38bdf8] flex items-center justify-center font-black text-sm text-white"
      >
        B&W → COLOR
      </motion.div>
    );
  }
  if (id === 'am-flt-dim') {
    return (
      <div className="relative h-full w-full bg-[#2668b8] flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0, 0.75, 0.75, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 bg-black"
        />
        <span className="relative z-10 rounded-lg bg-white text-[#0b2858] px-3 py-1.5 font-black text-xs shadow">
          DIM BG 75%
        </span>
      </div>
    );
  }
  if (id === 'am-flt-glow') {
    return (
      <motion.div
        animate={{ boxShadow: ['0 0 0px rgba(141,201,246,0)', '0 0 32px rgba(141,201,246,0.95)', '0 0 0px rgba(141,201,246,0)'] }}
        transition={{ duration: 2.0, repeat: Infinity }}
        className="w-[68%] rounded-xl bg-[#102e63] border border-[#8dc9f6]/60 text-white py-3 text-center font-black text-xs"
      >
        GLOW HALO
      </motion.div>
    );
  }
  if (id === 'am-flt-rgb') {
    return (
      <motion.div
        animate={{ x: [0, -5, 5, -3, 0, 0], skewX: [0, 14, -12, 0, 0, 0] }}
        transition={{ duration: 1.6, times: [0, 0.08, 0.16, 0.24, 0.32, 1], repeat: Infinity }}
        style={{ textShadow: '-4px 0 #ff2a85, 4px 0 #38bdf8' }}
        className="font-mono font-black text-xl text-white"
      >
        RGB SPLIT
      </motion.div>
    );
  }

  // === 5. CLIP-PATH & MASK REVEAL (7) ===
  if (id === 'am-tr-wipe') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#f97316] flex items-center justify-center text-[#0b192c] font-black text-sm">ฉาก A</div>
        <motion.div
          animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
          transition={{ duration: 2.4, times: [0, 0.4, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#2668b8] flex items-center justify-center text-white font-black text-sm"
        >
          LINEAR WIPE
        </motion.div>
      </div>
    );
  }
  if (id === 'am-msk-diag') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#f97316] flex items-center justify-center text-[#0b192c] font-black text-sm">ฉาก A</div>
        <motion.div
          animate={{
            clipPath: [
              'polygon(0 0, 0 0, 0 100%, 0 100%)',
              'polygon(0 0, 130% 0, 100% 100%, 0 100%)',
              'polygon(0 0, 130% 0, 100% 100%, 0 100%)',
              'polygon(0 0, 0 0, 0 100%, 0 100%)',
            ],
          }}
          transition={{ duration: 2.4, times: [0, 0.42, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#1d4ed8] flex items-center justify-center text-white font-black text-sm"
        >
          DIAGONAL 45°
        </motion.div>
      </div>
    );
  }
  if (id === 'am-msk-iris') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#f97316] flex items-center justify-center text-[#0b192c] font-black text-sm">ฉาก A</div>
        <motion.div
          animate={{ clipPath: ['circle(0% at 50% 50%)', 'circle(100% at 50% 50%)', 'circle(100% at 50% 50%)', 'circle(0% at 50% 50%)'] }}
          transition={{ duration: 2.5, times: [0, 0.42, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#1d4ed8] flex items-center justify-center text-white font-black text-sm"
        >
          IRIS CIRCLE
        </motion.div>
      </div>
    );
  }
  if (id === 'am-msk-split') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#1d4ed8] flex items-center justify-center text-white font-black text-sm">REVEAL</div>
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'] }}
          transition={{ duration: 2.4, times: [0, 0.32, 0.56, 1], repeat: Infinity }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#f97316]"
        />
        <motion.div
          animate={{ x: ['0%', '0%', '100%', '100%'] }}
          transition={{ duration: 2.4, times: [0, 0.32, 0.56, 1], repeat: Infinity }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#fbbf24]"
        />
      </div>
    );
  }
  if (id === 'am-msk-inset') {
    return (
      <motion.div
        animate={{ clipPath: ['inset(34% 34% 34% 34% round 16px)', 'inset(0% 0% 0% 0% round 0px)', 'inset(0% 0% 0% 0% round 0px)', 'inset(34% 34% 34% 34% round 16px)'] }}
        transition={{ duration: 2.5, times: [0, 0.4, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="h-full w-full bg-gradient-to-br from-[#2668b8] to-[#8dc9f6] flex items-center justify-center font-black text-sm text-[#0b2858]"
      >
        INSET EXPAND
      </motion.div>
    );
  }
  if (id === 'am-msk-torn') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#1d4ed8] flex items-center justify-center font-black text-xs text-white">
        PHOTO LAYER
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.65, 1], ease: (t: number) => Math.floor(t * 6) / 6, repeat: Infinity }}
          className="absolute inset-0 bg-[#f5efe0] text-[#0b192c] flex items-center justify-center font-black text-xs border-r-4 border-dashed border-[#0b192c]/40"
        >
          TORN PAPER
        </motion.div>
      </div>
    );
  }
  if (id === 'am-msk-spot') {
    return (
      <div className="relative h-full w-full bg-[#1e4e8c] flex items-center justify-center">
        <span className="font-black text-sm text-white z-10">SPOTLIGHT</span>
        <motion.div
          animate={{ opacity: [0, 0.88, 0.88, 0] }}
          transition={{ duration: 2.5, times: [0, 0.35, 0.8, 1], repeat: Infinity }}
          style={{ background: 'radial-gradient(circle at 50% 50%, transparent 24%, rgba(5,12,28,0.9) 62%)' }}
          className="absolute inset-0"
        />
      </div>
    );
  }

  // === 6. TIMING, EASING & FRAME RATE (9) ===
  if (id === 'am-smooth' || id === 'am-snap' || id === 'am-spring' || id === 'am-tm-stiff' || id === 'am-tm-ant' || id === 'am-tm-bounce' || id === 'am-tm-elastic' || id === 'am-tm-12fps' || id === 'am-tm-cut') {
    const cfg: Record<string, { label: string; color: string; anim: string[]; times?: number[]; ease?: ((t: number) => number) | [number, number, number, number]; dur: number }> = {
      'am-smooth': { label: 'EXPO OUT', color: 'bg-[#8dc9f6] text-[#0b2858]', anim: ['0%', '62%', '62%', '0%'], times: [0, 0.5, 0.82, 1], ease: [0.16, 1, 0.3, 1], dur: 2.3 },
      'am-snap': { label: '180MS', color: 'bg-[#a3e635] text-[#0b192c]', anim: ['0%', '62%', '62%', '0%'], times: [0, 0.12, 0.78, 1], ease: [0.22, 1, 0.36, 1], dur: 1.8 },
      'am-spring': { label: 'SPRING', color: 'bg-[#fde047] text-[#0b192c]', anim: ['0%', '70%', '56%', '65%', '62%', '62%', '0%'], times: [0, 0.28, 0.4, 0.5, 0.58, 0.84, 1], dur: 2.3 },
      'am-tm-stiff': { label: 'STIFF', color: 'bg-white text-[#0b2858]', anim: ['0%', '62%', '62%', '0%'], times: [0, 0.28, 0.82, 1], ease: [0.2, 0.9, 0.3, 1], dur: 2.1 },
      'am-tm-ant': { label: 'PULL→GO', color: 'bg-amber-400 text-[#0b192c]', anim: ['16%', '2%', '66%', '66%', '16%'], times: [0, 0.18, 0.42, 0.82, 1], dur: 2.2 },
      'am-tm-bounce': { label: 'BOUNCE', color: 'bg-rose-400 text-white', anim: ['0%', '64%', '48%', '64%', '56%', '64%', '0%'], times: [0, 0.3, 0.44, 0.56, 0.66, 0.76, 1], dur: 2.4 },
      'am-tm-elastic': { label: 'ELASTIC', color: 'bg-violet-400 text-[#0b192c]', anim: ['0%', '74%', '46%', '68%', '58%', '62%', '0%'], times: [0, 0.24, 0.38, 0.5, 0.62, 0.74, 1], dur: 2.4 },
      'am-tm-12fps': { label: '12FPS', color: 'bg-[#f5efe0] text-[#0b192c]', anim: ['0%', '62%', '62%', '0%'], times: [0, 0.5, 0.82, 1], ease: (t: number) => Math.floor(t * 6) / 6, dur: 2.2 },
      'am-tm-cut': { label: '0MS CUT', color: 'bg-[#fde047] text-[#0b192c]', anim: ['0%', '0%', '62%', '62%', '0%'], times: [0, 0.42, 0.43, 0.84, 0.85], dur: 2.0 },
    };
    const c = cfg[id] ?? cfg['am-smooth'];
    return (
      <div className="relative w-[86%] h-12 flex items-center">
        <div className="absolute inset-x-0 h-[3px] bg-white/15 rounded-full" />
        <motion.div
          animate={{ left: c.anim }}
          transition={{ duration: c.dur, times: c.times, ease: c.ease, repeat: Infinity }}
          className={`absolute h-8 px-2.5 rounded-xl font-black text-[10px] flex items-center shadow ${c.color}`}
        >
          {c.label}
        </motion.div>
      </div>
    );
  }

  // === 7. KINETIC TEXT & CHARACTER (10) ===
  if (id === 'am-txt-word') return <LiveWordHighlight />;
  if (id === 'am-txt-char') {
    return (
      <div className="flex gap-0.5 overflow-hidden">
        {'STAGGER'.split('').map((ch, i) => (
          <motion.span
            key={i}
            animate={{ y: [24, 0, 0, 24] }}
            transition={{ duration: 2.2, delay: i * 0.05, times: [0, 0.3, 0.8, 1], repeat: Infinity }}
            className="text-lg font-black text-[#fde047]"
          >
            {ch}
          </motion.span>
        ))}
      </div>
    );
  }
  if (id === 'am-txt-type') return <LiveTypeStep />;
  if (id === 'am-txt-caret') {
    return (
      <div className="font-mono text-base font-bold text-white flex items-center">
        <span>TYPING</span>
        <motion.span
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, times: [0, 0.49, 0.5, 1], repeat: Infinity }}
          className="inline-block w-1 h-5 bg-[#fde047] ml-1"
        />
      </div>
    );
  }
  if (id === 'am-txt-scramble') return <LiveScramble />;
  if (id === 'am-txt-track') {
    return (
      <motion.div
        animate={{ letterSpacing: ['-0.06em', '0.18em', '0.18em', '-0.06em'] }}
        transition={{ duration: 2.4, times: [0, 0.4, 0.8, 1], repeat: Infinity }}
        className="text-base font-black text-white"
      >
        TRACKING
      </motion.div>
    );
  }
  if (id === 'am-txt-weight') {
    return (
      <motion.div
        animate={{ fontWeight: [300, 900, 900, 300] }}
        transition={{ duration: 2.2, times: [0, 0.4, 0.8, 1], repeat: Infinity }}
        className="text-xl text-[#8dc9f6]"
      >
        WEIGHT
      </motion.div>
    );
  }
  if (id === 'am-txt-marker') {
    return (
      <div className="relative px-3 py-1">
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.34, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 rounded bg-[#fde047] origin-left"
        />
        <span className="relative z-10 text-base font-black text-[#0b192c]">จุดขายสำคัญ</span>
      </div>
    );
  }
  if (id === 'am-txt-underline') {
    return (
      <div className="inline-flex flex-col items-center">
        <span className="text-base font-black text-white">เส้นใต้ไหลออก</span>
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.34, 0.8, 1], repeat: Infinity }}
          className="h-1.5 w-full rounded-full bg-[#8dc9f6] origin-left mt-1"
        />
      </div>
    );
  }
  if (id === 'am-txt-rot3d') return <LivePhraseFlip />;

  // === 8. ATTENTION, SHAKE & LOOP (9) ===
  if (id === 'am-float') {
    return (
      <motion.div
        animate={{ y: [-9, 9, -9] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[68%] rounded-2xl bg-white/15 border border-white/25 text-white py-3 text-center font-bold text-xs"
      >
        FLOAT ↕
      </motion.div>
    );
  }
  if (id === 'am-tilt') {
    return (
      <motion.div
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[66%] rounded-2xl bg-white text-[#0b192c] py-3 text-center font-black text-xs shadow"
      >
        WIGGLE ±5°
      </motion.div>
    );
  }
  if (id === 'am-lp-shake') {
    return (
      <motion.div
        animate={{ x: [0, -7, 7, -5, 5, -2, 0, 0] }}
        transition={{ duration: 1.5, times: [0, 0.08, 0.16, 0.24, 0.32, 0.4, 0.48, 1], repeat: Infinity }}
        className="rounded-xl bg-rose-500 text-white px-5 py-2.5 font-black text-xs shadow"
      >
        IMPACT SHAKE
      </motion.div>
    );
  }
  if (id === 'am-lp-rubber') {
    return (
      <motion.div
        animate={{ scaleX: [1, 1.25, 0.75, 1.15, 0.95, 1], scaleY: [1, 0.75, 1.25, 0.85, 1.05, 1] }}
        transition={{ duration: 1.7, repeat: Infinity, repeatDelay: 0.5 }}
        className="rounded-xl bg-[#fde047] text-[#0b192c] px-5 py-2.5 font-black text-xs shadow"
      >
        RUBBERBAND
      </motion.div>
    );
  }
  if (id === 'am-lp-tada') {
    return (
      <motion.div
        animate={{ scale: [1, 0.9, 1.12, 1.12, 1.12, 1], rotate: [0, -4, 4, -4, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6 }}
        className="rounded-xl bg-[#a3e635] text-[#0b192c] px-5 py-2.5 font-black text-xs shadow"
      >
        TADA! 🎉
      </motion.div>
    );
  }
  if (id === 'am-lp-heart') {
    return (
      <motion.div
        animate={{ scale: [1, 1.18, 1, 1.18, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.14, 0.28, 0.42, 0.65, 1], repeat: Infinity }}
        className="rounded-full bg-rose-500 text-white px-5 py-2.5 font-black text-xs shadow"
      >
        ♥ HEARTBEAT
      </motion.div>
    );
  }
  if (id === 'am-lp-shimmer') {
    return (
      <div className="relative overflow-hidden rounded-full bg-rose-500 text-white px-5 py-2.5 font-black text-xs shadow">
        <span className="relative z-10">SHIMMER ✨</span>
        <motion.div
          animate={{ x: ['-130%', '220%'] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.7 }}
          className="pointer-events-none absolute inset-y-0 w-9 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
      </div>
    );
  }
  if (id === 'am-lp-radar') {
    return (
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 2.4], opacity: [0.85, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="absolute h-8 w-8 rounded-full border-2 border-[#fde047]"
        />
        <div className="h-5 w-5 rounded-full bg-[#fde047] shadow" />
      </div>
    );
  }
  if (id === 'am-lp-glow') {
    return (
      <motion.div
        animate={{ boxShadow: ['0 0 6px rgba(141,201,246,0.2)', '0 0 30px rgba(141,201,246,0.95)', '0 0 6px rgba(141,201,246,0.2)'] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-[68%] rounded-xl bg-[#102e63] border border-[#8dc9f6]/60 text-white py-3 text-center font-black text-xs"
      >
        GLOW PULSE
      </motion.div>
    );
  }

  // === 9. SVG STROKE, PATH & DATA (9) ===
  if (id === 'am-dt-line') {
    return (
      <svg viewBox="0 0 180 50" className="w-[82%] h-14">
        <motion.path
          d="M 10 38 Q 60 6 110 28 T 170 14"
          fill="none"
          stroke="#8dc9f6"
          strokeWidth="4"
          strokeLinecap="round"
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.45, 0.8, 1], repeat: Infinity }}
        />
      </svg>
    );
  }
  if (id === 'am-dt-circle') {
    return (
      <div className="relative flex items-center justify-center">
        <span className="text-sm font-black text-white">โฟกัสจุดนี้</span>
        <svg viewBox="0 0 150 56" className="absolute w-36 h-14">
          <motion.ellipse
            cx="75"
            cy="28"
            rx="65"
            ry="20"
            fill="none"
            stroke="#fde047"
            strokeWidth="3.5"
            strokeLinecap="round"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, times: [0, 0.42, 0.8, 1], repeat: Infinity }}
          />
        </svg>
      </div>
    );
  }
  if (id === 'am-dt-check') {
    return (
      <svg viewBox="0 0 64 64" className="h-16 w-16">
        <circle cx="32" cy="32" r="26" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="2.5" />
        <motion.path
          d="M 20 33 L 28 41 L 45 23"
          fill="none"
          stroke="#34d399"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.36, 0.8, 1], repeat: Infinity }}
        />
      </svg>
    );
  }
  if (id === 'am-co-counter') return <LiveCounter />;
  if (id === 'am-co-bar') {
    return (
      <div className="flex items-end gap-2.5 h-20">
        {['45%', '72%', '100%'].map((h, i) => (
          <div key={i} className="w-7 h-full flex items-end">
            <motion.div
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, delay: i * 0.12, times: [0, 0.35, 0.8, 1], repeat: Infinity }}
              style={{ height: h }}
              className={`w-full rounded-t-md origin-bottom ${i === 2 ? 'bg-[#fde047]' : 'bg-[#8dc9f6]'}`}
            />
          </div>
        ))}
      </div>
    );
  }
  if (id === 'am-dt-ring') {
    return (
      <div className="relative flex items-center justify-center">
        <svg viewBox="0 0 72 72" className="h-20 w-20 -rotate-90">
          <circle cx="36" cy="36" r="26" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="7" />
          <motion.circle
            cx="36"
            cy="36"
            r="26"
            fill="none"
            stroke="#8dc9f6"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="163"
            animate={{ strokeDashoffset: [163, 24, 24, 163] }}
            transition={{ duration: 2.4, times: [0, 0.45, 0.8, 1], repeat: Infinity }}
          />
        </svg>
        <span className="absolute font-mono font-black text-xs text-[#fde047]">86%</span>
      </div>
    );
  }
  if (id === 'am-dt-spark') {
    return (
      <svg viewBox="0 0 180 60" className="w-[82%] h-16">
        <motion.path
          d="M 8 50 L 45 38 L 82 44 L 125 20 L 170 10"
          fill="none"
          stroke="#fde047"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, times: [0, 0.46, 0.82, 1], repeat: Infinity }}
        />
      </svg>
    );
  }
  if (id === 'am-dt-map') {
    return (
      <svg viewBox="0 0 180 64" className="w-[84%] h-16">
        <motion.path
          d="M 18 48 Q 90 6 162 28"
          fill="none"
          stroke="#fde047"
          strokeWidth="3"
          strokeDasharray="6 4"
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 2.5, times: [0, 0.48, 0.82, 1], repeat: Infinity }}
        />
        <circle cx="18" cy="48" r="5" fill="#8dc9f6" />
        <circle cx="162" cy="28" r="5" fill="#f97316" />
      </svg>
    );
  }
  if (id === 'am-dt-wave') {
    return (
      <div className="flex items-center gap-1.5 h-12">
        {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.75].map((h, i) => (
          <motion.div
            key={i}
            animate={{ scaleY: [0.25, h, 0.3, h * 0.8, 0.25] }}
            transition={{ duration: 1.1, delay: i * 0.08, repeat: Infinity }}
            className="w-1.5 h-10 rounded-full bg-[#8dc9f6]"
          />
        ))}
      </div>
    );
  }

  // === 10. CAMERA & OVERLAY PRIMITIVES (10) ===
  if (id === 'am-cam-punch') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.24, 1.24, 1] }}
        transition={{ duration: 2.4, times: [0, 0.38, 0.4, 0.84, 0.86], repeat: Infinity }}
        className="h-full w-full"
      >
        <CamFrame label="1.22× CUT" />
      </motion.div>
    );
  }
  if (id === 'am-cam-dolly') {
    return (
      <motion.div
        animate={{ scale: [1, 1.22] }}
        transition={{ duration: 3.2, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="h-full w-full"
      >
        <CamFrame label="DOLLY" />
      </motion.div>
    );
  }
  if (id === 'am-tr-whip') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'], filter: ['blur(0px)', 'blur(0px)', 'blur(8px)', 'blur(0px)'] }}
          transition={{ duration: 2.2, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#f97316] flex items-center justify-center font-black text-sm text-[#0b192c]"
        >
          SHOT A
        </motion.div>
        <motion.div
          animate={{ x: ['100%', '100%', '0%', '0%'], filter: ['blur(8px)', 'blur(8px)', 'blur(0px)', 'blur(0px)'] }}
          transition={{ duration: 2.2, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#2668b8] flex items-center justify-center font-black text-sm text-white"
        >
          SHOT B
        </motion.div>
      </div>
    );
  }
  if (id === 'am-cam-crash') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.42, 1.36, 1.36, 1], x: [0, 0, -5, 5, 0, 0] }}
        transition={{ duration: 2.0, times: [0, 0.25, 0.38, 0.46, 0.82, 1], repeat: Infinity }}
        className="h-full w-full"
      >
        <CamFrame label="CRASH!" />
      </motion.div>
    );
  }
  if (id === 'am-cam-shake') {
    return (
      <motion.div
        animate={{ x: [-3, 2.5, -2, 3, 0], y: [2, -2.5, 2, -2, 0], rotate: [-1.1, 1, -0.8, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="h-full w-full scale-110"
      >
        <CamFrame label="HANDHELD" />
      </motion.div>
    );
  }
  if (id === 'am-cam-dutch') {
    return (
      <motion.div
        animate={{ rotate: [0, 6, 6, 0], scale: [1.06, 1.16, 1.16, 1.06] }}
        transition={{ duration: 2.6, times: [0, 0.45, 0.8, 1], repeat: Infinity }}
        className="h-full w-full"
      >
        <CamFrame label="DUTCH +6°" />
      </motion.div>
    );
  }
  if (id === 'am-ov-grain') {
    return (
      <div className="h-full w-full bg-[#1e293b] flex flex-col justify-between">
        <div className="h-3.5 bg-black" />
        <span className="text-center font-mono text-[11px] tracking-[0.2em] text-amber-200">2.35:1 FILM</span>
        <div className="h-3.5 bg-black" />
      </div>
    );
  }
  if (id === 'am-ov-burn') {
    return (
      <div className="relative h-full w-full bg-[#143766] flex items-center justify-center">
        <span className="font-black text-xs text-white">FILM BURN</span>
        <motion.div
          animate={{ opacity: [0, 0, 0.95, 0, 0] }}
          transition={{ duration: 2.2, times: [0, 0.35, 0.48, 0.68, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-tr from-[#ea580c] via-[#fde047] to-[#fb923c] mix-blend-screen"
        />
      </div>
    );
  }
  if (id === 'am-ov-flash') {
    return (
      <div className="relative h-full w-full bg-[#2668b8] flex items-center justify-center">
        <span className="font-black text-xs text-white">FLASH 120MS ⚡</span>
        <motion.div
          animate={{ opacity: [0, 0, 0.95, 0, 0] }}
          transition={{ duration: 1.9, times: [0, 0.36, 0.42, 0.56, 1], repeat: Infinity }}
          className="absolute inset-0 bg-white"
        />
      </div>
    );
  }
  // Retention Progress Bar
  return (
    <div className="h-full w-full bg-[#071734] flex flex-col justify-between p-3">
      <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
        <motion.div
          animate={{ width: ['0%', '100%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          className="h-full bg-gradient-to-r from-[#8dc9f6] to-[#fde047]"
        />
      </div>
      <span className="text-center font-mono text-[10px] text-[#c7dcf2]">PROGRESS 0→100%</span>
      <div className="h-1" />
    </div>
  );
};
