import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import { MOTION_LIBRARY, MOTION_SCENES, type MotionScene } from '../data/motionLibrary';

interface HomeCuratedPresetsProps {
  palette: SkyPalette;
  onSelectScene: (scene: MotionScene) => void;
  onOpenLibrary: () => void;
}

interface CinemaWallSlot {
  sceneId: string;
  title: string;
  ratioLabel: string;
  gridClass: string;
  visual: 'vox' | 'hormozi' | 'map' | 'bars';
}

const CINEMA_WALL_SLOTS: readonly CinemaWallSlot[] = [
  {
    sceneId: 'mp-25',
    title: 'Vox Paper Cutout 12fps',
    ratioLabel: '16:9 · 9:16',
    gridClass: 'lg:col-span-5 lg:row-span-2 min-h-[290px] lg:min-h-[404px] xl:min-h-[436px]',
    visual: 'vox',
  },
  {
    sceneId: 'mp-01',
    title: 'Hormozi Pop',
    ratioLabel: '9:16',
    gridClass: 'lg:col-span-3 lg:row-span-2 min-h-[290px] lg:min-h-[404px] xl:min-h-[436px]',
    visual: 'hormozi',
  },
  {
    sceneId: 'mp-53',
    title: 'Map Pin & Route Draw',
    ratioLabel: '16:9',
    gridClass: 'lg:col-span-4 lg:row-span-1 min-h-[192px] xl:min-h-[210px]',
    visual: 'map',
  },
  {
    sceneId: 'mp-48',
    title: 'Staggered Bar Race',
    ratioLabel: '16:9 · 9:16',
    gridClass: 'lg:col-span-4 lg:row-span-1 min-h-[192px] xl:min-h-[210px]',
    visual: 'bars',
  },
];

const CinemaCardArtwork: React.FC<{ visual: CinemaWallSlot['visual'] }> = ({ visual }) => {
  if (visual === 'vox') {
    return (
      <div className="flex flex-col items-center justify-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8dc9f6]/80">
          VOX 12FPS · EDITORIAL
        </span>
        <motion.div
          animate={{
            rotate: [-2.4, 1.8, -1.5, 2.2, -2.4],
            y: [0, -2, 2, -1, 0],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', times: [0, 0.25, 0.5, 0.75, 1] }}
          className="rounded-xl bg-[#f5b935] text-[#151310] px-6 py-3.5 text-xl sm:text-[22px] font-extrabold tracking-[-0.03em] shadow-[0_16px_36px_-10px_rgba(0,0,0,0.55)]"
        >
          VOX 12FPS CUTOUT
        </motion.div>
      </div>
    );
  }

  if (visual === 'hormozi') {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/55 mb-2">
          9:16 REELS
        </span>
        <div className="text-2xl sm:text-[26px] font-extrabold leading-[1.16] tracking-[-0.03em] text-white flex flex-col items-center">
          <span>Hook</span>
          <motion.span
            animate={{ scale: [1, 1.09, 0.98, 1], rotate: [0, -1.5, 0.8, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="my-1 inline-block rounded-lg bg-[#fde067] text-[#0c1a36] px-3 py-0.5"
          >
            their
          </motion.span>
          <span>attention</span>
        </div>
        <div className="mt-4 flex items-center gap-1.5">
          <span className="h-[3px] w-4 rounded-full bg-[#fde067]" />
          <span className="h-[3px] w-1.5 rounded-full bg-white/30" />
          <span className="h-[3px] w-1.5 rounded-full bg-white/30" />
        </div>
      </div>
    );
  }

  if (visual === 'map') {
    return (
      <svg viewBox="0 0 240 76" className="w-[210px] max-w-full h-[64px]" fill="none" aria-hidden="true">
        <motion.path
          d="M28 54 Q 120 8, 212 34"
          stroke="#fde067"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 5"
          animate={{ strokeDashoffset: [0, -44] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
        />
        <circle cx="28" cy="54" r="5.5" fill="#8dc9f6" />
        <circle cx="212" cy="34" r="5.5" fill="#fde067" />
        <text x="19" y="71" fill="#8dc9f6" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
          BKK
        </text>
        <text x="198" y="21" fill="#fde067" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
          TYO
        </text>
      </svg>
    );
  }

  const bars = [
    { h: 24, color: '#476086', delay: 0 },
    { h: 40, color: '#60a5fa', delay: 0.14 },
    { h: 52, color: '#8dc9f6', delay: 0.28 },
    { h: 64, color: '#fde067', delay: 0.42 },
  ];

  return (
    <div className="flex items-end gap-2.5 h-[66px]">
      {bars.map((bar, idx) => (
        <motion.div
          key={idx}
          animate={{ scaleY: [0.84, 1.06, 0.84] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: bar.delay, ease: 'easeInOut' }}
          style={{
            height: `${bar.h}px`,
            backgroundColor: bar.color,
            transformOrigin: 'bottom',
          }}
          className="w-4 rounded-t-[5px] rounded-b-[2px]"
        />
      ))}
    </div>
  );
};

export const HomeCuratedPresets: React.FC<HomeCuratedPresetsProps> = ({
  palette,
  onSelectScene,
  onOpenLibrary,
}) => {
  const { surface } = palette;

  const resolvedSlots = useMemo(
    () =>
      CINEMA_WALL_SLOTS.map((slot) => ({
        slot,
        scene: MOTION_SCENES.find((p) => p.id === slot.sceneId) ?? MOTION_SCENES[0],
      })),
    []
  );

  return (
    <section id="library-wall" className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 pt-6 pb-24 sm:pt-10 sm:pb-28">
      {/* Clean section header — single unified Library CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2
          className="text-3xl sm:text-4xl font-semibold tracking-[-0.038em] text-white"
          style={{ textShadow: surface.skyHeadingShadow }}
        >
          Library
        </h2>

        <button
          type="button"
          onClick={onOpenLibrary}
          style={{
            backgroundColor: surface.priBg,
            color: surface.priText,
            borderColor: surface.priBorder,
          }}
          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer hover:-translate-y-0.5 hover:brightness-105"
        >
          <span>All {MOTION_LIBRARY.length} Motions</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Clean Asymmetric Dark Cinema Wall floating directly on the 24h Pixel Sky */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -inset-y-6 rounded-[44px] blur-[30px] -z-10"
          style={{
            background: `radial-gradient(ellipse at 50% 48%, ${surface.stageBacklight} 0%, transparent 72%)`,
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {resolvedSlots.map(({ slot, scene }) => (
            <button
              key={slot.sceneId}
              type="button"
              onClick={() => onSelectScene(scene)}
              className={`group relative rounded-[22px] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between ${slot.gridClass}`}
              style={{
                background:
                  slot.visual === 'hormozi'
                    ? 'radial-gradient(ellipse at 50% 24%, rgba(92,118,255,0.22), transparent 58%), linear-gradient(155deg, #0d163b 0%, #171f4f 52%, #091028 100%)'
                    : 'radial-gradient(ellipse at 28% 30%, rgba(68,146,255,0.20), transparent 58%), radial-gradient(ellipse at 78% 72%, rgba(253,212,92,0.12), transparent 52%), linear-gradient(135deg, #0c1a36 0%, #15294e 55%, #081124 100%)',
                border: `1px solid ${surface.stageRim}`,
                boxShadow: `0 26px 56px -18px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.28)`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-100 opacity-80"
                style={{
                  background:
                    'linear-gradient(128deg, rgba(255,255,255,0.12) 0%, transparent 34%, transparent 78%, rgba(255,255,255,0.04) 100%)',
                }}
              />

              <div className="relative z-10 flex-1 w-full flex items-center justify-center px-5 pt-6 pb-2">
                <CinemaCardArtwork visual={slot.visual} />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 px-5 pb-4 pt-2">
                <span className="text-[14px] font-semibold tracking-[-0.02em] text-white truncate group-hover:text-[#fff3c4] transition-colors">
                  {slot.title}
                </span>
                <span className="shrink-0 rounded-md bg-[#060f22]/65 border border-white/14 px-2 py-0.5 font-mono text-[10px] font-medium text-white/75">
                  {slot.ratioLabel}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
