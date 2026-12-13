import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, BookOpen, ArrowUpRight } from 'lucide-react';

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
    id: 'k1',
    tag: 'Web Motion',
    title: 'ทำไม Spring ถึงดูเป็นธรรมชาติกว่า Cubic-Bezier?',
    summary:
      'Spring คำนวณจากแรงดึงและแรงเสียดทาน จึงรักษาความต่อเนื่องของความเร็วได้แม้ผู้ใช้กดขัดจังหวะกลางคัน',
  },
  {
    id: 'k2',
    tag: 'ตัดต่อ',
    title: 'หลักการ Speed Ramp ให้เปลี่ยนซีนเนียนตา',
    summary:
      'เร่งความเร็วช่วงกลางคลิปแล้วค่อย ๆ ชะลอเข้าจุดโฟกัสของซีนถัดไป (Ease-In-Out) ช่วยลดอาการภาพกระตุก',
  },
  {
    id: 'k3',
    tag: 'UI Craft',
    title: 'สูตรแสงเงา Tactile Dark Surface',
    summary:
      'ใช้ขอบสว่างด้านบน 1px โปร่งแสง 12% คู่กับเงาเข้มด้านล่าง ช่วยให้การ์ดสีเข้มดูมีมิติจับต้องได้',
  },
];

interface WorksAndKnowledgeProps {
  isDark: boolean;
}

export const WorksAndKnowledge: React.FC<WorksAndKnowledgeProps> = ({ isDark }) => {
  const [workFilter, setWorkFilter] = useState<string>('All');
  const workCategories = ['All', 'Website', 'Motion / Edit', '3D / Interactive'];

  const filteredWorks =
    workFilter === 'All' ? WORKS : WORKS.filter((w) => w.category === workFilter);

  return (
    <div className="mx-auto max-w-[1040px] px-4 space-y-16 py-10 pb-24">
      {/* Works Section */}
      <section id="works">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-1 ${
                isDark ? 'text-[#B8F227]' : 'text-neutral-500'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Selected Works
            </div>
            <h2
              className={`text-2xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-neutral-900'
              }`}
            >
              ผลงานและการทดลอง
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {workCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWorkFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  workFilter === cat
                    ? 'bg-[#15171B] text-white border border-white/15 shadow-sm'
                    : isDark
                      ? 'bg-white/6 text-white/65 hover:bg-white/12'
                      : 'bg-black/5 text-neutral-600 hover:bg-black/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredWorks.map((work) => (
            <motion.div
              key={work.code}
              layout
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="tactile-dark rounded-[24px] p-5 text-white flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>PRJ // {work.code}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B8F227]" />
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B] mb-1">
                  {work.category}
                </div>
                <h3 className="text-lg font-semibold text-white leading-snug">{work.title}</h3>
                <p className="text-xs text-white/60 mt-2 leading-relaxed">{work.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {work.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/8 border border-white/10 px-2.5 py-0.5 text-[11px] text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Knowledge Notes */}
      <section id="notes">
        <div
          className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-1 ${
            isDark ? 'text-[#B8F227]' : 'text-neutral-500'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Knowledge Notes
        </div>
        <h2
          className={`text-2xl font-bold tracking-tight mb-6 ${
            isDark ? 'text-white' : 'text-neutral-900'
          }`}
        >
          โน้ตความรู้สั้น ๆ เข้าใจง่าย
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {KNOWLEDGE_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`rounded-[22px] p-5 border transition-colors ${
                isDark
                  ? 'bg-white/4 border-white/8 text-white'
                  : 'bg-white border-black/8 text-neutral-900 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.08)]'
              }`}
            >
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold mb-3 ${
                  isDark
                    ? 'bg-[#B8F227]/20 text-[#B8F227]'
                    : 'bg-[#B8F227]/30 text-neutral-900'
                }`}
              >
                {item.tag}
              </span>
              <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
              <p
                className={`text-xs mt-2 leading-relaxed ${
                  isDark ? 'text-white/65' : 'text-neutral-600'
                }`}
              >
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
