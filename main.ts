// One number, one reason: a single exact BTC price call for the Binance
// BTC/USDT daily close at 00:00 UTC on 7 December 2026 (the day after the
// entry deadline), plus one concrete sentence explaining that number.
//
// Market read when this call was made (5 Dec 2026, ~16:37 UTC): BTC/USDT on
// Binance was about $42,420, down roughly 16.5% on the day after opening near
// $50,793 and undercutting the prior sessions' lows in a weekend liquidation
// flush. Capitulation flushes like that usually draw a short-covering bounce,
// but thin weekend bids rarely carry price back into the broken daily
// structure before the Sunday close. So the call is a partial rebound, not a
// V-shaped recovery and not another leg down: $44,650.
import { mkdirSync, writeFileSync } from "node:fs";

const call =
  "BTC/USDT close 00:00 UTC, 7 Dec 2026: $44,650. " +
  "A 16% Saturday liquidation flush undercut the prior daily low, so Sunday " +
  "short-covering bounces price off capitulation, but thin weekend bids " +
  "stall the rebound well under the broken daily structure.";

// Self-check against the gate before writing: 1-280 characters, and exactly
// one dollar price in the text, so the call can never read as a range or as
// several competing guesses.
const prices = call.match(/\$\d[\d,]*/g) ?? [];
if (call.length < 1 || call.length > 280 || prices.length !== 1) {
  throw new Error(`invalid call: ${call.length} chars, ${prices.length} prices`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call + "\n", "utf8");
console.log(call);
