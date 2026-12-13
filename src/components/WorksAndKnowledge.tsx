import React, { useState } from 'react';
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
      'ใช้ขอบสว่างด้านบน 1px โปร่งแสง 12% คู่กับเงาเข้มด้านล่าง ช่วยให้พื้นผิวสีเข้มดูมีมิติจับต้องได้',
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

  const hairline = isDark ? 'border-white/10' : 'border-black/10';

  return (
    <div className="mx-auto max-w-[1040px] px-5 pb-20">
      {/* Works Open Spec-List Section */}
      <section id="works" className={`py-14 border-t ${hairline}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <DotMatrixText
              text="WRK"
              dotSize={2.5}
              gap={1.1}
              charGap={4}
              className={isDark ? '' : 'invert brightness-20'}
            />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B]">
                02 // SELECTED WORKS
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">ผลงานและการทดลอง</h2>
            </div>
          </div>

          <div className="ci-track inline-flex flex-wrap gap-1 rounded-full p-1 self-start sm:self-auto">
            {workCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWorkFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  workFilter === cat ? 'ci-lime-pill text-neutral-950' : 'text-white/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline Industrial Rows (no stacked box fatigue) */}
        <div className={`divide-y ${isDark ? 'divide-white/8' : 'divide-black/8'}`}>
          {filteredWorks.map((work) => (
            <div
              key={work.code}
              className={`group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-black/[0.02]'
              } px-2 rounded-xl`}
            >
              <div className="flex items-start gap-5">
                <span className="font-mono text-xs font-bold text-[#F59E0B] pt-1">
                  /{work.code}
                </span>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-semibold tracking-tight">{work.title}</h3>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isDark ? 'bg-white/8 text-white/60' : 'bg-black/6 text-neutral-600'
                      }`}
                    >
                      {work.category}
                    </span>
                  </div>
                  <p
                    className={`text-sm mt-1 max-w-xl ${
                      isDark ? 'text-white/60' : 'text-neutral-600'
                    }`}
                  >
                    {work.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-9 md:pl-0">
                <div className="flex flex-wrap gap-1.5">
                  {work.tags.map((t) => (
                    <span
                      key={t}
                      className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                        isDark
                          ? 'border-white/10 text-white/65'
                          : 'border-black/10 text-neutral-600'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#84E81D] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Knowledge Notes Open Grid */}
      <section id="notes" className={`py-14 border-t ${hairline}`}>
        <div className="flex items-center gap-4 mb-8">
          <DotMatrixText
            text="LOG"
            dotSize={2.5}
            gap={1.1}
            charGap={4}
            className={isDark ? '' : 'invert brightness-20'}
          />
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B]">
              03 // KNOWLEDGE BASE
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              ชุดข้อมูลความรู้ &amp; โน้ตเทคนิค
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {KNOWLEDGE_ITEMS.map((item) => (
            <div key={item.code} className={`pt-4 border-t ${hairline} space-y-2.5`}>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#84cc16] font-bold">{item.tag}</span>
                <span className={isDark ? 'text-white/35' : 'text-neutral-400'}>{item.code}</span>
              </div>
              <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? 'text-white/60' : 'text-neutral-600'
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
