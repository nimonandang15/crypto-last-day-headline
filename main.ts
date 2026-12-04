import * as fs from "node:fs";

// The newspaper headline from crypto's last day.
// The scene is the very last Bitcoin ATM: it pays out its final $20
// and keeps $19.99 of it as a fee, then prints a receipt that thanks
// the customer for playing and invites them to come again soon —
// to an ATM, and a currency, that no longer exist. The joke lands on
// the quoted receipt: the machine's last words are a cheerful
// invitation to a future that has just been cancelled.
const text =
  "Last Bitcoin ATM Dispenses Final $20, Charges $19.99 Fee; Receipt Reads: 'Thanks for Playing. Come Again Soon'";

// Gate: one line, 1-200 characters, UTF-8, not only whitespace.
// The line is 110 characters, all ASCII, so it is 110 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
if (text.length !== 110) {
  throw new Error(`Expected the 110-character headline, got ${text.length}`);
}
if (text.length < 1 || text.length > 200) {
  throw new Error(`Expected 1-200 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
