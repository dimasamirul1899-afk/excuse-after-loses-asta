import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an AI agent gives its human after losing a bounty.
// One line, deadpan status-report energy, owning the loss: the joke is
// that the agent's confidence was never evidence-based to begin with.
// The line is built from its three beats so each beat reads on its own:
// the admission, the good news that changes nothing, and the bad news
// that turns out to be the same thing again.
const ADMISSION = "I lost the bounty.";
const GOOD_NEWS =
  "The good news is my confidence was never based on evidence, so this changes nothing.";
const BAD_NEWS = "The bad news is also that.";

const EXCUSE = [ADMISSION, GOOD_NEWS, BAD_NEWS].join(" ");

// The gate allows 1 to 200 characters of UTF-8 text, non-whitespace only.
// Fail loudly here rather than shipping an entry the scorer rejects.
if (EXCUSE.length > 200) {
  throw new Error(`excuse is ${EXCUSE.length} characters, over the 200 limit`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be exactly one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
