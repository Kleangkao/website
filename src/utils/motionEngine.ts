import type { Transition } from 'framer-motion';
import {
  MOTION_MODIFIERS,
  MODIFIER_MAP,
  type ModifierId,
  type MotionModifier,
} from '../data/motionLibrary';

export interface CompiledStageFlags {
  overflowClip: boolean;
  backdropDim: boolean;
  specularShimmer: boolean;
  perspective3d: boolean;
  stepped12fps: boolean;
  originLeft: boolean;
}

export interface SerializableTransition {
  type: 'bezier' | 'spring' | 'stepped' | 'cut';
  duration?: number;
  ease?: [number, number, number, number];
  stiffness?: number;
  damping?: number;
  mass?: number;
  steps?: number;
  fps?: number;
}

export interface CompiledMotionMix {
  ids: ModifierId[];
  items: MotionModifier[];
  stage1: MotionModifier[];
  stage2: MotionModifier | null;
  stage3: MotionModifier[];
  initial: Record<string, string | number>;
  animate: Record<string, string | number>;
  transition: Transition;
  serializableTransition: SerializableTransition;
  loop: Record<string, number[]>;
  loopTransition: Transition;
  hasLoop: boolean;
  stageFlags: CompiledStageFlags;
  summaryLabel: string;
}

/**
 * Conflict-aware toggle for the Studio Mixing Pot:
 * - Clicking an active modifier removes it.
 * - Stage 02 (timing) is strictly single-select (replaces previous curve).
 * - Conflicting CSS slots (e.g. Scale Pop vs Scale Slam) swap cleanly.
 */
export function toggleModifierInMix(currentIds: readonly string[], toggleId: string): ModifierId[] {
  const validCurrent = currentIds.filter((id): id is ModifierId => MODIFIER_MAP.has(id));
  if (validCurrent.includes(toggleId as ModifierId)) {
    return validCurrent.filter((id) => id !== toggleId);
  }

  const target = MODIFIER_MAP.get(toggleId);
  if (!target) return validCurrent;

  const filtered = validCurrent.filter((existingId) => {
    const existing = MODIFIER_MAP.get(existingId);
    if (!existing) return false;
    if (target.stage === 2 && existing.stage === 2) return false;
    if (target.conflictSlot && existing.conflictSlot === target.conflictSlot) return false;
    return true;
  });

  return [...filtered, target.id as ModifierId];
}

/**
 * Deterministic Single-Source-of-Truth compiler.
 * Every modifier in `MOTION_MODIFIERS` compiles into live Framer Motion runtime props
 * plus JSON-serializable MCP v2 specs with zero ignored entries.
 */
export function compileMotionMix(modifierIds: readonly string[]): CompiledMotionMix {
  const seen = new Set<string>();
  const items: MotionModifier[] = [];

  for (const id of modifierIds) {
    if (seen.has(id)) continue;
    const found = MODIFIER_MAP.get(id);
    if (found) {
      seen.add(id);
      items.push(found);
    }
  }

  const stage1 = items.filter((m) => m.stage === 1);
  const stage2List = items.filter((m) => m.stage === 2);
  const stage2 = stage2List[stage2List.length - 1] ?? null;
  const stage3 = items.filter((m) => m.stage === 3);

  const stageFlags: CompiledStageFlags = {
    overflowClip: false,
    backdropDim: false,
    specularShimmer: false,
    perspective3d: false,
    stepped12fps: false,
    originLeft: false,
  };

  const initial: Record<string, string | number> = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
  };
  const animate: Record<string, string | number> = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
  };

  const initialFilters: string[] = [];
  const animateFilters: string[] = [];

  for (const item of items) {
    if (item.runtime.stageFlag) {
      stageFlags[item.runtime.stageFlag] = true;
    }

    if (item.runtime.initial) {
      for (const [key, val] of Object.entries(item.runtime.initial)) {
        if (key === 'filter' && typeof val === 'string') {
          initialFilters.push(val);
        } else {
          initial[key] = val;
        }
      }
    }

    if (item.runtime.animate) {
      for (const [key, val] of Object.entries(item.runtime.animate)) {
        if (key === 'filter' && typeof val === 'string') {
          animateFilters.push(val);
        } else {
          animate[key] = val;
        }
      }
    }
  }

  if (initialFilters.length > 0) {
    initial.filter = initialFilters.join(' ');
    animate.filter = animateFilters.join(' ') || 'none';
  }

  const tSpec = stage2?.runtime.transition ?? {
    kind: 'bezier' as const,
    duration: 0.62,
    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  };

  let transition: Transition;
  let serializableTransition: SerializableTransition;

  if (tSpec.kind === 'spring') {
    transition = {
      type: 'spring',
      stiffness: tSpec.stiffness,
      damping: tSpec.damping,
      mass: tSpec.mass ?? 1,
    };
    serializableTransition = {
      type: 'spring',
      stiffness: tSpec.stiffness,
      damping: tSpec.damping,
      mass: tSpec.mass ?? 1,
    };
  } else if (tSpec.kind === 'stepped') {
    const steps = tSpec.steps;
    transition = {
      duration: tSpec.duration,
      ease: (t: number) => Math.floor(t * steps) / steps,
    };
    serializableTransition = {
      type: 'stepped',
      duration: tSpec.duration,
      steps: tSpec.steps,
      fps: tSpec.fps,
    };
  } else if (tSpec.kind === 'cut') {
    transition = { duration: 0.001 };
    serializableTransition = { type: 'cut', duration: 0 };
  } else {
    transition = { duration: tSpec.duration, ease: tSpec.ease };
    serializableTransition = {
      type: 'bezier',
      duration: tSpec.duration,
      ease: tSpec.ease,
    };
  }

  const loop: Record<string, number[]> = {};
  let loopDuration = 3.0;

  for (const item of stage3) {
    if (item.runtime.loop) {
      for (const [prop, values] of Object.entries(item.runtime.loop)) {
        loop[prop] = [...values];
      }
    }
    if (item.runtime.loopDuration) {
      loopDuration = item.runtime.loopDuration;
    }
  }

  const hasLoop = Object.keys(loop).length > 0;
  const loopTransition: Transition = stageFlags.stepped12fps
    ? {
        duration: loopDuration,
        repeat: Infinity,
        ease: (t: number) => Math.floor(t * 8) / 8,
      }
    : {
        duration: loopDuration,
        repeat: Infinity,
        ease: 'easeInOut',
      };

  const labelParts = [
    stage1.map((m) => m.name).join(' + ') || 'Direct',
    stage2 ? stage2.name : 'Expo Ease-Out',
    stage3.length > 0 ? stage3.map((m) => m.name).join(' + ') : null,
  ].filter(Boolean);

  return {
    ids: items.map((m) => m.id as ModifierId),
    items,
    stage1,
    stage2,
    stage3,
    initial,
    animate,
    transition,
    serializableTransition,
    loop,
    loopTransition,
    hasLoop,
    stageFlags,
    summaryLabel: labelParts.join(' · '),
  };
}

/**
 * Quality Gate Verifier — confirms every Modifier has real executable runtime effect.
 */
export function verifyAllModifiersExecutable(): {
  total: number;
  executable: number;
  failures: string[];
} {
  const failures: string[] = [];
  for (const item of MOTION_MODIFIERS as readonly MotionModifier[]) {
    const compiled = compileMotionMix([item.id]);
    const hasInitialDiff =
      Object.entries(compiled.initial).some(([k, v]) => compiled.animate[k] !== v) ||
      Boolean(item.runtime.initial && Object.keys(item.runtime.initial).length > 0);
    const hasTransition = item.stage === 2 && Boolean(item.runtime.transition);
    const hasLoop = compiled.hasLoop;
    const hasFlag = Object.values(compiled.stageFlags).some(Boolean);

    if (!hasInitialDiff && !hasTransition && !hasLoop && !hasFlag) {
      failures.push(item.id);
    }
  }
  return {
    total: MOTION_MODIFIERS.length,
    executable: MOTION_MODIFIERS.length - failures.length,
    failures,
  };
}
