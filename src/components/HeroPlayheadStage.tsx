import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { SkyPalette } from '../utils/timeTheme';
import { HERO_SHOWCASE_CONFIG } from '../data/heroShowcase';

export interface HeroMixRecipe {
  inId: string;
  feelId: string;
  loopId: string;
  label: string;
}

interface HeroPlayheadStageProps {
  palette: SkyPalette;
  onRecipeChange?: (recipe: HeroMixRecipe) => void;
}

interface AtomicOption {
  id: string;
  label: string;
  word?: string;
}

const IN_OPTIONS: readonly AtomicOption[] = [
  { id: 'am-slide-up', label: 'Slide In' },
  { id: 'am-scale-up', label: 'Scale Pop' },
  { id: 'am-blur', label: 'Rack Focus' },
];

const FEEL_OPTIONS: readonly AtomicOption[] = [
  { id: 'am-spring', label: 'Spring', word: 'rhythm.' },
  { id: 'am-tm-12fps', label: '12fps Step', word: 'texture.' },
  { id: 'am-smooth', label: 'Expo Out', word: 'impact.' },
];

const LOOP_OPTIONS: readonly AtomicOption[] = [
  { id: 'am-float', label: 'Float' },
  { id: 'am-tilt', label: 'Wiggle' },
  { id: 'am-slow-zoom', label: 'Slow Zoom' },
];

const CYCLE_DURATION_SEC = 4;

function drawEditorialBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  period: SkyPalette['skyPeriod']
) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  if (period === 'amber') {
    g.addColorStop(0, '#0f1c38');
    g.addColorStop(0.54, '#16284c');
    g.addColorStop(1, '#091124');
  } else if (period === 'twilight') {
    g.addColorStop(0, '#121536');
    g.addColorStop(0.55, '#1d204a');
    g.addColorStop(1, '#0a0d22');
  } else {
    g.addColorStop(0, '#0b1832');
    g.addColorStop(0.55, '#13274d');
    g.addColorStop(1, '#081022');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const warmOrb =
    period === 'twilight'
      ? 'rgba(255, 162, 118, 0.18)'
      : period === 'amber'
        ? 'rgba(253, 212, 92, 0.18)'
        : 'rgba(110, 196, 255, 0.18)';

  const orbs = [
    {
      x: w * (0.28 + Math.sin(t * 0.45) * 0.08),
      y: h * (0.36 + Math.cos(t * 0.35) * 0.06),
      r: w * 0.32,
      c: 'rgba(68, 146, 255, 0.20)',
    },
    {
      x: w * (0.74 + Math.cos(t * 0.38) * 0.07),
      y: h * (0.58 + Math.sin(t * 0.42) * 0.08),
      r: w * 0.28,
      c: warmOrb,
    },
    {
      x: w * (0.52 + Math.sin(t * 0.25) * 0.1),
      y: h * (0.82 + Math.cos(t * 0.3) * 0.05),
      r: w * 0.24,
      c: 'rgba(134, 98, 255, 0.14)',
    },
  ];
  for (const o of orbs) {
    const rg = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
    rg.addColorStop(0, o.c);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }

  // Subtle perspective motion-stage floor grid
  ctx.save();
  ctx.strokeStyle = 'rgba(170, 212, 255, 0.07)';
  ctx.lineWidth = 1;
  const horizon = h * 0.66;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * 34, horizon);
    ctx.lineTo(w * 0.5 + i * 165, h);
    ctx.stroke();
  }
  for (let j = 0; j < 6; j++) {
    const y = horizon + Math.pow(j / 5, 1.55) * (h - horizon);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();

  // Graceful bezier motion ribbons
  ctx.save();
  ctx.strokeStyle = 'rgba(141, 201, 246, 0.32)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 24) {
    const nx = x / w;
    const y = h * 0.54 + Math.sin(nx * 5.2 - t * 1.4) * 32 + Math.cos(nx * 2.4 + t * 0.7) * 16;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(253, 224, 103, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 24) {
    const nx = x / w;
    const y = h * 0.48 + Math.cos(nx * 4.5 - t * 1.1) * 26;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

export const HeroPlayheadStage: React.FC<HeroPlayheadStageProps> = ({
  palette,
  onRecipeChange,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lanesWrapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const playheadRef = useRef<HTMLDivElement | null>(null);
  const timecodeRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [inId, setInId] = useState<string>('am-slide-up');
  const [feelId, setFeelId] = useState<string>('am-spring');
  const [loopId, setLoopId] = useState<string>('am-float');
  const [videoReady, setVideoReady] = useState(false);

  // Start mid-showcase (~1.4s) so the kinetic subject is immediately crisp on first paint
  const progressRef = useRef<number>(0.36);
  const scrubbingRef = useRef<boolean>(false);
  const periodRef = useRef<SkyPalette['skyPeriod']>(palette.skyPeriod);
  const mixRef = useRef({ inId, feelId, loopId });

  useEffect(() => {
    periodRef.current = palette.skyPeriod;
  }, [palette.skyPeriod]);

  useEffect(() => {
    mixRef.current = { inId, feelId, loopId };
  }, [inId, feelId, loopId]);

  const inOpt = IN_OPTIONS.find((o) => o.id === inId) ?? IN_OPTIONS[0];
  const feelOpt = FEEL_OPTIONS.find((o) => o.id === feelId) ?? FEEL_OPTIONS[0];
  const loopOpt = LOOP_OPTIONS.find((o) => o.id === loopId) ?? LOOP_OPTIONS[0];

  const hasVideo = Boolean(HERO_SHOWCASE_CONFIG.heroVideoSrc);

  useEffect(() => {
    onRecipeChange?.({
      inId,
      feelId,
      loopId,
      label: `${inOpt.label} + ${feelOpt.label} + ${loopOpt.label}`,
    });
  }, [inId, feelId, loopId, inOpt.label, feelOpt.label, loopOpt.label, onRecipeChange]);

  const applyProgress = (p: number) => {
    const { inId: curIn, feelId: curFeel, loopId: curLoop } = mixRef.current;

    if (playheadRef.current) {
      playheadRef.current.style.left = `${(p * 100).toFixed(2)}%`;
    }

    const elapsed = p * CYCLE_DURATION_SEC;
    if (timecodeRef.current) {
      const s = Math.floor(elapsed);
      const fr = Math.floor((elapsed - s) * 24);
      timecodeRef.current.textContent = `00:0${s}:${String(fr).padStart(2, '0')}`;
    }

    if (cardRef.current) {
      // Quantize to 12fps when 12fps Step timing is selected
      const effP = curFeel === 'am-tm-12fps' ? Math.floor(elapsed * 12) / (CYCLE_DURATION_SEC * 12) : p;
      const entT = Math.min(1, effP / 0.24);

      let ease = entT;
      if (curFeel === 'am-spring') {
        ease = entT >= 1 ? 1 : 1 - Math.exp(-6.8 * entT) * Math.cos(entT * 11.5);
      } else if (curFeel === 'am-smooth') {
        ease = entT >= 1 ? 1 : 1 - Math.pow(2, -10 * entT);
      }

      let tx = 0;
      let ty = 0;
      let sc = 1;
      let rot = 0;
      let blur = 0;
      let op = 1;

      if (curIn === 'am-slide-up') {
        ty = (1 - ease) * 28;
        op = Math.min(1, entT * 2.4 + 0.15);
      } else if (curIn === 'am-scale-up') {
        sc = 0.72 + ease * 0.28;
        op = Math.min(1, entT * 2.6 + 0.15);
      } else {
        blur = Math.max(0, (1 - ease) * 9);
        sc = 1.09 - ease * 0.09;
      }

      if (entT > 0.65) {
        const lt = elapsed * 2.4;
        if (curLoop === 'am-float') {
          ty += Math.sin(lt) * 6;
        } else if (curLoop === 'am-tilt') {
          rot += curFeel === 'am-tm-12fps'
            ? (Math.floor(elapsed * 8) % 2 === 0 ? -2.3 : 2.1)
            : Math.sin(lt * 2.0) * 2.6;
        } else if (curLoop === 'am-slow-zoom') {
          sc *= 1 + Math.sin(lt * 0.65) * 0.05;
        }
      }

      cardRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      cardRef.current.style.opacity = op.toFixed(2);
      cardRef.current.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none';
    }
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (!prefersReduced && !scrubbingRef.current) {
        progressRef.current = (progressRef.current + dt / CYCLE_DURATION_SEC) % 1;
      }
      applyProgress(progressRef.current);

      const canvas = canvasRef.current;
      if (canvas && !videoReady) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawEditorialBackdrop(ctx, canvas.width, canvas.height, now * 0.001, periodRef.current);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    applyProgress(progressRef.current);
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [videoReady]);

  const replayCut = () => {
    progressRef.current = 0.01;
    applyProgress(0.01);
    if (videoRef.current && videoRef.current.duration && Number.isFinite(videoRef.current.duration)) {
      videoRef.current.currentTime = 0;
    }
  };

  const selectAtom = (slot: 'in' | 'feel' | 'loop', id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (slot === 'in') setInId(id);
    else if (slot === 'feel') setFeelId(id);
    else setLoopId(id);
    mixRef.current = {
      inId: slot === 'in' ? id : mixRef.current.inId,
      feelId: slot === 'feel' ? id : mixRef.current.feelId,
      loopId: slot === 'loop' ? id : mixRef.current.loopId,
    };
    replayCut();
  };

  const scrubToClientX = (clientX: number) => {
    const lanes = lanesWrapRef.current;
    if (!lanes) return;
    const rect = lanes.getBoundingClientRect();
    const x = Math.max(0.01, Math.min(0.99, (clientX - rect.left) / rect.width));
    progressRef.current = x;
    applyProgress(x);

    if (videoRef.current && videoRef.current.duration && Number.isFinite(videoRef.current.duration)) {
      videoRef.current.currentTime = x * videoRef.current.duration;
    }
  };

  const handleRulerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    scrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const handleRulerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    scrubToClientX(e.clientX);
  };

  const handleRulerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    scrubbingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleMouseMoveStage = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const rig = rigRef.current;
    if (!wrap || !rig) return;
    const r = wrap.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    rig.style.transform = `rotateY(${(-5 + nx * 3.2).toFixed(2)}deg) rotateX(${(1.8 - ny * 2.2).toFixed(2)}deg)`;
  };

  const handleMouseLeaveStage = () => {
    if (rigRef.current) {
      rigRef.current.style.transform = 'rotateY(-5deg) rotateX(1.8deg)';
    }
  };

  const { surface } = palette;

  const trackConfigs = [
    {
      slot: 'in' as const,
      label: '01 · IN',
      labelColor: '#8dc9f6',
      activeId: inId,
      options: IN_OPTIONS,
      activeBg: 'linear-gradient(90deg, rgba(141,201,246,0.34), rgba(141,201,246,0.14))',
      activeBorder: 'rgba(141,201,246,0.58)',
      activeText: '#dff2ff',
    },
    {
      slot: 'feel' as const,
      label: '02 · FEEL',
      labelColor: '#fde067',
      activeId: feelId,
      options: FEEL_OPTIONS,
      activeBg: 'linear-gradient(90deg, rgba(253,224,103,0.34), rgba(253,224,103,0.14))',
      activeBorder: 'rgba(253,224,103,0.62)',
      activeText: '#fff6c8',
    },
    {
      slot: 'loop' as const,
      label: '03 · LOOP',
      labelColor: '#c4b5fd',
      activeId: loopId,
      options: LOOP_OPTIONS,
      activeBg: 'linear-gradient(90deg, rgba(196,181,253,0.36), rgba(196,181,253,0.14))',
      activeBorder: 'rgba(196,181,253,0.60)',
      activeText: '#ede6ff',
    },
  ];

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMoveStage}
      onMouseLeave={handleMouseLeaveStage}
      className="relative w-full flex items-center justify-center py-2 select-none"
      style={{ perspective: '1400px' }}
    >
      <div
        ref={rigRef}
        className="relative w-full max-w-[760px] flex flex-col gap-4 xl:gap-5 transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-5deg) rotateX(1.8deg)',
        }}
      >
        {/* Atmospheric Backlight Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -top-10 -bottom-7 rounded-[44px] blur-[28px]"
          style={{
            background: `radial-gradient(ellipse at 52% 46%, ${surface.stageBacklight} 0%, transparent 68%)`,
            transform: 'translateZ(-40px)',
          }}
        />

        {/* Upper Cinema Footage Viewport (16:9) */}
        <div
          onClick={replayCut}
          title="Click stage to replay cut"
          className="relative w-full aspect-[16/8.8] rounded-[22px] overflow-hidden bg-[#0a1428] cursor-pointer"
          style={{
            border: `1px solid ${surface.stageRim}`,
            boxShadow: `0 32px 68px -18px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.34)`,
          }}
        >
          {/* Optional Real Video Footage Slot (from heroShowcase.ts) */}
          {hasVideo && (
            <video
              ref={videoRef}
              src={HERO_SHOWCASE_CONFIG.heroVideoSrc ?? undefined}
              poster={HERO_SHOWCASE_CONFIG.heroVideoPoster ?? undefined}
              autoPlay
              loop
              muted
              playsInline
              onLoadedData={() => setVideoReady(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          {/* Editorial Canvas Fallback */}
          <canvas
            ref={canvasRef}
            width={1152}
            height={634}
            className={`absolute inset-0 h-full w-full block transition-opacity duration-300 ${
              videoReady ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Subtle Optical Glass Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(128deg, rgba(255,255,255,0.14) 0%, transparent 34%, transparent 76%, rgba(255,255,255,0.05) 100%)',
            }}
          />

          {/* Top Status Pills */}
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-lg bg-[#060f22]/68 border border-white/15 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] font-semibold text-[#fffdf5]">
            <span className="h-2 w-2 rounded-full bg-[#fde067]" />
            <span>
              {inOpt.label} · {feelOpt.label} · {loopOpt.label}
            </span>
          </div>

          <div className="absolute top-4 right-4 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                replayCut();
              }}
              aria-label="Replay motion mix"
              className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#060f22]/60 border border-white/15 backdrop-blur-md text-white/75 hover:text-[#fde067] transition cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
            <div
              ref={timecodeRef}
              className="rounded-lg bg-[#060f22]/60 border border-white/15 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] text-white/75"
            >
              00:01:10
            </div>
          </div>

          {/* Center Kinetic Motion Layer driven live by selected 3-atom mix */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
            <div
              ref={cardRef}
              className="rounded-[20px] bg-[#0d1b38]/74 border border-white/20 backdrop-blur-md px-7 sm:px-9 py-5 sm:py-6 text-center shadow-[0_24px_50px_-16px_rgba(0,0,0,0.65)] will-change-transform"
            >
              <div className="font-mono text-[10px] xl:text-[11px] tracking-[0.15em] uppercase text-[#8dc9f6] mb-1.5">
                {inOpt.label} · {feelOpt.label} · {loopOpt.label}
              </div>
              <div className="text-2xl sm:text-[34px] xl:text-[40px] font-bold tracking-[-0.045em] leading-[1.06] text-white">
                Cut with
                <span className="inline-block ml-2 px-2.5 py-0.5 rounded-lg bg-[#fde067] text-[#0b2046]">
                  {feelOpt.word ?? 'motion.'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Floating 3D Interactive Mixing Pot Timeline Console (M1) */}
        <div
          className="relative rounded-[20px] px-4 sm:px-5 xl:px-6 pt-3.5 xl:pt-4 pb-[17px] xl:pb-5 backdrop-blur-xl"
          style={{
            background: surface.timelineBg,
            border: `1px solid ${surface.stageRim}`,
            boxShadow: `0 26px 52px -14px ${surface.stageShadow}, inset 0 1px 0 rgba(255,255,255,0.26)`,
            transform: 'translateZ(26px) rotateX(4.2deg)',
          }}
        >
          {/* Interactive Scrub Ruler */}
          <div
            onPointerDown={handleRulerPointerDown}
            onPointerMove={handleRulerPointerMove}
            onPointerUp={handleRulerPointerUp}
            title="Drag ruler to scrub playhead"
            className="flex justify-between items-center gap-2 font-mono text-[9.5px] sm:text-[10px] text-[#cee4ff]/65 mb-2.5 px-0.5 cursor-ew-resize touch-none"
          >
            <span className="tracking-[0.06em] truncate">
              <span className="sm:hidden">TAP TO MIX LIVE</span>
              <span className="hidden sm:inline">CLICK ANY MODIFIER BLOCK TO MIX LIVE</span>
            </span>
            <span className="shrink-0">00:00 · 00:02 · 00:04</span>
          </div>

          {/* 3 Mixable Tracks with Live Playhead Needle */}
          <div className="relative flex flex-col gap-2">
            {trackConfigs.map((track, rowIdx) => (
              <div
                key={track.slot}
                className="grid grid-cols-[54px_1fr] sm:grid-cols-[78px_1fr] xl:grid-cols-[86px_1fr] items-center gap-1.5 sm:gap-2.5"
              >
                <span
                  className="font-mono text-[9px] sm:text-[10px] xl:text-[11px] font-bold tracking-[0.05em] sm:tracking-[0.07em] uppercase whitespace-nowrap"
                  style={{ color: track.labelColor }}
                >
                  {track.label}
                </span>

                <div
                  ref={rowIdx === 0 ? lanesWrapRef : undefined}
                  className="relative h-[30px] sm:h-[32px] xl:h-[36px] rounded-[8px] bg-white/[0.055] grid grid-cols-3 gap-1 sm:gap-1.5 p-[3px]"
                >
                  {/* Shared Playhead Needle aligned cleanly across the 3 track lanes */}
                  {rowIdx === 0 && (
                    <div
                      ref={playheadRef}
                      className="pointer-events-none absolute -top-1.5 w-[2px] bg-[#fde067] shadow-[0_0_14px_rgba(253,224,103,0.9)] z-20"
                      style={{ left: '36%', height: 'calc(300% + 26px)' }}
                    >
                      <span
                        className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2 bg-[#fde067]"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                      />
                    </div>
                  )}

                  {track.options.map((opt) => {
                    const isActive = track.activeId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={(e) => selectAtom(track.slot, opt.id, e)}
                        className="relative h-full rounded-[6px] font-mono text-[9.5px] sm:text-[11px] xl:text-xs font-semibold tracking-tight sm:tracking-[0.01em] flex items-center justify-center transition-all duration-150 cursor-pointer whitespace-nowrap px-1 sm:px-2 overflow-hidden"
                        style={
                          isActive
                            ? {
                                background: track.activeBg,
                                border: `1px solid ${track.activeBorder}`,
                                color: track.activeText,
                              }
                            : {
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.08)',
                                color: 'rgba(255, 255, 255, 0.58)',
                              }
                        }
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1/2 w-[9px] h-[9px] rounded-[2px] bg-[#fde067] border-[1.8px] border-[#0b2046] shadow-[0_0_12px_rgba(253,224,103,0.75)] z-10"
                            style={{ transform: 'translate(-50%, -50%) rotate(45deg)' }}
                          />
                        )}
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
