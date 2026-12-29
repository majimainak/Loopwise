// Compose the dashboard, including the sample statement summary.

function overview() {
  return /* HTML */ `
    ${ran ? report() : ""}
    <div class="grid home">
      <section class="hero">
        <div class="more">
          <div>
            <p>Estimated monthly spend</p>
            <div class="big">${money(sum(active.map((g) => g.annual)) / 12)}</div>
          </div>
          ${select([3, 6], span, "span", "months")}
        </div>
        ${chart()}
        <div class="stats">
          <div>
            <small>Active payments</small>
            <b>${active.length}</b>
          </div>
          <div>
            <small>Protected</small>
            <b>${active.filter((g) => g.essential).length}</b>
          </div>
          <div>
            <small>Annual estimate</small>
            <b>${money(sum(active.map((g) => g.annual)))}</b>
          </div>
        </div>
      </section>
      ${lab()}
      <div class="stack primaryStack">
        <section>
          ${title("Recurring payments", link("Payments", "View all"))}${table(active.slice(0, 5))}
        </section>
        <section>
          ${title("Alerts", link("Alerts", "Review all"))}${notices(3)}
        </section>
      </div>
      <div class="stack sideStack">
        ${health()}
        <section>
          ${title("Upcoming payments", link("Calendar", "Calendar"))}${upcoming(2)}
        </section>
      </div>
    </div>
  `;
}

function report() {
  return /* HTML */ `
    <div class="report" role="status">
      <div>
        <b>Sample statement analyzed</b>
        <small>
          ${rows.length} transactions · ${active.length} recurring payments ·
          ${alerts.length} alerts · ${active.filter((g) => g.essential).length}
          protected
        </small>
      </div>
      ${link("Alerts", "Inspect alerts")}${link("Savings", "Simulate savings")}
      <button aria-label="Dismiss" class="link" onclick="ran=false;render()">
        ${icon("close")}
      </button>
    </div>
  `;
}
