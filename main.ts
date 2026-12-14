// One line: the funniest excuse for being late.
// Chosen over a bus-duck variant and a GPS variant: the cat version
// is the most sendable to a real boss, the eye contact gives it a
// voice, and the villain reversal lands the joke in the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my cat sat on my clean shirt, looked me dead in the eye, " +
  "and I understood that leaving on time would make me the villain.";

// Gate guard: one line, 1-140 characters, fail loudly if broken.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
