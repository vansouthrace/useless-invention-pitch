// FridgeLight Pro — entry for The Useless Invention Pitch Tank.
// A single one-line pitch for a completely useless everyday invention,
// written to /output/entry.txt. The gate requires 1-200 UTF-8 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet the FridgeLight Pro: a fridge light that only switches on when the door is closed, so your food is always perfectly lit — and permanently invisible.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of shipping a bad entry.
const chars = [...PITCH].length;
if (chars < 1 || chars > 200 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${chars} characters; the gate needs 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
