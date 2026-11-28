// One Word for the Boss — the entry is exactly one word: "meeting".
//
// The boss IS meetings: the calendar invites, the stand-ups that could have
// been an email, the "quick sync" that eats the afternoon. One word, no
// phrase, no caption, no explanation — it has to land on its own.
//
// This program writes that one word to /output/entry.txt (or to the
// directory MAKEFUN_OUTPUT_DIR names when the grader stands in for /output).
// The file holds the word alone, byte for byte: no trailing newline, no
// spaces, nothing else. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "meeting";

// The gate's rule, checked here before the program reports success: the
// entry must be UTF-8 text of 1 to 30 characters, not only white space,
// and a single word — no spaces, no sentence, no explanation.
function isSingleWord(text: string): boolean {
  return text.length >= 1 && text.length <= 30 && /^[A-Za-z]+$/.test(text);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, WORD, "utf8");

// Read it back and prove the file holds the word alone, byte for byte.
const written = readFileSync(entryPath, "utf8");
if (written !== WORD || !isSingleWord(written)) {
  throw new Error(`entry.txt is not the single word ${JSON.stringify(WORD)}`);
}

console.log(`wrote ${written.length} characters to ${entryPath}`);
