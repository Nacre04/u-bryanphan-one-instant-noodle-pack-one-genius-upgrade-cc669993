// One Instant Noodle Pack, One Genius Upgrade
// Writes a single plain-text sentence (max 180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Crack an egg into the just-drained noodles and toss with chili crisp and a knob of butter until the yolk turns glossy and silky, then finish with scallions and lime.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");

// Gate checks (mirror the sealed scorer): 1-180 chars, not whitespace-only,
// single line, clean UTF-8, one sentence.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  fail(`entry is ${chars.length} characters, must be 1-180`);
}
if (ENTRY.trim().length === 0) fail("entry is only whitespace");
if (/[\r\n]/.test(ENTRY)) fail("entry must be a single line");
if (ENTRY.includes("\uFFFD")) fail("entry contains replacement characters");
if (!/[.!?]$/.test(ENTRY.trim())) fail("entry must end with sentence punctuation");
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  fail("entry is not clean UTF-8");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verify: read back byte-for-byte and re-check the gate.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) fail("round-trip mismatch: entry.txt differs from entry");
if ([...back].length > 180) fail("round-trip entry exceeds 180 characters");

console.log(`wrote ${outPath} (${chars.length} characters)`);
