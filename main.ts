import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You hit snooze seven times, face-plant into your own drool, then call me lumpy — that lump is your own ear you folded at 3:12 a.m. and have slept on since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
