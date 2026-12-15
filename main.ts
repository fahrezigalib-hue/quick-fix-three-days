import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Day 3 of the 'five-minute fix': I have renamed the function, apologized to it, and now we're in couples therapy with the stack trace.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
