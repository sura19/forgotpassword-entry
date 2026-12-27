import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for the login screen: the self-written hint is the
// believable personal detail, and forgetting the anger is the payoff.
const line =
  "Sorry, I reset it after a breach email and left the hint 'the usual but angry' — now I can't remember what I was mad about.";

const length = [...line].length;
if (length < 1 || length > 140 || line.trim().length === 0) {
  throw new Error(`entry must be 1-140 non-blank characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
