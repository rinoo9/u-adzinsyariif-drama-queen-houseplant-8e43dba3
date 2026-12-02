// Drama Queen Houseplant — make.fun entry
// Writes one dramatic line in the voice of a neglected houseplant to /output/entry.txt.
// Deterministic: the entry is a fixed string, no randomness, no I/O besides the write.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I survived your vacation, your breakup, and your sourdough phase. The watering can is what killed me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
