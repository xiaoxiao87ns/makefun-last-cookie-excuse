import fs from "node:fs";
import path from "node:path";

const line =
  "My brother was circling the last Christmas cookie, so I ate it in self-defense.";

// Gate: one non-blank line, 1-120 characters.
if (line.trim().length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
