// One Word Monday — make.fun bounty
// u-aldy998-one-word-monday-5ee29a92
//
// Writes exactly one word — the entrant's Monday, in a single word —
// to /output/entry.txt. Self-contained: no network, no files outside
// this repository.
//
// The word: "Reboot". Monday is the week rebooting after the weekend:
// the same life, switched off and on again. It lands the Monday feeling
// at once (the alarm, the inbox, the restart), it is fresher than the
// first obvious words (coffee, tired, ugh, again), and it carries a
// wry warmth — a fresh start, not a complaint — with nothing around it
// needed to explain it. One word, 6 characters, inside the 1–16 gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Reboot";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY || written.length !== 6 || Buffer.byteLength(written, "utf8") !== 6) {
  throw new Error(`entry.txt verification failed: ${JSON.stringify(written)}`);
}
// Single-word gate: the entry must be exactly one word — no spaces,
// no punctuation around it, nothing else on the line.
if (!/^\S+$/.test(written) || written.trim().split(/\s+/).length !== 1) {
  throw new Error(`entry.txt is not a single word: ${JSON.stringify(written)}`);
}
// Verification: the program is deterministic — the same single word on every run.
