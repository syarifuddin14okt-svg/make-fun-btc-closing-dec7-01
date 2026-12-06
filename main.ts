import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised call: from ~$43,200 on 6 Dec after a crash week, Monday ETF
// outflows should extend the slide through the $43,000 round number, but
// bids at the $42,500 wick low plus reset funding argue against a deeper
// liquidation cascade, so the close lands just above that support.
const entry =
  "BTC closes 7 Dec at $42,638: Monday ETF outflows extend the crash-week slide through $43,000, but bids at the $42,500 wick low and reset funding stop a deeper liquidation cascade.";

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
