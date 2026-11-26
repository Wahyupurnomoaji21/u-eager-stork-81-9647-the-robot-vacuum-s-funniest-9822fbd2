import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The robot vacuum's excuse for the spot it skipped: the crumbs there
// had formed a support group, and a polite machine does not break up
// a meeting in progress. One sentence, 111 characters, in the vacuum's
// own voice — a machine owning up to a failure it chose.
const ENTRY =
  "I skipped that spot because the crumbs there formed a support group, and I didn't want to break up the meeting.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

// The gate allows 1-120 characters; refuse to write an invalid entry.
if (ENTRY.length === 0 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-120`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
