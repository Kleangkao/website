import React from 'react';
import { ArrowUpRight, Sparkles, Layers, Zap } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';

interface WorksShowcaseProps {
  palette: SkyPalette;
}

const PACKS = [
  {
    id: 'pack-viral',
    title: 'Viral Shorts Subtitle & Punch Pack',
    tag: 'FREE · 12 PRESETS',
    desc: 'Word-by-word Hormozi captions, sliding highlight boxes, and 1.22x Ali Abdaal punch-in camera cuts.',
    icon: Sparkles,
  },
  {
    id: 'pack-vox',
    title: 'Vox & Editorial Documentary Kit',
    tag: 'FREE · 10 PRESETS',
    desc: '12fps paper cutouts, yellow marker sweeps, hand-drawn SVG circles, and animated map routes.',
    icon: Layers,
  },
  {
    id: 'pack-agent',
    title: 'AI Agent Skill & Remotion Bundle',
    tag: 'COMING SOON · PRO',
    desc: 'One-click SKILL.md and production React/Remotion components synced with all 100 kleangkao presets.',
    icon: Zap,
  },
];

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({ palette }) => {
  const isLight = palette.isDarkText;
  const panelClass = isLight ? 'atmo-panel-light text-[#0b2858]' : 'atmo-panel-dark text-white';

  return (
    <section id="works" className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 pb-16">
      <div className={`rounded-[28px] p-6 sm:p-8 space-y-6 ${panelClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-[11px] uppercase tracking-widest opacity-70">
              Curated Collections
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Preset Packs &amp; Agent Kits
            </h2>
          </div>
          <a
            href="#combo-lab"
            className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            Browse all 100 presets <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PACKS.map((pack) => {
            const Icon = pack.icon;
            return (
              <div
                key={pack.id}
                className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 transition ${
                  isLight
                    ? 'bg-white/55 border-white/60 hover:bg-white/75'
                    : 'bg-white/8 border-white/12 hover:bg-white/12'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold tracking-wider opacity-75">
                      {pack.tag}
                    </span>
                    <Icon className="h-4 w-4 opacity-75" />
                  </div>
                  <h3 className="text-base font-bold leading-snug">{pack.title}</h3>
                  <p className="text-xs opacity-75 leading-relaxed">{pack.desc}</p>
                </div>

                <a
                  href="#combo-lab"
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold border transition ${
                    isLight
                      ? 'bg-[#0b2858] text-white border-transparent hover:bg-[#133b7a]'
                      : 'bg-white/15 text-white border-white/20 hover:bg-white/25'
                  }`}
                >
                  Open in Gallery <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
