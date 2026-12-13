import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, BookOpen, ArrowUpRight } from 'lucide-react';

const WORKS = [
  {
    code: '01',
    title: 'Tactile Hardware UI Kit',
    category: 'UI / Motion',
    desc: 'ชุดคอมโพเนนต์สไตล์ฮาร์ดแวร์เน้นแสงเงา Dot-Matrix LED และปุ่มกดแบบมีมิติ',
    tags: ['React', 'Framer Motion', 'Tailwind'],
  },
  {
    code: '02',
    title: 'Interactive Physics Playground',
    category: '3D & Animation',
    desc: 'สนามทดลองคำสั่ง Spring และ Cubic-Bezier สำหรับนักออกแบบและนักพัฒนา',
    tags: ['TypeScript', 'Physics', 'SVG'],
  },
  {
    code: '03',
    title: 'Structured Knowledge Vault',
    category: 'Dataset / Notes',
    desc: 'คลังสรุปความรู้เรื่อง Frontend Architecture, Shaders และ Micro-interactions',
    tags: ['Markdown', 'Search', 'Design System'],
  },
];

const KNOWLEDGE_ITEMS = [
  {
    id: 'k1',
    tag: 'Motion',
    title: 'ทำไม Spring ถึงดูเป็นธรรมชาติกว่า Cubic-Bezier?',
    summary:
      'Spring คำนวณจากแรงดึงและแรงเสียดทาน (Stiffness/Damping) จึงรักษาความต่อเนื่องของความเร็วได้แม้ผู้ใช้ขัดจังหวะกลางคัน',
  },
  {
    id: 'k2',
    tag: 'UI Craft',
    title: 'สูตรแสงเงา Tactile Dark Surface',
    summary:
      'ใช้ Top Specular Highlight 1px สีขาวโปร่งแสง 12% คู่กับ Inner Bottom Shadow เพื่อสร้างขอบโลหะด้านบนการ์ดสีเข้ม',
  },
  {
    id: 'k3',
    tag: '3D / Perf',
    title: 'ทำแอนิเมชัน 60fps บนเว็บโดยไม่กระตุก',
    summary:
      'แอนิเมตเฉพาะ GPU-composited properties อย่าง transform และ opacity หลีกเลี่ยงการเปลี่ยน width/top โดยตรงในลูปหนัก ๆ',
  },
];

export const WorksAndKnowledge: React.FC = () => {
  const [activeTag, setActiveTag] = useState<string>('All');
  const tags = ['All', 'Motion', 'UI Craft', '3D / Perf'];

  const filteredKnowledge =
    activeTag === 'All'
      ? KNOWLEDGE_ITEMS
      : KNOWLEDGE_ITEMS.filter((item) => item.tag === activeTag);

  return (
    <div className="w-full max-w-[920px] mx-auto mt-16 px-4 space-y-16 pb-20">
      {/* Works Section */}
      <section id="works">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
          <Layers className="h-3.5 w-3.5" />
          Selected Works
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900 mb-6">
          ผลงานและการทดลอง
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORKS.map((work) => (
            <motion.div
              key={work.code}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="hardware-chassis rounded-[24px] p-5 text-white flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>PRJ // {work.code}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B8F227]" />
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B] mb-1">
                  {work.category}
                </div>
                <h3 className="text-lg font-semibold text-white leading-snug">
                  {work.title}
                </h3>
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

      {/* Knowledge Section */}
      <section id="knowledge">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
              <BookOpen className="h-3.5 w-3.5" />
              Knowledge Base
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
              ชุดข้อมูลความรู้ & โน้ตเทคนิค
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  activeTag === tag
                    ? 'bg-[#15171B] text-white shadow-sm'
                    : 'bg-black/5 text-neutral-600 hover:bg-black/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredKnowledge.map((item) => (
            <div
              key={item.id}
              className="rounded-[22px] bg-white border border-black/8 p-5 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.08)]"
            >
              <span className="inline-block rounded-full bg-[#B8F227]/25 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-900 mb-3">
                {item.tag}
              </span>
              <h3 className="text-base font-semibold text-neutral-900 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
