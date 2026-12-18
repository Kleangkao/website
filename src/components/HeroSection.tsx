import React, { useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import { HeroPlayheadStage, type HeroMixRecipe } from './HeroPlayheadStage';

interface HeroSectionProps {
  palette: SkyPalette;
  onExploreLibrary: () => void;
  onOpenMixInStudio: (payload: { name: string; modifierIds: string[] }) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  palette,
  onExploreLibrary,
  onOpenMixInStudio,
}) => {
  const { surface } = palette;
  const recipeRef = useRef<HeroMixRecipe>({
    inId: 'am-slide-up',
    feelId: 'am-spring',
    loopId: 'am-float',
    label: 'Slide In + Spring + Float',
  });

  const handleRecipeChange = useCallback((recipe: HeroMixRecipe) => {
    recipeRef.current = recipe;
  }, []);

  const renderActions = (className: string) => (
    <div className={className}>
      <button
        type="button"
        onClick={onExploreLibrary}
        style={{
          backgroundColor: surface.priBg,
          color: surface.priText,
          borderColor: surface.priBorder,
          boxShadow: surface.priShadow,
        }}
        className="inline-flex items-center justify-center gap-2 rounded-xl min-h-[50px] xl:min-h-[54px] px-6 xl:px-7 text-sm xl:text-[15px] font-semibold border transition cursor-pointer hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>Library</span>
        <ArrowUpRight className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => {
          const r = recipeRef.current;
          onOpenMixInStudio({
            name: r.label,
            modifierIds: [r.inId, r.feelId, r.loopId],
          });
        }}
        style={{
          backgroundColor: surface.secBg,
          color: surface.secText,
          borderColor: surface.secBorder,
        }}
        className="inline-flex items-center justify-center rounded-xl min-h-[50px] xl:min-h-[54px] px-6 xl:px-7 text-sm xl:text-[15px] font-semibold border backdrop-blur-md transition cursor-pointer hover:-translate-y-0.5 hover:brightness-110"
      >
        Open Studio
      </button>
    </div>
  );

  return (
    <section className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 min-h-[calc(100svh-84px)] flex items-center pt-5 pb-12 lg:py-10">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
        {/* Left: Minimal editorial typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-start gap-4 sm:gap-6 xl:gap-7 text-left"
        >
          <h1
            className="text-5xl sm:text-6xl lg:text-[72px] xl:text-[84px] 2xl:text-[90px] font-semibold tracking-[-0.048em] leading-[0.96] text-white"
            style={{ textShadow: surface.skyHeadingShadow }}
          >
            Motion &amp; craft
            <br />
            within reach.
          </h1>

          <p
            className="text-base sm:text-[17px] xl:text-[19px] leading-relaxed max-w-[420px] xl:max-w-[480px] text-white/92"
            style={{ textShadow: surface.skyBodyShadow }}
          >
            Curated motion recipes and a live mixing studio for video editors and AI agents.
          </p>

          {/* Desktop CTAs stay beside the interactive stage */}
          {renderActions('hidden lg:flex flex-wrap items-center gap-3 pt-1')}
        </motion.div>

        {/* Right: Interactive Live Mixing Pot Twin-Rig */}
        <div className="lg:col-span-7 w-full flex flex-col gap-6">
          <HeroPlayheadStage palette={palette} onRecipeChange={handleRecipeChange} />

          {/* Mobile & Tablet CTAs sit below the live mixer so visitors play first, then jump into Studio/Library */}
          {renderActions('grid grid-cols-2 sm:flex lg:hidden items-center gap-3 pt-1')}
        </div>
      </div>
    </section>
  );
};
