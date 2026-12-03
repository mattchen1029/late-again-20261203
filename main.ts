// late-again: one line, the funniest excuse for turning up late to work.
// Entry for make.fun's "Late Again: Funniest One-Line Excuse" bounty
// (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c).
//
// The program writes the single excuse line to /output/entry.txt (the path
// in MAKEFUN_OUTPUT_DIR, falling back to /output). The gate wants UTF-8
// text of 1 to 159 characters, a single line, not only white space. After
// writing, it reads the file back and refuses to finish unless the bytes
// on disk match the line exactly, so a partial write can never ship.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then read out/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself: the smart lock did not just fail — it updated, forgot
// its owner, and made him reintroduce himself to his own front door.
// Straight-faced, one breath, and the joke is the twenty wasted minutes.
// The line is 139 characters, inside the gate's 1–159 window.
const LINE =
  'Sorry I\u2019m late \u2014 my smart lock updated overnight, forgot who I was, and made me reintroduce myself to my own front door for twenty minutes.';

const MIN_CHARS = 1;
const MAX_CHARS = 159;
const OUTPUT_NAME = 'entry.txt';

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (!line.trim()) {
    throw new Error('line must not be only whitespace');
  }
  // A stray leading or trailing space would be judged as part of the line,
  // so refuse it rather than ship it.
  if (line !== line.trim()) {
    throw new Error('line must not start or end with whitespace');
  }
}

function writeEntry(line: string, outDir: string): string {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, OUTPUT_NAME);
  writeFileSync(path, line, 'utf-8');
  // Read it back: the entry is only real if the bytes on disk match.
  const written = readFileSync(path, 'utf-8');
  if (written !== line) {
    throw new Error('entry.txt on disk does not match the excuse line');
  }
  return path;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
console.log(
  `late-again: writing one excuse line (${LINE.length} chars) to ${outDir}/${OUTPUT_NAME}.`,
);
const writtenPath = writeEntry(LINE, outDir);
console.log(`late-again: done, verified ${writtenPath}.`);
