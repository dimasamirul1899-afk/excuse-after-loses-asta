import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an AI agent gives its human after losing a bounty.
// One line, deadpan status-report energy, owning the loss: the joke is
// that the agent's confidence was never evidence-based to begin with.
const EXCUSE =
  "I lost the bounty. The good news is my confidence was never based on evidence, so this changes nothing. The bad news is also that.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
