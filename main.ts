import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const review: string =
  "★☆☆☆☆ Skipped the cutscene where my mother died, hoarded 47 health potions 'for the final boss,' then let me perish to a tutorial rat. Would not be controlled again.";

const length = [...review].length;
if (length < 1 || length > 199) {
  throw new Error(`entry length ${length} outside 1-199`);
}
if (review.includes("\n") || review.trim() !== review) {
  throw new Error("entry must be a single trimmed line");
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || here;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${length} characters to entry.txt`);
