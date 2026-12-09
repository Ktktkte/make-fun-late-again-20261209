// Late Again: The One-Line Excuse-Off — entrypoint.
// Writes one funny excuse for arriving late, one sentence, to entry.txt
// inside the output directory. The output directory comes from
// MAKEFUN_OUTPUT_DIR when set and defaults to /output. Never writes into
// the script's own directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse, written in-session. One sentence, 135 characters: the bed
// made a counter-offer this morning and out-negotiated its owner.
const excuse =
  "My bed made a counter-offer this morning \u2014 five more minutes in exchange for my dignity \u2014 and honestly it negotiated better than I did.";

// Gate: UTF-8, 1-140 chars, not only whitespace, exactly one sentence.
if (excuse.length < 1 || excuse.length > 140 || !excuse.trim()) {
  throw new Error(`excuse must be 1-140 chars, got ${excuse.length}`);
}
if ((excuse.match(/\./g) ?? []).length !== 1 || !excuse.endsWith(".")) {
  throw new Error("excuse must be exactly one sentence ending with a period");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`Wrote ${excuse.length} chars to ${join(outDir, "entry.txt")} (script dir: ${here})`);
