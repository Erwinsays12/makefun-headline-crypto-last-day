// The Headline From Crypto's Last Day
//
// A small deterministic program: it writes a single newspaper headline
// — the headline from crypto's last day — to /output/entry.txt.
// The headline is fixed text chosen by the author; the program's job is
// to emit it exactly, one line, no trailing explanation, and to refuse
// to emit anything that would fail the competition's gate
// (UTF-8 text, 1 to 200 characters, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The headline. Obituary voice, one concrete scene (a death notice),
// one twist (the mourners are asked to send more of the thing that died).
const HEADLINE =
  "Bitcoin Dies at 17; Family Asks That in Lieu of Flowers, You Send More Bitcoin";

function main(): void {
  const line = HEADLINE.trim();

  // Gate check, mirroring the competition's sealed scorer:
  // one line, 1-200 characters, not only whitespace.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`headline must be 1-200 characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("headline must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("headline must be a single line");
  }

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${outPath}`);
  console.log(line);
}

main();
