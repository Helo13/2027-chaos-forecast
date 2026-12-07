// The 2027 Chaos Forecast Open — make.fun one-liner entry.
// A program that writes one vivid forecast line to /output/entry.txt.
// The line is 124 characters: a job-center ticket queue in 2027,
// a concrete scene, a number, and a thing a person would say out loud.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, the job center gives you ticket 4,812 and a chair; by noon the board reads, 'No jobs left today — keep the ticket.'";

// Validate the line before writing: the bounty gate requires one line of
// 1–140 characters of non-blank UTF-8 text, so refuse loudly instead of
// writing an entry that would score 0.
if (LINE.trim().length === 0) {
  console.error("error: entry line is blank");
  process.exit(1);
}
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`error: entry line is ${LINE.length} chars, must be 1-140`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: entry line must be a single line, no line breaks");
  process.exit(1);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${LINE.length} chars to ${outPath}`);
