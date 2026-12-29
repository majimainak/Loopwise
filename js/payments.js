// List detected payments and upcoming charges for the selected time window.

function paymentsPage() {
  return /* HTML */ `
    <div class="grid">
      <section>${title("Recurring payments")}${table(active)}</section>
      <section>
        ${title("Upcoming", select([7, 15, 30], horizon, "horizon", "days"))}
        <h2>${money(sum(events.map((e) => e[0].value)))}</h2>
        ${upcoming()}
      </section>
    </div>
  `;
}

function upcoming(limit) {
  return (
    events
      .slice(0, limit)
      .map(
        ([g, t]) => /* HTML */ `
          <button class="row" ${detail(g)}>
            ${merchant(g, g.category)}
            <div class="end">
              <b>${money(g.value)}</b>
              <small>
                ${date(t)} ·
                ${t === today ? "Today" : "in " + (t - today) / day + "d"}
              </small>
            </div>
          </button>
        `,
      )
      .join("") || empty
  );
}

function table(list) {
  return /* HTML */ `
    <div class="row table labels">
      <span>Merchant</span>
      <span class="category">Category</span>
      <span class="status">Status</span>
      <span class="end">Amount</span>
    </div>
    ${
      list
        .map(
          (g) => /* HTML */ `
            <button class="row table" ${detail(g)}>
              ${merchant(g, g.frequency)}
              <span class="category">${g.category}</span>
              <div class="status">
                <span class="tag ${g.alerts.length ? "warn" : ""}">
                  ${g.essential ? "Protected" : g.alerts.length ? "Review" : "Active"}
                </span>
              </div>
              <b class="end">${money(g.value)}</b>
            </button>
          `,
        )
        .join("") || empty
    }
  `;
}
