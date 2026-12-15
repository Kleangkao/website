import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Film, Image as ImageIcon } from 'lucide-react';
import type { ComboMotionConfig, InsertFrame } from '../types/combo';
import type { InsertCount, InsertLayout } from '../data/craftPresets';

export type VideoAspect = '16:9' | '9:16';

interface InsertStageProps {
  playKey: number;
  combo: ComboMotionConfig;
  aspect: VideoAspect;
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
  aspect,
  imageCount,
  layout,
  frame,
  staggerMs,
  customImageUrl,
}) => {
  const isVertical = aspect === '9:16';
  const indices = Array.from({ length: imageCount }, (_, i) => i);

  const getInitialForItem = (idx: number) => {
    const ent = combo.entrances;
    if (ent.length === 0) {
      return { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)' };
    }

    let x = ent.includes('slideLeft') ? -64 : 0;
    let y = ent.includes('slideUp') ? 48 : ent.includes('slideDown') ? -48 : 0;

    // Split choreography adapts to orientation:
    // 16:9 -> Left/Right collide horizontally | 9:16 -> Top/Bottom collide vertically
    if (layout === 'split' && imageCount === 2) {
      if (isVertical) {
        x = 0;
        y = idx === 0 ? -56 : 56;
      } else {
        x = idx === 0 ? -68 : 68;
        y = 0;
      }
    }

    return {
      opacity: ent.includes('fadeIn') ? 0 : 1,
      scale: ent.includes('scaleUp') ? 0.56 : ent.includes('scaleDown') ? 1.26 : 1,
      y,
      x,
      rotate: ent.includes('rotateIn') ? (idx % 2 === 0 ? -10 : 10) : 0,
      filter: ent.includes('blurIn') ? 'blur(9px)' : 'blur(0px)',
    };
  };

  const getTargetPose = (idx: number) => {
    if (layout === 'fan' && imageCount === 2) {
      if (isVertical) {
        return { rotate: idx === 0 ? -5 : 5, x: idx === 0 ? -8 : 8, y: 0, scale: 1 };
      }
      return { rotate: idx === 0 ? -6 : 6, x: 0, y: idx === 0 ? 4 : -4, scale: 1 };
    }
    if (layout === 'fan' && imageCount === 3) {
      const rots = isVertical ? [-7, 0, 7] : [-10, 0, 10];
      const ys = isVertical ? [4, -4, 4] : [10, -8, 10];
      const scales = [0.94, 1.05, 0.94];
      return { rotate: rots[idx], x: 0, y: ys[idx], scale: scales[idx] };
    }
    if (layout === 'scatter' && imageCount === 4) {
      const rots = [-7, 6, -4, 7];
      const xs = isVertical ? [-4, 4, -3, 4] : [-10, 10, -8, 10];
      const ys = [3, -4, 4, -3];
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
    if (idl.includes('float')) anim.y = idx % 2 === 0 ? [0, -6, 0] : [0, 6, 0];
    if (idl.includes('slowZoom')) anim.scale = [1, 1.07, 1];
    else if (idl.includes('pulse')) anim.scale = [1, 1.04, 1];
    if (idl.includes('tilt')) anim.rotate = idx % 2 === 0 ? [-1.6, 1.6, -1.6] : [1.6, -1.6, 1.6];
    return {
      ...anim,
      transition: {
        duration: 2.6 + idx * 0.25,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    };
  };

  // Format-aware layout geometry: 9:16 Vertical (Phone) vs 16:9 Horizontal (YouTube)
  const containerClass = isVertical
    ? imageCount === 1
      ? 'flex items-center justify-center'
      : imageCount === 2
        ? layout === 'fan'
          ? 'flex flex-col items-center justify-center -space-y-4'
          : 'flex flex-col items-center justify-center gap-2.5'
        : imageCount === 3
          ? layout === 'fan'
            ? 'flex items-center justify-center -space-x-6'
            : 'flex flex-col items-center justify-center gap-2'
          : 'grid grid-cols-2 gap-2 max-w-[196px]'
    : imageCount === 1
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

  const cardSizeClass = isVertical
    ? imageCount === 1
      ? 'w-40'
      : imageCount === 2
        ? 'w-36'
        : imageCount === 3
          ? layout === 'fan'
            ? 'w-20'
            : 'w-36'
          : 'w-[90px]'
    : imageCount === 1
      ? 'w-56'
      : imageCount === 2
        ? 'w-36 sm:w-40'
        : imageCount === 3
          ? 'w-28 sm:w-32'
          : 'w-32 sm:w-36';

  const thumbHeight = isVertical
    ? imageCount === 1
      ? 'h-24'
      : imageCount === 2
        ? 'h-16'
        : imageCount === 3
          ? layout === 'fan'
            ? 'h-16'
            : 'h-11'
          : 'h-12'
    : imageCount === 1
      ? 'h-28'
      : imageCount === 2
        ? 'h-24'
        : imageCount === 3
          ? 'h-20'
          : 'h-16';

  return (
    <div className={`relative z-10 w-full flex items-center justify-center ${containerClass}`}>
      {indices.map((idx) => {
        const sample = SAMPLE_CARDS[idx % SAMPLE_CARDS.length];
        const Icon = sample.icon;
        const pose = getTargetPose(idx);

        const frameClass =
          frame === 'polaroid'
            ? 'rounded-xl bg-white text-[#0b192c] p-1.5 pb-2.5 shadow-2xl'
            : frame === 'floating'
              ? 'rounded-xl overflow-hidden shadow-2xl'
              : 'rounded-xl bg-white/12 backdrop-blur-md border border-white/20 p-2 shadow-2xl';

        return (
          <motion.div
            key={`${playKey}-${aspect}-${idx}`}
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
                  <Icon className="h-4 w-4 text-white drop-shadow" />
                </div>
              )}
              {frame !== 'floating' && !(isVertical && imageCount >= 3 && layout !== 'fan') && (
                <div className="mt-1 flex items-center justify-between text-[9px] px-0.5">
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
