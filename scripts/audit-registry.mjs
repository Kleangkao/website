/**
 * Automated 5-Gate Anti-Slop Quality Audit for kleangkao.ink Unified Motion Library.
 * Run with: npm run audit
 */
import { registerHooks } from 'node:module';
import { existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

// Allow Node 24 native TS execution to resolve Vite-style extensionless relative imports
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('./') || specifier.startsWith('../')) && !path.extname(specifier)) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const tsCandidate = path.resolve(parentDir, `${specifier}.ts`);
      if (existsSync(tsCandidate)) {
        return nextResolve(pathToFileURL(tsCandidate).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const {
  MOTION_LIBRARY,
  MOTION_SCENES,
  MOTION_MODIFIERS,
  MODIFIER_MAP,
  getScenesUsingModifier,
} = await import('../src/data/motionLibrary.ts');
const { compileMotionMix, verifyAllModifiersExecutable } = await import('../src/utils/motionEngine.ts');
const { buildRecipeExport, buildMcpRegistryManifest } = await import('../src/utils/recipeExport.ts');

const errors = [];

// GATE 1: Unified Identity — Zero Duplicate IDs & Zero Name Collisions
const seenIds = new Set();
const seenNames = new Set();
for (const entry of MOTION_LIBRARY) {
  if (seenIds.has(entry.id)) {
    errors.push(`[Gate 1] Duplicate Motion ID: ${entry.id}`);
  }
  seenIds.add(entry.id);

  const normName = entry.name.toLowerCase().trim();
  if (seenNames.has(normName)) {
    errors.push(`[Gate 1] Duplicate Motion Name across Library: "${entry.name}"`);
  }
  seenNames.add(normName);
}

// GATE 2: Real-Edit Test — Every entry declares a concrete timeline scenario
for (const entry of MOTION_LIBRARY) {
  if (!entry.editUseCase || entry.editUseCase.trim().length < 12) {
    errors.push(`[Gate 2] ${entry.id} missing meaningful editUseCase`);
  }
}

// GATE 3: Anti-Slop Proof — Every entry must cite real-world editorial/creator adoption
for (const entry of MOTION_LIBRARY) {
  if (!entry.proof || !Array.isArray(entry.proof.usedBy) || entry.proof.usedBy.length < 2) {
    errors.push(`[Gate 3] ${entry.id} must cite at least 2 real-world editorial/creator references in proof.usedBy`);
  }
  if (!entry.proof?.whyItWorks || entry.proof.whyItWorks.trim().length < 20) {
    errors.push(`[Gate 3] ${entry.id} missing concrete proof.whyItWorks rationale`);
  }
  if (!entry.proof?.format || entry.proof.format.trim().length < 5) {
    errors.push(`[Gate 3] ${entry.id} missing proof.format`);
  }
}

// GATE 4: 100% Executable Modifiers, Zero Orphan Modifiers & Valid Scene Composition
const execCheck = verifyAllModifiersExecutable();
if (execCheck.failures.length > 0) {
  errors.push(`[Gate 4] Non-executable Modifiers: ${execCheck.failures.join(', ')}`);
}

for (const mod of MOTION_MODIFIERS) {
  const usedIn = getScenesUsingModifier(mod.id);
  if (usedIn.length === 0) {
    errors.push(`[Gate 4] Orphan Modifier (not composed in any Ready Scene): ${mod.id}`);
  }
}

for (const scene of MOTION_SCENES) {
  if (!['high', 'backdrop-dim', 'overlay'].includes(scene.footageSafe)) {
    errors.push(`[Gate 4] Scene ${scene.id} invalid footageSafe: ${scene.footageSafe}`);
  }
  if (scene.modifierIds.length === 0) {
    errors.push(`[Gate 4] Scene ${scene.id} has empty modifierIds`);
    continue;
  }
  const stage2Count = scene.modifierIds.filter((id) => MODIFIER_MAP.get(id)?.stage === 2).length;
  if (stage2Count !== 1) {
    errors.push(`[Gate 4] Scene ${scene.id} must bind exactly 1 Stage-2 timing modifier (found ${stage2Count})`);
  }
  for (const mid of scene.modifierIds) {
    if (!MODIFIER_MAP.has(mid)) {
      errors.push(`[Gate 4] Scene ${scene.id} references unknown Modifier ID: ${mid}`);
    }
  }
}

// GATE 5: Unified MCP v2 Contract Serialization
for (const scene of MOTION_SCENES) {
  const compiled = compileMotionMix(scene.modifierIds);
  const exported = buildRecipeExport({
    id: scene.id,
    kind: 'scene',
    title: scene.name,
    subject: scene.category === 'subtitle' ? 'subtitle' : scene.category === 'title' ? 'title' : 'insert',
    aspect: scene.aspect,
    items: compiled.items,
    sfx: scene.studioCombo?.sfx ?? 'pop',
    editUseCase: scene.editUseCase,
    footageSafe: scene.footageSafe,
    proof: scene.proof,
    mcpParams: scene.mcpParams,
  });
  try {
    const parsed = JSON.parse(exported.mcp);
    if (parsed.schema !== 'kleangkao.motion.v2' || !parsed.qualityGate?.verifiedProof) {
      errors.push(`[Gate 5] Scene ${scene.id} MCP v2 contract mismatch`);
    }
  } catch {
    errors.push(`[Gate 5] Scene ${scene.id} failed MCP JSON serialization`);
  }
}

const manifest = buildMcpRegistryManifest();
if (manifest.schema !== 'kleangkao.library.v2' || manifest.counts.total !== MOTION_LIBRARY.length) {
  errors.push(`[Gate 5] Unified MCP manifest schema/count mismatch`);
}

if (errors.length > 0) {
  console.error('❌ Unified Library Quality Audit FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

// Emit live static JSON catalog for GitHub Pages (`https://kleangkao.ink/mcp.json`)
const publicManifestPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../public/mcp.json'
);
writeFileSync(publicManifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(
  `✅ Unified Motion Library Audit PASSED (5/5 Gates)\n` +
    `   • Unified Entries: ${MOTION_LIBRARY.length} (${MOTION_SCENES.length} Ready Scenes + ${MOTION_MODIFIERS.length} Composable Modifiers)\n` +
    `   • Executable Modifiers: ${execCheck.executable}/${execCheck.total} (100%) · Orphan Modifiers: 0\n` +
    `   • Real-World Proof: ${MOTION_LIBRARY.length}/${MOTION_LIBRARY.length} verified (100%)\n` +
    `   • Schema: kleangkao.motion.v2 / kleangkao.library.v2\n` +
    `   • Static Feed: public/mcp.json synced`
);
