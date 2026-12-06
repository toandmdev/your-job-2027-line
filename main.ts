// Your Job in 2027: The Sharpest Line. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2027: AI closes the books in four seconds, then I spend eleven days explaining why it eliminated a real intercompany balance.";

// The gate: UTF-8 text of 1 to 140 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim() === "") {
  throw new Error(`entry must be 1-140 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
