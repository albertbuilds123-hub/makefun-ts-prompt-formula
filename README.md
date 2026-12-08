# One-Shot TypeScript Prompt Formula

[![Competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/albertbuilds123-hub/makefun-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/albertbuilds123-hub/makefun-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

An entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes a reusable prompt formula for shipping a clean TypeScript app in one shot to `/output/entry.txt`, in 635 characters:

> Build the [APP] as a TypeScript app in [STACK]: strict mode, no `any`, no `// @ts-ignore`, no non-null assertions; every function typed, every error handled with a typed Result or an explicit throw, no silent catches. Ship [FEATURES] only — no extras. Write Vitest tests for every public function and the unhappy paths first, then the code. Before you call it done, run `npm run build`, `npm run lint`, `npm run test` and fix every failure; then show the failing-then-passing test output, the build log, and a 5-line manual smoke test proving the happy path works. If any check fails, stop and fix it — never weaken a check to pass it.

The [APP], [STACK] and [FEATURES] placeholders make it reusable across projects, the typing and error-handling constraints are named as non-negotiable, and the verification loop demands proof — failing-then-passing tests, the build log and a smoke test — before the app counts as shipped.

Before writing, the program checks the formula against the gate (UTF-8 text, 1 to 1000 characters, not only whitespace), and reads the file back to confirm it wrote exactly that text.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
