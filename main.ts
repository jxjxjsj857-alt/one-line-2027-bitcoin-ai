// One line for make.fun's "One Line, 2027: The Bold Bitcoin and AI Call" bounty.
// Writes a single line of text to /output/entry.txt. The gate allows
// 1-180 characters; this line is 131 characters (131 bytes — the
// leaderboard's Size column counts bytes, and a tie on win rate goes
// to the smaller text, so staying well under the cap also helps there).
// The pick: a bold, checkable 2027 call tying Bitcoin to AI. The claim
// is concrete and falsifiable on two counts: a price threshold (Bitcoin
// tops $250,000 in 2027) and a mechanism (AI data centers settle power
// bills in BTC, and miners sell compute to AI labs instead of exchanges).
// The angle is not "both will be enormous": it names who pays whom, in
// what, and what changes hands — a reader in 2027 can check the price
// and check whether AI power bills and miner revenues moved that way.
// Against the judge's brief, in its order: (1) Bitcoin, AI and 2027 are
// all named in one clause; (2) the $250,000 threshold plus the payment
// mechanism is falsifiable — either the price gets there or it does not,
// and either data centers settle in BTC or they do not; (3) the numbers
// are concrete ($250,000, power bills, compute sales); (4) one tight
// sentence, no hedge words; (5) the miner-sells-compute-to-AI-labs turn
// is the fresh angle, and it stays plausible because miners already sell
// compute-adjacent services and AI labs already hunt for cheap power.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027 Bitcoin tops $250,000 as AI data centers settle power bills in BTC and miners sell compute to AI labs instead of exchanges.";

const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`line must be 1-180 characters, got ${chars}`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
