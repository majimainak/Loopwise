const reviewAdvice = {
  up: "Compare your plan or bill with the previous period. Variable bills can change normally.",
  copy: "Two equal debits to the same merchant occurred within two days. Check both receipts and any refunds.",
  Alerts:
    "The latest amount exceeds twice the prior debit. Check for a plan change or a one-time purchase.",
};

// Display the score, explain each deduction and calculate the merchant review priority.

function health() {
  const score = healthScore(),
    valid = active.length > 0;
  return /* HTML */ `
    <section class="health">
      <button class="healthBtn" onclick="explainScore()">
        <div class="ring" style="--score:${valid ? score : 0}%">
          <strong>${valid ? score : "—"}</strong>
        </div>
        <div>
          <h2>Payment health</h2>
          <small>
            ${valid ? score + " / 100 · " + alerts.length + (alerts.length === 1 ? " alert" : " alerts") : "No active cycles detected"}
          </small>
          <span class="how">How it’s calculated</span>
        </div>
      </button>
    </section>
  `;
}

function explainScore() {
  show(
    "Payment health",
    /* HTML */ `
      <p>
        This demo score measures recurring payment patterns only. It cannot
        assess affordability or creditworthiness.
      </p>
      <p>
        With at least one active cycle, start at 100. Subtract 10 per increase,
        15 per possible duplicate and 20 for an amount over twice the previous
        charge. Multiple rules can apply. The minimum is zero.
      </p>
      ${alerts
        .map(
          ([g, t, r, i]) => /* HTML */ `
            <div class="row">
              <span>
                ${safe(g.name)}
                <small>${t}</small>
              </span>
              <b>−${weights[i]}</b>
            </div>
          `,
        )
        .join("")}
      <h2>${active.length ? healthScore() + " / 100" : "Insufficient data"}</h2>
      <br />
      ${link("Alerts", "Review alerts").replace('onclick="', 'onclick="modal.close();')}
    `,
  );
}

function explainRisk(g) {
  if (!g.alerts.length) return "";
  const risk = Math.min(100, penalty(g) * 4);
  return /* HTML */ `
    <div class="risk">
      <b>Review priority · ${risk}/100</b>
      <small>
        Each health point deducted adds 4 priority points, capped at 100. This
        is a rule-based ranking, not a fraud probability.
      </small>
      ${g.alerts
        .map(
          ([t, r, i]) => /* HTML */ `
            <p>
              <b>${t} · +${weights[i] * 4}</b>
              <br />
              ${r}
            </p>
            <small>${reviewAdvice[i]}</small>
          `,
        )
        .join("")}
    </div>
  `;
}
