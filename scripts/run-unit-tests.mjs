#!/usr/bin/env node
/**
 * Runs every `test:*` script in package.json, one after another, and reports
 * all the failures at the end instead of stopping at the first one.
 *
 * New `test:*` scripts are picked up without editing this file. The few that
 * cannot run here are listed in SKIP with the reason.
 *
 * Several tests read the generated reader data, so on a fresh checkout run
 *   npm run unpack:data && npm run publish:data
 * first (CI does). Usage: `npm test`, or `npm test -- format panchang` to run
 * only the scripts whose name contains one of the given words.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const SKIP = new Map([
  ['test:e2e', 'browser tests; they need a built dist/ and have their own CI jobs'],
  ['test:smoke', 'checks a built dist/; runs after the build'],
  ['test:muse', 'calls a live API and needs a private key'],
]);

const scripts = JSON.parse(fs.readFileSync('package.json', 'utf8')).scripts ?? {};
const filters = process.argv.slice(2);
const names = Object.keys(scripts)
  .filter((name) => name.startsWith('test:') && !SKIP.has(name))
  .filter((name) => filters.length === 0 || filters.some((word) => name.includes(word)));

if (names.length === 0) {
  console.error('No test scripts matched.');
  process.exit(1);
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const failed = [];
const started = Date.now();

for (const name of names) {
  const t0 = Date.now();
  const run = spawnSync(npm, ['run', '--silent', name], { encoding: 'utf8', shell: process.platform === 'win32' });
  const seconds = ((Date.now() - t0) / 1000).toFixed(1);
  if (run.status === 0) {
    console.log(`ok    ${name} (${seconds}s)`);
    continue;
  }
  failed.push(name);
  console.log(`FAIL  ${name} (${seconds}s)`);
  const output = `${run.stdout ?? ''}${run.stderr ?? ''}${run.error ? `\n${run.error.message}` : ''}`.trimEnd();
  if (output) console.log(output.split('\n').map((line) => `      ${line}`).join('\n'));
}

const total = ((Date.now() - started) / 1000).toFixed(0);
for (const [name, reason] of SKIP) {
  if (name in scripts && filters.length === 0) console.log(`skip  ${name}: ${reason}`);
}

if (failed.length > 0) {
  console.error(`\n${failed.length} of ${names.length} test scripts failed in ${total}s: ${failed.join(', ')}`);
  if (!fs.existsSync('public/data/scriptures-full/bhagavadgita/ch-2.json')) {
    console.error('The generated reader data is missing. Run `npm run unpack:data && npm run publish:data` and try again.');
  }
  process.exit(1);
}
console.log(`\nAll ${names.length} test scripts passed in ${total}s.`);
