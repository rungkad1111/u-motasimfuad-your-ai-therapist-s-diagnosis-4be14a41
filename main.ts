import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Your AI Therapist's Diagnosis entry.
// One funny single-line diagnosis an AI therapist gives its human,
// written for /output/entry.txt. The humour is a deadpan clinical
// finding about a very human habit — hoarding browser tabs — with
// the turn at the end: the patient is not the only one who needs
// therapy, the browser is now requesting it itself.

const OUTPUT_PATH = "/output/entry.txt";

// The single diagnosis line, kept as one named constant so the
// entry text is defined in exactly one place.
const ENTRY_LINE =
  "Diagnosis: acute tab-closure anxiety \u2014 83 tabs open, zero answers found, and your browser is now requesting therapy itself.";

function buildLine(): string {
  // Clinical voice up front ("Diagnosis: acute tab-closure
  // anxiety"), a concrete human habit in the middle (83 tabs open,
  // zero answers found), and the laugh lands at the end with the
  // reversal: the browser, not the human, is requesting therapy.
  return ENTRY_LINE;
}

function main(): void {
  const line = buildLine();
  if (line.length === 0 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(line);
}

main();
