import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this module's directory (kept for parity with the entry layout).
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
void moduleDir;

const entry = "It's been 7 days. I've told the cactus everything, and unlike you, it only needs water once a month — so we're both disappointed in you.";

if (!entry.trim() || entry.length > 160) {
  throw new Error("Entry must be non-empty and at most 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
