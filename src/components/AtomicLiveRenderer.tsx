import React from 'react';
import { motion } from 'framer-motion';
import type { MotionModifier } from '../data/motionLibrary';

/** Dedicated pure live demo for each of the 24 executable motion modifiers */
export const AtomicLiveRenderer: React.FC<{ item: MotionModifier }> = ({ item }) => {
  const { id } = item;

  // === STAGE 01: POSITION & SLIDE (3) ===
  if (id === 'am-slide-up') {
    return (
      <motion.div
        animate={{ y: [36, 0, 0, 36] }}
        transition={{ duration: 2.2, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="w-[70%] rounded-xl bg-[#8dc9f6] text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        SLIDE UP ↑
      </motion.div>
    );
  }
  if (id === 'am-slide-left') {
    return (
      <motion.div
        animate={{ x: [-64, 0, 0, -64] }}
        transition={{ duration: 2.2, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="w-[70%] rounded-xl bg-[#8dc9f6] text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        SLIDE SIDE →
      </motion.div>
    );
  }
  if (id === 'am-slide-mask') {
    return (
      <div className="w-[78%] h-14 overflow-hidden rounded-xl border border-white/20 bg-[#0b224b] flex items-center justify-center">
        <motion.div
          animate={{ y: [56, 0, 0, 56] }}
          transition={{ duration: 2.2, times: [0, 0.34, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[88%] rounded-lg bg-[#fde067] text-[#0b192c] py-2 text-center font-black text-xs"
        >
          MASKED RISE
        </motion.div>
      </div>
    );
  }

  // === STAGE 01: SCALE & 3D (5) ===
  if (id === 'am-scale-up') {
    return (
      <motion.div
        animate={{ scale: [0.55, 1.06, 1, 1, 0.55] }}
        transition={{ duration: 2.2, times: [0, 0.28, 0.38, 0.8, 1], repeat: Infinity }}
        className="w-[68%] rounded-2xl bg-[#fde067] text-[#0b192c] py-3 text-center font-black text-sm shadow"
      >
        SCALE POP
      </motion.div>
    );
  }
  if (id === 'am-scale-down') {
    return (
      <motion.div
        animate={{ scale: [1.5, 1, 1, 1.5] }}
        transition={{ duration: 2.2, times: [0, 0.24, 0.8, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        className="w-[64%] rounded-2xl bg-[#8dc9f6] text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        SLAM 1.5→1
      </motion.div>
    );
  }
  if (id === 'am-scale-axis') {
    return (
      <div className="w-[78%] space-y-2">
        <motion.div
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.35, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-4 w-full rounded-full bg-[#fde067] origin-left"
        />
        <div className="text-[10px] font-mono text-white/70 text-center">ScaleX 0 → 1</div>
      </div>
    );
  }
  if (id === 'am-rotate') {
    return (
      <motion.div
        animate={{ rotate: [-14, 0, 0, -14] }}
        transition={{ duration: 2.2, times: [0, 0.32, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="w-[66%] rounded-2xl bg-white text-[#0b2858] py-3 text-center font-black text-sm shadow"
      >
        TILT SETTLE
      </motion.div>
    );
  }
  if (id === 'am-rot-tilt3d') {
    return (
      <div style={{ perspective: 520 }}>
        <motion.div
          animate={{ rotateY: [-24, 0, 0, -24], rotateX: [10, 0, 0, 10] }}
          transition={{ duration: 2.6, times: [0, 0.38, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-36 h-16 rounded-xl bg-gradient-to-br from-[#2668b8] to-[#8dc9f6] border border-white/30 text-white font-black text-xs flex items-center justify-center shadow-xl"
        >
          3D PERSP IN
        </motion.div>
      </div>
    );
  }

  // === STAGE 01: OPTICAL & MASK (5) ===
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
        animate={{ filter: ['blur(9px)', 'blur(0px)', 'blur(0px)', 'blur(9px)'] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], repeat: Infinity }}
        className="w-[70%] rounded-2xl bg-white/15 border border-white/25 text-white py-3 text-center font-black text-sm"
      >
        RACK FOCUS
      </motion.div>
    );
  }
  if (id === 'am-flt-dim') {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-[#2668b8] to-[#f97316]/70 flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0, 0.72, 0.72, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#040c1b]"
        />
        <span className="relative z-10 rounded-lg bg-white text-[#0b2858] px-3 py-1.5 font-black text-xs shadow">
          DIM BG 68%
        </span>
      </div>
    );
  }
  if (id === 'am-txt-track') {
    return (
      <motion.div
        animate={{ letterSpacing: ['-0.05em', '0.16em', '0.16em', '-0.05em'] }}
        transition={{ duration: 2.4, times: [0, 0.4, 0.8, 1], repeat: Infinity }}
        className="text-base font-black text-white"
      >
        TRACKING
      </motion.div>
    );
  }
  if (id === 'am-tr-wipe') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#13294d] flex items-center justify-center text-white/45 font-mono text-xs">
          BEFORE
        </div>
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

  // === STAGE 02: TIMING, PHYSICS & CADENCE (6) ===
  if (item.stage === 2) {
    const cfg: Record<
      string,
      {
        label: string;
        color: string;
        anim: string[];
        times: number[];
        ease?: ((t: number) => number) | [number, number, number, number];
        dur: number;
      }
    > = {
      'am-smooth': {
        label: 'EXPO OUT',
        color: 'bg-[#8dc9f6] text-[#0b2858]',
        anim: ['0%', '62%', '62%', '0%'],
        times: [0, 0.5, 0.82, 1],
        ease: [0.16, 1, 0.3, 1],
        dur: 2.3,
      },
      'am-snap': {
        label: '200MS SNAP',
        color: 'bg-[#a3e635] text-[#0b192c]',
        anim: ['0%', '62%', '62%', '0%'],
        times: [0, 0.12, 0.78, 1],
        ease: [0.22, 1, 0.36, 1],
        dur: 1.8,
      },
      'am-spring': {
        label: 'SPRING',
        color: 'bg-[#fde067] text-[#0b192c]',
        anim: ['0%', '70%', '56%', '65%', '62%', '62%', '0%'],
        times: [0, 0.28, 0.4, 0.5, 0.58, 0.84, 1],
        dur: 2.3,
      },
      'am-tm-stiff': {
        label: 'STIFF',
        color: 'bg-white text-[#0b2858]',
        anim: ['0%', '62%', '62%', '0%'],
        times: [0, 0.28, 0.82, 1],
        ease: [0.2, 0.9, 0.3, 1],
        dur: 2.1,
      },
      'am-tm-12fps': {
        label: '12FPS',
        color: 'bg-[#f5efe0] text-[#0b192c]',
        anim: ['0%', '62%', '62%', '0%'],
        times: [0, 0.5, 0.82, 1],
        ease: (t: number) => Math.floor(t * 6) / 6,
        dur: 2.2,
      },
      'am-tm-cut': {
        label: '0MS CUT',
        color: 'bg-[#fde067] text-[#0b192c]',
        anim: ['0%', '0%', '62%', '62%', '0%'],
        times: [0, 0.42, 0.43, 0.84, 0.85],
        dur: 2.0,
      },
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

  // === STAGE 03: AMBIENT LOOPS (5) ===
  if (id === 'am-float') {
    return (
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[68%] rounded-2xl bg-white/15 border border-white/25 text-white py-3 text-center font-bold text-xs"
      >
        FLOAT ↕
      </motion.div>
    );
  }
  if (id === 'am-slow-zoom') {
    return (
      <div className="h-full w-full overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full bg-gradient-to-tr from-[#0f3460] via-[#2668b8] to-[#8dc9f6] flex items-center justify-center text-white font-black text-sm"
        >
          KEN BURNS
        </motion.div>
      </div>
    );
  }
  if (id === 'am-tilt') {
    return (
      <motion.div
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[66%] rounded-2xl bg-white text-[#0b192c] py-3 text-center font-black text-xs shadow"
      >
        WIGGLE ±3°
      </motion.div>
    );
  }
  if (id === 'am-scale-pulse') {
    return (
      <motion.div
        animate={{ scale: [1, 1.09, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-full bg-[#fde067] text-[#0b192c] px-5 py-2.5 font-black text-xs shadow-lg"
      >
        PULSE BEAT
      </motion.div>
    );
  }
  if (id === 'am-lp-shimmer') {
    return (
      <div className="relative overflow-hidden rounded-full bg-[#13294d] border border-white/25 text-white px-5 py-2.5 font-black text-xs shadow">
        <span className="relative z-10">SPECULAR SHEEN</span>
        <motion.div
          animate={{ x: ['-130%', '220%'] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.7 }}
          className="pointer-events-none absolute inset-y-0 w-9 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white/10 px-3 py-2 font-mono text-xs text-white/70">
      {item.name}
    </div>
  );
};
