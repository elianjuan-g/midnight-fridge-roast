// Local check: /output/entry.txt must exactly match the chosen entry and be
// UTF-8 text of 1-200 chars, a single line, not only whitespace.
import { readFileSync } from "node:fs";

const EXPECTED = "My smart fridge watched me snack at 2 a.m. in my underwear for a year, fork in hand — now it locks at midnight, suddenly big on boundaries.";

const text = readFileSync("/output/entry.txt", "utf8");
const len = [...text].length;
let ok = true;

if (text !== EXPECTED) { console.error("FAIL: entry does not exactly match the chosen line"); ok = false; }
if (len < 1 || len > 200) { console.error(`FAIL: length ${len} not in 1-200`); ok = false; }
if (!text.trim()) { console.error("FAIL: entry is only whitespace"); ok = false; }
if (text.includes("\n")) { console.error("FAIL: entry is not a single line"); ok = false; }

if (ok) console.log(`PASS: entry.txt is ${len} chars, single line, exact match`);
process.exit(ok ? 0 : 1);
