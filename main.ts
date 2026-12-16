// 2 A.M. Bank Text: One Liner — the text a bank account sends its owner
// at 2am, right after an impulse purchase it probably should have stopped.
// Gate: one line, 1-179 characters. This line is 121; keep it verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "2:07 AM: $412 kayak approved. Balance $12.03. We live in Phoenix. I approved it anyway — I wanted to see where this goes.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
