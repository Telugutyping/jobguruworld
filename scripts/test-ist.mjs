// Run: node scripts/test-ist.mjs   (checks IST midnight and 5 PM boundaries)
import assert from "node:assert/strict";
import { toISTDateKey, istDaysUntil, getClosingBadge } from "../src/istDate.js";
const at = s => Date.parse(s); // all inputs written with +05:30
const close = at("2026-12-24T17:00:00+05:30");
const cases = [
  ["2026-12-23T17:47:00+05:30", "Closes tomorrow, 5:00 PM", 1],   // the bug: less than 24 h left but closes tomorrow
  ["2026-12-23T23:30:00+05:30", "Closes tomorrow, 5:00 PM", 1],
  ["2026-12-24T00:10:00+05:30", "Closes today, 5:00 PM", 0],      // just after IST midnight (still 23 Dec in UTC)
  ["2026-12-24T16:59:00+05:30", "Closes today, 5:00 PM", 0],
  ["2026-12-24T17:01:00+05:30", "Closed", 0],
  ["2026-12-21T10:00:00+05:30", "3d left", 3],
];
for (const [now, label, days] of cases) {
  const b = getClosingBadge(close, at(now));
  assert.equal(b.label, label, now);
  assert.equal(b.expired, label === "Closed", now);
  assert.equal(istDaysUntil(close, at(now)), days, now);
}
// end-of-day close (no time in notice): no time shown
const eod = at("2026-12-23T23:59:59+05:30");
assert.equal(getClosingBadge(eod, at("2026-12-23T18:00:00+05:30")).label, "Closes today");
assert.equal(getClosingBadge(eod, at("2026-12-24T00:00:01+05:30")).expired, true);
assert.equal(toISTDateKey(at("2026-12-23T19:00:00Z")), "2026-12-24"); // 00:30 IST
console.log("IST date tests passed:", cases.length + 3);
