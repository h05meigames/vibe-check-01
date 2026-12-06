// vibe-check-01 — Vibe Check (make.fun u-pucuys-vibe-check-d15fe71b)
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// The line names the vibe this very codebase gives off: a one-file program whose
// whole job is writing a single sentence about itself, while its README brags
// about three badges it earned for doing exactly that.
//
// v2 revision (genuine defect fix over v1):
//   v1 validated the line AFTER writing the file, and measured its length with
//   String.length (UTF-16 code units). Two real defects:
//     1. A bad line (whitespace-only, multi-line, over 199 chars) landed on disk
//        before anything complained, so a failed run still shipped an invalid
//        /output/entry.txt to the grader.
//     2. String.length miscounts astral-plane characters (emoji, some punctuation)
//        as two units, so the gate's "1 to 199 characters" could reject a valid
//        line or accept an over-long one.
//   v2 validates BEFORE any mkdir/write, and counts Unicode code points with
//   [...LINE].length — the same unit the gate's "characters" means. A bad line
//   now fails fast with nothing written. Output is unchanged from v1.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase gives off the vibe of a one-file program in a studio flat, writing a single sentence about itself while its README brags about three badges it earned for it.";

// Validate first: a bad line must never reach the disk.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error("entry line fails the 1-199 character, single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
