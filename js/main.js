// Start here. Route each navigation choice to a screen and refresh its results.

function go(p) {
  page = p;
  render();
  scrollTo(0, 0);
}

function render() {
  prepare();
  $("nav").innerHTML = [
    "Overview",
    "Payments",
    "Calendar",
    "Activity",
    "Savings",
  ]
    .map(
      (n) => /* HTML */ `
        <button class="${page === n ? "active" : ""}" onclick="go('${n}')">
          ${icon(n)}${n}
        </button>
      `,
    )
    .join("");
  $("aside").innerHTML = /* HTML */ `
    <button aria-label="Alerts" onclick="go('Alerts')">
      ${icon("bell")}${alerts.length ? /* HTML */ ` <sup></sup> ` : ""}
    </button>
    <button aria-label="About Loopwise" onclick="aboutDemo()">?</button>
  `;
  const body = {
    Calendar: calendar,
    Overview: overview,
    Payments: paymentsPage,
    Activity: activityPage,
    Alerts: alertsPage,
    Savings: savings,
  };
  $("main").innerHTML = /* HTML */ `
    <div class="head">
      <div>
        <h1>${page}</h1>
        <p>
          ${date(today, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          ·
          ${account === -2 ? "Local CSV" : "Simulated account"}
        </p>
      </div>
      <div class="accountActions">
      <button class="csv" onclick="importer()">${icon("upload")} Import CSV</button>
      <button class="primary" onclick="accountPicker()">
        ${account >= 0 ? banks[account] + " demo" : account === -1 ? "Pitch sample" : "Test CSV"} ⌄
      </button></div>
    </div>
    ${body[page]()}
  `;
  if (page === "Activity") showLedger();
}
rows = initialRows(account);
render();

function resetDemo() {
  if (!confirm("Reset this example and discard its edits?")) return;
  switchAccount(account === -2 ? 0 : account, null, true);
}

function aboutDemo() {
  show("About Loopwise", `
    <p>Loopwise groups recurring debits, estimates renewals and flags changes.
    Team Loopless built this interactive demonstration for Showdownn.</p>
    <h2>Try it in a minute</h2>
    <p>Choose the SBI demo. Run Price rise and Duplicate.
    Open the alerts to compare charges, then protect a bill and check Savings.</p>
    <p>Click Activity to edit a debit. Choose Pitch sample in the account menu
    to explore the 116 transactions in our presentation.</p>
    <h2>Privacy</h2>
    <p>No bank is connected. SMS examples are typed manually.
    The simulator keeps your changes in memory on this page. Reload to clear them.
    No real payment can be cancelled here.</p>
    <button class="primary" onclick="switchAccount(-1)">Open pitch sample</button>
  `);
}

if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
