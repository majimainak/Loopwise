// Show charge history and let the user protect a merchant from savings suggestions.

function details(i) {
  const g = groups[i];
  show(
    safe(g.name),
    /* HTML */ `
      <p>${g.category} · ${g.frequency || "No regular cycle"}</p>
      ${
        g.active
          ? /* HTML */ `
              <p>Estimated next charge · ${date(g.due)}</p>
            `
          : ""
      }${explainRisk(g)}
      <label>
        <input
          type="checkbox"
          ${g.essential ? "checked" : ""}
          onchange="protect(${i},this.checked)"
        />
        Protect as essential
      </label>
      <p>Protected payments stay out of the savings simulator.</p>
      <br />
      <h2>Payment history</h2>
      ${g.items
        .map(
          (r) => /* HTML */ `
            <div class="row">
              <div style="overflow-wrap:anywhere">
                ${safe(r.name)}
                <small>
                  ${date(r.t, { day: "numeric", month: "short", year: "numeric" })}
                </small>
              </div>
              <b>${money(r.value)}</b>
            </div>
          `,
        )
        .join("")}
    `,
  );
}

function protect(i, value) {
  overrides.set(groups[i].key, value);
  chosen.delete(groups[i]);
  render();
}
