import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Check, SlidersHorizontal } from 'lucide-react';

interface MotionCurveDef {
  id: string;
  name: string;
  badge: string;
  thaiDesc: string;
  cssCode: string;
  framerCode: string;
  transition: Record<string, unknown>;
  svgPath: string;
}

const CURVES: MotionCurveDef[] = [
  {
    id: 'linear',
    name: 'Linear',
    badge: 'CONSTANT',
    thaiDesc: 'ความเร็วคงที่ตั้งแต่ต้นจนจบ เหมาะกับ Progress Bar หรือการหมุนต่อเนื่อง',
    cssCode: 'transition: transform 0.9s linear;',
    framerCode: 'transition={{ duration: 0.9, ease: "linear" }}',
    transition: { duration: 0.9, ease: 'linear' },
    svgPath: 'M 8 72 L 72 8',
  },
  {
    id: 'easeOut',
    name: 'Ease-Out',
    badge: 'CUBIC',
    thaiDesc: 'พุ่งออกเร็วแล้วค่อย ๆ ชะลอลงอย่างนุ่มนวล เหมาะกับ UI ที่เด้งเข้ามาหาผู้ใช้',
    cssCode: 'transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);',
    framerCode: 'transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}',
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    svgPath: 'M 8 72 C 18 16, 36 8, 72 8',
  },
  {
    id: 'springSnappy',
    name: 'Spring (Snappy)',
    badge: 'PHYSICS',
    thaiDesc: 'ใช้หลักฟิสิกส์สปริง ตอบสนองไวและหยุดนิ่งพอดี ไม่มีอาการแข็งทื่อ',
    cssCode: '/* ใช้ WAAPI / Framer Motion */',
    framerCode: 'transition={{ type: "spring", stiffness: 320, damping: 28 }}',
    transition: { type: 'spring', stiffness: 320, damping: 28 },
    svgPath: 'M 8 72 C 16 14, 30 4, 48 8 C 60 10, 66 8, 72 8',
  },
  {
    id: 'springBouncy',
    name: 'Spring (Bouncy)',
    badge: 'OVERSHOOT',
    thaiDesc: 'เลยจุดหมายนิดหน่อยแล้วเด้งกลับมา ให้ความรู้สึกมีชีวิตชีวาและขี้เล่น',
    cssCode: 'transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);',
    framerCode: 'transition={{ type: "spring", stiffness: 260, damping: 12 }}',
    transition: { type: 'spring', stiffness: 260, damping: 12 },
    svgPath: 'M 8 72 C 18 10, 32 -4, 48 6 C 58 12, 64 7, 72 8',
  },
];

export const MotionLab: React.FC = () => {
  const [curveA, setCurveA] = useState<string>('linear');
  const [curveB, setCurveB] = useState<string>('springBouncy');
  const [toggled, setToggled] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const defA = CURVES.find((c) => c.id === curveA) || CURVES[0];
  const defB = CURVES.find((c) => c.id === curveB) || CURVES[3];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section id="motion-lab" className="w-full max-w-[920px] mx-auto mt-16 px-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-black/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-2">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Interactive Motion Lab
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            เปรียบเทียบคำสั่ง Motion แบบเห็นภาพ
          </h2>
          <p className="text-sm text-neutral-600 mt-1">
            เลือก Curve 2 แบบแล้วกด Trigger เพื่อดูจังหวะการเคลื่อนที่ต่างกันแบบเรียลไทม์
          </p>
        </div>

        <button
          type="button"
          onClick={() => setToggled((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15171B] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/15 hover:bg-[#22252B] active:scale-95 transition cursor-pointer"
        >
          <Play className="h-4 w-4 fill-[#B8F227] text-[#B8F227]" />
          Trigger Comparison
        </button>
      </div>

      {/* Hardware Comparison Console */}
      <div className="hardware-chassis rounded-[28px] p-5 sm:p-7 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: 'TRACK A', def: defA, setter: setCurveA, accent: 'lime' as const },
            { label: 'TRACK B', def: defB, setter: setCurveB, accent: 'amber' as const },
          ].map(({ label, def, setter, accent }) => (
            <div
              key={label}
              className="recessed-module rounded-[20px] p-5 flex flex-col justify-between gap-4"
            >
              {/* Header + Curve Selector */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      accent === 'lime'
                        ? 'bg-[#B8F227] shadow-[0_0_8px_#B8F227]'
                        : 'bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]'
                    }`}
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-white/60">
                    {label}
                  </span>
                </div>

                <select
                  value={def.id}
                  onChange={(e) => setter(e.target.value)}
                  className="rounded-lg bg-white/10 border border-white/10 px-2.5 py-1 text-xs font-medium text-white outline-none hover:bg-white/15 cursor-pointer"
                >
                  {CURVES.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#15171B] text-white">
                      {c.name} ({c.badge})
                    </option>
                  ))}
                </select>
              </div>

              {/* Animated Track */}
              <div className="recessed-track relative h-12 rounded-full p-1.5 flex items-center">
                <motion.div
                  animate={{ x: toggled ? 'calc(100% + 140px)' : '0px' }}
                  transition={def.transition}
                  className={`h-9 w-16 rounded-full flex items-center justify-center font-mono text-[11px] font-bold text-neutral-950 ${
                    accent === 'lime'
                      ? 'lime-pill'
                      : 'bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] shadow-[0_0_22px_rgba(245,158,11,0.45)]'
                  }`}
                >
                  {def.badge.slice(0, 3)}
                </motion.div>
              </div>

              {/* SVG Graph + Description */}
              <div className="flex items-center gap-4">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  className="shrink-0 rounded-xl bg-black/40 border border-white/5 p-1"
                >
                  <line x1="8" y1="72" x2="72" y2="72" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <line x1="8" y1="8" x2="8" y2="72" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <path
                    d={def.svgPath}
                    fill="none"
                    stroke={accent === 'lime' ? '#B8F227' : '#F59E0B'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
                  {def.thaiDesc}
                </p>
              </div>

              {/* Code Snippet */}
              <div className="flex items-center justify-between gap-2 rounded-xl bg-black/50 border border-white/5 px-3 py-2">
                <code className="text-[11px] text-white/80 truncate">{def.framerCode}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(label, def.framerCode)}
                  className="shrink-0 text-white/50 hover:text-white transition cursor-pointer"
                  title="คัดลอกโค้ด"
                >
                  {copiedId === label ? (
                    <Check className="h-3.5 w-3.5 text-[#B8F227]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
