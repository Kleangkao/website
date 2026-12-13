import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Check, Film, Globe, RotateCcw, Sparkles } from 'lucide-react';

type Mode = 'web' | 'video';

interface Preset {
  id: string;
  mode: Mode;
  name: string;
  tag: string;
  desc: string;
  duration: number;
  bounce: number; // 0 = smooth, 1 = bouncy/overshoot
  scaleFrom: number;
  rotateDeg: number;
  editSpec: string;
}

const PRESETS: Preset[] = [
  {
    id: 'web-pop',
    mode: 'web',
    name: 'Cute Pop-In',
    tag: 'SPRING',
    desc: 'เด้งเข้ามาแบบนุ่มนวล มีแรงดีดเล็กน้อย เหมาะกับปุ่ม การ์ด หรือ Popup',
    duration: 0.65,
    bounce: 0.45,
    scaleFrom: 0.72,
    rotateDeg: -4,
    editSpec: 'Framer Motion: type: "spring", duration: 0.65, bounce: 0.45',
  },
  {
    id: 'web-smooth',
    mode: 'web',
    name: 'Silk Slide',
    tag: 'EASE-OUT',
    desc: 'เลื่อนเข้าที่อย่างลื่นไหลแล้วค่อย ๆ หยุด เหมาะกับ Drawer หรือ Modal',
    duration: 0.55,
    bounce: 0,
    scaleFrom: 0.92,
    rotateDeg: 0,
    editSpec: 'CSS: cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'vid-whip',
    mode: 'video',
    name: 'Whip Pan / Snap',
    tag: 'SPEED RAMP',
    desc: 'เร่งสปีดช่วงต้นแบบฉับไว แล้วเบรกนุ่มช่วงท้าย ใช้เปลี่ยนซีนในงานตัดต่อ',
    duration: 0.45,
    bounce: 0.2,
    scaleFrom: 0.6,
    rotateDeg: -8,
    editSpec: 'Keyframe Graph: Outgoing Velocity 85% → Incoming Influence 75%',
  },
  {
    id: 'vid-title',
    mode: 'video',
    name: 'Pop Title Bounce',
    tag: 'KEYFRAME',
    desc: 'ข้อความเด้งใหญ่ขึ้นแล้วหดกลับเข้าขนาดจริง น่ารักและดึงสายตาคนดู',
    duration: 0.75,
    bounce: 0.6,
    scaleFrom: 0.5,
    rotateDeg: 3,
    editSpec: 'Scale: 50% → 108% → 100% (Easy Ease + Overshoot)',
  },
];

interface MotionPlaygroundProps {
  isDark: boolean;
}

export const MotionPlayground: React.FC<MotionPlaygroundProps> = ({ isDark }) => {
  const [mode, setMode] = useState<Mode>('web');
  const [selectedId, setSelectedId] = useState<string>('web-pop');
  const [duration, setDuration] = useState<number>(0.65);
  const [bounce, setBounce] = useState<number>(0.45);
  const [scaleFrom, setScaleFrom] = useState<number>(0.72);
  const [playCount, setPlayCount] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const visiblePresets = PRESETS.filter((p) => p.mode === mode);
  const activePreset = PRESETS.find((p) => p.id === selectedId) || visiblePresets[0];

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode);
    const first = PRESETS.find((p) => p.mode === nextMode)!;
    applyPreset(first);
  };

  const applyPreset = (p: Preset) => {
    setSelectedId(p.id);
    setDuration(p.duration);
    setBounce(p.bounce);
    setScaleFrom(p.scaleFrom);
    setPlayCount((c) => c + 1);
  };

  const codeOutput =
    mode === 'web'
      ? bounce > 0
        ? `transition={{ type: "spring", duration: ${duration.toFixed(2)}, bounce: ${bounce.toFixed(2)} }}`
        : `transition={{ duration: ${duration.toFixed(2)}, ease: [0.16, 1, 0.3, 1] }}`
      : `Duration: ${duration.toFixed(2)}s | Scale: ${Math.round(scaleFrom * 100)}% → 100% | Overshoot: ${Math.round(bounce * 100)}%`;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="playground" className="mx-auto max-w-[1040px] px-4 py-12">
      {/* Header + Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span
            className={`font-mono text-xs font-semibold uppercase tracking-wider ${
              isDark ? 'text-[#B8F227]' : 'text-neutral-500'
            }`}
          >
            Interactive Playground
          </span>
          <h2
            className={`text-2xl sm:text-3xl font-bold tracking-tight mt-1 ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}
          >
            ลองปรับแต่งจังหวะ Motion ด้วยตัวเอง
          </h2>
        </div>

        {/* Mode Segmented Control */}
        <div
          className={`inline-flex rounded-full p-1 border ${
            isDark ? 'bg-white/6 border-white/10' : 'bg-black/5 border-black/8'
          }`}
        >
          <button
            type="button"
            onClick={() => handleModeChange('web')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'web'
                ? 'bg-[#15171B] text-white shadow-sm'
                : isDark
                  ? 'text-white/60 hover:text-white'
                  : 'text-neutral-600 hover:text-neutral-950'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            Web Motion
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('video')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'video'
                ? 'bg-[#15171B] text-white shadow-sm'
                : isDark
                  ? 'text-white/60 hover:text-white'
                  : 'text-neutral-600 hover:text-neutral-950'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            ตัดต่อ / Keyframe
          </button>
        </div>
      </div>

      {/* Main Tactile Console */}
      <div className="tactile-dark relative overflow-hidden rounded-[28px] p-5 sm:p-7 text-white">
        <div className="halftone-glow pointer-events-none absolute inset-0 opacity-75" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Presets + Editable Sliders */}
          <div className="lg:col-span-5 space-y-5">
            {/* Preset Pills */}
            <div className="grid grid-cols-2 gap-2.5">
              {visiblePresets.map((p) => {
                const active = p.id === activePreset.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className={`rounded-2xl p-3 text-left transition cursor-pointer border ${
                      active
                        ? 'bg-white/12 border-[#B8F227]/60 shadow-[0_0_16px_rgba(184,242,39,0.15)]'
                        : 'bg-black/30 border-white/6 hover:bg-white/6'
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold tracking-wider text-[#F59E0B]">
                      {p.tag}
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">{p.name}</div>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-white/65 leading-relaxed">{activePreset.desc}</p>

            {/* Editable Sliders */}
            <div className="recessed-module rounded-[20px] p-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/70">Duration (ความเร็ว)</span>
                  <span className="font-mono text-[#B8F227]">{duration.toFixed(2)}s</span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={1.8}
                  step={0.05}
                  value={duration}
                  onChange={(e) => {
                    setDuration(parseFloat(e.target.value));
                    setPlayCount((c) => c + 1);
                  }}
                  className="w-full accent-[#B8F227] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/70">Bounce / Overshoot (ความเด้ง)</span>
                  <span className="font-mono text-[#F59E0B]">{Math.round(bounce * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={0.8}
                  step={0.05}
                  value={bounce}
                  onChange={(e) => {
                    setBounce(parseFloat(e.target.value));
                    setPlayCount((c) => c + 1);
                  }}
                  className="w-full accent-[#F59E0B] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/70">Start Scale (ขนาดเริ่มต้น)</span>
                  <span className="font-mono text-white/85">{Math.round(scaleFrom * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={1}
                  step={0.05}
                  value={scaleFrom}
                  onChange={(e) => {
                    setScaleFrom(parseFloat(e.target.value));
                    setPlayCount((c) => c + 1);
                  }}
                  className="w-full accent-white cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Preview Stage & Output */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="recessed-module relative flex-1 min-h-[240px] rounded-[22px] p-6 flex flex-col items-center justify-center overflow-hidden">
              <div className="amber-backlight pointer-events-none absolute inset-0" />

              {/* Animated Cute Preview Pill */}
              <motion.div
                key={playCount}
                initial={{
                  scale: scaleFrom,
                  y: 26,
                  opacity: 0.2,
                  rotate: activePreset.rotateDeg,
                }}
                animate={{
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  rotate: 0,
                }}
                transition={
                  bounce > 0
                    ? { type: 'spring', duration, bounce }
                    : { duration, ease: [0.16, 1, 0.3, 1] }
                }
                className="lime-pill relative z-10 flex items-center gap-2.5 rounded-2xl px-6 py-4 text-neutral-950 font-bold text-base shadow-xl"
              >
                <Sparkles className="h-5 w-5" />
                <span>{mode === 'web' ? 'UI Element' : 'Title Layer'}</span>
              </motion.div>

              {/* Bottom Replay Button */}
              <button
                type="button"
                onClick={() => setPlayCount((c) => c + 1)}
                className="tactile-circle-btn absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                เล่นซ้ำ
              </button>

              <button
                type="button"
                onClick={() => setPlayCount((c) => c + 1)}
                className="tactile-circle-btn absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-[#B8F227] cursor-pointer"
                title="Play"
              >
                <Play className="h-4 w-4 fill-[#B8F227]" />
              </button>
            </div>

            {/* Copyable Spec / Code Bar */}
            <div className="recessed-track flex items-center justify-between gap-3 rounded-full px-5 py-3">
              <code className="text-xs text-white/85 truncate">{codeOutput}</code>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/18 px-3 py-1 text-[11px] font-medium text-white transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#B8F227]" />
                    คัดลอกแล้ว
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    คัดลอก
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
