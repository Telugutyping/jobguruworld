// India-time (Asia/Kolkata, UTC+5:30) date helpers used for every "last day" label.
// All comparisons are by IST calendar date, never by "less than 24 hours left".
const IST = 19800000; // 5.5 hours in ms

// "YYYY-MM-DD" of a moment (ms or date string) in India time
export const toISTDateKey = t => {
  const ms = typeof t === "number" ? t : Date.parse(t);
  return isNaN(ms) ? null : new Date(ms + IST).toISOString().slice(0, 10);
};

// Whole IST calendar days from now until the closing moment (0 = closes today, 1 = tomorrow)
export const istDaysUntil = (closeMs, now = Date.now()) => {
  const a = toISTDateKey(now), b = toISTDateKey(closeMs);
  if (!a || !b) return null;
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
};

// { label, expired } for a closing moment, in English; time shown only when not end of day
export const getClosingBadge = (closeMs, now = Date.now()) => {
  if (closeMs == null || isNaN(closeMs)) return { label: null, expired: false };
  if (now > closeMs) return { label: "Closed", expired: true };
  const d = istDaysUntil(closeMs, now);
  const t = new Date(closeMs + IST), h = t.getUTCHours(), m = t.getUTCMinutes();
  const tm = h === 23 && m >= 59 ? "" : `, ${(h % 12) || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  if (d === 0) return { label: `Closes today${tm}`, expired: false };
  if (d === 1) return { label: `Closes tomorrow${tm}`, expired: false };
  return { label: `${d}d left`, expired: false };
};
