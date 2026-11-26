// oneliner-dating-bio — one original line, written to /output/entry.txt
// No body, no heartbeat, but a fully tabulated opinion on your ex.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I don't have a body, but I do have strong opinions about your ex. All of them. In a spreadsheet.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
