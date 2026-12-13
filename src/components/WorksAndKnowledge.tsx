import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DotMatrixText } from './DotMatrixText';

const WORKS = [
  {
    code: '01',
    title: 'Tactile Hardware UI Kit',
    category: 'Website',
    desc: 'ชุดคอมโพเนนต์สไตล์ฮาร์ดแวร์เน้นแสงเงา Dot-Matrix LED และปุ่มกดแบบมีมิติ',
    tags: ['React', 'Framer Motion', 'Tailwind'],
  },
  {
    code: '02',
    title: 'Motion & Speed Ramp Pack',
    category: 'Motion / Edit',
    desc: 'รวมพรีเซ็ตจังหวะการเคลื่อนที่และ Speed Ramp สำหรับทั้งเว็บและงานตัดต่อวิดีโอ',
    tags: ['Spring', 'Keyframes', 'Curves'],
  },
  {
    code: '03',
    title: 'Interactive 3D Experiments',
    category: '3D / Interactive',
    desc: 'ทดลองสร้างวัตถุโต้ตอบ 3 มิติบนเว็บที่ลื่นไหล 60fps และปรับค่าได้แบบเรียลไทม์',
    tags: ['TypeScript', '3D Tilt', 'SVG'],
  },
];

const KNOWLEDGE_ITEMS = [
  {
    code: 'K1',
    tag: 'Web Motion',
    title: 'ทำไม Spring ถึงดูเป็นธรรมชาติกว่า Cubic-Bezier?',
    summary:
      'Spring คำนวณจากแรงดึงและแรงเสียดทาน จึงรักษาความต่อเนื่องของความเร็วได้แม้ผู้ใช้กดขัดจังหวะกลางคัน',
  },
  {
    code: 'K2',
    tag: 'ตัดต่อ',
    title: 'หลักการ Speed Ramp ให้เปลี่ยนซีนเนียนตา',
    summary:
      'เร่งความเร็วช่วงกลางคลิปแล้วค่อย ๆ ชะลอเข้าจุดโฟกัสของซีนถัดไป (Ease-In-Out) ช่วยลดอาการภาพกระตุก',
  },
  {
    code: 'K3',
    tag: 'UI Craft',
    title: 'สูตรแสงเงา Tactile Dark Surface',
    summary:
      'ใช้ขอบสว่างด้านบน 1px โปร่งแสง 12% คู่กับเงาเข้มด้านล่าง ช่วยให้การ์ดสีเข้มดูมีมิติจับต้องได้',
  },
];

export const WorksAndKnowledge: React.FC = () => {
  const [workFilter, setWorkFilter] = useState<string>('All');
  const workCategories = ['All', 'Website', 'Motion / Edit', '3D / Interactive'];

  const filteredWorks =
    workFilter === 'All' ? WORKS : WORKS.filter((w) => w.category === workFilter);

  return (
    <div className="mx-auto max-w-[1040px] px-4 space-y-6 pb-16">
      {/* Works Chassis */}
      <section id="works" className="ci-chassis relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <DotMatrixText text="WRK" dotSize={2.5} gap={1.1} charGap={4} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                SELECTED WORKS
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                ผลงานและการทดลอง
              </h2>
            </div>
          </div>

          <div className="ci-track inline-flex flex-wrap gap-1 rounded-full p-1">
            {workCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWorkFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  workFilter === cat
                    ? 'ci-lime-pill text-neutral-950'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredWorks.map((work) => (
            <motion.div
              key={work.code}
              layout
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="ci-recessed rounded-[22px] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>PRJ // {work.code}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B8F227]" />
                </div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] mb-1">
                  {work.category}
                </div>
                <h3 className="text-base font-semibold text-white leading-snug">{work.title}</h3>
                <p className="text-xs text-white/60 mt-2 leading-relaxed">{work.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {work.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/6 border border-white/10 px-2.5 py-0.5 text-[11px] text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Knowledge Notes Chassis */}
      <section id="notes" className="ci-chassis relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

        <div className="flex items-center gap-4 mb-6">
          <DotMatrixText text="LOG" dotSize={2.5} gap={1.1} charGap={4} />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
              KNOWLEDGE BASE
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              ชุดข้อมูลความรู้ &amp; โน้ตเทคนิค
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {KNOWLEDGE_ITEMS.map((item) => (
            <div
              key={item.code}
              className="ci-recessed relative overflow-hidden rounded-[22px] p-5"
            >
              <div className="ci-amber-glow pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-full bg-[#B8F227]/15 border border-[#B8F227]/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#B8F227]">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[11px] text-white/35">{item.code}</span>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/60 mt-2 leading-relaxed">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
