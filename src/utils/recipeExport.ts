import {
  MOTION_LIBRARY,
  MOTION_MODIFIERS,
  MOTION_SCENES,
  type MotionEntry,
  type MotionModifier,
  type MotionProof,
  type SceneCategory,
} from '../data/motionLibrary';
import { compileMotionMix } from './motionEngine';

export type ExportFormat = 'prompt' | 'skill' | 'code' | 'mcp';

export type StudioSubject = 'subtitle' | 'title' | 'insert' | 'data' | 'transition' | 'camera';

export function mapSceneCategoryToSubject(category: SceneCategory): StudioSubject {
  switch (category) {
    case 'subtitle':
      return 'subtitle';
    case 'title':
      return 'title';
    case 'insert':
    case 'callout':
      return 'insert';
    case 'data':
      return 'data';
    case 'transition':
      return 'transition';
    case 'ui-camera':
      return 'camera';
  }
}

export interface RecipeExportInput {
  id?: string;
  kind?: 'scene' | 'modifier' | 'custom-mix';
  title: string;
  subject: StudioSubject;
  aspect?: string;
  items: readonly MotionModifier[];
  sfx: string;
  editUseCase?: string;
  footageSafe?: string;
  proof?: MotionProof;
  extraNotes?: string;
  mcpParams?: Readonly<Record<string, string | number | boolean>>;
  look?: Readonly<Record<string, string | number | boolean>>;
}

export function buildRecipeExport(input: RecipeExportInput): Record<ExportFormat, string> {
  const {
    id,
    kind = 'custom-mix',
    title,
    subject,
    aspect = '16:9 · 9:16',
    items,
    sfx,
    editUseCase,
    footageSafe = 'high',
    proof,
    extraNotes,
    mcpParams,
    look,
  } = input;

  const compiled = compileMotionMix(items.map((m) => m.id));
  const { stage1, stage2, stage3 } = compiled;

  const s1Text = stage1.length > 0 ? stage1.map((m) => m.name).join(' + ') : 'Direct Appear';
  const s2Text = stage2 ? stage2.name : 'Expo Ease-Out (620ms)';
  const s3Text = stage3.length > 0 ? stage3.map((m) => m.name).join(' + ') : 'Static Hold';
  const sfxLine = sfx !== 'none' ? `${sfx} SFX on impact` : 'No SFX';

  const slug =
    id ??
    (title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') ||
      'kleangkao-motion');

  const lookLine =
    look && Object.keys(look).length > 0
      ? `Style & Frame: ${Object.entries(look)
          .map(([k, v]) => `${k}=${String(v)}`)
          .join(', ')}.`
      : '';

  const prompt = [
    `Create a 60fps ${subject} motion named "${title}" (${aspect}).`,
    lookLine,
    `1. Enter & Optical: ${s1Text} (${stage1.map((m) => m.anatomy).join('; ') || 'direct'}).`,
    `2. Timing & Cadence: ${s2Text} (${stage2?.anatomy ?? 'Expo Out · 620ms'}).`,
    `3. Ambient Loop: ${s3Text}.`,
    `4. Audio Cue: ${sfxLine}.`,
    extraNotes ? `Notes: ${extraNotes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const skill = [
    '---',
    `name: ${slug}`,
    `schema: kleangkao.motion.v2`,
    `kind: ${kind}`,
    `description: 60fps ${subject} motion (${s1Text} -> ${s2Text})`,
    '---',
    '',
    `# ${title}`,
    '',
    '## Pipeline (01 IN -> 02 FEEL -> 03 LOOP)',
    `- **01 Enter & Optical**: ${stage1.map((m) => `\`${m.id}\` (${m.agentSpec})`).join(', ') || 'None'}`,
    `- **02 Timing & Cadence**: ${stage2 ? `\`${stage2.id}\` (${stage2.agentSpec})` : '`am-smooth` (Expo Ease-Out 620ms)'}`,
    `- **03 Ambient Hold**: ${stage3.map((m) => `\`${m.id}\` (${m.agentSpec})`).join(', ') || 'None'}`,
    `- **Audio Cue**: ${sfxLine}`,
    editUseCase ? `- **Timeline Use Case**: ${editUseCase}` : '',
    proof ? `- **Real-World Proof**: ${proof.usedBy.join(', ')} (${proof.format})` : '',
    '',
    '## Quality Guarantees',
    '- GPU-composited properties only (`transform`, `opacity`, `clip-path`, `filter`).',
    '- Unified kleangkao.motion.v2 spec — deterministic & seek-safe for Remotion, HyperFrames, and Framer Motion.',
  ]
    .filter(Boolean)
    .join('\n');

  const transitionCode =
    compiled.serializableTransition.type === 'stepped'
      ? `{ duration: ${compiled.serializableTransition.duration}, ease: (t) => Math.floor(t * ${compiled.serializableTransition.steps}) / ${compiled.serializableTransition.steps} }`
      : JSON.stringify(
          compiled.serializableTransition.type === 'spring'
            ? {
                type: 'spring',
                stiffness: compiled.serializableTransition.stiffness,
                damping: compiled.serializableTransition.damping,
                mass: compiled.serializableTransition.mass,
              }
            : compiled.serializableTransition.type === 'cut'
              ? { duration: 0.001 }
              : {
                  duration: compiled.serializableTransition.duration,
                  ease: compiled.serializableTransition.ease,
                }
        );

  const innerBlock = compiled.hasLoop
    ? `  <motion.div\n    animate={${JSON.stringify(compiled.loop)}}\n    transition={{ duration: ${compiled.stage3[0]?.runtime.loopDuration ?? 3}, repeat: Infinity, ease: ${compiled.stageFlags.stepped12fps ? '(t) => Math.floor(t * 8) / 8' : "'easeInOut'"} }}\n  >\n    {children}\n  </motion.div>`
    : `  {children}`;

  const wrapperStart = compiled.stageFlags.overflowClip
    ? `<div className="overflow-hidden">\n`
    : compiled.stageFlags.perspective3d
      ? `<div style={{ perspective: 900 }}>\n`
      : '';
  const wrapperEnd =
    compiled.stageFlags.overflowClip || compiled.stageFlags.perspective3d ? `\n</div>` : '';

  const code = [
    `// ${title} — kleangkao.motion.v2 (Unified Executable Spec)`,
    `${wrapperStart}<motion.div`,
    `  initial={${JSON.stringify(compiled.initial)}}`,
    `  animate={${JSON.stringify(compiled.animate)}}`,
    `  transition={${transitionCode}}`,
    compiled.stageFlags.originLeft ? `  style={{ transformOrigin: 'left center' }}` : '',
    `>`,
    innerBlock,
    `</motion.div>${wrapperEnd}`,
  ]
    .filter(Boolean)
    .join('\n');

  const mcpPayload = {
    schema: 'kleangkao.motion.v2',
    kind,
    id: slug,
    name: title,
    subject,
    aspect,
    editUseCase: editUseCase ?? 'Custom composed motion stack',
    ...(proof ? { proof } : {}),
    pipeline: {
      enter: stage1.map((m) => m.id),
      timing: stage2?.id ?? 'am-smooth',
      loop: stage3.map((m) => m.id),
    },
    runtime: {
      initial: compiled.initial,
      animate: compiled.animate,
      transition: compiled.serializableTransition,
      loop: compiled.hasLoop ? compiled.loop : null,
      stageFlags: compiled.stageFlags,
    },
    audio: { sfx },
    ...(look && Object.keys(look).length > 0 ? { look } : {}),
    ...(mcpParams ? { params: mcpParams } : {}),
    qualityGate: {
      executable: true,
      gpuCompositedOnly: true,
      footageSafe,
      verifiedProof: Boolean(proof),
    },
  };

  return {
    prompt,
    skill,
    code,
    mcp: JSON.stringify(mcpPayload, null, 2),
  };
}

/**
 * Unified Agentic MCP Registry Manifest (`kleangkao.library.v2`).
 * One single tool surface (`search_motions`, `get_motion`, `compose_motion`) across both Scenes & Modifiers.
 */
export function buildMcpRegistryManifest() {
  return {
    schema: 'kleangkao.library.v2',
    site: 'https://kleangkao.ink',
    feedUrl: 'https://kleangkao.ink/mcp.json',
    hostedMcp: {
      status: 'coming_soon' as const,
      plannedUrl: 'https://kleangkao.ink/mcp',
      tools: ['search_motions', 'get_motion', 'compose_motion'] as const,
    },
    counts: {
      total: MOTION_LIBRARY.length,
      scenes: MOTION_SCENES.length,
      modifiers: MOTION_MODIFIERS.length,
    },
    motions: MOTION_LIBRARY.map((entry: MotionEntry) =>
      entry.kind === 'modifier'
        ? {
            id: entry.id,
            kind: 'modifier' as const,
            stage: entry.stage,
            group: entry.group,
            name: entry.name,
            editUseCase: entry.editUseCase,
            proof: entry.proof,
            anatomy: entry.anatomy,
            conflictSlot: entry.conflictSlot ?? null,
            runtime: entry.runtime,
          }
        : {
            id: entry.id,
            kind: 'scene' as const,
            category: entry.category,
            aspect: entry.aspect,
            name: entry.name,
            editUseCase: entry.editUseCase,
            proof: entry.proof,
            footageSafe: entry.footageSafe,
            modifierIds: entry.modifierIds,
            params: entry.mcpParams,
          }
    ),
  };
}
