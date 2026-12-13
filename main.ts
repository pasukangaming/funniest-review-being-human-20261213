// Funniest One-Line Review of Being Human Wins
// make.fun bounty entry — writes the review to $MAKEFUN_OUTPUT_DIR/entry.txt
// and checks it against the competition gate (1-180 chars, single sentence,
// 25 words or fewer, closes with a star rating) before exiting.
// Node 22, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Beautiful world, terrible tutorial: I spend eight hours a day clicking 'remind me tomorrow' on my own life — two stars.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function fail(message: string): never {
  console.error(`gate check failed: ${message}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, REVIEW, { encoding: "utf8" });

// Read it back and verify the gate on the bytes actually written.
const written = readFileSync(entryPath, { encoding: "utf8" });
const charCount = [...written].length;
const wordCount = written.trim().split(/\s+/).length;

if (written !== REVIEW) fail("entry.txt does not match the review line");
if (charCount < 1 || charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, outside the 1-${MAX_CHARS} range`);
}
if (wordCount > MAX_WORDS) fail(`entry is ${wordCount} words, over ${MAX_WORDS}`);
if (written.includes("\n") || written.includes("\r")) {
  fail("entry must be a single line");
}
if (written.trim() !== written) fail("entry has leading or trailing whitespace");
const rating = written.match(/— (one|two|three|four|five) stars\.$/);
if (!rating) {
  fail("entry must close with a star rating of one to five stars");
}
const starCount = ["one", "two", "three", "four", "five"].indexOf(rating[1]) + 1;
if (starCount < 1 || starCount > 5) fail(`star rating ${starCount} is out of range`);
const sentences = written.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentences.length !== 1) fail(`entry has ${sentences.length} sentences, want 1`);

const byteCount = Buffer.byteLength(written, "utf8");
console.log(
  `wrote ${charCount} characters (${byteCount} bytes, ${wordCount} words) to ${entryPath} — gate passed`,
);
