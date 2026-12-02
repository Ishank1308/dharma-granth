#!/usr/bin/env node
/**
 * Design-token ratchet. Counts hard-coded values in className strings that the design system
 * already has tokens for (docs/design-system.md, app/styles/tokens.css):
 *
 *   text size     text-[13px], text-[0.8rem]       → text-footnote, text-caption-1, …
 *   radius        rounded-[18px], rounded-t-[9px]  → rounded-card, rounded-control, …
 *   shadow        shadow-[0_1px_3px_…]             → shadow-raised, shadow-lifted, …
 *   duration      duration-[240ms]                 → duration-standard, duration-base, …
 *                 duration-300 (Tailwind's numbers) → duration-fast, standard, base, deliberate, slow
 *   hex colour    bg-[#fdf6e3], text-[#ece8f5]     → a colour token (text-dharma-text, bg-surface-raised, …)
 *
 * Existing code is the baseline (scripts/design-token-baseline.json, per file). A file that
 * gains more of one kind than its baseline gets a warning (a GitHub annotation in CI). It does
 * not fail the build unless run with --strict.
 *
 *   node scripts/check-design-tokens.mjs            warn on new hard-coded values
 *   node scripts/check-design-tokens.mjs --strict   exit 1 on new hard-coded values
 *   node scripts/check-design-tokens.mjs --update   write the current counts as the new baseline
 *                                                   (after removing some, to lock the gain in)
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const BASELINE = join(ROOT, 'scripts', 'design-token-baseline.json');
const DIRS = ['app'];
const SKIP = new Set(['node_modules', '.next', 'dist', '.preview-dist', 'design-system-preview']);

const KINDS = {
  'text size': /\btext-\[(?:\d|calc|clamp|min|max|var)[^\]]*\]/g,
  radius: /\brounded(?:-[a-z]{1,2})?-\[[^\]]+\]/g,
  shadow: /\bshadow-\[[^\]]+\]/g,
  duration: /\bduration-\[[^\]]+\]/g,
  // Tailwind's numeric durations bypass the motion tokens, so Reduce Motion cannot shorten them.
  'raw duration': /(?<![\w[-])duration-\d+\b/g,
  'hex colour': /\b(?:bg|text|border(?:-[trblxy])?|from|via|to|fill|stroke|ring|outline|decoration|divide|placeholder|caret|accent|shadow)-\[#[0-9a-fA-F]{3,8}\]/g,
};

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(tsx|jsx)$/.test(name)) out.push(full);
  }
  return out;
}

function count(text) {
  const result = {};
  for (const [kind, re] of Object.entries(KINDS)) {
    const n = (text.match(re) || []).length;
    if (n) result[kind] = n;
  }
  return result;
}

const current = {};
for (const dir of DIRS) {
  for (const file of walk(join(ROOT, dir))) {
    const counts = count(readFileSync(file, 'utf8'));
    if (Object.keys(counts).length) current[relative(ROOT, file).split(sep).join('/')] = counts;
  }
}

const args = new Set(process.argv.slice(2));
if (args.has('--update')) {
  const sorted = Object.fromEntries(Object.keys(current).sort().map((k) => [k, current[k]]));
  writeFileSync(BASELINE, JSON.stringify(sorted, null, 2) + '\n');
  const total = Object.values(current).reduce((s, c) => s + Object.values(c).reduce((a, b) => a + b, 0), 0);
  console.log(`design tokens: baseline written (${Object.keys(current).length} files, ${total} hard-coded values)`);
  process.exit(0);
}

const baseline = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : {};
const inCi = !!process.env.GITHUB_ACTIONS;
let grew = 0;
for (const [file, counts] of Object.entries(current)) {
  for (const [kind, n] of Object.entries(counts)) {
    const was = baseline[file]?.[kind] ?? 0;
    if (n <= was) continue;
    grew++;
    const message = `${n - was} new hard-coded ${kind} value${n - was === 1 ? '' : 's'} (was ${was}, now ${n}); use a token from docs/design-system.md`;
    if (inCi) console.log(`::warning file=${file},title=Design token::${message}`);
    else console.warn(`warning  ${file}: ${message}`);
  }
}

if (grew === 0) {
  console.log('design tokens: no new hard-coded sizes, radii, shadows, durations or hex colours');
} else {
  console.warn(`design tokens: ${grew} file/kind pair${grew === 1 ? '' : 's'} above the baseline`);
  if (args.has('--strict')) process.exit(1);
}
