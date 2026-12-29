// Group matching descriptions before looking for regular billing intervals.

function analyze(rows) {
  const groups = new Map();
  for (const r of rows.sort((a, b) => b.t - a.t)) {
    const raw = r.name.toLowerCase(),
      brand = brands.find((b) => b[4].test(raw));
    const key =
      brand?.[0] ||
      raw
        .replace(/^(upi|pos|nach)[ -]+/, "")
        .replace(/\d{6,}/g, "")
        .trim() ||
      raw;
    const essential =
      /\bemi\b|loan|insurance|electricity|rent\b|water bill|gas bill|airtel|mortgage/i.test(
        key,
      );
    const category =
      brand?.[1] ||
      (essential
        ? "Essential"
        : /swiggy|zomato|restaurant/.test(raw)
          ? "Food"
          : /amazon|flipkart/.test(raw)
            ? "Shopping"
            : "Other");
    if (!groups.has(key))
      groups.set(key, {
        key,
        name: brand?.[0] || r.name,
        brand,
        category,
        essential,
        items: [],
        alerts: [],
      });
    const g = groups.get(key);
    g.items.push(r);
    r.group = g;
  }
  // Keep duplicates in history but exclude them from cycle calculations.
  for (const g of groups.values()) {
    const distinct = [];
    for (const r of g.items) {
      const prev = distinct.at(-1);
      if (prev && prev.t - r.t <= 2 * day && prev.value === r.value) {
        if (!g.duplicate) {
          g.duplicate = true;
          g.alerts.push([
            "Possible duplicate",
            money(r.value) +
              " charged on " +
              date(r.t) +
              " and " +
              date(prev.t) +
              ".",
            "copy",
          ]);
        }
      } else distinct.push(r);
    }
    const [last, prev] = distinct;
    g.value = last.value;
    // Compare up to six recent intervals. At least 60% must fit one cycle.
    const gaps = distinct.slice(1, 7).map((r, i) => (distinct[i].t - r.t) / day);
    const cycle = [
      [7, 1, "Weekly", 0],
      [30, 4, "Monthly", 1],
      [91, 6, "Quarterly", 3],
      [365, 7, "Yearly", 12],
    ].find(
      ([days, tol]) =>
        gaps.length &&
        gaps.filter((v) => Math.abs(v - days) <= tol).length >=
          Math.ceil(0.6 * gaps.length),
    );
    // A period of zero represents a weekly cycle. Other periods count calendar months.
    if (cycle) {
      g.period = cycle[3];
      g.frequency = cycle[2];
      g.next = (n) =>
        g.period ? shift(last.t, n * g.period) : last.t + n * 7 * day;
      g.due = g.next(1);
      g.active = g.due >= today - 3 * day;
      g.annual = g.value * (g.period ? 12 / g.period : 52);
      if (last.value > prev.value + 0.005)
        g.alerts.push([
          "Price increase",
          money(prev.value) +
            " on " +
            date(prev.t) +
            " to " +
            money(last.value) +
            " on " +
            date(last.t) +
            " (+" +
            Math.round(100 * (last.value / prev.value - 1)) +
            "%).",
          "up",
        ]);
    }
    if (prev && last.value > 2 * prev.value)
      g.alerts.push([
        "Unusual amount",
        money(last.value) + " is over twice the previous charge.",
        "Alerts",
      ]);
  }
  return [...groups.values()];
}
