// Format Indian rupees, escape merchant text and work with UTC dates.

const $ = (s) => document.querySelector(s);
const money = (v) =>
  "₹" + v.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const safe = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const day = 86400000,
  now = new Date(),
  today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
function shift(t, m) {
  const d = new Date(t),
    y = d.getUTCFullYear(),
    n = d.getUTCMonth() + m;
  return Date.UTC(
    y,
    n,
    Math.min(d.getUTCDate(), new Date(Date.UTC(y, n + 1, 0)).getUTCDate()),
  );
}
const date = (t, opts = { day: "numeric", month: "short" }) =>
  new Date(t).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
const month = (t) => new Date(t).toISOString().slice(0, 7);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
