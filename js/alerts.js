// Display the rules that fired, ordered by review priority.

function alertsPage() {
  return /* HTML */ `
    <section>
      ${title("Review flagged charges")}
      <p>These patterns may be legitimate. Open a charge to check its history.</p>
      ${notices()}
    </section>
  `;
}

function notices(limit) {
  return (
    alerts
      .slice(0, limit)
      .map(
        ([g, t, reason, i]) => /* HTML */ `
          <button class="row notice" ${detail(g)}>
            <span class="symbol ${i === "up" ? "warn" : "red"}">${icon(i)}</span>
            <div>
              <b>${t}</b>
              <small>${safe(g.name)} · ${reason}</small>
            </div>
          </button>
        `,
      )
      .join("") ||
    /* HTML */ `
      <p>No alerts detected.</p>
    `
  );
}
