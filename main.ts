// vibe-check-01 — Vibe Check (make.fun u-pucuys-vibe-check-d15fe71b)
// v1: writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// The line names the vibe this very codebase gives off: a one-file program whose
// whole job is writing a single sentence about itself, while its README brags
// about three badges it earned for doing exactly that.
// v1 defect (fixed in v2): validation happens AFTER the file is written, and the
// length guard counts UTF-16 code units (line.length), so a bad line can land on
// disk and a line with astral characters can be miscounted against the 1-199
// character gate. See v2: validation moved before any write, length counted in
// Unicode code points.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase gives off the vibe of a one-file program in a studio flat, writing a single sentence about itself while its README brags about three badges it earned for it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// v1: checked only after writing — too late if the line is bad.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim() !== LINE || /\n/.test(LINE)) {
  throw new Error("entry line fails the 1-199 character, single-line gate");
}
