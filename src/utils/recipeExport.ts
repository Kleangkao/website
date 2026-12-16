import type { AtomicMotionItem } from '../data/atomicMotions';

export type ExportFormat = 'prompt' | 'skill' | 'code';

export interface RecipeExportInput {
  title: string;
  subject: 'subtitle' | 'insert';
  aspect?: string;
  items: readonly AtomicMotionItem[];
  sfx: string;
  extraNotes?: string;
}

export function classifyAtomicStage(item: AtomicMotionItem): 1 | 2 | 3 {
  if (item.group === 'timing') return 2;
  if (item.group === 'loop' || item.group === 'camera') return 3;
  return 1;
}

export function buildMotionConfigSnippet(items: readonly AtomicMotionItem[]): {
  initial: Record<string, string | number>;
  animate: Record<string, string | number>;
  transition: Record<string, string | number | number[]>;
  loop: Record<string, number[]>;
} {
  const has = (id: string) => items.some((m) => m.id === id);

  const initial: Record<string, string | number> = {
    opacity: has('am-fade') ? 0 : 1,
    y: has('am-slide-up') || has('am-slide-mask') ? 50 : 0,
    x: has('am-tr-whip') || has('am-pos-diag') ? -72 : 0,
    scale: has('am-scale-up') ? 0.45 : has('am-scale-down') ? 1.55 : has('am-cam-crash') ? 0.72 : 1,
    rotate: has('am-rotate') ? -16 : 0,
  };
  if (has('am-blur') || has('am-tr-whip') || has('am-flt-mblur')) {
    initial.filter = 'blur(9px)';
  }

  const animate: Record<string, string | number> = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: has('am-cam-punch') ? 1.15 : has('am-cam-crash') ? 1.2 : 1,
    rotate: 0,
  };
  if (initial.filter) {
    animate.filter = 'blur(0px)';
  }

  const transition: Record<string, string | number | number[]> = has('am-spring')
    ? { type: 'spring', stiffness: 300, damping: 14 }
    : has('am-snap') || has('am-cam-crash')
      ? { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
      : has('am-smooth')
        ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
        : { duration: 0.5, ease: 'easeOut' };

  const loop: Record<string, number[]> = {};
  if (has('am-float')) loop.y = [0, -8, 0];
  if (has('am-slow-zoom') || has('am-cam-dolly')) loop.scale = [1, 1.09, 1];
  if (has('am-tilt')) loop.rotate = [-3, 3, -3];
  if (has('am-cam-shake') || has('am-lp-shake')) {
    loop.x = [-2, 2, -1, 2, 0];
    loop.y = [1, -2, 2, -1, 0];
  }

  return { initial, animate, transition, loop };
}

export function buildRecipeExport(input: RecipeExportInput): Record<ExportFormat, string> {
  const { title, subject, aspect = '16:9 / 9:16', items, sfx, extraNotes } = input;
  const stage1 = items.filter((m) => classifyAtomicStage(m) === 1);
  const stage2 = items.filter((m) => classifyAtomicStage(m) === 2);
  const stage3 = items.filter((m) => classifyAtomicStage(m) === 3);

  const s1Text = stage1.length > 0 ? stage1.map((m) => m.nameEn).join(' + ') : 'Instant Appear';
  const s2Text = stage2.length > 0 ? stage2.map((m) => m.nameEn).join(' + ') : 'Ease-Out (500ms)';
  const s3Text = stage3.length > 0 ? stage3.map((m) => m.nameEn).join(' + ') : 'Static Hold';
  const sfxLine = sfx !== 'none' ? `${sfx} SFX on impact` : 'No SFX';

  const prompt = [
    `Create a 60fps ${subject === 'subtitle' ? 'kinetic subtitle' : 'floating media insert'} animation named "${title}" (${aspect}).`,
    `1. Entrance: ${s1Text} (${stage1.map((m) => m.anatomy).join('; ') || 'opacity: 1'}).`,
    `2. Timing: ${s2Text}.`,
    `3. Ambient / Camera: ${s3Text}.`,
    `4. Audio: ${sfxLine}.`,
    extraNotes ? `Notes: ${extraNotes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'kleangkao-motion';

  const skill = [
    '---',
    `name: ${slug}`,
    `description: 60fps ${subject} motion recipe (${s1Text} -> ${s2Text})`,
    '---',
    '',
    `# ${title}`,
    '',
    '## Pipeline (1 -> 2 -> 3)',
    `- **1. Entrance & Mask**: ${stage1.map((m) => `\`${m.id}\` (${m.agentTerm})`).join(', ') || 'None'}`,
    `- **2. Timing & Curve**: ${stage2.map((m) => `\`${m.id}\` (${m.agentTerm})`).join(', ') || 'Default Ease-Out 500ms'}`,
    `- **3. Ambient Loop / Camera**: ${stage3.map((m) => `\`${m.id}\` (${m.agentTerm})`).join(', ') || 'None'}`,
    `- **Audio Cue**: ${sfxLine}`,
    '',
    '## Constraints',
    '- Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`, `filter`).',
    '- Target 60fps with zero layout shift.',
  ].join('\n');

  const snippet = buildMotionConfigSnippet(items);
  const hasLoop = Object.keys(snippet.loop).length > 0;
  const code = [
    `// ${title} — Framer Motion / Remotion 60fps Recipe`,
    `<motion.div`,
    `  initial={${JSON.stringify(snippet.initial)}}`,
    `  animate={${JSON.stringify(snippet.animate)}}`,
    `  transition={${JSON.stringify(snippet.transition)}}`,
    `>`,
    hasLoop
      ? `  <motion.div\n    animate={${JSON.stringify(snippet.loop)}}\n    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}\n  >\n    {children}\n  </motion.div>`
      : `  {children}`,
    `</motion.div>`,
  ].join('\n');

  return { prompt, skill, code };
}
