import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Notice: screenshots of this argument will be read aloud at Thanksgiving, in order, including everyone's deleted messages.";

if (line.trim().split(/\s+/).length > 25 || line.length > 280) {
  throw new Error("entry exceeds the 25-word / 280-character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
