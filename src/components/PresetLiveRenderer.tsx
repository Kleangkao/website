import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { MasterPreset } from '../data/masterPresets';

/** 3-sentence continuous English script so every Subtitle & Title preset shows REAL ongoing action */
const SUB_SENTENCES: readonly (readonly string[])[] = [
  ['First', 'three', 'seconds'],
  ['Hook', 'their', 'attention'],
  ['Keep', 'watching', 'now!'],
];

const TITLE_PHRASES = ['Stop the scroll', 'Tell it visually', 'Ship 5x faster'];

/** Shared mini camera scene for Camera & Framing demos (crisp sky-blue studio scene) */
const CameraScene: React.FC<{ badge: string; tint?: string }> = ({ badge, tint }) => (
  <div
    className={`relative h-full w-full flex items-center justify-center ${
      tint ?? 'bg-gradient-to-b from-[#dbeafe] via-[#bfdbfe] to-[#93c5fd]'
    }`}
  >
    <div className="absolute bottom-0 inset-x-0 h-8 bg-[#0b2858]/15" />
    <div className="absolute top-2.5 left-3 flex items-center gap-1.5 text-[9px] font-mono text-rose-600 font-bold">
      <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
      REC
    </div>
    <div className="flex flex-col items-center translate-y-2">
      <div className="h-8 w-8 rounded-full bg-[#0b2858] shadow-md" />
      <div className="h-7 w-14 rounded-t-full bg-[#2563eb] mt-1" />
    </div>
    <span className="absolute bottom-2 right-3 font-mono text-[9px] font-bold text-[#0b2858]/80">
      {badge}
    </span>
  </div>
);

/** Continuous 3-sentence Subtitle Engine (12 distinct styles on crisp white/ivory canvas) */
const SubtitleSequenceRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const ms = variant === 'typewriter' ? 85 : variant === 'oneword' ? 420 : 540;
    const id = window.setInterval(() => setStep((s) => s + 1), ms);
    return () => window.clearInterval(id);
  }, [variant]);

  if (variant === 'typewriter') {
    const lines = ['First three seconds matter', 'Show proof on the screen', 'Keep viewers until the end'];
    const totalPerLine = 28;
    const lineIdx = Math.floor(step / totalPerLine) % lines.length;
    const charCount = step % totalPerLine;
    const line = lines[lineIdx] ?? lines[0];
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center px-4 gap-1.5">
        <div className="font-mono text-[9px] text-slate-400">
          LINE {lineIdx + 1}/3
        </div>
        <div className="font-mono text-sm font-bold text-[#0f172a] text-center min-h-[24px]">
          {line.slice(0, Math.min(charCount, line.length))}
          <span className="inline-block w-[2px] h-4 bg-[#2563eb] ml-0.5 align-middle animate-pulse" />
        </div>
      </div>
    );
  }

  const sentenceIdx = Math.floor(step / 3) % SUB_SENTENCES.length;
  const wordIdx = step % 3;
  const words = SUB_SENTENCES[sentenceIdx] ?? SUB_SENTENCES[0];

  if (variant === 'oneword') {
    const word = words[wordIdx] ?? words[0];
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center">
        <motion.div
          key={`${sentenceIdx}-${wordIdx}`}
          initial={{ scale: 0.72 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl font-black text-[#0b2858] tracking-tight"
        >
          {word}
        </motion.div>
        <div className="mt-2.5 flex gap-1">
          {[0, 1, 2].map((d) => (
            <span
              key={d}
              className={`h-1 rounded-full ${d === sentenceIdx ? 'w-4 bg-[#2563eb]' : 'w-1.5 bg-slate-300'}`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'maskline') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center px-4">
        <div className="overflow-hidden border-b border-slate-200 pb-1">
          <motion.div
            key={sentenceIdx}
            initial={{ y: '115%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="text-base font-black text-[#0f172a] text-center"
          >
            {words.join(' ')}
          </motion.div>
        </div>
        <div className="text-[9px] font-mono text-slate-400 mt-2">
          SENTENCE {sentenceIdx + 1} / 3
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-transparent flex flex-col items-center justify-center px-3 gap-2.5">
      <div
        className={`flex flex-wrap items-center justify-center gap-1.5 ${
          variant === 'ali' ? 'rounded-2xl bg-slate-100 border border-slate-200 px-3 py-2' : ''
        }`}
      >
        {words.map((w, i) => {
          const active = i === wordIdx;
          const passed = i <= wordIdx;

          if (variant === 'box') {
            return (
              <span
                key={`${sentenceIdx}-${i}`}
                className={`px-2 py-0.5 rounded-lg text-base font-black transition-all duration-150 ${
                  active ? 'bg-[#0b2858] text-white scale-105 shadow' : 'text-slate-400'
                }`}
              >
                {w}
              </span>
            );
          }
          if (variant === 'marker') {
            return (
              <span key={`${sentenceIdx}-${i}`} className="relative px-1.5 py-0.5 text-base font-black">
                {active && (
                  <motion.span
                    layoutId={`mk-${sentenceIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 rounded bg-[#fde047] origin-left"
                  />
                )}
                <span className={`relative z-10 ${active ? 'text-[#0b192c]' : 'text-slate-600'}`}>
                  {w}
                </span>
              </span>
            );
          }
          if (variant === 'underline') {
            return (
              <span key={`${sentenceIdx}-${i}`} className="relative pb-1 text-base font-bold text-[#0f172a]">
                {w}
                {active && (
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.24 }}
                    className="absolute left-0 right-0 bottom-0 h-1 rounded-full bg-[#2563eb] origin-left"
                  />
                )}
              </span>
            );
          }
          if (variant === 'dimbright') {
            return (
              <span
                key={`${sentenceIdx}-${i}`}
                className={`text-base font-black transition-opacity duration-200 ${
                  passed ? 'text-[#0f172a] opacity-100' : 'text-[#0f172a] opacity-25'
                }`}
              >
                {w}
              </span>
            );
          }
          if (variant === 'wave') {
            return (
              <motion.span
                key={`${sentenceIdx}-${i}`}
                animate={{ y: active ? -8 : 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 14 }}
                className={`text-base font-black ${active ? 'text-[#2563eb]' : 'text-slate-500'}`}
              >
                {w}
              </motion.span>
            );
          }
          if (variant === 'dualtone') {
            return (
              <span
                key={`${sentenceIdx}-${i}`}
                className={`transition-all duration-150 ${
                  active
                    ? 'text-xl font-black italic text-[#ea580c]'
                    : 'text-sm font-semibold text-slate-500'
                }`}
              >
                {w}
              </span>
            );
          }
          if (variant === 'beast') {
            return (
              <motion.span
                key={`${sentenceIdx}-${i}`}
                animate={{ scale: active ? 1.2 : 0.94, rotate: active ? (i % 2 === 0 ? -4 : 4) : 0 }}
                transition={{ type: 'spring', stiffness: 450, damping: 16 }}
                className={`text-base font-black ${
                  active ? 'text-[#ea580c]' : 'text-[#0f172a]'
                }`}
              >
                {w}
              </motion.span>
            );
          }
          // Default: hormozi / ali
          return (
            <motion.span
              key={`${sentenceIdx}-${i}`}
              animate={{ scale: active ? 1.16 : 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className={`text-base font-black ${
                active
                  ? variant === 'ali'
                    ? 'text-[#2563eb]'
                    : 'bg-[#fde047] text-[#0b192c] px-1.5 rounded-md'
                  : 'text-slate-600'
              }`}
            >
              {w}
            </motion.span>
          );
        })}
      </div>
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((d) => (
          <span
            key={d}
            className={`h-1 rounded-full transition-all ${
              d === sentenceIdx ? 'w-4 bg-[#0b2858]' : 'w-1.5 bg-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/** Continuous Kinetic Title & Hook Renderer (10 distinct styles) */
const TitleSequenceRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const ms = variant === 'scramble' ? 85 : variant === 'stomp' ? 520 : 1200;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [variant]);

  const idx = tick % TITLE_PHRASES.length;
  const phrase = TITLE_PHRASES[idx] ?? TITLE_PHRASES[0];

  if (variant === 'scramble') {
    const target = 'AI MOTION LAB';
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%';
    const step = tick % 26;
    const locked = step >= 15 ? target.length : Math.floor((step / 15) * target.length);
    const display = target
      .split('')
      .map((ch, i) => (ch === ' ' || i < locked ? ch : glyphs[(step * 7 + i * 11) % glyphs.length]))
      .join('');
    return (
      <div className="h-full w-full bg-[#0f172a] flex items-center justify-center">
        <span className="font-mono font-black text-lg tracking-[0.14em] text-[#8dc9f6]">{display}</span>
      </div>
    );
  }
  if (variant === 'threebeat') {
    const dirX = idx === 0 ? -45 : idx === 1 ? 45 : 0;
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center overflow-hidden px-4">
        <motion.div
          key={idx}
          initial={{ x: dirX, scale: idx === 2 ? 0.7 : 1 }}
          animate={{ x: 0, scale: idx === 2 ? 1.08 : 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className={`text-lg font-black ${idx === 2 ? 'text-[#2563eb]' : 'text-[#0f172a]'}`}
        >
          {phrase}
        </motion.div>
      </div>
    );
  }
  if (variant === 'rotate3d') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center" style={{ perspective: 450 }}>
        <span className="text-[10px] font-mono text-slate-400 mb-1">MOTION CRAFT</span>
        <motion.div
          key={idx}
          initial={{ rotateX: 85, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl bg-[#0b2858] text-white px-4 py-1.5 font-black text-sm shadow"
        >
          {phrase}
        </motion.div>
      </div>
    );
  }
  if (variant === 'splitflap') {
    const words = ['VIRAL', 'CRAFT', 'HOOKS'];
    const w = words[idx] ?? words[0];
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center gap-1.5">
        {w.split('').map((ch, i) => (
          <motion.div
            key={`${idx}-${i}`}
            initial={{ rotateX: -90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.32, delay: i * 0.05 }}
            className="h-11 w-9 rounded-lg bg-[#0f172a] flex items-center justify-center font-mono font-black text-lg text-[#fde047] shadow relative overflow-hidden"
          >
            <span>{ch}</span>
            <span className="absolute inset-x-0 top-1/2 h-[1px] bg-white/15" />
          </motion.div>
        ))}
      </div>
    );
  }
  if (variant === 'stomp') {
    const beats = ['FAST!', 'CLEAR!', 'VIRAL!'];
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center">
        <motion.div
          key={idx}
          initial={{ scale: 1.75 }}
          animate={{ scale: 1, x: [0, -3, 3, 0] }}
          transition={{ duration: 0.2 }}
          className="text-3xl font-black text-[#0b2858]"
        >
          {beats[idx]}
        </motion.div>
      </div>
    );
  }
  if (variant === 'focusblur') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center">
        <motion.div
          animate={{
            letterSpacing: ['-0.08em', '0.16em', '0.16em', '-0.08em'],
            filter: ['blur(7px)', 'blur(0px)', 'blur(0px)', 'blur(7px)'],
          }}
          transition={{ duration: 2.6, times: [0, 0.36, 0.78, 1], repeat: Infinity }}
          className="text-lg font-black text-[#0f172a]"
        >
          FOCUS TITLE
        </motion.div>
      </div>
    );
  }
  if (variant === 'quote') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center px-6">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scaleY: [0, 1, 1, 0] }}
            transition={{ duration: 2.6, times: [0, 0.25, 0.8, 1], repeat: Infinity }}
            className="w-1.5 h-12 rounded-full bg-[#2563eb] origin-top"
          />
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [-140, 0, 0, -140] }}
              transition={{ duration: 2.6, times: [0, 0.35, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
              className="text-sm font-bold text-[#0f172a] leading-snug"
            >
              “Great motion makes
              <br />
              the idea effortless.”
            </motion.div>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'behind') {
    return (
      <div className="relative h-full w-full bg-gradient-to-b from-[#e0f2fe] to-[#ffffff] flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ y: [36, -6, -6, 36] }}
          transition={{ duration: 2.6, times: [0, 0.35, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="text-4xl font-black tracking-tight text-[#0b2858] z-0 select-none"
        >
          IMPACT
        </motion.div>
        <div className="absolute bottom-0 z-10 flex flex-col items-center">
          <div className="h-9 w-9 rounded-full bg-[#f97316] border-2 border-white shadow" />
          <div className="h-9 w-16 rounded-t-full bg-[#2563eb] border-t-2 border-x-2 border-white" />
        </div>
      </div>
    );
  }
  if (variant === 'shiny') {
    return (
      <div className="h-full w-full bg-[#0f172a] flex items-center justify-center">
        <motion.div
          animate={{ backgroundPosition: ['200% center', '-200% center'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          style={{
            backgroundImage: 'linear-gradient(110deg, #94a3b8 35%, #ffffff 50%, #fde047 56%, #94a3b8 70%)',
            backgroundSize: '220% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          className="text-2xl font-black tracking-tight"
        >
          SHINY HEADLINE
        </motion.div>
      </div>
    );
  }
  // Chapter card default
  return (
    <div className="h-full w-full bg-transparent flex flex-col items-center justify-center px-5 space-y-1.5">
      <div className="font-mono text-[10px] tracking-[0.2em] text-[#2563eb]">CHAPTER 0{idx + 1}</div>
      <div className="font-black text-base text-[#0f172a]">{phrase}</div>
      <motion.div
        animate={{ scaleX: [0, 1, 1, 0] }}
        transition={{ duration: 2.4, times: [0, 0.35, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="h-1 w-36 bg-[#0b2858] rounded-full origin-center"
      />
    </div>
  );
};

/** Multi-Image Insert Renderer (1–4 images, 9:16 & 16:9) */
const InsertMultiRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  if (variant === '1-float') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center">
        <motion.div
          animate={{ y: [-7, 7, -7] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[68%] h-24 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#60a5fa] p-3 flex items-end shadow-[0_18px_32px_rgba(37,99,235,0.28)]"
        >
          <span className="text-xs font-black text-[#0b2858] bg-white px-2.5 py-0.5 rounded-md">
            Image 01
          </span>
        </motion.div>
      </div>
    );
  }
  if (variant === '1-tilt3d') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center" style={{ perspective: 520 }}>
        <motion.div
          animate={{ rotateY: [-20, 20, -20] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[70%] h-24 rounded-2xl bg-gradient-to-br from-[#0b2858] to-[#2563eb] p-3 flex flex-col justify-between shadow-xl"
        >
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-white/70" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
          </div>
          <span className="text-xs font-black text-white">3D APP SCREEN</span>
        </motion.div>
      </div>
    );
  }
  if (variant === '1-cutout') {
    return (
      <div className="h-full w-full bg-[#f5efe0] flex items-center justify-center">
        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: (t: number) => Math.floor(t * 4) / 4 }}
          className="w-[64%] h-24 rounded-lg bg-white p-2 shadow-lg border-2 border-dashed border-slate-300 flex items-center justify-center"
        >
          <div className="h-full w-full rounded bg-gradient-to-br from-[#f97316] to-[#fde047] flex items-center justify-center font-black text-xs text-[#0b192c]">
            VOX 12FPS CUTOUT
          </div>
        </motion.div>
      </div>
    );
  }
  if (variant === '1-spotlight') {
    return (
      <div className="relative h-full w-full bg-[#e2e8f0] flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ opacity: [0, 0.72, 0.72, 0] }}
          transition={{ duration: 2.6, times: [0, 0.3, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 bg-slate-950"
        />
        <motion.div
          animate={{ scale: [0.65, 1.04, 1, 0.65] }}
          transition={{ duration: 2.6, times: [0, 0.3, 0.8, 1], repeat: Infinity }}
          className="relative z-10 w-[64%] h-20 rounded-xl bg-white text-[#0b2858] font-black text-xs flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.45)]"
        >
          HERO FOCUS
        </motion.div>
      </div>
    );
  }
  if (variant === '1-polaroid') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ y: [-90, 0, 0, -90], rotate: [-14, -4, -4, -14] }}
          transition={{ duration: 2.6, times: [0, 0.32, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-28 bg-white p-1.5 pb-4 rounded shadow-lg border border-slate-200 relative"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-rose-500 shadow" />
          <div className="h-16 w-full bg-gradient-to-br from-[#38bdf8] to-[#1d4ed8] rounded-sm" />
          <div className="text-[9px] font-bold text-[#0b192c] text-center mt-1">SNAPSHOT</div>
        </motion.div>
      </div>
    );
  }
  if (variant === '2-vs-h') {
    return (
      <div className="relative h-full w-full bg-transparent flex items-center gap-2 px-3 overflow-hidden">
        <motion.div
          animate={{ x: [-90, 0, 0, -90] }}
          transition={{ duration: 2.5, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-24 flex-1 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-black text-slate-500"
        >
          BEFORE
        </motion.div>
        <motion.div
          animate={{ x: [90, 0, 0, 90] }}
          transition={{ duration: 2.5, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="h-24 flex-1 rounded-xl bg-[#2563eb] flex items-center justify-center text-xs font-black text-white"
        >
          AFTER
        </motion.div>
        <div className="absolute left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-[#fde047] text-[#0b192c] font-black text-[11px] flex items-center justify-center shadow">
          VS
        </div>
      </div>
    );
  }
  if (variant === '2-vs-v') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col gap-1.5 p-2.5 overflow-hidden">
        <motion.div
          animate={{ y: [-50, 0, 0, -50] }}
          transition={{ duration: 2.5, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="flex-1 rounded-xl bg-slate-200 text-slate-700 font-black text-xs flex items-center justify-center"
        >
          TOP (9:16)
        </motion.div>
        <motion.div
          animate={{ y: [50, 0, 0, 50] }}
          transition={{ duration: 2.5, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="flex-1 rounded-xl bg-[#0b2858] text-white font-black text-xs flex items-center justify-center"
        >
          BOTTOM (9:16)
        </motion.div>
      </div>
    );
  }
  if (variant === '2-wipe') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-slate-200 flex items-center justify-end pr-5 font-black text-xs text-slate-600">
          BEFORE
        </div>
        <motion.div
          animate={{ clipPath: ['inset(0 75% 0 0)', 'inset(0 20% 0 0)', 'inset(0 75% 0 0)'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-gradient-to-r from-[#0b2858] to-[#2563eb] flex items-center justify-start pl-5 font-black text-xs text-white"
        >
          AFTER
        </motion.div>
      </div>
    );
  }
  if (variant === '2-swap') {
    return (
      <div className="relative h-full w-full bg-transparent flex items-center justify-center">
        <motion.div
          animate={{ x: [-24, 24, -24], scale: [0.85, 1.08, 0.85], zIndex: [1, 10, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-20 w-24 rounded-xl bg-[#fde047] text-[#0b192c] font-black text-xs flex items-center justify-center shadow-lg"
        >
          CARD 1
        </motion.div>
        <motion.div
          animate={{ x: [24, -24, 24], scale: [1.08, 0.85, 1.08], zIndex: [10, 1, 10] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-20 w-24 rounded-xl bg-[#0b2858] text-white font-black text-xs flex items-center justify-center shadow-lg"
        >
          CARD 2
        </motion.div>
      </div>
    );
  }
  if (variant === '3-fan') {
    return (
      <div className="relative h-full w-full bg-[#f8fafc] flex items-center justify-center">
        {[
          { t: '01', r: -14, x: -46, cls: 'bg-[#0b2858] text-white', d: 0 },
          { t: '02', r: 0, x: 0, cls: 'bg-[#2563eb] text-white', d: 0.1 },
          { t: '03', r: 14, x: 46, cls: 'bg-[#fde047] text-[#0b192c]', d: 0.2 },
        ].map((c) => (
          <motion.div
            key={c.t}
            animate={{ rotate: [0, c.r, c.r, 0], x: [0, c.x, c.x, 0] }}
            transition={{ duration: 2.6, delay: c.d, times: [0, 0.32, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className={`absolute h-24 w-16 rounded-xl border border-white/40 shadow-lg flex items-center justify-center font-black text-sm ${c.cls}`}
          >
            {c.t}
          </motion.div>
        ))}
      </div>
    );
  }
  if (variant === '3-cascade') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col justify-center gap-1.5 px-5 overflow-hidden">
        {['01 · Hook frame', '02 · Visual proof', '03 · Result'].map((t, i) => (
          <motion.div
            key={t}
            animate={{ x: [-120, 0, 0, -120] }}
            transition={{ duration: 2.6, delay: i * 0.12, times: [0, 0.28, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-1.5 text-[11px] font-bold text-[#0f172a] flex justify-between"
          >
            <span>{t}</span>
            <span className="text-[#2563eb] font-mono">9:16</span>
          </motion.div>
        ))}
      </div>
    );
  }
  if (variant === '3-podium') {
    return (
      <div className="h-full w-full bg-transparent flex items-end justify-center gap-2.5 px-6 pb-3 overflow-hidden">
        {[
          { n: '#2', h: '58%', cls: 'bg-[#8dc9f6] text-[#0b2858]', d: 0.12 },
          { n: '#1', h: '84%', cls: 'bg-[#0b2858] text-[#fde047]', d: 0 },
          { n: '#3', h: '46%', cls: 'bg-slate-200 text-slate-700', d: 0.24 },
        ].map((p) => (
          <motion.div
            key={p.n}
            animate={{ y: [90, 0, 0, 90] }}
            transition={{ duration: 2.6, delay: p.d, times: [0, 0.32, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            style={{ height: p.h }}
            className={`w-16 rounded-t-xl flex items-start justify-center pt-2 font-black text-sm shadow ${p.cls}`}
          >
            {p.n}
          </motion.div>
        ))}
      </div>
    );
  }
  if (variant === '4-film') {
    return (
      <div className="h-full w-full bg-transparent flex items-center overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          className="flex gap-2 px-2 shrink-0"
        >
          {[1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => (
            <div
              key={i}
              className="h-24 w-24 rounded-lg bg-[#0b2858] border-y-4 border-dashed border-white/40 flex items-center justify-center font-mono font-black text-xs text-white shrink-0"
            >
              SHOT 0{n}
            </div>
          ))}
        </motion.div>
      </div>
    );
  }
  // 4-bento default
  return (
    <div className="h-full w-full bg-transparent p-3 grid grid-cols-2 grid-rows-2 gap-2">
      {[
        { t: '01', cls: 'bg-[#0b2858] text-white', d: 0 },
        { t: '02', cls: 'bg-[#8dc9f6] text-[#0b2858]', d: 0.09 },
        { t: '03', cls: 'bg-[#fde047] text-[#0b192c]', d: 0.18 },
        { t: '04', cls: 'bg-slate-100 text-slate-700 border border-slate-200', d: 0.27 },
      ].map((tile) => (
        <motion.div
          key={tile.t}
          animate={{ scale: [0.4, 1, 1, 0.4] }}
          transition={{ duration: 2.5, delay: tile.d, times: [0, 0.26, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className={`rounded-xl flex items-center justify-center font-mono font-black text-xs shadow-sm ${tile.cls}`}
        >
          {tile.t}
        </motion.div>
      ))}
    </div>
  );
};

/** 10 Scene Transitions (Real Scene A → Scene B) */
const TransitionRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  if (variant === 'whip') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-100">
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'], filter: ['blur(0px)', 'blur(0px)', 'blur(8px)', 'blur(0px)'] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#fde047] flex items-center justify-center text-[#0b192c] font-black text-sm"
        >
          SCENE A
        </motion.div>
        <motion.div
          animate={{ x: ['100%', '100%', '0%', '0%'], filter: ['blur(8px)', 'blur(8px)', 'blur(0px)', 'blur(0px)'] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#2563eb] flex items-center justify-center text-white font-black text-sm"
        >
          SCENE B
        </motion.div>
      </div>
    );
  }
  if (variant === 'zoom') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-white">
        <motion.div
          animate={{ scale: [1, 1, 2.6, 2.6], opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.35, 0.5, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#fde047] flex items-center justify-center text-[#0b192c] font-black text-sm"
        >
          SCENE A
        </motion.div>
        <motion.div
          animate={{ scale: [0.5, 0.5, 1, 1], opacity: [0, 0, 1, 1] }}
          transition={{ duration: 2.4, times: [0, 0.44, 0.58, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#0b2858] flex items-center justify-center text-white font-black text-sm"
        >
          SCENE B
        </motion.div>
      </div>
    );
  }
  if (variant === 'iris') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#f8fafc] flex items-center justify-center text-[#0b192c] font-black text-sm">
          SCENE A
        </div>
        <motion.div
          animate={{ clipPath: ['circle(0% at 50% 50%)', 'circle(100% at 50% 50%)', 'circle(100% at 50% 50%)', 'circle(0% at 50% 50%)'] }}
          transition={{ duration: 2.5, times: [0, 0.42, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#2563eb] flex items-center justify-center text-white font-black text-sm"
        >
          SCENE B
        </motion.div>
      </div>
    );
  }
  if (variant === 'split') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#0b2858] flex items-center justify-center text-white font-black text-sm">
          SCENE B
        </div>
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.56, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#fde047] flex items-center justify-end pr-1.5 text-[#0b192c] font-black text-xs"
        >
          CUR
        </motion.div>
        <motion.div
          animate={{ x: ['0%', '0%', '100%', '100%'] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.56, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#facc15] flex items-center justify-start pl-1.5 text-[#0b192c] font-black text-xs"
        >
          TAIN
        </motion.div>
      </div>
    );
  }
  if (variant === 'cube') {
    return (
      <div className="relative h-full w-full bg-slate-100 overflow-hidden" style={{ perspective: 500 }}>
        <motion.div
          animate={{ rotateY: [0, 0, -90, -90], opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.6, times: [0, 0.35, 0.58, 1], repeat: Infinity }}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-0 bg-[#f8fafc] flex items-center justify-center text-[#0b2858] font-black text-sm"
        >
          FACE A
        </motion.div>
        <motion.div
          animate={{ rotateY: [90, 90, 0, 0], opacity: [0, 0, 1, 1] }}
          transition={{ duration: 2.6, times: [0, 0.35, 0.58, 1], repeat: Infinity }}
          style={{ transformOrigin: 'right center' }}
          className="absolute inset-0 bg-[#2563eb] flex items-center justify-center text-white font-black text-sm"
        >
          3D CUBE
        </motion.div>
      </div>
    );
  }
  if (variant === 'book') {
    return (
      <div className="relative h-full w-full bg-slate-100 overflow-hidden" style={{ perspective: 550 }}>
        <div className="absolute inset-0 bg-[#0b2858] flex items-center justify-center text-white font-black text-sm">
          PAGE B
        </div>
        <motion.div
          animate={{ rotateY: [0, 0, -115, -115] }}
          transition={{ duration: 2.6, times: [0, 0.34, 0.64, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-0 bg-[#fffdf5] flex items-center justify-center text-[#0b192c] font-black text-sm shadow-2xl border-r border-slate-200"
        >
          PAGE A 📖
        </motion.div>
      </div>
    );
  }
  if (variant === 'glitch') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0f172a] flex items-center justify-center">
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
  if (variant === 'burn') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <motion.div
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.42, 0.52, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#1e293b] flex items-center justify-center text-white font-black text-sm"
        >
          SCENE A
        </motion.div>
        <motion.div
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{ duration: 2.4, times: [0, 0.48, 0.58, 1], repeat: Infinity }}
          className="absolute inset-0 bg-[#0b2858] flex items-center justify-center text-[#fde047] font-black text-sm"
        >
          SCENE B
        </motion.div>
        <motion.div
          animate={{ opacity: [0, 0, 0.95, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.36, 0.48, 0.66, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-tr from-[#ea580c] via-[#fde047] to-[#fb923c] mix-blend-screen pointer-events-none"
        />
      </div>
    );
  }
  if (variant === 'dreamy') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-white">
        <motion.div
          animate={{ scale: [1, 1.18, 1], rotate: [0, 4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#60a5fa] to-[#2563eb] flex items-center justify-center text-white font-black text-sm"
        >
          DREAMY ZOOM
        </motion.div>
        <motion.div
          animate={{ opacity: [0, 0, 0.9, 0, 0] }}
          transition={{ duration: 2.4, times: [0, 0.38, 0.5, 0.66, 1], repeat: Infinity }}
          className="absolute inset-0 bg-white pointer-events-none"
        />
      </div>
    );
  }
  // Linear Wipe default
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[#f8fafc] flex items-center justify-center text-[#0f172a] font-black text-sm">
        SCENE A
      </div>
      <motion.div
        animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
        transition={{ duration: 2.4, times: [0, 0.42, 0.82, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="absolute inset-0 bg-[#2563eb] flex items-center justify-center text-white font-black text-sm"
      >
        SCENE B
      </motion.div>
    </div>
  );
};

/** 10 Data, Charts & Maps Renderers (Crisp White/Ivory Studio Surfaces) */
const DataRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  const [counter, setCounter] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (variant === 'counter') {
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
    if (variant === 'countdown' || variant === 'rank') {
      const id = window.setInterval(() => setStep((s) => s + 1), variant === 'countdown' ? 700 : 1400);
      return () => window.clearInterval(id);
    }
    return undefined;
  }, [variant]);

  if (variant === 'counter') {
    const label = counter >= 100000 ? '100K' : counter.toLocaleString('en-US');
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center">
        <span className="font-mono font-black text-3xl text-[#0b2858] tabular-nums">{label}</span>
        <span className="text-[11px] text-emerald-600 font-bold mt-1">▲ +240% 24h Views</span>
      </div>
    );
  }
  if (variant === 'bar') {
    return (
      <div className="h-full w-full bg-transparent flex items-end justify-center gap-3 pb-4 pt-6">
        {[
          { h: '36%', c: 'bg-slate-300', d: 0 },
          { h: '58%', c: 'bg-[#93c5fd]', d: 0.1 },
          { h: '76%', c: 'bg-[#2563eb]', d: 0.2 },
          { h: '100%', c: 'bg-[#f97316]', d: 0.3 },
        ].map((b, i) => (
          <div key={i} className="w-7 h-full flex items-end">
            <motion.div
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{ duration: 2.5, delay: b.d, times: [0, 0.36, 0.82, 1], repeat: Infinity }}
              style={{ height: b.h }}
              className={`w-full rounded-t-lg origin-bottom ${b.c}`}
            />
          </div>
        ))}
      </div>
    );
  }
  if (variant === 'line') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center px-5">
        <svg viewBox="0 0 200 80" className="w-full h-24 overflow-visible">
          <motion.path
            d="M 8 68 L 52 54 L 96 60 L 142 26 L 190 12"
            fill="none"
            stroke="#2563eb"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 2.6, times: [0, 0.48, 0.84, 1], repeat: Infinity }}
          />
        </svg>
      </div>
    );
  }
  if (variant === 'ring') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center relative">
        <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90">
          <circle cx="40" cy="40" r="30" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <motion.circle
            cx="40"
            cy="40"
            r="30"
            fill="none"
            stroke="#2563eb"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="188.5"
            animate={{ strokeDashoffset: [188.5, 26, 26, 188.5] }}
            transition={{ duration: 2.6, times: [0, 0.45, 0.82, 1], repeat: Infinity }}
          />
        </svg>
        <span className="absolute font-mono font-black text-base text-[#0b2858]">86%</span>
      </div>
    );
  }
  if (variant === 'price') {
    return (
      <div className="h-full w-full bg-[#fffdf7] flex items-center justify-center gap-4">
        <div className="relative text-lg font-mono font-bold text-slate-400">
          $99
          <motion.div
            animate={{ scaleX: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, times: [0, 0.3, 0.82, 1], repeat: Infinity }}
            className="absolute inset-x-0 top-1/2 h-1 bg-rose-500 -rotate-12 origin-left"
          />
        </div>
        <motion.div
          animate={{ scale: [0.6, 1.12, 1, 0.6] }}
          transition={{ duration: 2.4, times: [0, 0.38, 0.82, 1], repeat: Infinity }}
          className="rounded-xl bg-[#0b2858] text-[#fde047] px-3.5 py-1.5 font-mono font-black text-xl shadow"
        >
          $29
        </motion.div>
      </div>
    );
  }
  if (variant === 'timeline') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center px-6">
        <div className="relative w-full flex items-center justify-between">
          <motion.div
            animate={{ scaleX: [0, 1, 1, 0] }}
            transition={{ duration: 2.8, times: [0, 0.5, 0.82, 1], repeat: Infinity }}
            className="absolute inset-x-3 top-1/2 h-1 bg-[#2563eb] origin-left -translate-y-1/2"
          />
          {['2022', '2024', '2026'].map((y, i) => (
            <motion.div
              key={y}
              animate={{ scale: [0.7, 1.1, 1] }}
              transition={{ duration: 2.8, delay: i * 0.25, repeat: Infinity }}
              className="relative z-10 rounded-full bg-[#0b2858] text-white px-2.5 py-1 font-mono font-black text-[10px] shadow"
            >
              {y}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
  if (variant === 'map') {
    return (
      <div className="h-full w-full bg-[#f5efe0] flex items-center justify-center px-5 relative">
        <svg viewBox="0 0 200 80" className="w-full h-24">
          <motion.path
            d="M 24 58 Q 100 10 176 34"
            fill="none"
            stroke="#ea580c"
            strokeWidth="3"
            strokeDasharray="6 5"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 2.6, times: [0, 0.5, 0.82, 1], repeat: Infinity }}
          />
          <circle cx="24" cy="58" r="5" fill="#0b2858" />
          <circle cx="176" cy="34" r="6" fill="#ea580c" />
        </svg>
        <span className="absolute bottom-2 left-4 font-mono text-[9px] font-bold text-[#0b2858]">BKK</span>
        <span className="absolute top-3 right-4 font-mono text-[9px] font-bold text-[#ea580c]">TYO</span>
      </div>
    );
  }
  if (variant === 'rank') {
    const flipped = step % 2 === 1;
    return (
      <div className="h-full w-full bg-transparent flex flex-col justify-center gap-2 px-6">
        <motion.div
          animate={{ y: flipped ? 34 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 flex justify-between"
        >
          <span>Legacy Tool</span>
          <span className="font-mono">82%</span>
        </motion.div>
        <motion.div
          animate={{ y: flipped ? -34 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="rounded-lg bg-[#0b2858] px-3 py-1.5 text-xs font-black text-[#fde047] flex justify-between shadow"
        >
          <span>#1 New Stack</span>
          <span className="font-mono">96%</span>
        </motion.div>
      </div>
    );
  }
  if (variant === 'table') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center gap-3 px-4">
        <div className="flex-1 rounded-xl bg-slate-100 p-2.5 space-y-1 text-center">
          <div className="text-[10px] text-slate-500 font-bold">Manual</div>
          <div className="text-rose-500 font-black text-sm">✗ Slow</div>
          <div className="text-rose-500 font-black text-sm">✗ Complex</div>
        </div>
        <motion.div
          animate={{ scale: [0.95, 1.04, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex-1 rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 space-y-1 text-center"
        >
          <div className="text-[10px] text-emerald-700 font-bold">AI Preset</div>
          <div className="text-emerald-600 font-black text-sm">✓ 5x Fast</div>
          <div className="text-emerald-600 font-black text-sm">✓ Crisp</div>
        </motion.div>
      </div>
    );
  }
  // Countdown 3-2-1
  const n = 3 - (step % 3);
  return (
    <div className="h-full w-full bg-transparent flex items-center justify-center">
      <motion.div
        key={n}
        initial={{ scale: 1.8, opacity: 0.4 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="h-16 w-16 rounded-full border-2 border-[#0b2858] bg-[#fde047] flex items-center justify-center font-mono font-black text-3xl text-[#0b192c]"
      >
        {n}
      </motion.div>
    </div>
  );
};

/** 10 Callout, Document & Vox Collage Renderers */
const CalloutRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  if (variant === 'newspaper') {
    return (
      <div className="h-full w-full bg-[#f5efe0] text-[#1a1a1a] flex items-center justify-center px-5">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="space-y-1 text-center"
        >
          <div className="text-[9px] font-mono uppercase tracking-widest opacity-55">THE DAILY REPORT</div>
          <div className="text-xs font-black relative inline-block px-1">
            <motion.span
              animate={{ scaleX: [0, 1, 1, 0] }}
              transition={{ duration: 2.5, times: [0, 0.36, 0.8, 1], repeat: Infinity }}
              className="absolute inset-0 bg-[#fde047] origin-left"
            />
            <span className="relative z-10">The secret behind 10x views</span>
          </div>
        </motion.div>
      </div>
    );
  }
  if (variant === 'circle') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center relative">
        <span className="text-base font-black text-[#0f172a]">Key Metric</span>
        <svg viewBox="0 0 180 64" className="absolute w-44 h-16">
          <motion.ellipse
            cx="90"
            cy="32"
            rx="78"
            ry="24"
            fill="none"
            stroke="#ea580c"
            strokeWidth="3.5"
            strokeLinecap="round"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, times: [0, 0.42, 0.8, 1], repeat: Infinity }}
          />
        </svg>
      </div>
    );
  }
  if (variant === 'arrow') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center gap-3">
        <motion.div
          animate={{ x: [-6, 6, -6] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="rounded-full bg-[#0b2858] text-[#fde047] px-4 py-1.5 font-black text-sm shadow"
        >
          Look here →
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="h-6 w-6 rounded-full border-2 border-[#ea580c] bg-[#ea580c]/20"
        />
      </div>
    );
  }
  if (variant === 'loupe') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center relative overflow-hidden">
        <span className="text-xs font-mono text-slate-400 tracking-widest">DETAIL · 2026 · DATA</span>
        <motion.div
          animate={{ x: [-55, 55, -55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-16 w-16 rounded-full border-4 border-[#0b2858] bg-white/75 backdrop-blur-[1px] flex items-center justify-center font-black text-sm text-[#0b2858] shadow-xl"
        >
          1.6×
        </motion.div>
      </div>
    );
  }
  if (variant === 'redacted') {
    return (
      <div className="h-full w-full bg-[#f5efe0] text-[#0b192c] flex items-center justify-center">
        <div className="relative px-3 py-1 font-mono font-black text-base">
          TOP SECRET
          <motion.div
            animate={{ scaleX: [1, 0, 0, 1] }}
            transition={{ duration: 2.6, times: [0, 0.38, 0.78, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className="absolute inset-0 bg-[#0b192c] origin-right"
          />
        </div>
      </div>
    );
  }
  if (variant === 'sticky') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center">
        <motion.div
          animate={{ y: [-50, 0, 0, -50], rotate: [-12, -4, -4, -12] }}
          transition={{ duration: 2.6, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-36 h-24 bg-[#fde047] text-[#0b192c] p-3 rounded-sm shadow-lg flex flex-col justify-between"
        >
          <span className="text-[10px] font-mono opacity-60">NOTE #01</span>
          <span className="text-xs font-black">Save this preset!</span>
        </motion.div>
      </div>
    );
  }
  if (variant === 'receipt') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center gap-1.5 px-5">
        <div className="w-full h-3 rounded bg-slate-200 blur-[1px]" />
        <motion.div
          animate={{ scale: [0.94, 1.08, 1.08, 0.94] }}
          transition={{ duration: 2.5, times: [0, 0.32, 0.8, 1], repeat: Infinity }}
          className="w-full rounded-lg bg-white text-[#0b192c] px-3 py-2 text-xs font-black shadow-lg border border-slate-200 flex justify-between"
        >
          <span>Verified Proof</span>
          <span className="text-emerald-600">+100%</span>
        </motion.div>
        <div className="w-full h-3 rounded bg-slate-200 blur-[1px]" />
      </div>
    );
  }
  if (variant === 'torn') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#2563eb] flex items-center justify-center font-black text-white text-sm">
        PHOTO LAYER
        <motion.div
          animate={{ x: ['0%', '0%', '-100%', '-100%'] }}
          transition={{ duration: 2.4, times: [0, 0.34, 0.62, 1], ease: (t: number) => Math.floor(t * 6) / 6, repeat: Infinity }}
          className="absolute inset-0 bg-[#f5efe0] text-[#0b192c] flex items-center justify-center font-black text-sm border-r-4 border-dashed border-[#0b192c]/30"
        >
          TORN PAPER 12FPS
        </motion.div>
      </div>
    );
  }
  if (variant === 'sketch') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#f8fafc] border-2 border-dashed border-slate-300 flex items-center justify-center font-mono text-xs text-slate-400">
          SKETCH WIREFRAME
        </div>
        <motion.div
          animate={{ clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] }}
          transition={{ duration: 2.6, times: [0, 0.42, 0.8, 1], repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#2563eb] to-[#fde047] flex items-center justify-center font-black text-sm text-[#0b192c]"
        >
          FULL COLOR PHOTO
        </motion.div>
      </div>
    );
  }
  // Checklist 3 items
  return (
    <div className="h-full w-full bg-transparent flex flex-col justify-center gap-1.5 px-6">
      {['1. Pick a preset', '2. Copy AI recipe', '3. Ship in 3 mins'].map((item, i) => (
        <motion.div
          key={item}
          animate={{ opacity: [0.25, 1, 1, 0.25], x: [-8, 0, 0, -8] }}
          transition={{ duration: 2.8, delay: i * 0.25, times: [0, 0.25, 0.82, 1], repeat: Infinity }}
          className="flex items-center gap-2 text-xs font-bold text-[#0f172a]"
        >
          <span className="h-4 w-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black">
            ✓
          </span>
          <span>{item}</span>
        </motion.div>
      ))}
    </div>
  );
};

/** 10 UI, App & Social Proof Renderers (Clean White / Light UI) */
const UiPopupRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (variant === 'search' || variant === 'chat') {
      const id = window.setInterval(() => setTick((t) => t + 1), variant === 'search' ? 95 : 800);
      return () => window.clearInterval(id);
    }
    return undefined;
  }, [variant]);

  if (variant === 'ios') {
    return (
      <div className="h-full w-full bg-transparent flex items-start justify-center pt-5 overflow-hidden">
        <motion.div
          animate={{ y: [-75, 0, 0, -75] }}
          transition={{ duration: 2.6, times: [0, 0.28, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          className="w-[84%] rounded-2xl bg-white text-[#0b192c] px-3.5 py-2.5 shadow-lg border border-slate-200 flex items-center gap-2.5"
        >
          <span className="h-7 w-7 rounded-lg bg-[#0b2858] text-[#fde047] flex items-center justify-center font-black text-xs">
            🔔
          </span>
          <div>
            <div className="text-xs font-black">New Order!</div>
            <div className="text-[10px] text-slate-500">+$149.00 · Just now</div>
          </div>
        </motion.div>
      </div>
    );
  }
  if (variant === 'chat') {
    const phase = tick % 4;
    return (
      <div className="h-full w-full bg-transparent flex flex-col justify-center gap-1.5 px-4">
        <div className="self-start rounded-2xl rounded-bl-sm bg-slate-100 px-3 py-1 text-[11px] text-[#0f172a]">
          How to boost retention?
        </div>
        {phase >= 1 && (
          <div className="self-end rounded-2xl rounded-br-sm bg-[#2563eb] text-white px-3 py-1 text-[11px] font-bold">
            Hormozi + Punch-In!
          </div>
        )}
        {phase >= 2 && (
          <div className="self-start rounded-2xl rounded-bl-sm bg-[#fde047] text-[#0b192c] px-3 py-1 text-[11px] font-black">
            Views jumped 3x 🔥
          </div>
        )}
      </div>
    );
  }
  if (variant === 'tweet') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center px-4">
        <div className="w-full rounded-xl bg-white text-[#0b192c] p-3 space-y-1 shadow border border-slate-200">
          <div className="text-[10px] font-bold text-slate-400">@kleangkao · 2m</div>
          <div className="text-xs font-bold leading-snug">
            Secret to viral clips:{' '}
            <span className="relative px-1">
              <motion.span
                animate={{ scaleX: [0, 1, 1, 0] }}
                transition={{ duration: 2.5, times: [0, 0.35, 0.8, 1], repeat: Infinity }}
                className="absolute inset-0 bg-[#fde047] origin-left"
              />
              <span className="relative z-10">change visuals every 3s</span>
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'search') {
    const q = 'best viral caption presets';
    const len = tick % (q.length + 8);
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center px-4">
        <div className="w-full rounded-full bg-white text-[#0b192c] px-3.5 py-2 flex items-center justify-between shadow border border-slate-200">
          <span className="text-xs font-bold truncate">
            🔍 {q.slice(0, Math.min(len, q.length))}
            <span className="animate-pulse">|</span>
          </span>
          <span className="rounded-full bg-[#0b2858] text-white px-2.5 py-0.5 text-[10px] font-bold">Go</span>
        </div>
      </div>
    );
  }
  if (variant === 'cursor') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center relative">
        <motion.div
          animate={{ scale: [1, 1, 0.9, 1, 1] }}
          transition={{ duration: 2.2, times: [0, 0.45, 0.52, 0.6, 1], repeat: Infinity }}
          className="rounded-xl bg-[#0b2858] text-white px-5 py-2 font-black text-xs shadow"
        >
          Export MP4
        </motion.div>
        <motion.div
          animate={{ x: [45, 8, 8, 45], y: [32, 10, 10, 32] }}
          transition={{ duration: 2.2, times: [0, 0.44, 0.72, 1], repeat: Infinity }}
          className="absolute text-xl drop-shadow"
        >
          👆
        </motion.div>
      </div>
    );
  }
  if (variant === 'comment') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center px-4">
        <motion.div
          animate={{ scale: [0.7, 1.04, 1, 0.7] }}
          transition={{ duration: 2.5, times: [0, 0.28, 0.8, 1], repeat: Infinity }}
          className="rounded-2xl rounded-tl-sm bg-white text-[#0b192c] px-3.5 py-2.5 shadow-lg border border-slate-200 -rotate-2 max-w-[86%]"
        >
          <div className="text-[9px] font-bold text-slate-400">Reply to comment</div>
          <div className="text-xs font-black">“Which subtitle style is this?”</div>
        </motion.div>
      </div>
    );
  }
  if (variant === 'stars') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col items-center justify-center gap-1.5">
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              animate={{ scale: [0, 1.2, 1, 1, 0] }}
              transition={{ duration: 2.6, delay: i * 0.08, times: [0, 0.2, 0.3, 0.82, 1], repeat: Infinity }}
              className="text-lg text-[#f59e0b]"
            >
              ★
            </motion.span>
          ))}
        </div>
        <span className="text-[11px] font-bold text-[#0f172a]">“Fastest workflow ever!”</span>
      </div>
    );
  }
  if (variant === 'browser') {
    return (
      <div className="h-full w-full bg-transparent p-3 flex items-center justify-center">
        <div className="w-full h-full rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm">
          <div className="h-5 bg-slate-100 px-2 flex items-center gap-1 border-b border-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex-1 overflow-hidden p-2">
            <motion.div
              animate={{ y: [0, -34, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="space-y-2"
            >
              <div className="h-8 rounded bg-[#dbeafe]" />
              <div className="h-8 rounded bg-[#fef08a]" />
              <div className="h-8 rounded bg-slate-100" />
            </motion.div>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'waveform') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center">
        <div className="rounded-full bg-[#0b2858] px-5 py-3 flex items-center gap-1.5 h-14 shadow">
          {[0.4, 0.85, 0.55, 1, 0.65, 0.9, 0.5, 0.8, 0.45, 0.75].map((h, i) => (
            <motion.div
              key={i}
              animate={{ scaleY: [0.25, h, 0.35, h * 0.8, 0.25] }}
              transition={{ duration: 1.1, delay: i * 0.08, repeat: Infinity }}
              className="w-1.5 h-8 rounded-full bg-[#8dc9f6]"
            />
          ))}
        </div>
      </div>
    );
  }
  // Revenue 3-stack
  return (
    <div className="h-full w-full bg-transparent flex flex-col justify-center gap-1.5 px-5 overflow-hidden">
      {['+$129 · Pro Pack', '+$249 · Team Kit', '+$49 · Starter'].map((t, i) => (
        <motion.div
          key={t}
          animate={{ y: [-40, 0, 0, -40], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.8, delay: i * 0.2, times: [0, 0.24, 0.8, 1], repeat: Infinity }}
          className="rounded-lg bg-white text-[#0b192c] px-3 py-1 text-[11px] font-black flex justify-between shadow-sm border border-slate-200"
        >
          <span className="text-emerald-600">{t.split(' · ')[0]}</span>
          <span className="text-slate-500 font-semibold">{t.split(' · ')[1]}</span>
        </motion.div>
      ))}
    </div>
  );
};

/** 8 Camera Motion Renderers */
const CameraRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  if (variant === 'punch') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.24, 1.24, 1] }}
        transition={{ duration: 2.4, times: [0, 0.38, 0.4, 0.84, 0.86], repeat: Infinity }}
        className="h-full w-full"
      >
        <CameraScene badge="PUNCH 1.22×" />
      </motion.div>
    );
  }
  if (variant === 'dolly') {
    return (
      <motion.div
        animate={{ scale: [1, 1.24] }}
        transition={{ duration: 3.2, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="h-full w-full"
      >
        <CameraScene badge="DOLLY IN" />
      </motion.div>
    );
  }
  if (variant === 'crash') {
    return (
      <motion.div
        animate={{ scale: [1, 1, 1.42, 1.36, 1.36, 1], x: [0, 0, -5, 5, 0, 0] }}
        transition={{ duration: 2.0, times: [0, 0.25, 0.38, 0.46, 0.82, 1], repeat: Infinity }}
        className="h-full w-full"
      >
        <CameraScene badge="CRASH 1.4×" />
      </motion.div>
    );
  }
  if (variant === 'handheld') {
    return (
      <motion.div
        animate={{ x: [-3, 2.5, -2, 3, 0], y: [2, -2.5, 2, -2, 0], rotate: [-1.1, 1, -0.8, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="h-full w-full scale-110"
      >
        <CameraScene badge="HANDHELD" />
      </motion.div>
    );
  }
  if (variant === 'orbit') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center" style={{ perspective: 500 }}>
        <motion.div
          animate={{ rotateY: [-22, 22, -22] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[74%] h-24 rounded-xl overflow-hidden border border-slate-200 shadow-lg"
        >
          <CameraScene badge="3D ORBIT" />
        </motion.div>
      </div>
    );
  }
  if (variant === 'pullout') {
    return (
      <motion.div
        animate={{ scale: [1.45, 1, 1, 1.45] }}
        transition={{ duration: 2.8, times: [0, 0.45, 0.82, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="h-full w-full"
      >
        <CameraScene badge="PULL-OUT" />
      </motion.div>
    );
  }
  if (variant === 'parallax') {
    return (
      <div className="relative h-full w-full bg-[#e0f2fe] flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ x: [-12, 12, -12] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-0 bottom-8 h-12 bg-[#93c5fd]/60 rounded-t-full"
        />
        <motion.div
          animate={{ x: [-36, 36, -36] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 rounded-xl bg-[#0b2858] text-white px-4 py-2 font-black text-xs shadow-lg"
        >
          2.5D PARALLAX
        </motion.div>
      </div>
    );
  }
  // Dutch angle
  return (
    <motion.div
      animate={{ rotate: [0, 6, 6, 0], scale: [1.05, 1.18, 1.18, 1.05] }}
      transition={{ duration: 2.8, times: [0, 0.45, 0.8, 1], repeat: Infinity }}
      className="h-full w-full"
    >
      <CameraScene badge="DUTCH +6°" />
    </motion.div>
  );
};

/** 8 Framing: Lower Thirds, Split-Screen & PiP Renderers */
const FramingRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  if (variant === 'lowerthird') {
    return (
      <div className="relative h-full w-full bg-[#f1f5f9] flex items-end p-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <motion.div
            animate={{ scaleY: [0, 1, 1, 0] }}
            transition={{ duration: 2.6, times: [0, 0.25, 0.8, 1], repeat: Infinity }}
            className="w-1.5 h-10 rounded-full bg-[#2563eb] origin-bottom"
          />
          <motion.div
            animate={{ x: [-120, 0, 0, -120] }}
            transition={{ duration: 2.6, times: [0, 0.36, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
          >
            <div className="text-xs font-black text-[#0f172a]">James Kleangkao</div>
            <div className="text-[10px] text-[#2563eb] font-semibold">Motion Designer</div>
          </motion.div>
        </div>
      </div>
    );
  }
  if (variant === 'glasspill') {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-[#dbeafe] to-[#f8fafc] flex items-end p-4">
        <motion.div
          animate={{ y: [30, 0, 0, 30], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.6, times: [0, 0.28, 0.8, 1], repeat: Infinity }}
          className="rounded-full bg-white/90 backdrop-blur-md border border-slate-200 px-3.5 py-1.5 flex items-center gap-2 shadow"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-[#0f172a]">@kleangkao · Live</span>
        </motion.div>
      </div>
    );
  }
  if (variant === 'split50v') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col">
        <div className="flex-1 bg-[#dbeafe] flex items-center justify-center text-xs font-black text-[#0b2858]">
          TOP: B-ROLL
        </div>
        <div className="flex-1 bg-[#f8fafc] border-t-2 border-[#0b2858] flex items-center justify-center text-xs font-bold text-[#0f172a]">
          BOTTOM: SPEAKER
        </div>
      </div>
    );
  }
  if (variant === 'podcast') {
    return (
      <div className="h-full w-full bg-transparent grid grid-cols-2 gap-1.5 p-2">
        <motion.div
          animate={{ borderColor: ['#2563eb', '#cbd5e1', '#2563eb'] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="rounded-xl bg-white border-2 flex items-center justify-center text-xs font-black text-[#0f172a]"
        >
          HOST A
        </motion.div>
        <motion.div
          animate={{ borderColor: ['#cbd5e1', '#2563eb', '#cbd5e1'] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="rounded-xl bg-white border-2 flex items-center justify-center text-xs font-black text-[#0f172a]"
        >
          GUEST B
        </motion.div>
      </div>
    );
  }
  if (variant === 'pip') {
    return (
      <div className="relative h-full w-full bg-[#f1f5f9] flex items-center justify-center">
        <span className="font-mono text-xs text-slate-400">SCREEN TUTORIAL 16:9</span>
        <motion.div
          animate={{ scale: [0.5, 1, 1, 0.5] }}
          transition={{ duration: 2.8, times: [0, 0.25, 0.82, 1], repeat: Infinity }}
          className="absolute bottom-2.5 right-3 h-12 w-12 rounded-full bg-[#0b2858] border-2 border-[#fde047] flex items-center justify-center font-black text-[10px] text-white shadow-lg"
        >
          PiP
        </motion.div>
      </div>
    );
  }
  if (variant === 'triptych') {
    return (
      <div className="h-full w-full bg-transparent grid grid-cols-3 gap-1.5 p-2 overflow-hidden">
        {['01', '02', '03'].map((n, i) => (
          <motion.div
            key={n}
            animate={{ y: [90, 0, 0, 90] }}
            transition={{ duration: 2.6, delay: i * 0.14, times: [0, 0.3, 0.8, 1], ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
            className="rounded-lg bg-gradient-to-b from-[#2563eb] to-[#60a5fa] flex items-center justify-center font-black text-xs text-white"
          >
            {n}
          </motion.div>
        ))}
      </div>
    );
  }
  if (variant === 'lframe') {
    return (
      <div className="h-full w-full bg-transparent flex p-2 gap-1.5 overflow-hidden">
        <motion.div
          animate={{ width: ['100%', '66%', '66%', '100%'] }}
          transition={{ duration: 2.8, times: [0, 0.35, 0.8, 1], repeat: Infinity }}
          className="h-full rounded-lg bg-[#0b2858] flex items-center justify-center text-xs font-black text-white shrink-0"
        >
          VIDEO 66%
        </motion.div>
        <div className="flex-1 rounded-lg bg-[#fde047] text-[#0b192c] p-2 flex flex-col justify-center text-[10px] font-black">
          <span>NOTES</span>
          <span className="opacity-70 font-semibold">• Tip 1</span>
          <span className="opacity-70 font-semibold">• Tip 2</span>
        </div>
      </div>
    );
  }
  // Freeze frame splash
  return (
    <div className="relative h-full w-full bg-gradient-to-r from-[#fef3c7] to-[#fed7aa] flex items-center justify-center overflow-hidden">
      <motion.div
        animate={{ x: [-150, 0, 0, -150] }}
        transition={{ duration: 2.4, times: [0, 0.28, 0.8, 1], ease: [0.22, 1, 0.36, 1], repeat: Infinity }}
        className="rounded-xl bg-[#0b2858] text-[#fde047] px-4 py-1.5 font-black text-sm -rotate-3 shadow-xl"
      >
        FREEZE SPLASH ⚡
      </motion.div>
    </div>
  );
};

/** 8 Overlays, Retention & CTA Renderers */
const OverlayRenderer: React.FC<{ variant: string }> = ({ variant }) => {
  if (variant === 'progress') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col justify-between p-3">
        <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
          <motion.div
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
            className="h-full bg-gradient-to-r from-[#2563eb] to-[#f97316]"
          />
        </div>
        <div className="text-center font-mono text-xs text-slate-500">RETENTION BAR 0→100%</div>
        <div className="h-1" />
      </div>
    );
  }
  if (variant === 'chapters') {
    return (
      <div className="h-full w-full bg-transparent flex flex-col justify-center gap-2 px-4">
        <div className="grid grid-cols-3 gap-1.5">
          {['1. Hook', '2. Craft', '3. Recap'].map((c, i) => (
            <div key={c} className="space-y-1">
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  animate={{ width: ['0%', '100%', '100%'] }}
                  transition={{ duration: 2.8, delay: i * 0.45, repeat: Infinity }}
                  className="h-full bg-[#0b2858]"
                />
              </div>
              <div className="text-[10px] font-bold text-slate-600 text-center">{c}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (variant === 'cta') {
    return (
      <div className="h-full w-full bg-transparent flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative overflow-hidden rounded-full bg-rose-500 text-white px-6 py-2.5 font-black text-sm shadow-lg"
        >
          <span className="relative z-10">Subscribe 🔔</span>
          <motion.div
            animate={{ x: ['-130%', '220%'] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.7 }}
            className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent"
          />
        </motion.div>
      </div>
    );
  }
  if (variant === 'flash') {
    return (
      <div className="relative h-full w-full bg-gradient-to-br from-[#2563eb] to-[#0b2858] flex items-center justify-center">
        <span className="font-black text-base text-white">FLASH IMPACT ⚡</span>
        <motion.div
          animate={{ opacity: [0, 0, 0.95, 0, 0] }}
          transition={{ duration: 1.9, times: [0, 0.36, 0.42, 0.56, 1], repeat: Infinity }}
          className="absolute inset-0 bg-white pointer-events-none"
        />
      </div>
    );
  }
  if (variant === 'film') {
    return (
      <div className="relative h-full w-full bg-[#1e293b] flex flex-col justify-between overflow-hidden">
        <div className="h-4 bg-black" />
        <motion.div
          animate={{ opacity: [0.65, 1, 0.75, 0.95, 0.65] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="text-center font-mono text-xs tracking-[0.22em] text-amber-200"
        >
          2.35:1 FILM GRAIN
        </motion.div>
        <div className="h-4 bg-black" />
      </div>
    );
  }
  if (variant === 'aurora') {
    return (
      <div className="relative h-full w-full bg-transparent overflow-hidden flex items-center justify-center">
        <motion.div
          animate={{ x: [-30, 30, -30], y: [-15, 15, -15] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-28 w-28 rounded-full bg-[#60a5fa]/45 blur-2xl"
        />
        <motion.div
          animate={{ x: [30, -30, 30], y: [15, -15, 15] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-28 w-28 rounded-full bg-[#fde047]/55 blur-2xl"
        />
        <span className="relative z-10 font-black text-xs text-[#0b2858]">AURORA MESH</span>
      </div>
    );
  }
  if (variant === 'burst') {
    return (
      <div className="relative h-full w-full bg-[#ffffff] flex items-center justify-center overflow-hidden">
        {['🎉', '🔥', '⭐', '⚡', '✨'].map((em, i) => {
          const angle = (i - 2) * 28;
          return (
            <motion.span
              key={i}
              animate={{
                x: [0, Math.sin((angle * Math.PI) / 180) * 65],
                y: [16, -42],
                opacity: [0, 1, 0],
                scale: [0.5, 1.2, 0.8],
              }}
              transition={{ duration: 1.6, delay: i * 0.08, repeat: Infinity, repeatDelay: 0.5 }}
              className="absolute text-lg"
            >
              {em}
            </motion.span>
          );
        })}
        <span className="text-xs font-black text-[#0b2858]">REACTION BURST</span>
      </div>
    );
  }
  // End screen outro
  return (
    <div className="h-full w-full bg-transparent flex items-center justify-center gap-2.5 px-4">
      <motion.div
        animate={{ scale: [0.7, 1, 1, 0.7] }}
        transition={{ duration: 2.6, times: [0, 0.25, 0.8, 1], repeat: Infinity }}
        className="h-16 flex-1 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-[#0f172a] shadow-sm"
      >
        Next Video 1
      </motion.div>
      <div className="h-10 w-10 rounded-full bg-rose-500 text-white font-black text-[9px] flex items-center justify-center shrink-0 shadow">
        SUB
      </div>
      <motion.div
        animate={{ scale: [0.7, 1, 1, 0.7] }}
        transition={{ duration: 2.6, delay: 0.14, times: [0, 0.25, 0.8, 1], repeat: Infinity }}
        className="h-16 flex-1 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-[#0f172a] shadow-sm"
      >
        Next Video 2
      </motion.div>
    </div>
  );
};

export const PresetLiveRenderer: React.FC<{ preset: MasterPreset }> = ({ preset }) => {
  switch (preset.visualKind) {
    case 'sub-seq':
      return <SubtitleSequenceRenderer variant={preset.variant} />;
    case 'title-seq':
      return <TitleSequenceRenderer variant={preset.variant} />;
    case 'insert-multi':
      return <InsertMultiRenderer variant={preset.variant} />;
    case 'transition':
      return <TransitionRenderer variant={preset.variant} />;
    case 'data':
      return <DataRenderer variant={preset.variant} />;
    case 'callout':
      return <CalloutRenderer variant={preset.variant} />;
    case 'ui':
      return <UiPopupRenderer variant={preset.variant} />;
    case 'camera':
      return <CameraRenderer variant={preset.variant} />;
    case 'framing':
      return <FramingRenderer variant={preset.variant} />;
    case 'overlay':
      return <OverlayRenderer variant={preset.variant} />;
  }
};
