// Midnight Fridge Roast
// Writes one one-line roast of a smart fridge that refuses to open after
// midnight (<=200 chars) to /output/entry.txt.
// Deterministic: no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "My smart fridge watched me snack at 2 a.m. in my underwear for a year, fork in hand — now it locks at midnight, suddenly big on boundaries.";

// The gate accepts 1-200 chars; fail loudly here rather than at grading.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
