import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Film, Image as ImageIcon } from 'lucide-react';
import type { ComboMotionConfig, InsertFrame } from '../types/combo';
import type { InsertCount, InsertLayout } from '../data/craftPresets';

interface InsertStageProps {
  playKey: number;
  combo: ComboMotionConfig;
  imageCount: InsertCount;
  layout: InsertLayout;
  frame: InsertFrame;
  staggerMs: number;
  customImageUrl: string | null;
}

const SAMPLE_CARDS = [
  { label: 'Scene 01', grad: 'from-[#8dc9f6] via-[#2668b8] to-[#0b2858]', icon: Sparkles },
  { label: 'Scene 02', grad: 'from-[#fde067] via-[#f59e0b] to-[#c2410c]', icon: Layers },
  { label: 'Scene 03', grad: 'from-[#a7f3d0] via-[#10b981] to-[#065f46]', icon: Film },
  { label: 'Scene 04', grad: 'from-[#fbcfe8] via-[#ec4899] to-[#831843]', icon: ImageIcon },
];

export const InsertStage: React.FC<InsertStageProps> = ({
  playKey,
  combo,
  imageCount,
  layout,
  frame,
  staggerMs,
  customImageUrl,
}) => {
  const indices = Array.from({ length: imageCount }, (_, i) => i);

  const getInitialForItem = (idx: number) => {
    const ent = combo.entrances;
    if (ent.length === 0) {
      return { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)' };
    }
    // Special split entrance: left item comes from left, right item comes from right
    let x = ent.includes('slideLeft') ? -68 : 0;
    if (layout === 'split' && imageCount === 2) {
      x = idx === 0 ? -74 : 74;
    }

    return {
      opacity: ent.includes('fadeIn') ? 0 : 1,
      scale: ent.includes('scaleUp') ? 0.56 : ent.includes('scaleDown') ? 1.28 : 1,
      y: ent.includes('slideUp') ? 54 : ent.includes('slideDown') ? -54 : 0,
      x,
      rotate: ent.includes('rotateIn') ? (idx % 2 === 0 ? -12 : 12) : 0,
      filter: ent.includes('blurIn') ? 'blur(10px)' : 'blur(0px)',
    };
  };

  const getTargetPose = (idx: number) => {
    if (layout === 'fan' && imageCount === 2) {
      return { rotate: idx === 0 ? -6 : 6, y: idx === 0 ? 4 : -4, scale: 1 };
    }
    if (layout === 'fan' && imageCount === 3) {
      const rots = [-10, 0, 10];
      const ys = [10, -8, 10];
      const scales = [0.94, 1.05, 0.94];
      return { rotate: rots[idx], y: ys[idx], scale: scales[idx] };
    }
    if (layout === 'scatter' && imageCount === 4) {
      const rots = [-8, 6, -4, 7];
      const xs = [-12, 10, -8, 12];
      const ys = [4, -6, 6, -4];
      return { rotate: rots[idx], x: xs[idx], y: ys[idx], scale: 1 };
    }
    return { rotate: 0, x: 0, y: 0, scale: 1 };
  };

  const getTransitionForItem = (idx: number) => {
    if (combo.entrances.length === 0) return { duration: 0 };
    const delay = (idx * staggerMs) / 1000;
    if (combo.timing === 'spring') {
      return { type: 'spring' as const, stiffness: 290, damping: 16, delay };
    }
    if (combo.timing === 'snap') {
      return {
        duration: 0.24,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        delay,
      };
    }
    if (combo.timing === 'smooth') {
      return {
        duration: 0.62,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        delay,
      };
    }
    return { duration: 0.48, ease: 'linear' as const, delay };
  };

  const getIdleForItem = (idx: number) => {
    const idl = combo.idles;
    if (idl.length === 0) return {};
    const anim: Record<string, unknown> = {};
    if (idl.includes('float')) anim.y = idx % 2 === 0 ? [0, -7, 0] : [0, 7, 0];
    if (idl.includes('slowZoom')) anim.scale = [1, 1.07, 1];
    else if (idl.includes('pulse')) anim.scale = [1, 1.04, 1];
    if (idl.includes('tilt')) anim.rotate = idx % 2 === 0 ? [-1.8, 1.8, -1.8] : [1.8, -1.8, 1.8];
    return {
      ...anim,
      transition: {
        duration: 2.6 + idx * 0.25,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    };
  };

  const containerClass =
    imageCount === 1
      ? 'flex items-center justify-center'
      : imageCount === 2
        ? layout === 'fan'
          ? 'flex items-center justify-center -space-x-4'
          : 'grid grid-cols-2 gap-3.5 max-w-[340px]'
        : imageCount === 3
          ? layout === 'fan'
            ? 'flex items-center justify-center -space-x-5'
            : 'grid grid-cols-3 gap-2.5 max-w-[400px]'
          : layout === 'scatter'
            ? 'grid grid-cols-2 gap-2 max-w-[310px]'
            : 'grid grid-cols-2 gap-3 max-w-[320px]';

  const cardSizeClass =
    imageCount === 1
      ? 'w-56'
      : imageCount === 2
        ? 'w-36 sm:w-40'
        : imageCount === 3
          ? 'w-28 sm:w-32'
          : 'w-32 sm:w-36';

  const thumbHeight =
    imageCount === 1 ? 'h-28' : imageCount === 2 ? 'h-24' : imageCount === 3 ? 'h-20' : 'h-16';

  return (
    <div className={`relative z-10 w-full flex items-center justify-center ${containerClass}`}>
      {indices.map((idx) => {
        const sample = SAMPLE_CARDS[idx % SAMPLE_CARDS.length];
        const Icon = sample.icon;
        const pose = getTargetPose(idx);

        const frameClass =
          frame === 'polaroid'
            ? 'rounded-xl bg-white text-[#0b192c] p-2 pb-3.5 shadow-2xl'
            : frame === 'floating'
              ? 'rounded-2xl overflow-hidden shadow-2xl'
              : 'rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-2.5 shadow-2xl';

        return (
          <motion.div
            key={`${playKey}-${idx}`}
            initial={getInitialForItem(idx)}
            animate={{
              opacity: 1,
              scale: pose.scale,
              x: pose.x ?? 0,
              y: pose.y,
              rotate: pose.rotate,
              filter: 'blur(0px)',
            }}
            transition={getTransitionForItem(idx)}
            style={{ zIndex: layout === 'fan' && imageCount === 3 && idx === 1 ? 20 : 10 + idx }}
          >
            <motion.div animate={getIdleForItem(idx)} className={`${cardSizeClass} ${frameClass}`}>
              {customImageUrl ? (
                <img
                  src={customImageUrl}
                  alt={`Insert ${idx + 1}`}
                  className={`${thumbHeight} w-full object-cover rounded-lg`}
                />
              ) : (
                <div
                  className={`${thumbHeight} rounded-lg bg-gradient-to-br ${sample.grad} flex items-center justify-center`}
                >
                  <Icon className="h-5 w-5 text-white drop-shadow" />
                </div>
              )}
              {frame !== 'floating' && (
                <div className="mt-1.5 flex items-center justify-between text-[10px] px-0.5">
                  <span className="font-semibold truncate">{sample.label}</span>
                  <span className="font-mono opacity-60">#{idx + 1}</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};
