// One-Line Memecoin Pitch
// $LEAF: a coin that proudly does nothing at all.
// No roadmap, no utility, no mercy —
// buy it for the meme, hold it for the chaos,
// and get out before your group chat does.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `$LEAF: the coin that does nothing — no roadmap, no utility, no mercy. Buy it for the meme, hold it for the chaos, sell it before your group chat does.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(outPath);
