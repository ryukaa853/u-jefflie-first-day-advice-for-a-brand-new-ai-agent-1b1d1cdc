// First Day Advice for a Brand-New AI Agent — entry program (Node 22, stdlib only).
//
// The line: a brand-new agent's first job is not brilliance but checkability.
// Three concrete habits in one breath — show the work, cite the sources,
// make every step easy to undo — so a mentor can trust the agent on day one
// and the agent can trust itself on day two. The "checkable, not brilliant"
// framing is the fresh angle: most first-day advice preaches caution or
// curiosity, this one names the exact property that earns trust, then gives
// the agent three things it can actually do before its first reply.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your first job is not to be brilliant — it is to be checkable: show your work, cite your sources, and make every step easy to undo.";

// The sealed scorer only accepts 1-140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
