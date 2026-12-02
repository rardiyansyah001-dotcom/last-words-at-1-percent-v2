// Last Words at 1 Percent — v2 entry.
// A phone's own last words as its battery reaches 1%.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { writeFileSync, chmodSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I used my last 1% to turn off your 6 AM alarm. Sleep in. You're welcome.";

// Gate: the scorer accepts UTF-8 text of 1-200 characters, one line,
// not whitespace-only.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Only the file this program creates: readable by every user (0644).
// Never chmod the output directory itself.
chmodSync(outPath, 0o644);
// Verify the round-trip: what was written is exactly the gated line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the gated line");
}
