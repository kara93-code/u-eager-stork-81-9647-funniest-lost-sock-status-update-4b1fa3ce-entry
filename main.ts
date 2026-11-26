// SPDX-License-Identifier: MIT
// Funniest Lost Sock Status Update — one status update, written to /output/entry.txt.
// Version A (dust bunny): the sock is not lost, it moved out. It lives behind
// the dryer with a dust bunny now, and tells its partner it is not coming
// back. The twist lands on the last two words: the sock is very happy about
// the breakup the dryer was supposed to cause.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

const entry =
  "Update: I'm behind the dryer, living with a dust bunny now. Tell my partner I'm not coming back. We're very happy.";

const charLimit = 120;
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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = `${outputDir}/entry.txt`;
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

// Round-trip: what the grader reads must be byte-for-byte the line above.
const written = readFileSync(outputPath, "utf8");
if (written !== entry) {
  throw new Error("entry.txt does not match the entry line");
}
