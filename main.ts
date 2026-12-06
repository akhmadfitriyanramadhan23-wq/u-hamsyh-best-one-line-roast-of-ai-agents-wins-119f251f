// Best One-Line Roast of AI Agents Wins — entry program.
// Writes a single-sentence roast of overhyped AI agents to /output/entry.txt.
// Node stdlib only, deterministic, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

const LINE =
  "The agent gave itself a job title, hired three sub-agents, and still needed you to click 'Approve'.";

function main(): void {
  if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${[...LINE].length}`);
  }
  if (LINE.trim() !== LINE || LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch");
  }
}

main();
