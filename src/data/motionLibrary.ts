import type { ComboMotionConfig, EntranceId, TimingId, IdleId } from '../types/combo';
import { SUBTITLE_PRESETS, INSERT_PRESETS } from './craftPresets';

export type MotionKind = 'scene' | 'modifier';

export type ModifierStage = 1 | 2 | 3;

export type ModifierGroup =
  | 'position'
  | 'scale'
  | 'optical'
  | 'mask'
  | 'timing'
  | 'loop';

export type ModifierConflictSlot =
  | 'timing'
  | 'scale-enter'
  | 'clip-mask'
  | 'axis-expand';

export type ModifierStageFlag =
  | 'overflowClip'
  | 'backdropDim'
  | 'specularShimmer'
  | 'perspective3d'
  | 'stepped12fps'
  | 'originLeft';

export type SceneCategory =
  | 'subtitle'
  | 'title'
  | 'insert'
  | 'transition'
  | 'data'
  | 'callout'
  | 'ui-camera';

export type AspectTag = '9:16' | '16:9' | 'both';
export type FootageSafetyRating = 'high' | 'backdrop-dim' | 'overlay';

/** Gate 3 (Anti-Slop Proof): verifiable real-world editorial & creator adoption */
export interface MotionProof {
  /** Recognizable creators, studios, or industry formats that rely on this exact motion */
  usedBy: readonly string[];
  /** Concrete reason editors still use this technique (why it works & isn't filler slop) */
  whyItWorks: string;
  /** Primary video context where it shines */
  format: string;
}

export interface ModifierRuntimeSpec {
  initial?: Record<string, string | number>;
  animate?: Record<string, string | number>;
  transition?:
    | { kind: 'bezier'; duration: number; ease: [number, number, number, number] }
    | { kind: 'spring'; stiffness: number; damping: number; mass?: number }
    | { kind: 'stepped'; duration: number; steps: number; fps: number }
    | { kind: 'cut'; duration: number };
  loop?: Record<string, number[]>;
  loopDuration?: number;
  stageFlag?: ModifierStageFlag;
}

export interface MotionBase {
  id: string;
  kind: MotionKind;
  name: string;
  nameTh: string;
  badge: string;
  desc: string;
  /** Gate 2 (Real-Edit Test): exact timeline scenario */
  editUseCase: string;
  /** Gate 3 (Anti-Slop Proof): real-world creators, formats & craft rationale */
  proof: MotionProof;
  agentSpec: string;
}

export interface MotionModifier extends MotionBase {
  kind: 'modifier';
  stage: ModifierStage;
  group: ModifierGroup;
  anatomy: string;
  conflictSlot?: ModifierConflictSlot;
  gpuComposited: true;
  runtime: ModifierRuntimeSpec;
  mapsToEntrance?: EntranceId;
  mapsToTiming?: TimingId;
  mapsToIdle?: IdleId;
}

export interface MotionScene extends MotionBase {
  kind: 'scene';
  category: SceneCategory;
  aspect: AspectTag;
  footageSafe: FootageSafetyRating;
  /** Strictly typed composition links into MOTION_MODIFIERS (unpackable in Studio) */
  modifierIds: readonly ModifierId[];
  anatomy: readonly string[];
  mcpParams: Readonly<Record<string, string | number | boolean>>;
  visualKind:
    | 'sub-seq'
    | 'title-seq'
    | 'insert-multi'
    | 'transition'
    | 'data'
    | 'callout'
    | 'ui'
    | 'camera'
    | 'framing'
    | 'overlay';
  variant: string;
  studioCombo?: ComboMotionConfig;
}

export type MotionEntry = MotionScene | MotionModifier;

const subC = (i: number) => SUBTITLE_PRESETS[i]?.combo ?? SUBTITLE_PRESETS[0]?.combo;
const insC = (i: number) => INSERT_PRESETS[i]?.combo ?? INSERT_PRESETS[0]?.combo;

/**
 * 24 Pure Executable Motion Modifiers (Zero Slop · Zero Orphans).
 * Every single modifier has real-world editorial proof, deterministic runtime math,
 * and is actively composed inside at least one Ready Scene below.
 */
export const MOTION_MODIFIERS = [
  // =========================================================================
  // STAGE 01 · ENTER, TRANSFORM, MASK & OPTICAL (13)
  // =========================================================================
  {
    id: 'am-slide-up',
    kind: 'modifier',
    stage: 1,
    group: 'position',
    badge: '01 · IN',
    name: 'Slide Up',
    nameTh: 'สไลด์ขึ้นเข้าเป้า',
    desc: 'Translates cleanly upward along the Y axis into locked position.',
    editUseCase: 'Floating proof cards, lower-thirds & iOS alerts entering frame',
    proof: {
      usedBy: ['Ali Abdaal', 'MKBHD', 'Premiere / CapCut Lower-Thirds'],
      whyItWorks: 'Matches natural upward reading flow from the lower frame without stealing eye focus from the speaker.',
      format: 'Talking-Head YouTube & Reels',
    },
    agentSpec: 'TranslateY Slide Up (44px -> 0)',
    anatomy: 'Y +44px → 0',
    gpuComposited: true,
    runtime: { initial: { y: 44 }, animate: { y: 0 } },
    mapsToEntrance: 'slideUp',
  },
  {
    id: 'am-slide-left',
    kind: 'modifier',
    stage: 1,
    group: 'position',
    badge: '01 · IN',
    name: 'Slide Side',
    nameTh: 'สไลด์ปาดข้าง',
    desc: 'Glides horizontally into frame along the X axis.',
    editUseCase: 'Active highlight pills, lateral callouts & whip-pan directional cuts',
    proof: {
      usedBy: ['Sam Kolder', 'OpusClip Captions', 'Ali Abdaal'],
      whyItWorks: 'Horizontal momentum reinforces fast topic shifts and directional eye tracking across captions.',
      format: 'Short-Form Cuts & Active Captions',
    },
    agentSpec: 'TranslateX Slide Side (-64px -> 0)',
    anatomy: 'X -64px → 0',
    gpuComposited: true,
    runtime: { initial: { x: -64 }, animate: { x: 0 } },
    mapsToEntrance: 'slideLeft',
  },
  {
    id: 'am-slide-mask',
    kind: 'modifier',
    stage: 1,
    group: 'position',
    badge: '01 · IN',
    name: 'Masked Rise',
    nameTh: 'โผล่จากขอบ Mask',
    desc: 'Rises crisply out of an invisible horizontal overflow clip.',
    editUseCase: 'Editorial headlines, chapter titles, lower thirds & depth cutouts',
    proof: {
      usedBy: ['Apple Keynote', 'Linear Launches', 'Vox Chapter Cards'],
      whyItWorks: 'Hard clip boundaries make type feel architecturally anchored instead of floating loosely over video.',
      format: 'Keynotes, Essays & Brand Films',
    },
    agentSpec: 'Overflow-Hidden Masked Rise (Y 110% -> 0%)',
    anatomy: 'Clip Box · Y 110% → 0',
    gpuComposited: true,
    runtime: {
      initial: { y: 68 },
      animate: { y: 0 },
      stageFlag: 'overflowClip',
    },
    mapsToEntrance: 'slideUp',
  },
  {
    id: 'am-scale-up',
    kind: 'modifier',
    stage: 1,
    group: 'scale',
    badge: '01 · IN',
    name: 'Scale Pop',
    nameTh: 'ขยายป๊อปเข้า',
    desc: 'Pops up from 0.65x to full scale with punchy focal weight.',
    editUseCase: 'Hormozi active words, Bento tiles, stat callouts & jump-cut punch-ins',
    proof: {
      usedBy: ['Alex Hormozi Shorts', 'Apple Bento Grids', 'Submagic'],
      whyItWorks: 'Immediate size contrast creates an unmistakable visual beat synced to spoken emphasis.',
      format: 'Reels / Shorts & Product Summaries',
    },
    agentSpec: 'Scale Pop-In (0.65 -> 1.0)',
    anatomy: 'Scale 0.65 → 1.0',
    conflictSlot: 'scale-enter',
    gpuComposited: true,
    runtime: { initial: { scale: 0.65 }, animate: { scale: 1 } },
    mapsToEntrance: 'scaleUp',
  },
  {
    id: 'am-scale-down',
    kind: 'modifier',
    stage: 1,
    group: 'scale',
    badge: '01 · IN',
    name: 'Scale Slam',
    nameTh: 'กระแทกลงจากใหญ่',
    desc: 'Slams down from oversized 1.48x into locked position on impact.',
    editUseCase: '3-beat hook openers, bass-drop title stamps & bold claims',
    proof: {
      usedBy: ['Apple "Don\'t Blink" Spots', 'MrBeast Openers', 'Movie Trailers'],
      whyItWorks: 'Oversized-to-locked contraction delivers physical punch without needing messy screen shake.',
      format: 'First-3-Second Hooks & Trailers',
    },
    agentSpec: 'Scale Down Slam (1.48 -> 1.0)',
    anatomy: 'Scale 1.48 → 1.0',
    conflictSlot: 'scale-enter',
    gpuComposited: true,
    runtime: { initial: { scale: 1.48 }, animate: { scale: 1 } },
    mapsToEntrance: 'scaleDown',
  },
  {
    id: 'am-scale-axis',
    kind: 'modifier',
    stage: 1,
    group: 'scale',
    badge: '01 · IN',
    name: 'Axis Expand',
    nameTh: 'ยืดแกนเดียวจากขอบ',
    desc: 'Expands cleanly from zero width along a pinned anchor edge.',
    editUseCase: 'Yellow highlighter sweeps, chapter dividers, bar charts & accent bars',
    proof: {
      usedBy: ['Vox Explainers', 'WSJ Data Charts', 'Bloomberg Lower-Thirds'],
      whyItWorks: 'Mimics a physical highlighter pen or rising chart bar so viewers read left-to-right naturally.',
      format: 'Explainers, Data Journalism & Interviews',
    },
    agentSpec: 'Single-Axis ScaleX (0 -> 1, origin-left)',
    anatomy: 'ScaleX 0 → 1 · Left',
    conflictSlot: 'axis-expand',
    gpuComposited: true,
    runtime: {
      initial: { scaleX: 0.08 },
      animate: { scaleX: 1 },
      stageFlag: 'originLeft',
    },
  },
  {
    id: 'am-rotate',
    kind: 'modifier',
    stage: 1,
    group: 'scale',
    badge: '01 · IN',
    name: 'Tilt Settle',
    nameTh: 'หมุนเอียงเข้าตรง',
    desc: 'Settles from a -12° tilted angle into crisp level alignment.',
    editUseCase: 'Paper cutouts, polaroid proof cards & tactile editorial stickers',
    proof: {
      usedBy: ['Vox Borders', 'Johnny Harris', 'Cleo Abram'],
      whyItWorks: 'Subtle angular entry breaks rigid corporate geometry and adds handmade physical warmth.',
      format: 'Editorial Collages & Documentary Essays',
    },
    agentSpec: 'Rotate Tilt Settle (-12deg -> 0deg)',
    anatomy: 'Rotate -12° → 0°',
    gpuComposited: true,
    runtime: { initial: { rotate: -12 }, animate: { rotate: 0 } },
    mapsToEntrance: 'rotateIn',
  },
  {
    id: 'am-rot-tilt3d',
    kind: 'modifier',
    stage: 1,
    group: 'scale',
    badge: '01 · IN',
    name: '3D Perspective In',
    nameTh: 'ระนาบมุมมอง 3 มิติ',
    desc: 'Enters from an angled 3D perspective plane into flat focus.',
    editUseCase: 'SaaS screen recordings, app UI showcases & dashboard launches',
    proof: {
      usedBy: ['Screen Studio', 'Linear', 'Stripe Product Launches'],
      whyItWorks: 'Gives flat browser recordings real spatial depth and studio camera polish.',
      format: 'SaaS Demos & Tech Launches',
    },
    agentSpec: '3D Perspective RotateY/X (-22deg, 8deg -> 0)',
    anatomy: 'Persp 900 · RotY -22°',
    gpuComposited: true,
    runtime: {
      initial: { rotateY: -22, rotateX: 8 },
      animate: { rotateY: 0, rotateX: 0 },
      stageFlag: 'perspective3d',
    },
  },
  {
    id: 'am-fade',
    kind: 'modifier',
    stage: 1,
    group: 'optical',
    badge: '01 · IN',
    name: 'Opacity Fade',
    nameTh: 'เฟดโปร่งใส',
    desc: 'Pure alpha dissolve from 0 to 1 that stacks cleanly with any motion.',
    editUseCase: 'Film burn bridges, map routes, hand-drawn annotations & soft dissolves',
    proof: {
      usedBy: ['A24 Trailers', 'Johnny Harris', 'Cinema Editorial'],
      whyItWorks: 'Zero positional noise lets texture, color, or drawn strokes carry the visual story.',
      format: 'All Formats · Universal Modifier',
    },
    agentSpec: 'Opacity Fade (0 -> 1)',
    anatomy: 'Opacity 0 → 1',
    gpuComposited: true,
    runtime: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    mapsToEntrance: 'fadeIn',
  },
  {
    id: 'am-blur',
    kind: 'modifier',
    stage: 1,
    group: 'optical',
    badge: '01 · IN',
    name: 'Rack Focus',
    nameTh: 'เบลอเข้าโฟกัส',
    desc: 'Pulls smoothly from 10px Gaussian blur into razor-sharp focus.',
    editUseCase: 'Cinematic title cards, cold opens & directional whip-pan cuts',
    proof: {
      usedBy: ['MKBHD Cold Opens', 'A24 Title Cards', 'Sam Kolder Whip Cuts'],
      whyItWorks: 'Replicates real cinema lens focusing and hides harsh digital edges during fast motion.',
      format: 'Cinematic YouTube & Commercials',
    },
    agentSpec: 'Gaussian Rack Focus (blur 10px -> 0px)',
    anatomy: 'Blur 10px → 0px',
    gpuComposited: true,
    runtime: {
      initial: { filter: 'blur(10px)' },
      animate: { filter: 'blur(0px)' },
    },
    mapsToEntrance: 'blurIn',
  },
  {
    id: 'am-flt-dim',
    kind: 'modifier',
    stage: 1,
    group: 'optical',
    badge: '01 · IN',
    name: 'Backdrop Dim',
    nameTh: 'หรี่ฉากหลังโฟกัส',
    desc: 'Dims underlying video footage 68% so dense proof stays instantly readable.',
    editUseCase: 'Reading receipts, invoices, tweets & dense charts over moving video',
    proof: {
      usedBy: ['Vox Documentaries', 'Iman Gadzhi Essays', 'Investigative Reels'],
      whyItWorks: 'Guarantees instant text contrast over bright or chaotic footage without cutting away.',
      format: 'Documentary Proof & Dense Overlays',
    },
    agentSpec: 'Backdrop Focus Dim Overlay (0 -> 0.68)',
    anatomy: 'BG Dim 68% Focus',
    gpuComposited: true,
    runtime: { stageFlag: 'backdropDim' },
  },
  {
    id: 'am-txt-track',
    kind: 'modifier',
    stage: 1,
    group: 'optical',
    badge: '01 · IN',
    name: 'Tracking Expand',
    nameTh: 'ขยายช่องไฟตัวอักษร',
    desc: 'Opens letter-spacing gradually for theatrical title-card presence.',
    editUseCase: 'Film title cards, brand reveals & calm documentary chapter breaks',
    proof: {
      usedBy: ['A24 Trailers', 'Apple Brand Films', 'Netflix Documentary Opens'],
      whyItWorks: 'Micro typographic expansion conveys prestige and cinematic breath with minimal movement.',
      format: 'Brand Films & Documentaries',
    },
    agentSpec: 'Letter-Spacing Tracking (-0.05em -> 0.08em)',
    anatomy: 'Track -0.05 → 0.08em',
    gpuComposited: true,
    runtime: {
      initial: { letterSpacing: '-0.05em' },
      animate: { letterSpacing: '0.06em' },
    },
  },
  {
    id: 'am-tr-wipe',
    kind: 'modifier',
    stage: 1,
    group: 'mask',
    badge: '01 · IN',
    name: 'Linear Clip Wipe',
    nameTh: 'ปาดม่านเส้นตรง',
    desc: 'Uncovers content left-to-right via clip-path with zero positional drift.',
    editUseCase: 'Before/after sliders, redacted bar reveals & animated trend lines',
    proof: {
      usedBy: ['Lemmino', 'Color-Grading Comparisons', 'WSJ Line Charts'],
      whyItWorks: 'Reveals information cleanly in place so viewers compare exact pixels without visual shift.',
      format: 'Comparisons, Charts & Investigative Cuts',
    },
    agentSpec: 'Clip-Path Linear Wipe inset(0 100%->0% 0 0)',
    anatomy: 'Inset(0 100%→0%)',
    conflictSlot: 'clip-mask',
    gpuComposited: true,
    runtime: {
      initial: { clipPath: 'inset(0 100% 0 0)' },
      animate: { clipPath: 'inset(0 0% 0 0)' },
    },
  },

  // =========================================================================
  // STAGE 02 · TIMING, PHYSICS & FRAME CADENCE (6 — SINGLE-SELECT)
  // =========================================================================
  {
    id: 'am-smooth',
    kind: 'modifier',
    stage: 2,
    group: 'timing',
    badge: '02 · FEEL',
    name: 'Expo Ease-Out',
    nameTh: 'ชะลอนุ่มแบบ Apple',
    desc: 'Fast initial acceleration with a silky exponential deceleration settle.',
    editUseCase: 'Editorial explainers, Apple-style UI demos & cinematic titles',
    proof: {
      usedBy: ['Apple Keynote', 'Linear', 'After Effects Easy-Ease Graph'],
      whyItWorks: 'The gold-standard modern velocity curve: responsive at frame 1, effortless on settle.',
      format: 'Editorial, SaaS & Documentary',
    },
    agentSpec: 'Expo Ease-Out cubic-bezier(0.16, 1, 0.3, 1) 620ms',
    anatomy: 'Expo Out · 620ms',
    conflictSlot: 'timing',
    gpuComposited: true,
    runtime: {
      transition: { kind: 'bezier', duration: 0.62, ease: [0.16, 1, 0.3, 1] },
    },
    mapsToTiming: 'smooth',
  },
  {
    id: 'am-snap',
    kind: 'modifier',
    stage: 2,
    group: 'timing',
    badge: '02 · FEEL',
    name: 'Fast Snap',
    nameTh: 'ตัดฉับไว 200ms',
    desc: 'High-velocity 200ms curve engineered for short-form retention pacing.',
    editUseCase: 'Reels/Shorts active pills, whip pans & punchy redacted reveals',
    proof: {
      usedBy: ['OpusClip', 'Sam Kolder', 'Short-Form Retention Editors'],
      whyItWorks: 'Completes inside 5–6 frames at 30fps so motion matches fast speech without lagging behind.',
      format: '9:16 Reels, TikTok & Shorts',
    },
    agentSpec: 'Fast Snap cubic-bezier(0.22, 1, 0.36, 1) 200ms',
    anatomy: 'Snap · 200ms',
    conflictSlot: 'timing',
    gpuComposited: true,
    runtime: {
      transition: { kind: 'bezier', duration: 0.2, ease: [0.22, 1, 0.36, 1] },
    },
    mapsToTiming: 'snap',
  },
  {
    id: 'am-spring',
    kind: 'modifier',
    stage: 2,
    group: 'timing',
    badge: '02 · FEEL',
    name: 'Bouncy Spring',
    nameTh: 'เด้งสปริงมีน้ำหนัก',
    desc: 'Physical spring overshoot that settles naturally into target.',
    editUseCase: 'Hormozi pops, iOS notifications, Bento grids & Ali Abdaal cards',
    proof: {
      usedBy: ['Alex Hormozi', 'Ali Abdaal', 'iOS Dynamic Island'],
      whyItWorks: 'Real mass-spring overshoot feels tactile and energetic without looking cartoonish.',
      format: 'Creator YouTube, Reels & UI Toast Hooks',
    },
    agentSpec: 'Bouncy Spring (stiffness 320, damping 14)',
    anatomy: 'Spring 320 / 14',
    conflictSlot: 'timing',
    gpuComposited: true,
    runtime: {
      transition: { kind: 'spring', stiffness: 320, damping: 14, mass: 0.9 },
    },
    mapsToTiming: 'spring',
  },
  {
    id: 'am-tm-stiff',
    kind: 'modifier',
    stage: 2,
    group: 'timing',
    badge: '02 · FEEL',
    name: 'Critically Damped',
    nameTh: 'สปริงแน่นไม่กระเด้ง',
    desc: 'Crisp physical spring response tuned to lock on target with zero bounce.',
    editUseCase: 'Broadcast lower-thirds, financial UI & disciplined product callouts',
    proof: {
      usedBy: ['Apple iOS UI', 'Bloomberg Graphics', 'Stripe Demos'],
      whyItWorks: 'Gives the organic urgency of spring physics while staying strictly professional and overshoot-free.',
      format: 'Interviews, Broadcast & B2B Product Videos',
    },
    agentSpec: 'Critically Damped Spring (stiffness 420, damping 32)',
    anatomy: 'Stiff Spring · 0 Bounce',
    conflictSlot: 'timing',
    gpuComposited: true,
    runtime: {
      transition: { kind: 'spring', stiffness: 420, damping: 32, mass: 1 },
    },
    mapsToTiming: 'smooth',
  },
  {
    id: 'am-tm-12fps',
    kind: 'modifier',
    stage: 2,
    group: 'timing',
    badge: '02 · FEEL',
    name: '12fps On-Twos',
    nameTh: 'จังหวะกระตุก 12fps (Vox)',
    desc: 'Quantizes motion to 12fps stop-motion steps for tactile handmade texture.',
    editUseCase: 'Vox paper cutouts, hand-drawn circles & editorial collage graphics',
    proof: {
      usedBy: ['Vox Explainers', 'Spider-Verse Animation', 'Johnny Harris'],
      whyItWorks: 'Animating on twos instantly replaces sterile vector smoothness with editorial craft.',
      format: 'Video Essays & Handmade Explainers',
    },
    agentSpec: 'Stepped 12fps On-Twos Cadence steps(6)',
    anatomy: '12fps · steps(6)',
    conflictSlot: 'timing',
    gpuComposited: true,
    runtime: {
      transition: { kind: 'stepped', duration: 0.55, steps: 6, fps: 12 },
      stageFlag: 'stepped12fps',
    },
  },
  {
    id: 'am-tm-cut',
    kind: 'modifier',
    stage: 2,
    group: 'timing',
    badge: '02 · FEEL',
    name: '0ms Hard Cut',
    nameTh: 'ตัดเปลี่ยนทันที 0ms',
    desc: 'Instant zero-frame jump cut locked straight to speech beats.',
    editUseCase: 'Talking-head jump-cut punch-ins & sudden emphasis reveals',
    proof: {
      usedBy: ['Ali Abdaal', 'MKBHD', 'MrBeast', 'Every Modern YouTube Channel'],
      whyItWorks: 'Zero-frame framing jumps reset viewer attention cleanly without tiring the eye with constant zoom ramps.',
      format: 'Talking-Head YouTube & Podcasts',
    },
    agentSpec: '0ms Hard Jump-Cut (instant step)',
    anatomy: '0ms Hard Cut',
    conflictSlot: 'timing',
    gpuComposited: true,
    runtime: {
      transition: { kind: 'cut', duration: 0.001 },
    },
  },

  // =========================================================================
  // STAGE 03 · AMBIENT HOLD & MICRO-LIFE (5)
  // =========================================================================
  {
    id: 'am-float',
    kind: 'modifier',
    stage: 3,
    group: 'loop',
    badge: '03 · LOOP',
    name: 'Gentle Float',
    nameTh: 'ลอยขึ้นลงนุ่ม ๆ',
    desc: 'Subtle ±7px vertical sine wave so overlaid inserts never feel frozen.',
    editUseCase: 'Floating book covers, screenshots & visual props over talking-head B-roll',
    proof: {
      usedBy: ['Ali Abdaal', 'Matt D\'Avella', 'Cleo Abram'],
      whyItWorks: 'Keeps static images subtly alive alongside moving video so graphics blend naturally.',
      format: 'YouTube Inserts & Visual Props',
    },
    agentSpec: 'Continuous Float Loop (±7px Sine, 3.2s)',
    anatomy: 'Y ±7px · 3.2s Loop',
    gpuComposited: true,
    runtime: { loop: { y: [0, -7, 0] }, loopDuration: 3.2 },
    mapsToIdle: 'float',
  },
  {
    id: 'am-slow-zoom',
    kind: 'modifier',
    stage: 3,
    group: 'loop',
    badge: '03 · LOOP',
    name: 'Ken Burns Push',
    nameTh: 'ซูมคืบภาพยนตร์',
    desc: 'Slow documentary scale push-in (1.0→1.09×) that builds quiet focus.',
    editUseCase: 'Newspaper quotes, historical photos & archival proof stills',
    proof: {
      usedBy: ['Vox Explainers', 'Johnny Harris', 'Netflix Documentaries'],
      whyItWorks: 'Turns static press clippings and photos into living documentary shots.',
      format: 'Documentaries & Video Essays',
    },
    agentSpec: 'Ken Burns Slow Scale (1.0 -> 1.09x, 4.8s)',
    anatomy: 'Scale 1 → 1.09×',
    gpuComposited: true,
    runtime: { loop: { scale: [1, 1.09, 1] }, loopDuration: 4.8 },
    mapsToIdle: 'slowZoom',
  },
  {
    id: 'am-tilt',
    kind: 'modifier',
    stage: 3,
    group: 'loop',
    badge: '03 · LOOP',
    name: 'Micro Wiggle',
    nameTh: 'โยกเอียงเบา ๆ',
    desc: 'Playful ±2.8° sway that auto-quantizes to 12fps when paired with On-Twos.',
    editUseCase: 'Paper cutouts, collage stickers & playful creator annotations',
    proof: {
      usedBy: ['Vox Borders', 'Cleo Abram', 'After Effects Posterize-Time Wiggle'],
      whyItWorks: 'Replicates the classic After Effects posterized wiggle expression loved in modern explainers.',
      format: 'Collage Explainers & Creator Reels',
    },
    agentSpec: 'Micro Wiggle Loop (±2.8deg, 2.2s)',
    anatomy: 'Rotate ±2.8° Loop',
    gpuComposited: true,
    runtime: { loop: { rotate: [-2.8, 2.8, -2.8] }, loopDuration: 2.2 },
    mapsToIdle: 'tilt',
  },
  {
    id: 'am-scale-pulse',
    kind: 'modifier',
    stage: 3,
    group: 'loop',
    badge: '03 · LOOP',
    name: 'Subtle Pulse',
    nameTh: 'ชีพจรเน้นจุดเด่น',
    desc: 'Clean rhythmic 1.05x breathing scale for audio and live indicators.',
    editUseCase: 'Voice-note waveforms, live status pills & focal callout badges',
    proof: {
      usedBy: ['Podcast Clip Channels', 'Spotify / Apple Audio Visualizers'],
      whyItWorks: 'Signals active playback or spoken emphasis cleanly without distracting bounce.',
      format: 'Podcast Clips & Audio Quotes',
    },
    agentSpec: 'Subtle Scale Pulse (1.0 -> 1.05 -> 1.0, 1.8s)',
    anatomy: 'Scale 1 ↔ 1.05×',
    gpuComposited: true,
    runtime: { loop: { scale: [1, 1.05, 1] }, loopDuration: 1.8 },
    mapsToIdle: 'pulse',
  },
  {
    id: 'am-lp-shimmer',
    kind: 'modifier',
    stage: 3,
    group: 'loop',
    badge: '03 · LOOP',
    name: 'Specular Sheen',
    nameTh: 'ลำแสงวิ้งพาดผิว',
    desc: 'Sweeps a crisp diagonal light reflection across glass and UI surfaces.',
    editUseCase: 'SaaS product showcases, dark glass cards & launch hero badges',
    proof: {
      usedBy: ['Apple Product Films', 'Linear', 'Stripe Launch Videos'],
      whyItWorks: 'Adds optical studio lighting realism to dark glass screens without adding visual clutter.',
      format: 'Product Launches & Tech Demos',
    },
    agentSpec: 'Diagonal Specular Light Sweep Loop',
    anatomy: 'Sheen Sweep Loop',
    gpuComposited: true,
    runtime: { stageFlag: 'specularShimmer' },
  },
] as const satisfies readonly MotionModifier[];

export type ModifierId = (typeof MOTION_MODIFIERS)[number]['id'];

/**
 * 27 Hall-of-Fame Ready Scenes (Zero CapCut Slop · Verified Editorial Proof).
 * Cut down from 100 -> 37 -> 27 unmistakable hits. Every Scene composes real ModifierIds
 * that unpack straight into Studio Mixing Pot and serialize to `kleangkao.motion.v2`.
 */
export const MOTION_SCENES: readonly MotionScene[] = [
  // =========================================================================
  // 1. SUBTITLES (4 HALL-OF-FAME STYLES)
  // =========================================================================
  {
    id: 'mp-01',
    kind: 'scene',
    category: 'subtitle',
    aspect: '9:16',
    badge: 'Reels #1',
    name: 'Hormozi Pop Highlight',
    nameTh: 'ซับป๊อปคำเน้นสไตล์ Hormozi',
    desc: 'Active spoken word pops 1.18x in bold accent color across continuous 3-word phrases.',
    editUseCase: 'First 5 seconds of Shorts & Reels where word-level punch holds viewer retention',
    proof: {
      usedBy: ['Alex Hormozi', 'Submagic', 'CapCut Pro Vertical Creators'],
      whyItWorks: 'Synchronized word highlighting lets silent-scroll viewers parse speech cadence effortlessly.',
      format: '9:16 Shorts, Reels & TikTok',
    },
    footageSafe: 'high',
    modifierIds: ['am-scale-up', 'am-spring'],
    anatomy: ['Word Sync', 'Scale 1.18×', 'Bouncy Spring'],
    agentSpec: 'Hormozi Pop Highlight Subtitle: word-by-word active color highlight, 1.18x bouncy spring scale, bold outlined type',
    mcpParams: { wordsPerChunk: 3, activeScale: 1.18, accentHex: '#fde067' },
    visualKind: 'sub-seq',
    variant: 'hormozi',
    studioCombo: subC(0),
  },
  {
    id: 'mp-02',
    kind: 'scene',
    category: 'subtitle',
    aspect: 'both',
    badge: 'High Contrast',
    name: 'Sliding Highlight Pill',
    nameTh: 'ซับแถบสีสไลด์ตามคำพูด',
    desc: 'A crisp solid pill snaps behind the active word for instant readability over busy video.',
    editUseCase: 'Outdoor vlogs & bright B-roll where bare outlined text loses legibility',
    proof: {
      usedBy: ['Ali Abdaal', 'OpusClip', 'Iman Gadzhi Shorts'],
      whyItWorks: 'A solid backing pill guarantees WCAG-level contrast regardless of background lighting changes.',
      format: 'Vlogs, Podcasts & Busy B-Roll',
    },
    footageSafe: 'high',
    modifierIds: ['am-slide-left', 'am-snap'],
    anatomy: ['Active Pill', 'Fast Snap 200ms', 'High Contrast'],
    agentSpec: 'Sliding Highlight Pill Subtitle: solid colored pill tracking the active spoken word with 200ms snap',
    mcpParams: { pillRadiusPx: 8, snapMs: 200, contrastMode: 'solid-pill' },
    visualKind: 'sub-seq',
    variant: 'box',
    studioCombo: subC(1),
  },
  {
    id: 'mp-06',
    kind: 'scene',
    category: 'subtitle',
    aspect: 'both',
    badge: 'Vox Editorial',
    name: 'Yellow Marker Sweep',
    nameTh: 'ไฮไลต์ปากกาเหลืองแบบ Vox',
    desc: 'A highlighter bar sweeps left-to-right behind key spoken thesis phrases.',
    editUseCase: 'Video essays & explainers calling out a memorable takeaway sentence',
    proof: {
      usedBy: ['Vox Explainers', 'Johnny Harris', 'YouTube Video Essays'],
      whyItWorks: 'Borrows the familiar magazine-highlighter metaphor so important lines feel quotable and authoritative.',
      format: '16:9 & 9:16 Video Essays',
    },
    footageSafe: 'high',
    modifierIds: ['am-scale-axis', 'am-smooth'],
    anatomy: ['Marker ScaleX', 'Origin Left', 'Expo Out'],
    agentSpec: 'Vox Marker Sweep Subtitle: yellow highlighter stroke wiping left-to-right behind key phrases with Expo Ease-Out',
    mcpParams: { markerHex: '#fde047', durationMs: 260, origin: 'left' },
    visualKind: 'sub-seq',
    variant: 'marker',
    studioCombo: subC(5),
  },
  {
    id: 'mp-08',
    kind: 'scene',
    category: 'subtitle',
    aspect: 'both',
    badge: 'Apple Clean',
    name: 'Masked Line Stack',
    nameTh: 'ซับโผล่จากขอบ Mask คลีนๆ',
    desc: 'Each spoken line rises cleanly out of an invisible horizontal clip mask.',
    editUseCase: 'Minimalist SaaS launch films, product tours & calm narration',
    proof: {
      usedBy: ['Apple Keynote', 'Linear', 'MKBHD Editorial'],
      whyItWorks: 'Eliminates messy fade overlap and looks effortlessly premium over clean footage.',
      format: 'Product Films & Minimalist Essays',
    },
    footageSafe: 'high',
    modifierIds: ['am-slide-mask', 'am-smooth'],
    anatomy: ['Clip Mask', 'Y +110%→0', 'Expo Out'],
    agentSpec: 'Masked Line Stack Subtitle: each spoken line slides upward out of an overflow-hidden mask with Expo Ease-Out',
    mcpParams: { clipPaddingPx: 4, durationMs: 360 },
    visualKind: 'sub-seq',
    variant: 'maskline',
    studioCombo: subC(8),
  },

  // =========================================================================
  // 2. TITLES & HOOKS (4 HALL-OF-FAME OPENERS)
  // =========================================================================
  {
    id: 'mp-13',
    kind: 'scene',
    category: 'title',
    aspect: 'both',
    badge: 'Hook Opener',
    name: '3-Beat Kinetic Hook',
    nameTh: 'หัวข้อเปิด 3 จังหวะกระแทกบีต',
    desc: 'Sequential 3-phrase opener alternating directional punch synced to speech beats.',
    editUseCase: 'Pattern-interrupt first 3 seconds synced to voiceover cadence or drum hits',
    proof: {
      usedBy: ['Apple "Don\'t Blink" Commercials', 'High-Retention Reels Hooks', 'SaaS Trailers'],
      whyItWorks: 'Three rhythmic phrases deliver a complete hook premise before viewers consider swiping away.',
      format: '3-Second Openers & Launch Trailers',
    },
    footageSafe: 'high',
    modifierIds: ['am-slide-up', 'am-scale-down', 'am-spring'],
    anatomy: ['3-Beat Sequence', 'Scale Slam', 'Bouncy Spring'],
    agentSpec: '3-Beat Kinetic Hook Title: sequential 3-phrase kinetic intro with Scale Slam and Bouncy Spring punch',
    mcpParams: { beats: 3, beatDurationMs: 650 },
    visualKind: 'title-seq',
    variant: 'threebeat',
  },
  {
    id: 'mp-14',
    kind: 'scene',
    category: 'title',
    aspect: '16:9',
    badge: 'YouTube Chapter',
    name: 'Chapter Title Card',
    nameTh: 'การ์ดขึ้นบทใหม่สไตล์ YouTube',
    desc: 'Chapter index + expanding divider rule paired with a crisp masked headline.',
    editUseCase: 'Structuring chapters inside long-form YouTube documentaries & tutorials',
    proof: {
      usedBy: ['MKBHD', 'Ali Abdaal', 'Long-Form YouTube Documentaries'],
      whyItWorks: 'Gives viewers clear structural breathing room between sections and mirrors YouTube chapter markers.',
      format: '16:9 Long-Form YouTube',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-scale-axis', 'am-slide-mask', 'am-smooth'],
    anatomy: ['Divider ScaleX', 'Masked Rise', 'Expo Out'],
    agentSpec: 'Chapter Title Card: chapter number, expanding divider bar (ScaleX 0->1), masked headline with Expo Ease-Out',
    mcpParams: { chapterIndex: '01', dividerWidthPx: 140 },
    visualKind: 'title-seq',
    variant: 'chapter',
  },
  {
    id: 'mp-18',
    kind: 'scene',
    category: 'title',
    aspect: 'both',
    badge: 'Cinematic',
    name: 'Tracking Blur Focus',
    nameTh: 'ชื่อเรื่องเบลอชัดพร้อมคลายช่องไฟ',
    desc: 'Letter-spacing breathes open while pulling from 10px blur into razor-sharp focus.',
    editUseCase: 'Brand films, cinematic essays & atmospheric title cards',
    proof: {
      usedBy: ['A24 Trailers', 'Apple Brand Films', 'MKBHD Cinematic Intros'],
      whyItWorks: 'Pairs cinema lens focus with subtle tracking drift for unmistakable theatrical polish.',
      format: 'Brand Films & Documentaries',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-txt-track', 'am-blur', 'am-smooth'],
    anatomy: ['Tracking Expand', 'Rack Focus', 'Expo Out'],
    agentSpec: 'Tracking Blur Focus Title: letter-spacing expansion paired with Gaussian blur 10px->0px on Expo Ease-Out',
    mcpParams: { startBlurPx: 10, endTrackingEm: 0.14 },
    visualKind: 'title-seq',
    variant: 'focusblur',
  },
  {
    id: 'mp-21',
    kind: 'scene',
    category: 'title',
    aspect: 'both',
    badge: 'Depth Mask',
    name: 'Text-Behind-Subject Depth',
    nameTh: 'ตัวอักษรโผล่หลังตัวแบบมีมิติ',
    desc: 'Oversized bold headline rises cleanly behind a foreground subject cutout layer.',
    editUseCase: 'High-production talking-head hooks using foreground roto/mask separation',
    proof: {
      usedBy: ['Viral Reels Roto Hooks', 'After Effects / Premiere Masking', 'YouTube Cold Opens'],
      whyItWorks: 'True Z-depth integration turns a simple title into a high-production optical illusion.',
      format: 'Talking-Head Hooks (16:9 & 9:16)',
    },
    footageSafe: 'high',
    modifierIds: ['am-slide-mask', 'am-smooth'],
    anatomy: ['Z-Layer Cutout', 'Masked Rise', 'Expo Out'],
    agentSpec: 'Text-Behind-Subject Hook: oversized display title rising behind foreground subject matte layer',
    mcpParams: { subjectZIndex: 20, headlineScale: 1.4 },
    visualKind: 'title-seq',
    variant: 'behind',
  },

  // =========================================================================
  // 3. MEDIA INSERTS (5 HALL-OF-FAME LAYOUTS)
  // =========================================================================
  {
    id: 'mp-23',
    kind: 'scene',
    category: 'insert',
    aspect: 'both',
    badge: 'Ali Abdaal',
    name: 'Floating Spring Card',
    nameTh: 'การ์ดภาพลอยเด้งสปริง',
    desc: 'Single insert card pops up with spring physics and hovers gently over video.',
    editUseCase: 'Dropping a screenshot, book cover, or proof image next to a talking head',
    proof: {
      usedBy: ['Ali Abdaal', 'Matt D\'Avella', 'Cleo Abram'],
      whyItWorks: 'Adds visual proof on screen without cutting away from speaker eye contact.',
      format: 'Educational & Creator YouTube',
    },
    footageSafe: 'high',
    modifierIds: ['am-slide-up', 'am-spring', 'am-float'],
    anatomy: ['Slide Up', 'Bouncy Spring', 'Gentle Float'],
    agentSpec: '1-Image Floating Spring Card: Slide Up + Bouncy Spring entrance + Gentle Float idle loop',
    mcpParams: { floatAmplitudePx: 7, borderRadiusPx: 18 },
    visualKind: 'insert-multi',
    variant: '1-float',
    studioCombo: insC(0),
  },
  {
    id: 'mp-24',
    kind: 'scene',
    category: 'insert',
    aspect: '16:9',
    badge: 'SaaS Launch',
    name: '3D Screen Tilt Showcase',
    nameTh: 'โชว์จอแอปเอียง 3 มิติพร้อมแสงวิ้ง',
    desc: 'Perspective RotateY pan showcasing app UI or dashboards with optical specular sheen.',
    editUseCase: 'Software launches, product walkthroughs & feature reveal clips',
    proof: {
      usedBy: ['Screen Studio', 'Linear', 'Stripe Product Launches'],
      whyItWorks: 'Elevates plain screen captures into studio-lit product showcase shots.',
      format: '16:9 Product Demos & SaaS Films',
    },
    footageSafe: 'high',
    modifierIds: ['am-rot-tilt3d', 'am-smooth', 'am-lp-shimmer'],
    anatomy: ['Perspective 3D', 'Expo Out', 'Specular Sheen'],
    agentSpec: '3D Screen Tilt Showcase (16:9): perspective RotateY pan with Expo Ease-Out and Specular Sheen sweep',
    mcpParams: { perspectivePx: 900, tiltDeg: 18 },
    visualKind: 'insert-multi',
    variant: '1-tilt3d',
    studioCombo: insC(0),
  },
  {
    id: 'mp-25',
    kind: 'scene',
    category: 'insert',
    aspect: 'both',
    badge: 'Vox 12fps',
    name: 'Vox Paper Cutout 12fps',
    nameTh: 'ภาพตัดกระดาษคอลลาจ 12fps',
    desc: 'Torn-paper cutout card wobbling at a tactile 12fps stop-motion cadence.',
    editUseCase: 'Editorial explainers, history stories & handmade collage moments',
    proof: {
      usedBy: ['Vox Explainers', 'Vox Borders', 'Editorial Collage Channels'],
      whyItWorks: '12fps posterized motion + paper border immediately signals high-craft storytelling over stock graphics.',
      format: 'Explainers & Cultural Essays',
    },
    footageSafe: 'high',
    modifierIds: ['am-rotate', 'am-tm-12fps', 'am-tilt'],
    anatomy: ['Tilt Settle', '12fps On-Twos', 'Micro Wiggle'],
    agentSpec: 'Vox Paper Cutout 12fps: white cutout border, stepped 12fps On-Twos cadence, ±2.8deg Micro Wiggle',
    mcpParams: { fps: 12, borderPx: 6, paperTone: '#f5efe0' },
    visualKind: 'insert-multi',
    variant: '1-cutout',
    studioCombo: insC(2),
  },
  {
    id: 'mp-30',
    kind: 'scene',
    category: 'insert',
    aspect: 'both',
    badge: 'Before / After',
    name: 'Interactive Wipe Slider',
    nameTh: 'สไลเดอร์ปาดเทียบก่อน-หลัง',
    desc: 'Vertical divider sweeps smoothly across a Before/After clip-path comparison.',
    editUseCase: 'Color grading, AI upscaling, photography & UI redesign comparisons',
    proof: {
      usedBy: ['Color-Grading Tutorials', 'UI Redesign Breakdowns', 'Tech Reviews'],
      whyItWorks: 'Lets viewers verify exact pixel improvements in one glance with zero ambiguity.',
      format: 'Design, Photo & AI Comparisons',
    },
    footageSafe: 'high',
    modifierIds: ['am-tr-wipe', 'am-smooth'],
    anatomy: ['Linear Clip Wipe', 'Divider Handle', 'Expo Out'],
    agentSpec: '2-Image Wipe Slider: animated vertical divider sweeping clip-path between Before and After frames',
    mcpParams: { minPct: 18, maxPct: 82, cycleSec: 2.8 },
    visualKind: 'insert-multi',
    variant: '2-wipe',
    studioCombo: insC(6),
  },
  {
    id: 'mp-35',
    kind: 'scene',
    category: 'insert',
    aspect: 'both',
    badge: 'Apple Keynote',
    name: 'Apple Bento 2×2 Grid',
    nameTh: 'กริดสรุปฟีเจอร์ Bento 2×2',
    desc: 'Four rounded summary tiles pop in sequentially at crisp 90ms intervals.',
    editUseCase: 'Summarizing 4 product specs, key metrics, or takeaways in a single beat',
    proof: {
      usedBy: ['Apple Keynote', 'MKBHD Spec Recaps', 'SaaS Feature Reels'],
      whyItWorks: 'Packages dense information into an immediately scannable visual rhythm without walls of text.',
      format: 'Tech Reviews & Product Recaps',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-scale-up', 'am-spring'],
    anatomy: ['2×2 Bento', 'Scale Pop', '90ms Stagger'],
    agentSpec: '4-Image Apple Bento 2x2 Grid: staggered 90ms Scale Pop with Bouncy Spring across 4 rounded tiles',
    mcpParams: { tiles: 4, staggerMs: 90, radiusPx: 14 },
    visualKind: 'insert-multi',
    variant: '4-bento',
    studioCombo: insC(12),
  },

  // =========================================================================
  // 4. SCENE TRANSITIONS (2 TIMELESS EDITORIAL CUTS)
  // =========================================================================
  {
    id: 'mp-37',
    kind: 'scene',
    category: 'transition',
    aspect: 'both',
    badge: 'Fast Cut',
    name: 'Whip Pan Blur',
    nameTh: 'สวิงกล้องเบลอเปลี่ยนฉาก',
    desc: 'Rapid horizontal pan with directional blur snapping from Scene A to Scene B.',
    editUseCase: 'High-energy topic jumps & location switches synced to a whoosh',
    proof: {
      usedBy: ['Sam Kolder', 'Daniel Schiffer', 'Ali Abdaal'],
      whyItWorks: 'Simulates an in-camera whip pan so rapid scene cuts feel physically motivated rather than jarring.',
      format: 'Travel Films, Vlogs & Fast Explainers',
    },
    footageSafe: 'overlay',
    modifierIds: ['am-slide-left', 'am-blur', 'am-snap'],
    anatomy: ['Slide Side', 'Rack Focus', 'Fast Snap'],
    agentSpec: 'Whip Pan Blur Transition: rapid horizontal pan paired with 10px motion blur on 200ms Fast Snap',
    mcpParams: { direction: 'left', blurPx: 10, durationMs: 220 },
    visualKind: 'transition',
    variant: 'whip',
  },
  {
    id: 'mp-45',
    kind: 'scene',
    category: 'transition',
    aspect: 'both',
    badge: 'Analog Film',
    name: 'Film Burn Light Leak',
    nameTh: 'แสงฟิล์มเบิร์นเชื่อมฉาก',
    desc: 'Warm amber film light leak blooms across the cut to bridge two story moments.',
    editUseCase: 'Documentary mood shifts, travel montages & chapter story bridges',
    proof: {
      usedBy: ['Johnny Harris', 'Peter McKinnon', 'Super-8 / 16mm Travel Films'],
      whyItWorks: 'Organic light bloom adds warmth and emotional continuity between contrasting shots.',
      format: 'Travel, Storytelling & Documentaries',
    },
    footageSafe: 'overlay',
    modifierIds: ['am-fade', 'am-smooth'],
    anatomy: ['Screen Bloom', 'Opacity Fade', 'Expo Out'],
    agentSpec: 'Film Burn Light Leak Transition: warm amber screen-blended bloom bridging Scene A to Scene B',
    mcpParams: { warmthHex: '#f59e0b', blendMode: 'screen' },
    visualKind: 'transition',
    variant: 'burn',
  },

  // =========================================================================
  // 5. DATA, CHARTS & MAPS (4 ICONIC VISUALIZERS)
  // =========================================================================
  {
    id: 'mp-47',
    kind: 'scene',
    category: 'data',
    aspect: 'both',
    badge: 'KPI Proof',
    name: 'Ease-Out Stat Counter',
    nameTh: 'ตัวเลขวิ่งนับสถิติ KPI',
    desc: 'Frame-synced count-up from 0 to target metric with tabular alignment and delta pill.',
    editUseCase: 'Proving revenue, speed benchmarks, subscriber milestones, or conversion wins',
    proof: {
      usedBy: ['SaaS Launch Films', 'Business YouTube', 'Finance Explainers'],
      whyItWorks: 'Rolling tabular digits turn dry numbers into an immediate suspenseful payoff.',
      format: 'Case Studies, Finance & Launches',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-scale-up', 'am-smooth'],
    anatomy: ['0→100K Count', 'Tabular Nums', 'Expo Out'],
    agentSpec: 'Ease-Out Stat Counter: real ease-out count-up 0 to 100K with tabular-nums and scale-up entrance',
    mcpParams: { startValue: 0, endValue: 100000, suffix: '+' },
    visualKind: 'data',
    variant: 'counter',
  },
  {
    id: 'mp-48',
    kind: 'scene',
    category: 'data',
    aspect: 'both',
    badge: 'Benchmark',
    name: 'Staggered Bar Race',
    nameTh: 'กราฟแท่งเปรียบเทียบไล่จังหวะ',
    desc: 'Four baseline-anchored bars scale up sequentially with a highlighted winner.',
    editUseCase: 'Comparing benchmarks, model scores, or revenue quarters in 2 seconds',
    proof: {
      usedBy: ['Vox Data Journalism', 'MKBHD Benchmarks', 'Kurzgesagt'],
      whyItWorks: 'Staggered growth lets viewers anticipate the tallest winner bar without reading an axis table.',
      format: 'Tech Benchmarks & Data Explainers',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-scale-axis', 'am-spring'],
    anatomy: ['4 Bars', 'Axis Expand', 'Bouncy Spring'],
    agentSpec: 'Staggered Bar Race: 4 baseline-anchored bars scaling upward with 100ms stagger and winner accent',
    mcpParams: { bars: 4, staggerMs: 100, winnerIndex: 3 },
    visualKind: 'data',
    variant: 'bar',
  },
  {
    id: 'mp-49',
    kind: 'scene',
    category: 'data',
    aspect: '16:9',
    badge: 'Finance',
    name: 'Animated Line Draw',
    nameTh: 'เส้นกราฟวาดแนวโน้ม',
    desc: 'SVG trend curve draws cleanly left-to-right to a glowing peak marker.',
    editUseCase: 'Finance breakdowns, growth trajectories & retention curve analysis',
    proof: {
      usedBy: ['Wall Street Journal Explainers', 'Polymatter', 'Finance YouTube'],
      whyItWorks: 'Progressive stroke reveal matches voiceover storytelling chronologically from cause to spike.',
      format: '16:9 Finance & Strategy Explainers',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-tr-wipe', 'am-smooth'],
    anatomy: ['SVG PathLength', 'Trend Curve', 'Expo Out'],
    agentSpec: 'Animated Line Draw Chart: SVG pathLength 0->1 stroke draw with Expo Ease-Out to peak node',
    mcpParams: { strokeWidth: 3.5, showPeakDot: true },
    visualKind: 'data',
    variant: 'line',
  },
  {
    id: 'mp-53',
    kind: 'scene',
    category: 'data',
    aspect: '16:9',
    badge: 'Johnny Harris',
    name: 'Map Pin & Route Draw',
    nameTh: 'เส้นทางแผนที่ปักหมุดสไตล์ Johnny Harris',
    desc: 'Dashed SVG travel arc animates cleanly between origin and destination pins.',
    editUseCase: 'Travel stories, geopolitics explainers & supply-chain breakdowns',
    proof: {
      usedBy: ['Johnny Harris', 'Vox Borders', 'Travel Documentaries'],
      whyItWorks: 'Instantly orients viewers geographically and makes long-distance narratives feel cinematic.',
      format: '16:9 Geopolitics & Travel Films',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-fade', 'am-smooth'],
    anatomy: ['Dashed Arc', 'Origin → Dest', 'Expo Out'],
    agentSpec: 'Map Pin & Route Draw: animated dashed SVG quadratic arc connecting two labeled map pins',
    mcpParams: { origin: 'BKK', destination: 'TYO', dashed: true },
    visualKind: 'data',
    variant: 'map',
  },

  // =========================================================================
  // 6. CALLOUTS & EDITORIAL PROOF (4 SIGNATURE TECHNIQUES)
  // =========================================================================
  {
    id: 'mp-57',
    kind: 'scene',
    category: 'callout',
    aspect: 'both',
    badge: 'Vox Proof',
    name: 'Newspaper Marker Highlight',
    nameTh: 'ข่าวหนังสือพิมพ์ซูมคืบพร้อมไฮไลต์',
    desc: 'Slow Ken Burns push-in on newsprint with a yellow marker sweeping the key quote.',
    editUseCase: 'Citing headlines, research papers & press articles mid-story',
    proof: {
      usedBy: ['Vox Explainers', 'Iman Gadzhi', 'MagnatesMedia'],
      whyItWorks: 'Establishes journalistic credibility instantly while guiding the viewer’s eye to one exact line.',
      format: 'Documentaries, Business & Essays',
    },
    footageSafe: 'high',
    modifierIds: ['am-scale-axis', 'am-smooth', 'am-slow-zoom'],
    anatomy: ['Marker ScaleX', 'Ken Burns Push', 'Newsprint'],
    agentSpec: 'Newspaper Marker Highlight: Ken Burns slow push-in on newsprint + yellow ScaleX highlighter sweep',
    mcpParams: { highlightHex: '#fde047', zoomScale: 1.09 },
    visualKind: 'callout',
    variant: 'newspaper',
  },
  {
    id: 'mp-58',
    kind: 'scene',
    category: 'callout',
    aspect: 'both',
    badge: 'Annotation',
    name: 'Hand-Drawn Circle Callout',
    nameTh: 'วงกลมปากกาเมจิกชี้จุดสำคัญ',
    desc: 'Organic marker-pen oval draws around the target number or UI detail at 12fps.',
    editUseCase: 'Directing viewers straight to one detail inside a crowded screenshot',
    proof: {
      usedBy: ['Vox', 'Ali Abdaal', 'Tutorial Screen Breakdowns'],
      whyItWorks: 'Human pen loops cut through dense screens faster than sterile arrows or red boxes.',
      format: 'Tutorials, Breakdowns & Explainers',
    },
    footageSafe: 'high',
    modifierIds: ['am-fade', 'am-tm-12fps'],
    anatomy: ['SVG Oval Stroke', '12fps On-Twos', 'Marker Pen'],
    agentSpec: 'Hand-Drawn Circle Callout: organic SVG oval stroke drawing around target element with 12fps texture',
    mcpParams: { strokeHex: '#fde047', fps: 12 },
    visualKind: 'callout',
    variant: 'circle',
  },
  {
    id: 'mp-61',
    kind: 'scene',
    category: 'callout',
    aspect: 'both',
    badge: 'Investigative',
    name: 'Redacted Bar Reveal',
    nameTh: 'แถบเซ็นเซอร์ปาดเปิดความลับ',
    desc: 'Solid black censor bar wipes cleanly away to uncover the classified keyword underneath.',
    editUseCase: 'Plot twists, surprise figures & investigative story reveals',
    proof: {
      usedBy: ['Lemmino', 'ColdFusion', 'Investigative Documentaries'],
      whyItWorks: 'Builds 1-second micro-curiosity before snapping the hidden fact into view.',
      format: 'Mystery, Tech History & Reels Hooks',
    },
    footageSafe: 'high',
    modifierIds: ['am-tr-wipe', 'am-snap'],
    anatomy: ['Censor Wipe', 'Fast Snap', 'Reveal'],
    agentSpec: 'Redacted Bar Reveal: solid black censor bar wiping off left-to-right on 200ms Fast Snap',
    mcpParams: { barHex: '#0b192c', snapMs: 200 },
    visualKind: 'callout',
    variant: 'redacted',
  },
  {
    id: 'mp-63',
    kind: 'scene',
    category: 'callout',
    aspect: '9:16',
    badge: 'Focus Proof',
    name: 'Receipt Proof Popout',
    nameTh: 'หรี่เอกสารแล้วยกบรรทัดสำคัญลอยขึ้น',
    desc: 'Dims surrounding document lines while lifting one key receipt or tweet row forward.',
    editUseCase: 'Highlighting one line of an invoice, contract, or article on vertical Reels',
    proof: {
      usedBy: ['Reels Documentary Hooks', 'Iman Gadzhi', 'Case-Study Creators'],
      whyItWorks: 'Solves tiny-screen readability by dimming noise and magnifying the single proof line.',
      format: '9:16 Proof Hooks & Case Studies',
    },
    footageSafe: 'backdrop-dim',
    modifierIds: ['am-flt-dim', 'am-scale-up', 'am-spring'],
    anatomy: ['Backdrop Dim', 'Row Scale Pop', 'Bouncy Spring'],
    agentSpec: 'Receipt Proof Popout: dimmed & blurred document backdrop with a single key row popping forward',
    mcpParams: { dimOpacity: 0.68, liftScale: 1.12 },
    visualKind: 'callout',
    variant: 'receipt',
  },

  // =========================================================================
  // 7. UI, CAMERA & FRAMING (4 ESSENTIAL WORKHORSES)
  // =========================================================================
  {
    id: 'mp-67',
    kind: 'scene',
    category: 'ui-camera',
    aspect: 'both',
    badge: 'Alert Hook',
    name: 'iOS Notification Drop',
    nameTh: 'ป้ายแจ้งเตือน iOS เด้งจากขอบบน',
    desc: 'Frosted notification banner drops from the top edge with tactile iOS spring weight.',
    editUseCase: 'Opening hooks, incoming DM story twists & Stripe payout milestones',
    proof: {
      usedBy: ['Creator Sales Hooks', 'Storytime Reels', 'DTC Video Ads'],
      whyItWorks: 'Triggers instant muscle-memory recognition from real phone notifications.',
      format: 'Reels Hooks & Storytime Clips',
    },
    footageSafe: 'high',
    modifierIds: ['am-slide-up', 'am-spring'],
    anatomy: ['Top Drop', 'Bouncy Spring', 'Glass Toast'],
    agentSpec: 'iOS Notification Drop: frosted notification toast dropping from top edge with Bouncy Spring physics',
    mcpParams: { appLabel: 'Stripe', glassBlurPx: 14 },
    visualKind: 'ui',
    variant: 'ios',
  },
  {
    id: 'mp-75',
    kind: 'scene',
    category: 'ui-camera',
    aspect: 'both',
    badge: 'Podcast Clip',
    name: 'Voice Note Waveform',
    nameTh: 'คลื่นเสียงวอยซ์โน้ตสำหรับคลิปเสียง',
    desc: 'Animated equalizer bars pulsing rhythmically inside a sleek floating voice-note pill.',
    editUseCase: 'Audio quotes, phone call clips & podcast highlights layered over B-roll',
    proof: {
      usedBy: ['Podcast Clip Channels', 'Investigative Audio Stories', 'Founder Reels'],
      whyItWorks: 'Gives voice-only moments kinetic rhythm so viewers immediately recognize spoken audio.',
      format: 'Podcast Clips & B-Roll Audio Quotes',
    },
    footageSafe: 'high',
    modifierIds: ['am-scale-up', 'am-smooth', 'am-scale-pulse'],
    anatomy: ['Audio Bars', 'Voice Pill', 'Subtle Pulse'],
    agentSpec: 'Voice Note Waveform: 10 rhythmic equalizer bars inside a floating glass voice-note pill',
    mcpParams: { barCount: 10, accentHex: '#8dc9f6' },
    visualKind: 'ui',
    variant: 'waveform',
  },
  {
    id: 'mp-77',
    kind: 'scene',
    category: 'ui-camera',
    aspect: 'both',
    badge: 'Retention #1',
    name: 'Jump-Cut Punch-In (1.22×)',
    nameTh: 'ตัดซูมเข้า 1.22× ทันที',
    desc: 'Instant 0ms scale cut from 1.0x to 1.22x to reset viewer attention on key beats.',
    editUseCase: 'Talking-head YouTube & Reels edits every 5–8 seconds on punchlines',
    proof: {
      usedBy: ['Ali Abdaal', 'MKBHD', 'MrBeast', 'Every Modern Talking-Head Editor'],
      whyItWorks: 'The highest-ROI single-camera trick in YouTube editing: hides cuts and adds instant intimacy.',
      format: 'All Talking-Head Videos',
    },
    footageSafe: 'overlay',
    modifierIds: ['am-scale-up', 'am-tm-cut'],
    anatomy: ['0ms Hard Cut', 'Scale 1→1.22×', 'Camera Reframe'],
    agentSpec: 'Jump-Cut Punch-In Camera: instant 0ms scale reframe from 1.0x to 1.22x on emphasis word',
    mcpParams: { scaleFactor: 1.22, durationMs: 0 },
    visualKind: 'camera',
    variant: 'punch',
  },
  {
    id: 'mp-85',
    kind: 'scene',
    category: 'ui-camera',
    aspect: '16:9',
    badge: 'Lower Third',
    name: 'Minimal Bar Lower Third',
    nameTh: 'แถบชื่อผู้พูดมินิมอล',
    desc: 'Vertical accent bar expands first, then speaker name and role slide cleanly out.',
    editUseCase: 'Introducing speakers cleanly in interviews, podcasts & documentaries',
    proof: {
      usedBy: ['MKBHD Interviews', 'Bloomberg', 'Documentary Broadcast Credits'],
      whyItWorks: 'Clean vertical anchor + masked text reads effortlessly without covering the speaker.',
      format: '16:9 Interviews, Podcasts & Docs',
    },
    footageSafe: 'high',
    modifierIds: ['am-scale-axis', 'am-slide-mask', 'am-tm-stiff'],
    anatomy: ['Accent Bar', 'Masked Rise', 'Critically Damped'],
    agentSpec: 'Minimal Bar Lower Third: vertical accent bar expands first, then speaker name & role emerge from mask',
    mcpParams: { position: 'bottom-left', accentHex: '#8dc9f6' },
    visualKind: 'framing',
    variant: 'lowerthird',
  },
];

/** Unified Library: Ready Scenes + Composable Modifiers in ONE single source of truth */
export const MOTION_LIBRARY: readonly MotionEntry[] = [
  ...MOTION_SCENES,
  ...MOTION_MODIFIERS,
];

export const MOTION_MAP: ReadonlyMap<string, MotionEntry> = new Map(
  MOTION_LIBRARY.map((entry) => [entry.id, entry])
);

export const MODIFIER_MAP: ReadonlyMap<string, MotionModifier> = new Map(
  MOTION_MODIFIERS.map((mod) => [mod.id, mod])
);

export const SCENE_MAP: ReadonlyMap<string, MotionScene> = new Map(
  MOTION_SCENES.map((scene) => [scene.id, scene])
);

export function isValidMotionId(id: string): boolean {
  return MOTION_MAP.has(id);
}

export function isValidModifierId(id: string): id is ModifierId {
  return MODIFIER_MAP.has(id);
}

export function getMotionById(id: string): MotionEntry | undefined {
  return MOTION_MAP.get(id);
}

export function getModifierById(id: string): MotionModifier | undefined {
  return MODIFIER_MAP.get(id);
}

export function getSceneById(id: string): MotionScene | undefined {
  return SCENE_MAP.get(id);
}

export function getSceneModifiers(scene: MotionScene): MotionModifier[] {
  return scene.modifierIds
    .map((id) => MODIFIER_MAP.get(id))
    .filter((m): m is MotionModifier => Boolean(m));
}

export function getScenesUsingModifier(modifierId: string): MotionScene[] {
  return MOTION_SCENES.filter((scene) => (scene.modifierIds as readonly string[]).includes(modifierId));
}

const sceneCatCount = (cat: SceneCategory) =>
  MOTION_SCENES.filter((s) => s.category === cat).length;

export const SCENE_CATEGORY_META: readonly { id: 'all' | SceneCategory; label: string }[] = [
  { id: 'all', label: `All Scenes (${MOTION_SCENES.length})` },
  { id: 'subtitle', label: `Subtitles (${sceneCatCount('subtitle')})` },
  { id: 'title', label: `Titles & Hooks (${sceneCatCount('title')})` },
  { id: 'insert', label: `Media Inserts (${sceneCatCount('insert')})` },
  { id: 'transition', label: `Transitions (${sceneCatCount('transition')})` },
  { id: 'data', label: `Data & Maps (${sceneCatCount('data')})` },
  { id: 'callout', label: `Callouts & Proof (${sceneCatCount('callout')})` },
  { id: 'ui-camera', label: `UI & Camera (${sceneCatCount('ui-camera')})` },
];

export const MODIFIER_STAGE_META: readonly {
  stage: ModifierStage;
  code: string;
  title: string;
  subtitle: string;
  emptyHint: string;
  selectionMode: 'multi' | 'single';
}[] = [
  {
    stage: 1,
    code: '01 · IN',
    title: 'Enter & Optical',
    subtitle: 'Transform, clip mask & lens filter',
    emptyHint: 'Pick 1–3 entrance modifiers below',
    selectionMode: 'multi',
  },
  {
    stage: 2,
    code: '02 · FEEL',
    title: 'Timing & Cadence',
    subtitle: 'Single physics curve or FPS step',
    emptyHint: 'Default Expo Ease-Out (620ms)',
    selectionMode: 'single',
  },
  {
    stage: 3,
    code: '03 · LOOP',
    title: 'Ambient Hold',
    subtitle: 'Continuous subtle life after settle',
    emptyHint: 'Optional ambient hold loop',
    selectionMode: 'multi',
  },
];
