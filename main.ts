// The Funniest Gym Excuse — one line, 200 characters or fewer.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: a real person dodging leg day, blaming one flight of stairs.
// The joke lands on the last words: one trip up the stairs was enough.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I skipped leg day because my knees filed a noise complaint after I took the stairs once.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
