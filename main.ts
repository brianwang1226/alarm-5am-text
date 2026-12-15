// The 5 A.M. Alarm Clock Text-Off — entry for make.fun
// Writes one short line to entry.txt. Gate 1-140 characters, ends with a period.
// Two beats: yesterday's promise repeated 4 times -> alarm kept the receipts.
// Countable: 4. Avoids snooze-button material; fresh receipts premise.
// 76 chars = 54% of the 140 gate; check-draft static + --run to verify.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Morning. Yesterday you said 'tomorrow we rise' 4 times. I kept the receipts.";

const MAX_CHARS = 140;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
}
validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
