import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Check, Film, Globe, RotateCcw, Sparkles } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

type Mode = 'web' | 'video';

interface Preset {
  id: string;
  mode: Mode;
  name: string;
  tag: string;
  desc: string;
  duration: number;
  bounce: number;
  scaleFrom: number;
  rotateDeg: number;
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
  },
];

export const MotionPlayground: React.FC = () => {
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

  const customTransition =
    bounce > 0
      ? { type: 'spring' as const, duration, bounce }
      : { duration, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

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

  // Dynamic SVG curve path based on bounce
  const peakY = Math.max(4, 24 - bounce * 26);
  const svgCurve =
    bounce > 0
      ? `M 8 68 C 20 12, 34 ${peakY}, 50 18 C 60 14, 66 16, 76 16`
      : `M 8 68 C 18 22, 36 16, 76 16`;

  return (
    <section id="playground" className="mx-auto max-w-[1040px] px-4 py-6">
      <div className="ci-chassis relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white">
        <div className="ci-halftone pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
        <div className="ci-screw absolute top-3.5 left-3.5 opacity-60" />
        <div className="ci-screw absolute top-3.5 right-3.5 opacity-60" />

        {/* Header Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <DotMatrixText text="LAB" dotSize={2.6} gap={1.1} charGap={4} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B]">
                EDITABLE MOTION INSTRUMENT
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                ทดลองปรับแต่ง &amp; เปรียบเทียบ Motion
              </h2>
            </div>
          </div>

          <div className="ci-track inline-flex rounded-full p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => handleModeChange('web')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === 'web'
                  ? 'ci-lime-pill text-neutral-950'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Web Motion
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('video')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === 'video'
                  ? 'ci-lime-pill text-neutral-950'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              ตัดต่อ / Keyframe
            </button>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Presets + Sliders + Live Curve */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              {visiblePresets.map((p) => {
                const active = p.id === activePreset.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className={`rounded-[18px] p-3 text-left transition cursor-pointer border ${
                      active
                        ? 'ci-recessed border-[#B8F227]/60 shadow-[0_0_16px_rgba(184,242,39,0.12)]'
                        : 'bg-black/25 border-white/6 hover:bg-white/6'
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

            {/* Live Curve + Description */}
            <div className="ci-recessed rounded-[18px] p-3.5 flex items-center gap-3.5">
              <svg
                width="84"
                height="76"
                viewBox="0 0 84 76"
                className="shrink-0 rounded-xl bg-black/45 border border-white/5"
              >
                <line x1="8" y1="68" x2="76" y2="16" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" strokeWidth="1" />
                <path
                  d={svgCurve}
                  fill="none"
                  stroke="#B8F227"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
              <p className="text-xs text-white/65 leading-relaxed">{activePreset.desc}</p>
            </div>

            {/* Editable Sliders */}
            <div className="ci-recessed rounded-[20px] p-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Duration</span>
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
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Bounce / Overshoot</span>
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
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Start Scale</span>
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

          {/* Right: Live Preview Stage + A/B Recessed Track Comparison */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="ci-recessed relative flex-1 min-h-[200px] rounded-[22px] p-6 flex flex-col items-center justify-center overflow-hidden">
              <div className="ci-amber-glow pointer-events-none absolute inset-0" />

              <motion.div
                key={`stage-${playCount}`}
                initial={{
                  scale: scaleFrom,
                  y: 24,
                  opacity: 0.2,
                  rotate: activePreset.rotateDeg,
                }}
                animate={{
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  rotate: 0,
                }}
                transition={customTransition}
                className="ci-lime-pill relative z-10 flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-neutral-950 font-bold text-base shadow-xl"
              >
                <Sparkles className="h-5 w-5" />
                <span>{mode === 'web' ? 'UI Element' : 'Title Layer'}</span>
              </motion.div>

              <button
                type="button"
                onClick={() => setPlayCount((c) => c + 1)}
                className="ci-circle-btn absolute bottom-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                เล่นซ้ำ
              </button>

              <button
                type="button"
                onClick={() => setPlayCount((c) => c + 1)}
                className="ci-circle-btn absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full text-[#B8F227] cursor-pointer"
                title="Play"
              >
                <Play className="h-4 w-4 fill-[#B8F227]" />
              </button>
            </div>

            {/* A/B Recessed Track Comparison: Custom vs Linear */}
            <div className="ci-recessed rounded-[20px] p-4 space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-white/45">
                <span>LIVE TRACK COMPARISON</span>
                <span>YOUR CURVE VS LINEAR</span>
              </div>

              <div className="ci-track relative h-10 rounded-full p-1 flex items-center">
                <motion.div
                  key={`track-custom-${playCount}`}
                  initial={{ width: '14%' }}
                  animate={{ width: '82%' }}
                  transition={customTransition}
                  className="ci-lime-pill h-full rounded-full flex items-center justify-end pr-3 font-mono text-[10px] font-bold text-neutral-950"
                >
                  YOU
                </motion.div>
              </div>

              <div className="ci-track relative h-10 rounded-full p-1 flex items-center">
                <motion.div
                  key={`track-linear-${playCount}`}
                  initial={{ width: '14%' }}
                  animate={{ width: '82%' }}
                  transition={{ duration, ease: 'linear' }}
                  className="ci-amber-pill h-full rounded-full flex items-center justify-end pr-3 font-mono text-[10px] font-bold text-neutral-950"
                >
                  LIN
                </motion.div>
              </div>
            </div>

            {/* Copyable Spec Bar */}
            <div className="ci-track flex items-center justify-between gap-3 rounded-full px-5 py-2.5">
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
