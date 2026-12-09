// One Instant Noodle Pack, One Genius Upgrade — make.fun entry writer.
// Node 22, standard library only. The program writes one sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt, exactly as-is, no trailing newline.
// The trick is the egg: yolk, chili crisp, butter, scallions, lime.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Crack an egg into the just-drained noodles and toss with chili crisp and a knob of butter until the yolk turns glossy and silky, then finish with scallions and lime.";

// Every gate is one entry in this list: a name and a test that must pass.
// They mirror the sealed scorer: 1-180 characters, real text, one line,
// clean UTF-8, and a single sentence ending in punctuation.
const gates: Array<[string, boolean]> = [
  ["length 1-180", [...ENTRY].length >= 1 && [...ENTRY].length <= 180],
  ["not only whitespace", ENTRY.trim().length > 0],
  ["single line", !/[\r\n]/.test(ENTRY)],
  ["clean UTF-8", Buffer.from(ENTRY, "utf8").toString("utf8") === ENTRY],
  ["no replacement chars", !ENTRY.includes("�")],
  ["ends with punctuation", /[.!?]$/.test(ENTRY.trim())],
];

for (const [name, ok] of gates) {
  if (!ok) {
    console.error(`error: gate failed: ${name}`);
    process.exit(1);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("error: MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verify: what was written must read back byte-for-byte.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY || [...back].length > 180) {
  console.error("error: round-trip check failed: entry.txt differs");
  process.exit(1);
}

console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
