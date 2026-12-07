// Your Cat's Name and Why It's Called That: One Line
// Writes a single line — the cat's name and the reason behind it —
// to /output/entry.txt. The line is a fixed string: the entry is the
// line itself, so the program is deterministic by construction —
// same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Landlord — he moved in uninvited, shed on everything I own, and now I pay rent to sleep in his house.";

// The bounty gate allows 1-280 characters, and the brief says short and
// honest beats long and invented, so this entry holds itself to 180.
// Validate the line structurally before touching the filesystem, so a
// bad string can never produce a bad entry: length in range, no line
// breaks, no stray leading/trailing whitespace.
function validateLine(line) {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line must be 1-180 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
