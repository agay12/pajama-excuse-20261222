import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My other clothes are for people with plans, and I refuse to embarrass them.";

const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + ": " + ENTRY_TEXT.length + " chars");
