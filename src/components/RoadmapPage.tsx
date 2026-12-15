import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Clock } from 'lucide-react';

interface Milestone {
  step: string;
  status: 'done' | 'current' | 'upcoming';
  badge: string;
  title: string;
  desc: string;
  items: string[];
}

const MILESTONES: readonly Milestone[] = [
  {
    step: '01',
    status: 'done',
    badge: 'เสร็จแล้ว',
    title: 'โครงสร้างเว็บและท้องฟ้า 24 ชม.',
    desc: 'วางระบบสี 4 โทนตามเวลาจริง (ฟ้าสาง ส้ม-เหลือง น้ำเงินเข้ม) พร้อมเมฆพิกเซล พระอาทิตย์ พระจันทร์ และวงล้อการ์ด 3D',
    items: ['ท้องฟ้าเปลี่ยนอัตโนมัติตามเวลาเครื่อง', 'วงล้อ 3D ลากหมุนและคลิกเลือกท่าได้', 'แยกหมวดซับไตเติ้ลและ Insert ภาพ'],
  },
  {
    step: '02',
    status: 'current',
    badge: 'กำลังทำอยู่',
    title: 'Motion Combo Studio & แชร์ลิงก์',
    desc: 'ผสมเอฟเฟกต์กี่ท่าก็ได้ในซีนเดียว ปรับฟอนต์ Google สี RGB วนซับ 3 ประโยค เล่นเสียง SFX และส่งลิงก์ให้เพื่อน',
    items: ['เลือกผสมหลายท่าพร้อมกัน หรือเริ่มจาก 0', 'เชื่อมต่อแหล่งโหลดเสียงฟรี MyInstants', 'คู่มือศัพท์ Motion ภาษาไทยเข้าใจง่าย'],
  },
  {
    step: '03',
    status: 'upcoming',
    badge: 'เร็ว ๆ นี้',
    title: 'AI Prompt Engine & kleangkao.inc Ecosystem',
    desc: 'ต่อยอดไส้ในของ Prompt สำหรับ Remotion / After Effects เปิดดาวน์โหลดแพ็ก Free & Pro และแยกพอร์ตโฟลิโอ james.kleangkao.inc',
    items: ['ส่งออก Prompt และโค้ด Remotion / CSS', 'ระบบดาวน์โหลดเทมเพลต Free / Pro', 'Sub-site พอร์ตโฟลิโอ james.kleangkao.inc'],
  },
];

const FAQS = [
  {
    q: 'ไม่รู้จักชื่อท่า Motion มาก่อน ใช้เว็บนี้ได้ไหม?',
    a: 'ได้ครับ ออกแบบมาสำหรับคนทั่วไปโดยเฉพาะ ใช้คำภาษาไทยที่เข้าใจง่าย กดผสมแล้วเห็นผลลัพธ์พร้อมเสียงทันที',
  },
  {
    q: 'ทำไมต้องผสมหลายท่าในซีนเดียว?',
    a: 'งานตัดต่อจริงมักซ้อน 2–3 เอฟเฟกต์พร้อมกัน เช่น สไลด์ขึ้น + เฟดเข้า + ลอยเบา ๆ การลองผสมทีละชั้นช่วยให้เห็นจังหวะก่อนนำไปทำจริง',
  },
  {
    q: 'เสียงประกอบเอาไปใช้ต่อได้ยังไง?',
    a: 'เสียงบนเวทีใช้สำหรับลองจังหวะจริง และมีลิงก์เชื่อมต่อ MyInstants ให้กดเข้าไปโหลดไฟล์เสียงฟรีมาประกอบงานต่อได้ทันที',
  },
];

export const RoadmapPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#0b2858] text-[#f6faff] pt-10 pb-20">
      {/* Finagotchi-style subtle blue dot-grid on deep navy roadmap */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          background:
            'conic-gradient(from 90deg, transparent 0deg 270deg, #b0d1f2 270deg 360deg) 0 0 / 8px 8px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[960px] px-5 space-y-16">
        {/* Hero */}
        <div className="text-center space-y-4 pt-6">
          <div className="font-mono text-xs uppercase tracking-widest text-[#8dc9f6]">
            kleangkao.inc // Roadmap
          </div>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.045em] leading-[1.02]">
            แผนพัฒนา kleangkao.inc
          </h1>
          <p className="text-sm sm:text-base text-[#c7dcf2] max-w-xl mx-auto">
            ติดตามว่าฟีเจอร์ไหนพร้อมใช้งานแล้ว กำลังพัฒนาอะไรอยู่ และก้าวต่อไปของคลัง Motion &amp; Video
          </p>
        </div>

        {/* Alternating Milestone Timeline */}
        <div className="relative space-y-8">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#8dc9f6]/25 -translate-x-1/2" />

          {MILESTONES.map((m, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <motion.div
                key={m.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center ${
                  isRight ? 'md:text-left' : ''
                }`}
              >
                {/* Center Node */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-10 w-10 items-center justify-center rounded-full bg-[#0b2858] border-2 border-[#8dc9f6] text-[#8dc9f6] z-10">
                  {m.status === 'done' ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : m.status === 'current' ? (
                    <Sparkles className="h-5 w-5" />
                  ) : (
                    <Clock className="h-5 w-5" />
                  )}
                </div>

                <div className={isRight ? 'md:col-start-2 md:pl-10' : 'md:pr-10'}>
                  <div className="rounded-[24px] bg-[#143766]/45 border border-[#9dcbff]/20 p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-bold text-[#8dc9f6]/40">
                        {m.step}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          m.status === 'current'
                            ? 'bg-[#8dc9f6] text-[#0b2858]'
                            : m.status === 'done'
                              ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                              : 'bg-white/10 text-[#c7dcf2] border border-white/15'
                        }`}
                      >
                        {m.badge}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold tracking-tight">{m.title}</h2>
                    <p className="text-sm text-[#c7dcf2] leading-relaxed">{m.desc}</p>

                    <ul className="space-y-1.5 pt-2 border-t border-white/10 text-xs text-[#e0ebf8]">
                      {m.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8dc9f6]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <div className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">คำถามที่พบบ่อย</h2>
            <p className="text-sm text-[#c7dcf2]">
              ข้อมูลสั้น ๆ เกี่ยวกับแนวคิดและการใช้งาน kleangkao.inc
            </p>
          </div>
          <div className="md:col-span-8 divide-y divide-white/12">
            {FAQS.map((faq) => (
              <details key={faq.q} name="kleangkao-faq" className="group py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-sm sm:text-base">
                  <span>{faq.q}</span>
                  <span className="text-[#8dc9f6] font-mono text-lg transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-[#c7dcf2] leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
