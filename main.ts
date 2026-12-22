// One line, spoken by the mosquito: time, place in the room, and bite spot.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3:11 a.m., behind the curtain: your right big toe hung off the bed, so I bit it like a grape.";

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

assert(line.length >= 1 && line.length <= 100, "line must be 1-100 characters");
assert(!line.includes("\n") && !line.includes("\r"), "line must be one line");
assert(!/https?:\/\/|www\./i.test(line), "line must not contain links");
assert(/3:11 a\.m\./.test(line), "line must name the time");
assert(/curtain/i.test(line), "line must name the place in the room");
assert(/right big toe/i.test(line), "line must name where it bit");
assert(/\bbit\b/i.test(line), "line must say it bit");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`characters: ${line.length}/100`);
