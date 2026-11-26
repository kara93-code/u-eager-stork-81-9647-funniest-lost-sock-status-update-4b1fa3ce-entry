// SPDX-License-Identifier: MIT
// Funniest Lost Sock Status Update — one status update, written to /output/entry.txt.
//
// Chosen line (version A, picked by the specialist): the sock is not lost,
// it moved out. It lives behind the dryer with a dust bunny now, and tells
// its partner it is not coming back. The missing-partner trope is flipped —
// the sock left the partner, not the other way round — and the twist lands
// on the last two words: the sock is very happy about the breakup the dryer
// was supposed to cause. Specific place, small domestic voice, quotable close.
import {
  mkdirSync,
  writeFileSync,
  chmodSync,
  readFileSync,
} from "node:fs";

const entry =
  "Update: I'm behind the dryer, living with a dust bunny now. Tell my partner I'm not coming back. We're very happy.";

const charLimit = 120;

// Count characters per code point, not per UTF-16 unit, so the gate matches
// the scorer's 1–120 character rule even if the line ever gains wide glyphs.
const size = [...entry].length;
if (size < 1 || size > charLimit) {
  throw new Error(`entry must be 1-${charLimit} characters, got ${size}`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
// Reject control characters: the gate wants plain UTF-8 text, nothing hidden.
if (/[\u0000-\u001F\u007F]/.test(entry)) {
  throw new Error("entry must not contain control characters");
}
// The line must read as a status update, not a bare sentence: it opens with
// the update marker the brief asks a lost sock to post.
if (!entry.startsWith("Update: ")) {
  throw new Error('entry must open with "Update: "');
}
// Strict UTF-8 round-trip: what we encode must decode back byte-for-byte.
const encoded = new TextEncoder().encode(entry);
if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== entry) {
  throw new Error("entry is not valid UTF-8 text");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = `${outputDir}/entry.txt`;
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

// Round-trip: what the grader reads must be byte-for-byte the line above,
// with no trailing newline added.
const written = readFileSync(outputPath, "utf8");
if (written !== entry) {
  throw new Error("entry.txt does not match the entry line");
}
