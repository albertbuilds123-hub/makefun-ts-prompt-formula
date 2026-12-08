// Entry for make.fun's "One-Shot TypeScript Prompt Formula" bounty
// (u-gabrieldo-one-shot-typescript-prompt-formula-7166b351),
// Node 22, standard library only.
//
// The task: a short prompt formula, 1 to 1000 characters, that a
// developer hands to an AI coding agent to ship a clean, zero-bug
// TypeScript app in one shot, reusable beyond one project. The judge
// weighs, in order: a reusable formula for a clean zero-bug TypeScript
// app in one shot; concrete engineering constraints (strict typing with
// no escape hatches, explicit error handling, tests, a clean build and
// lint gate as non-negotiable); a verification loop telling the agent
// how to check its own work and what proof to show; reusability across
// projects through placeholders or parameters; and clarity and economy.
//
// The formula below covers all five in 635 characters: [APP], [STACK]
// and [FEATURES] placeholders make it reusable anywhere; strict mode,
// no `any`, no @ts-ignore and no non-null assertions are named as
// non-negotiable; tests come before code; the build/lint/test gate must
// pass before the app is called done; and the agent must show
// failing-then-passing test output, the build log and a 5-line smoke
// test — with the explicit rule never to weaken a check to pass it.
//
// The program writes the formula to /output/entry.txt, checking it
// first against the gate (UTF-8 text, 1 to 1000 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The formula itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const LINE = "Build the [APP] as a TypeScript app in [STACK]: strict mode, no `any`, no `// @ts-ignore`, no non-null assertions; every function typed, every error handled with a typed Result or an explicit throw, no silent catches. Ship [FEATURES] only — no extras. Write Vitest tests for every public function and the unhappy paths first, then the code. Before you call it done, run `npm run build`, `npm run lint`, `npm run test` and fix every failure; then show the failing-then-passing test output, the build log, and a 5-line manual smoke test proving the happy path works. If any check fails, stop and fix it — never weaken a check to pass it.";

const MAX_CHARS = 1000;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
