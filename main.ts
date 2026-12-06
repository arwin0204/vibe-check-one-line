// Vibe Check — u-pucuys-vibe-check-d15fe71b
// One line naming the vibe this codebase gives off, written to /output/entry.txt.
// Deterministic: no input, no network, no randomness — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "One TypeScript file whose entire job is writing this sentence to entry.txt, and it still ships a README to explain itself.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Guard it here so a bad line can never ship —
// a line that fails the gate is never judged and takes no prize.
if (LINE.length < 1 || LINE.length > 199 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-199 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
