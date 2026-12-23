import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's own excuse, in three beats. Each part carries its own
// leading space, so joining with "" yields the exact entry text.

// Setup: the clock did its job — the owner surfaced, one eye only.
const SETUP = "I did wake you at 6:30 — you opened one eye,";
// Confession: the owner's own words, quoted back as evidence.
const CONFESSION = " said 'five more minutes,'";
// Payoff: the armless clock's legal defence.
const PAYOFF = " and I, a clock with no arms, was legally unable to argue.";

const ENTRY = [SETUP, CONFESSION, PAYOFF].join("");

// Spec: a single line of at most 160 characters (counted in code points, so
// the em dash counts as one character, not three UTF-8 bytes).
const MAX_CHARS = 160;

function validate(text: unknown): asserts text is string {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if ([...text].length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);

// Write the line plus a trailing newline; MAKEFUN_OUTPUT_DIR allows local runs.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
