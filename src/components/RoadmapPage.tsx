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
    badge: 'Shipped',
    title: '24h Atmospheric Sky & Visual Masonry',
    desc: 'Real-time 24h sky interpolation (Dawn, Sunlit Midday, Midnight), 3D interactive card wheel, and ChatGPT Images-style Visual Masonry with 100 live presets.',
    items: [
      '100 curated presets across 10 video categories',
      '81 zero-slop atomic motion primitives',
      '60fps ViewportStage + frosted glass cards',
    ],
  },
  {
    step: '02',
    status: 'current',
    badge: 'In Progress',
    title: 'Unified Mixing Pot & Preset Breakdown',
    desc: 'Break down any of the 100 presets into its atomic parts inside the 1→2→3 Mixing Pot, heart ❤️ favorites, and copy exact AI-agent recipes.',
    items: [
      'Single source of truth between Presets & Atomics',
      'Live Web Audio SFX + MyInstants links',
      '9:16 Vertical & 16:9 Horizontal Safe Zones',
    ],
  },
  {
    step: '03',
    status: 'upcoming',
    badge: 'Next',
    title: 'AI Prompt Engine & Skill Export',
    desc: 'One-click export to Remotion React components, SKILL.md agent instructions, and downloadable creator bundles.',
    items: [
      'Remotion & Framer Motion code export',
      'Ready-to-paste AI Agent SKILL.md packs',
      'Portfolio sub-site james.kleangkao.inc',
    ],
  },
];

const FAQS = [
  {
    q: 'Do I need motion design experience to use kleangkao.inc?',
    a: 'No. Browse live visual previews, click any card to see its exact motion anatomy, and copy the AI recipe directly.',
  },
  {
    q: 'Why separate 100 Presets from 81 Atomic Motions?',
    a: 'Presets give you instant ready-made results. Atomics let you learn each pure building block and combine them freely in the Mixing Pot.',
  },
  {
    q: 'How do I use the copied AI Agent Recipe?',
    a: 'Paste the recipe name and anatomy tags into your coding or video agent (Cursor, Claude, Remotion) so it builds the exact motion without guessing.',
  },
];

export const RoadmapPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#0b2858] text-[#f6faff] pt-10 pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          background:
            'conic-gradient(from 90deg, transparent 0deg 270deg, #b0d1f2 270deg 360deg) 0 0 / 8px 8px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[960px] px-5 space-y-16">
        <div className="text-center space-y-4 pt-6">
          <div className="font-mono text-xs uppercase tracking-widest text-[#8dc9f6]">
            kleangkao.inc // Roadmap
          </div>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.045em] leading-[1.02]">
            Product Roadmap
          </h1>
          <p className="text-sm sm:text-base text-[#c7dcf2] max-w-xl mx-auto">
            What is live today, what we are refining now, and what is shipping next.
          </p>
        </div>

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
                              : 'bg-white/10 text-white/70'
                        }`}
                      >
                        {m.badge}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold">{m.title}</h2>
                    <p className="text-sm text-[#c7dcf2] leading-relaxed">{m.desc}</p>
                    <ul className="space-y-1.5 pt-2 text-xs text-[#cfe6ff]/90">
                      {m.items.map((it) => (
                        <li key={it} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8dc9f6]" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="space-y-4 pt-8 border-t border-white/10">
          <h2 className="text-2xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {FAQS.map((f) => (
              <div key={f.q} className="py-5 space-y-1.5">
                <h3 className="font-semibold text-base text-white">{f.q}</h3>
                <p className="text-sm text-[#c7dcf2] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
