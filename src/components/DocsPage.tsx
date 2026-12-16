import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ENTRANCE_EFFECTS,
  TIMING_CURVES,
  IDLE_EFFECTS,
  type ComboMotionConfig,
} from '../types/combo';

interface DocsPageProps {
  onTryInStudio: (config: ComboMotionConfig) => void;
}

export const DocsPage: React.FC<DocsPageProps> = ({ onTryInStudio }) => {
  return (
    <div className="min-h-screen bg-[#0b2858] text-[#f6faff] pt-10 pb-24">
      <div className="mx-auto max-w-[1100px] px-5">
        <div className="pb-10 border-b border-white/12 space-y-3">
          <div className="font-mono text-xs uppercase tracking-widest text-[#8dc9f6]">
            kleangkao.inc // Motion Dictionary
          </div>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.045em] leading-[1.02]">
            Motion Dictionary
          </h1>
          <p className="text-sm sm:text-base text-[#c7dcf2] max-w-2xl">
            Plain-English reference for every motion term used in video editing and UI engineering. Click any row to test it live in Studio.
          </p>
        </div>

        <div className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <aside className="md:col-span-3 md:sticky md:top-24 space-y-2 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#8dc9f6]/75 px-3 pb-1">
              Categories
            </div>
            {[
              { href: '#doc-entrance', label: '1. Entrances' },
              { href: '#doc-timing', label: '2. Timing Curves' },
              { href: '#doc-idle', label: '3. Ambient Loops' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block rounded-xl px-3 py-2 text-[#c7dcf2] hover:text-white hover:bg-white/10 transition"
              >
                {link.label}
              </a>
            ))}
          </aside>

          <div className="md:col-span-9 space-y-14">
            <section id="doc-entrance" className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">1. Entrances</h2>
              <p className="text-sm text-[#c7dcf2]">
                How text or visuals enter the frame. Multiple entrances can be stacked together.
              </p>
              <div className="divide-y divide-white/12 border-t border-b border-white/12">
                {ENTRANCE_EFFECTS.map((e) => (
                  <div
                    key={e.id}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-sm"
                  >
                    <div className="sm:col-span-3 font-bold text-white">{e.nameEn}</div>
                    <div className="sm:col-span-2 font-mono text-xs text-[#8dc9f6]">{e.id}</div>
                    <div className="sm:col-span-5 text-[#c7dcf2]">{e.descEn}</div>
                    <div className="sm:col-span-2 sm:text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onTryInStudio({
                            category: 'subtitle',
                            entrances: [e.id],
                            timing: 'smooth',
                            idles: [],
                            sfx: 'pop',
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8dc9f6] hover:text-white cursor-pointer"
                      >
                        Try Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="doc-timing" className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">2. Timing Curves</h2>
              <p className="text-sm text-[#c7dcf2]">
                Controls the speed, deceleration, and spring weight of the movement.
              </p>
              <div className="divide-y divide-white/12 border-t border-b border-white/12">
                {TIMING_CURVES.map((t) => (
                  <div
                    key={t.id}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-sm"
                  >
                    <div className="sm:col-span-3 font-bold text-white">{t.nameEn}</div>
                    <div className="sm:col-span-2 font-mono text-xs text-[#8dc9f6]">{t.id}</div>
                    <div className="sm:col-span-5 text-[#c7dcf2]">{t.descEn}</div>
                    <div className="sm:col-span-2 sm:text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onTryInStudio({
                            category: 'subtitle',
                            entrances: ['scaleUp', 'fadeIn'],
                            timing: t.id,
                            idles: [],
                            sfx: 'pop',
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8dc9f6] hover:text-white cursor-pointer"
                      >
                        Try Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="doc-idle" className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">3. Ambient Loops</h2>
              <p className="text-sm text-[#c7dcf2]">
                Subtle continuous motion after the element settles so visuals never feel static.
              </p>
              <div className="divide-y divide-white/12 border-t border-b border-white/12">
                {IDLE_EFFECTS.map((idItem) => (
                  <div
                    key={idItem.id}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-sm"
                  >
                    <div className="sm:col-span-3 font-bold text-white">{idItem.nameEn}</div>
                    <div className="sm:col-span-2 font-mono text-xs text-[#8dc9f6]">{idItem.id}</div>
                    <div className="sm:col-span-5 text-[#c7dcf2]">{idItem.descEn}</div>
                    <div className="sm:col-span-2 sm:text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onTryInStudio({
                            category: 'insert',
                            entrances: ['slideUp'],
                            timing: 'spring',
                            idles: [idItem.id],
                            sfx: 'whoosh',
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8dc9f6] hover:text-white cursor-pointer"
                      >
                        Try Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
