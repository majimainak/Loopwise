// Search the ledger by raw description, merchant or category.

function activityPage() {
  return /* HTML */ `
    <section>
      <p>Tap any debit to edit or remove it.</p>
      <input
        type="search"
        placeholder="Search merchant or category"
        aria-label="Search transactions"
        oninput="showLedger(this.value)"
      />
      <div id="ledger"></div>
    </section>
  `;
}

function showLedger(q = "") {
  $("#ledger").innerHTML =
    rows
      .filter((r) =>
        (r.name + " " + r.group.name + " " + r.group.category)
          .toLowerCase()
          .includes(q.toLowerCase()),
      )
      .map(
        (r) => /* HTML */ `
          <button class="row" onclick="editDebit(${rows.indexOf(r)})">
            ${merchant(r.group, safe(r.name) + " · " + r.group.category)}
            <div class="end">
              ${money(r.value)}
              <small>
                ${date(r.t, { day: "numeric", month: "short", year: "numeric" })}
              </small>
            </div>
          </button>
        `,
      )
      .join("") || empty;
}
