// In-memory selections and derived results. Rebuild the dashboard after each change.

let rows = [],
  sample = true,
  page = "Overview",
  span = 6,
  horizon = 30,
  chosen = new Set(),
  groups,
  active,
  alerts,
  events;
let overrides = new Map();
let selectedDay = today,
  ran = false;
function prepare() {
  groups = analyze(rows);
  for (const g of groups) g.essential = overrides.get(g.key) ?? g.essential;
  chosen = new Set(
    groups.filter(
      (g) => g.active && !g.essential && [...chosen].some((c) => c.key === g.key),
    ),
  );
  active = groups.filter((g) => g.active).sort((a, b) => a.due - b.due);
  alerts = groups
    .flatMap((g) => g.alerts.map((a) => [g, ...a]))
    .sort((a, b) => penalty(b[0]) - penalty(a[0]));
  events = [];
  for (const g of active)
    for (let i = 1; g.next(i) < today + horizon * day; i++)
      if (g.next(i) >= today) events.push([g, g.next(i)]);
  events.sort((a, b) => a[1] - b[1]);
}
