import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Lock, ArrowUpRight, Film, Sparkles } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';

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
  palette: SkyPalette;
}

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ palette }) => {
  const [filter, setFilter] = useState<'All' | 'Free' | 'Pro'>('All');
  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  const items = filter === 'All' ? WORKS : WORKS.filter((w) => w.access === filter);

  return (
    <motion.section
      id="works"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1120px] px-5 py-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-75">
            <Film className="h-3.5 w-3.5" />
            <span>kleangkao.inc // Works &amp; Assets</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.045em] leading-[1.02]">
            ผลงาน &amp; แพ็กดาวน์โหลด
          </h2>
          <p className="text-sm sm:text-base opacity-80 max-w-xl">
            รวมงาน Motion และ Video ที่ทำไว้ มีทั้งตัวที่เปิดให้ดาวน์โหลดไปใช้ฟรี และแพ็กเกจสำหรับต่อยอดงานจริง
          </p>
        </div>

        <div
          className={`inline-flex rounded-[12px] p-1 border self-start sm:self-auto ${
            isLight ? 'bg-white/60 border-[#0b2858]/14' : 'bg-white/10 border-white/15'
          }`}
        >
          {(['All', 'Free', 'Pro'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-[9px] px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                filter === tab
                  ? isLight
                    ? 'bg-[#0b2858] text-white'
                    : 'bg-[#8dc9f6] text-[#0b2858]'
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
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`rounded-[24px] p-6 flex flex-col justify-between gap-5 ${panelClass}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] font-bold tracking-wider opacity-65">
                  {item.type.toUpperCase()} · {item.previewTag}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.access === 'Free'
                      ? 'bg-emerald-500/18 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30'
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

            <div className="flex items-center justify-between pt-3 border-t border-current/10">
              <span className="font-mono text-xs opacity-60">
                {item.access === 'Free' ? 'ดาวน์โหลดฟรี' : 'แพ็กเกจพิเศษ (เร็ว ๆ นี้)'}
              </span>
              <a
                href="#combo-lab"
                className={`inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-bold transition ${
                  isLight
                    ? 'bg-[#0b2858]/10 hover:bg-[#0b2858]/18 text-[#0b2858]'
                    : 'bg-white/12 hover:bg-white/22 text-white'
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
    </motion.section>
  );
};
