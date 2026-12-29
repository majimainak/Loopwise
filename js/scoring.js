// Demo weights only. A larger deduction means a higher priority for manual review.

const weights = { up: 10, copy: 15, Alerts: 20 };
function penalty(g) {
  return sum(g.alerts.map((a) => weights[a[2]]));
}

function healthScore() {
  return Math.max(0, 100 - sum(groups.map(penalty)));
}
