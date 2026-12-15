import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { ComboMotionConfig } from '../types/combo';
import type { VideoAspect } from './InsertStage';

export type SubtitleStyleMode =
  | 'popHighlight'
  | 'highlightBox'
  | 'beastBounce'
  | 'oneWord'
  | 'pillKaraoke'
  | 'editorialUnderline'
  | 'neonGlow'
  | 'cleanPopIn'
  | 'typewriter'
  | 'markerSweep'
  | 'splitReveal'
  | 'waveBounce'
  | 'glitchFlash'
  | 'blurFocus'
  | 'weightShift'
  | 'badgeTag';

interface SubtitleStageProps {
  playKey: number;
  text: string;
  styleMode: SubtitleStyleMode;
  combo: ComboMotionConfig;
  aspect: VideoAspect;
  accentColor: string;
  textColor: string;
  fontFamily: string;
}

function splitIntoWords(sentence: string): string[] {
  const trimmed = sentence.trim();
  if (!trimmed) return ['ตัวอย่าง', 'ซับไตเติ้ล', 'เด้งชัด!'];
  const bySpace = trimmed.split(/\s+/).filter(Boolean);
  if (bySpace.length >= 2) return bySpace;
  const len = trimmed.length;
  if (len <= 6) return [trimmed];
  const step = Math.ceil(len / 3);
  const chunks: string[] = [];
  for (let i = 0; i < len; i += step) {
    chunks.push(trimmed.slice(i, i + step));
  }
  return chunks;
}

export const SubtitleStage: React.FC<SubtitleStageProps> = ({
  playKey,
  text,
  styleMode,
  combo,
  aspect,
  accentColor,
  textColor,
  fontFamily,
}) => {
  const words = useMemo(() => splitIntoWords(text), [text]);
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(0);

  // Word-by-word beat stepper
  useEffect(() => {
    setActiveWordIdx(0);
    if (words.length <= 1) return;
    const stepMs = styleMode === 'oneWord' ? 460 : 400;
    const timer = setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % words.length);
    }, stepMs);
    return () => clearInterval(timer);
  }, [playKey, words, styleMode]);

  // Character-by-character timer for Typewriter mode
  useEffect(() => {
    if (styleMode !== 'typewriter') return;
    setTypedLen(0);
    const full = text.trim() || 'ตัวอย่าง ซับไตเติ้ล';
    const timer = setInterval(() => {
      setTypedLen((prev) => (prev < full.length ? prev + 1 : prev));
    }, 55);
    return () => clearInterval(timer);
  }, [playKey, text, styleMode]);

  const isVertical = aspect === '9:16';

  const getContainerInitial = () => {
    const ent = combo.entrances;
    if (ent.length === 0) {
      return { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)' };
    }
    return {
      opacity: ent.includes('fadeIn') ? 0 : 1,
      scale: ent.includes('scaleUp') ? 0.65 : ent.includes('scaleDown') ? 1.24 : 1,
      y: ent.includes('slideUp') ? 38 : ent.includes('slideDown') ? -38 : 0,
      x: ent.includes('slideLeft') ? -54 : 0,
      rotate: ent.includes('rotateIn') ? -7 : 0,
      filter: ent.includes('blurIn') ? 'blur(9px)' : 'blur(0px)',
    };
  };

  const getContainerTransition = () => {
    if (combo.entrances.length === 0) return { duration: 0 };
    if (combo.timing === 'spring') return { type: 'spring' as const, stiffness: 320, damping: 16 };
    if (combo.timing === 'snap') return { duration: 0.22, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
    if (combo.timing === 'smooth') return { duration: 0.58, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };
    return { duration: 0.45, ease: 'linear' as const };
  };

  const getContainerIdle = () => {
    const idl = combo.idles;
    if (idl.length === 0) return {};
    const anim: Record<string, unknown> = {};
    if (idl.includes('float')) anim.y = [0, -7, 0];
    if (idl.includes('slowZoom')) anim.scale = [1, 1.06, 1];
    else if (idl.includes('pulse')) anim.scale = [1, 1.04, 1];
    if (idl.includes('tilt')) anim.rotate = [-1.8, 1.8, -1.8];
    return {
      ...anim,
      transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' as const },
    };
  };

  const heavyOutlineShadow =
    '-2px -2px 0 #050b16, 2px -2px 0 #050b16, -2px 2px 0 #050b16, 2px 2px 0 #050b16, 0 5px 14px rgba(0,0,0,0.65)';
  const baseSizeClass = isVertical ? 'text-lg leading-snug' : 'text-2xl sm:text-3xl leading-tight';

  return (
    <motion.div
      key={`${playKey}-${styleMode}-${aspect}`}
      initial={getContainerInitial()}
      animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)' }}
      transition={getContainerTransition()}
      className={`relative z-10 w-full flex items-center justify-center px-2 ${
        isVertical ? 'mt-auto mb-2' : ''
      }`}
      style={{ fontFamily }}
    >
      <motion.div animate={getContainerIdle()} className="max-w-full">
        {/* 1. HORMOZI POP HIGHLIGHT */}
        {styleMode === 'popHighlight' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-extrabold tracking-tight ${baseSizeClass}`}>
            {words.map((w, i) => {
              const active = i === activeWordIdx;
              return (
                <motion.span
                  key={`${i}-${w}`}
                  animate={{ scale: active ? 1.18 : 1, color: active ? accentColor : '#ffffff', y: active ? -3 : 0 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 18 }}
                  style={{ textShadow: heavyOutlineShadow }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* 2. HIGHLIGHT BOX */}
        {styleMode === 'highlightBox' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 font-extrabold tracking-tight ${baseSizeClass}`}>
            {words.map((w, i) => {
              const active = i === activeWordIdx;
              return (
                <span key={`${i}-${w}`} className="relative inline-block px-2 py-0.5">
                  {active && (
                    <motion.span
                      layoutId={`hl-box-${playKey}`}
                      transition={{ type: 'spring', stiffness: 480, damping: 28 }}
                      style={{ backgroundColor: accentColor }}
                      className="absolute inset-0 rounded-lg shadow-lg"
                    />
                  )}
                  <span
                    className="relative z-10"
                    style={{
                      color: active ? textColor : '#ffffff',
                      textShadow: active ? 'none' : '0 2px 10px rgba(0,0,0,0.6)',
                    }}
                  >
                    {w}
                  </span>
                </span>
              );
            })}
          </div>
        )}

        {/* 3. MRBEAST TILT BOUNCE */}
        {styleMode === 'beastBounce' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-black tracking-tight ${baseSizeClass}`}>
            {words.map((w, i) => {
              const active = i === activeWordIdx;
              return (
                <motion.span
                  key={`${i}-${w}`}
                  animate={{
                    scale: active ? 1.24 : 0.96,
                    rotate: active ? (i % 2 === 0 ? -4 : 4) : 0,
                    color: active ? '#fde047' : '#ffffff',
                  }}
                  transition={{ type: 'spring', stiffness: 520, damping: 14 }}
                  style={{ textShadow: heavyOutlineShadow }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* 4. ONE WORD HOOK */}
        {styleMode === 'oneWord' && (
          <motion.div
            key={`one-${activeWordIdx}`}
            initial={{ scale: 0.55, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 460, damping: 17 }}
            style={{ color: accentColor, textShadow: heavyOutlineShadow }}
            className={`font-black tracking-tight text-center ${isVertical ? 'text-3xl' : 'text-4xl sm:text-5xl'}`}
          >
            {words[activeWordIdx]}
          </motion.div>
        )}

        {/* 5. PILL KARAOKE */}
        {styleMode === 'pillKaraoke' && (
          <div
            style={{ backgroundColor: accentColor }}
            className={`inline-flex flex-wrap items-center justify-center gap-x-2 rounded-2xl px-5 py-2.5 shadow-2xl font-bold ${
              isVertical ? 'text-sm' : 'text-xl sm:text-2xl'
            }`}
          >
            {words.map((w, i) => (
              <motion.span
                key={`${i}-${w}`}
                animate={{ opacity: i <= activeWordIdx ? 1 : 0.34, scale: i === activeWordIdx ? 1.06 : 1 }}
                transition={{ duration: 0.18 }}
                style={{ color: textColor }}
              >
                {w}
              </motion.span>
            ))}
          </div>
        )}

        {/* 6. EDITORIAL UNDERLINE */}
        {styleMode === 'editorialUnderline' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-semibold tracking-tight text-white ${baseSizeClass}`}>
            {words.map((w, i) => {
              const active = i === activeWordIdx;
              return (
                <span key={`${i}-${w}`} className="relative inline-block pb-1">
                  <span className={active ? 'text-white' : 'text-white/75'}>{w}</span>
                  {active && (
                    <motion.span
                      layoutId={`ed-line-${playKey}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      style={{ backgroundColor: accentColor }}
                      className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full"
                    />
                  )}
                </span>
              );
            })}
          </div>
        )}

        {/* 7. NEON GLOW */}
        {styleMode === 'neonGlow' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-bold tracking-tight ${baseSizeClass}`}>
            {words.map((w, i) => {
              const active = i === activeWordIdx;
              const spoken = i < activeWordIdx;
              return (
                <motion.span
                  key={`${i}-${w}`}
                  animate={{
                    scale: active ? 1.12 : 1,
                    color: active ? '#ffffff' : spoken ? accentColor : 'rgba(255,255,255,0.38)',
                  }}
                  transition={{ duration: 0.2 }}
                  style={{
                    textShadow: active
                      ? `0 0 14px ${accentColor}, 0 0 28px ${accentColor}`
                      : spoken
                        ? `0 0 10px ${accentColor}88`
                        : 'none',
                  }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* 8. CLEAN POP-IN */}
        {styleMode === 'cleanPopIn' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-bold tracking-tight text-white ${baseSizeClass}`}>
            {words.map((w, i) => {
              const visible = i <= activeWordIdx;
              return (
                <motion.span
                  key={`${i}-${w}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: visible ? 1 : 0.15, y: visible ? 0 : 10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
                >
                  {w}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* 9. TYPEWRITER + BLINKING CURSOR */}
        {styleMode === 'typewriter' && (
          <div
            className={`inline-flex items-center rounded-xl bg-black/55 border border-white/15 px-4 py-2.5 font-mono font-semibold text-white shadow-xl ${
              isVertical ? 'text-sm' : 'text-lg sm:text-2xl'
            }`}
          >
            <span>{(text.trim() || 'ตัวอย่าง ซับไตเติ้ล').slice(0, typedLen)}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundColor: accentColor }}
              className="ml-1 inline-block h-[1.1em] w-[3px] rounded-sm"
            />
          </div>
        )}

        {/* 10. MARKER SWEEP (Highlighter Brush behind key word — Ali Abdaal / Vox) */}
        {styleMode === 'markerSweep' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 font-bold tracking-tight text-white ${baseSizeClass}`}>
            {words.map((w, i) => {
              const isHero = i === activeWordIdx;
              return (
                <span key={`${i}-${w}`} className="relative inline-block px-1.5">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isHero ? 1 : 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    style={{ backgroundColor: accentColor, transformOrigin: 'left center' }}
                    className="absolute inset-x-0 bottom-0.5 h-[52%] -rotate-1 rounded-sm opacity-90"
                  />
                  <span
                    className="relative z-10"
                    style={{ color: isHero ? textColor : '#ffffff' }}
                  >
                    {w}
                  </span>
                </span>
              );
            })}
          </div>
        )}

        {/* 11. MASKED LINE WIPE (Apple Keynote Overflow-Hidden Clip Reveal) */}
        {styleMode === 'splitReveal' && (
          <div className="overflow-hidden py-1">
            <motion.div
              key={`wipe-${playKey}`}
              initial={{ y: '115%', opacity: 0.2 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={`font-semibold tracking-tight text-white text-center ${baseSizeClass}`}
            >
              {text.trim() || 'ตัวอย่าง ซับไตเติ้ล'}
            </motion.div>
          </div>
        )}

        {/* 12. WAVE BOUNCE (Cute staggered hop across words) */}
        {styleMode === 'waveBounce' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-extrabold text-white ${baseSizeClass}`}>
            {words.map((w, i) => (
              <motion.span
                key={`${i}-${w}`}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.75, delay: i * 0.12, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}
                style={{ color: i === activeWordIdx ? accentColor : '#ffffff', textShadow: heavyOutlineShadow }}
                className="inline-block"
              >
                {w}
              </motion.span>
            ))}
          </div>
        )}

        {/* 13. CYBER GLITCH IMPACT */}
        {styleMode === 'glitchFlash' && (
          <motion.div
            key={`glitch-${activeWordIdx}`}
            initial={{ x: -4, skewX: 12, opacity: 0.6 }}
            animate={{ x: [4, -3, 2, 0], skewX: [-8, 5, 0], opacity: 1 }}
            transition={{ duration: 0.22 }}
            style={{
              textShadow: `-2px 0 #ff2a85, 2px 0 ${accentColor}, 0 0 12px rgba(255,255,255,0.4)`,
            }}
            className={`font-black tracking-wider uppercase text-white text-center ${baseSizeClass}`}
          >
            {words.join(' ')}
          </motion.div>
        )}

        {/* 14. CINEMATIC RACK FOCUS (Blur-to-Sharp Per Word) */}
        {styleMode === 'blurFocus' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-medium tracking-wide text-white ${baseSizeClass}`}>
            {words.map((w, i) => {
              const focused = i === activeWordIdx;
              return (
                <motion.span
                  key={`${i}-${w}`}
                  animate={{
                    filter: focused ? 'blur(0px)' : 'blur(3px)',
                    opacity: focused ? 1 : 0.45,
                    scale: focused ? 1.06 : 0.98,
                  }}
                  transition={{ duration: 0.32 }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* 15. WEIGHT SHIFT MINIMAL (Remotion WeightShift) */}
        {styleMode === 'weightShift' && (
          <div className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-white ${baseSizeClass}`}>
            {words.map((w, i) => {
              const active = i === activeWordIdx;
              return (
                <motion.span
                  key={`${i}-${w}`}
                  animate={{
                    opacity: active ? 1 : 0.42,
                    scale: active ? 1.1 : 0.96,
                  }}
                  transition={{ duration: 0.2 }}
                  className={active ? 'font-black' : 'font-normal'}
                  style={{ color: active ? accentColor : '#ffffff' }}
                >
                  {w}
                </motion.span>
              );
            })}
          </div>
        )}

        {/* 16. NEWS / LOWER-THIRD BAR */}
        {styleMode === 'badgeTag' && (
          <div className="flex items-stretch overflow-hidden rounded-xl bg-black/65 backdrop-blur-md border border-white/15 shadow-2xl">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{ backgroundColor: accentColor, transformOrigin: 'bottom' }}
              className="w-2 shrink-0"
            />
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.38, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`px-4 py-2.5 text-left font-bold text-white ${isVertical ? 'text-xs' : 'text-base sm:text-xl'}`}
            >
              <div className="font-mono text-[9px] uppercase tracking-widest opacity-65 mb-0.5">
                LOWER THIRD // LIVE
              </div>
              <div>{text.trim() || 'ตัวอย่าง ซับไตเติ้ล'}</div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
