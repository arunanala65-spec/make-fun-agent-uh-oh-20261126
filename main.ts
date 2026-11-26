import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Agent's Uh-Oh: exactly one word an agent blurts out when it is lost.
// Polished pick: spinning hard, going nowhere — an agent stalling mid-task.
const entry = "livelocked";

// Gate: UTF-8 text of 1 to 99 characters, not only white space, one word only.
if (entry.length < 1 || entry.length > 99) {
  throw new Error("entry must be 1 to 99 characters");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/\s/.test(entry.trim())) {
  throw new Error("entry must be exactly one word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
