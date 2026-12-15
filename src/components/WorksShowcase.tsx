import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Lock, ArrowUpRight, Film, Sparkles } from 'lucide-react';
import type { TimePhase } from '../utils/timeTheme';

interface WorkItem {
  id: string;
  title: string;
  type: 'Motion Pack' | 'Video Template' | 'Web Asset';
  access: 'Free' | 'Pro';
  desc: string;
  previewTag: string;
}

const WORKS: WorkItem[] = [
  {
    id: 'w1',
    title: 'Subtitle Pop & Bounce Pack',
    type: 'Motion Pack',
    access: 'Free',
    desc: 'ชุดซับไตเติ้ลเด้งน่ารักพร้อมเสียง Pop สำหรับคลิปสั้นและ Long Video โหลดไปใช้ได้ฟรี',
    previewTag: 'REMOTION + AE',
  },
  {
    id: 'w2',
    title: 'Insert Card + Float Transitions',
    type: 'Video Template',
    access: 'Free',
    desc: 'เทมเพลต Insert ภาพสไลด์ขึ้นจากด้านล่างพร้อมการลอยตัวเบา ๆ และเสียง Whoosh',
    previewTag: '60 FPS · SFX INCLUDED',
  },
  {
    id: 'w3',
    title: 'Kleangkao Signature Motion Bundle',
    type: 'Motion Pack',
    access: 'Pro',
    desc: 'แพ็กเกจรวมท่า Motion + Speed Ramp + Sound Design ครบชุดสำหรับครีเอเตอร์',
    previewTag: 'FULL BUNDLE',
  },
  {
    id: 'w4',
    title: 'Interactive Web Motion Components',
    type: 'Web Asset',
    access: 'Pro',
    desc: 'คอมโพเนนต์เว็บ React + Framer Motion พร้อม Physics ที่ปรับแต่งได้',
    previewTag: 'REACT · TS',
  },
];

interface WorksShowcaseProps {
  phase: TimePhase;
}

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ phase }) => {
  const [filter, setFilter] = useState<'All' | 'Free' | 'Pro'>('All');
  const isNight = phase === 'night';
  const panelClass = isNight ? 'glass-panel-dark text-white' : 'glass-panel-light text-[#0b2858]';

  const items = filter === 'All' ? WORKS : WORKS.filter((w) => w.access === filter);

  return (
    <section id="works" className="mx-auto max-w-[1100px] px-5 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
            <Film className="h-3.5 w-3.5" />
            <span>kleangkao.inc // Works &amp; Assets</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            ผลงาน &amp; แพ็กดาวน์โหลด
          </h2>
          <p className="text-sm sm:text-base opacity-75 max-w-xl">
            รวมงาน Motion และ Video ที่ทำไว้ มีทั้งตัวที่เปิดให้ดาวน์โหลดไปใช้ฟรี และแพ็กเกจสำหรับต่อยอดงานจริง
          </p>
        </div>

        {/* Filter Pills */}
        <div
          className={`inline-flex rounded-full p-1 border self-start sm:self-auto ${
            isNight ? 'bg-white/8 border-white/15' : 'bg-white/60 border-[#0b2858]/12'
          }`}
        >
          {(['All', 'Free', 'Pro'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                filter === tab
                  ? isNight
                    ? 'bg-[#91bee9] text-[#0b2858]'
                    : 'bg-[#0b2858] text-white'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`rounded-[26px] p-6 flex flex-col justify-between gap-5 ${panelClass}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] font-bold tracking-wider opacity-65">
                  {item.type.toUpperCase()} · {item.previewTag}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.access === 'Free'
                      ? 'bg-emerald-400/20 text-emerald-500 border border-emerald-400/30'
                      : 'bg-amber-400/20 text-amber-500 border border-amber-400/30'
                  }`}
                >
                  {item.access === 'Free' ? (
                    <Sparkles className="h-3 w-3" />
                  ) : (
                    <Lock className="h-3 w-3" />
                  )}
                  {item.access}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="text-sm opacity-75 mt-2 leading-relaxed">{item.desc}</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-current/10">
              <span className="font-mono text-xs opacity-60">
                {item.access === 'Free' ? 'ดาวน์โหลดฟรี' : 'แพ็กเกจพิเศษ (เร็ว ๆ นี้)'}
              </span>
              <a
                href="#combo-lab"
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  isNight
                    ? 'bg-white/12 hover:bg-white/20 text-white'
                    : 'bg-[#0b2858]/10 hover:bg-[#0b2858]/18 text-[#0b2858]'
                }`}
              >
                {item.access === 'Free' ? (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    ลองใช้ / โหลด
                  </>
                ) : (
                  <>
                    ดูตัวอย่าง
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </>
                )}
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
