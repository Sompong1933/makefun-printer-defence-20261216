import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer's Defence: the office printer's own excuse, first person,
// after jamming five minutes before the big deadline. One line, at most
// 200 characters, family-friendly, no brands, no links.
const line =
  "I didn't jam — I folded your forty-page deck into a paper accordion, because nobody has applauded my toner since the fax machine retired to the supply closet.";

// Gate: UTF-8 text of 1 to 200 characters, one line, not only whitespace.
if (line.length < 1 || line.length > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`entry line fails the gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
