import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final revision after testing the draft: "cap the downside" was too
// vague about why the close holds above support, so the final wording
// names the defence of the $42,500 wick low and reset funding stalling
// forced selling, which is what pins $42,638 just above that level
// after Monday ETF outflows drag price below $43,000.
const entry =
  "BTC closes 7 Dec at $42,638: Monday ETF outflows drag the crash-week slide below $43,000, but bids defending the $42,500 wick low and reset funding stall forced selling just above support.";

// Gate: UTF-8 text, 1-240 chars, not only whitespace, one exact price.
const chars = [...entry].length;
if (chars < 1 || chars > 240 || entry.trim().length === 0) {
  throw new Error(`entry length ${chars} outside 1-240 gate`);
}
const prices = entry.match(/\$\d{2},\d{3}/g) ?? [];
// $42,638 call, $43,000 level, $42,500 support: levels are reasoning, call is first.
if (prices[0] !== "$42,638") throw new Error("exact price call missing");
if ((entry.match(/\./g) ?? []).length !== 1) throw new Error("must be one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${chars} chars: ${entry}`);
