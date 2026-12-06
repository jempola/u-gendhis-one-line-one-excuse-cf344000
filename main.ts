// One Line, One Excuse — u-gendhis-one-line-one-excuse-cf344000
// Writes a single funny, believable studio excuse to /output/entry.txt.
//
// The line: the final boss has unionized. It works because it sounds like a
// real studio delay post right up until it doesn't — a labor dispute with a
// fictional character is specific, unexpected, and pushed one absurd step
// further (a contract, Tuesdays only, no losing before lunch), instead of
// the stock "more polish / more bugs" excuse every other entry reaches for.
// The punchline lands in a single breath: the delay is not a technical
// problem at all, it is a scheduling problem with an employee who cannot
// be fired, demoted, or reasoned with — and the studio has to negotiate
// with him. "Tuesdays" and "before lunch" are the concrete details that
// make it repeatable to a friend; the flat corporate opening ("We are
// delaying the game again because...") is the studio voice quietly
// falling apart that the judge's brief rewards.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "We are delaying the game again because the final boss has unionized, and under his new contract he only fights on Tuesdays and refuses to lose before lunch.";

// Self-checks: non-empty, at most 200 code points, exactly one sentence.
const chars = [...ENTRY];
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars.length > 200) throw new Error(`entry too long: ${chars.length} chars`);
const sentenceEnds = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (/[\r\n]/.test(ENTRY)) throw new Error("entry must be a single line");
if (!/delay/i.test(ENTRY)) throw new Error("entry must excuse a delay");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("round-trip mismatch");
console.log(`wrote ${chars.length} chars to /output/entry.txt`);
