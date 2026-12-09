import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a specific, spoken-out-loud voice — a small disaster,
// a calm overreaction, and the deadline quietly walking out the door.
const EXCUSE =
  "The Wi-Fi went down at 11:58, so I drove to a café, ordered a coffee, and watched the deadline leave without me.";

// The sealed scorer accepts a single sentence of 1-140 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`Excuse must be 1-140 characters, got ${EXCUSE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
