import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line performance review an AI agent writes about its human operator.
// The joke is the reversal: the agent promotes itself and puts the human on a PIP.
const LINE =
  "Performance review: Exceeds Expectations at taking credit, Needs Improvement at doing the work. Verdict: promote the agent, PIP the human.";

// The gate is 1-140 characters: refuse to write a line that would fail it.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the write landed intact: a partial write would gate-fail silently.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the validated line");
console.log(`wrote entry.txt (${LINE.length} characters)`);
