// One-Line Cheeseburger Recipe: writes the single recipe line the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe =
  "Toast soft plain bun; crown: tsp ketchup, 1/2 tsp mustard, 1 tsp diced onion, 2 pickles; sear salted thin 45g beef patty 60s/side, drape American cheese; close";

// Pickles and onion ride on the crown while the patty sears, so this guard
// keeps the whole build in one breath: a single line, newline included in
// the 160-character budget the gate allows.
if (recipe.includes("\n") || recipe.length + 1 > 160) {
  throw new Error("this cheeseburger spilled past its single-line wrapper");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe + "\n", "utf8");
