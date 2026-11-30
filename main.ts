// Cutest Cat Picture Showdown — entry program.
//
// Copies the AI-generated cat picture (entry.png, shipped in this repo)
// into $MAKEFUN_OUTPUT_DIR/entry.png. The output is byte-identical to the
// repo file on every run: no re-encoding, no regeneration, no randomness.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, "entry.png");
const target = join(outDir, "entry.png");

// Guard: refuse to run when the picture is missing, empty, or over the
// competition gate (1 MiB, 1,048,576 bytes) instead of shipping a bad entry.
if (!existsSync(source)) {
  throw new Error(`entry picture missing: ${source}`);
}
const size = statSync(source).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry picture is ${size} bytes, outside the 1..1048576 gate`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target}`);
