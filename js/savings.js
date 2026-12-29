// Estimate annual savings from selected nonessential payments without cancelling anything.

function savings() {
  return /* HTML */ `
    <section>
      ${title("Potential annual savings")}
      <div class="big">${money(sum([...chosen].map((g) => g.annual)))}</div>
      <p>
        Select payments to simulate cancellation. Protected payments are excluded.
        No payments will be cancelled.
      </p>
      ${
        active
          .filter((g) => !g.essential)
          .map(
            (g) => /* HTML */ `
              <label class="row">
                <div class="cell">
                  <input
                    type="checkbox"
                    ${chosen.has(g) ? "checked" : ""}
                    onchange="toggle(${groups.indexOf(g)})"
                  />
                  ${merchant(g, g.frequency)}
                </div>
                <b>${money(g.annual)}/yr</b>
              </label>
            `,
          )
          .join("") || empty
      }
    </section>
  `;
}

function toggle(i) {
  const g = groups[i];
  if (chosen.has(g)) chosen.delete(g);
  else if (!g.essential) chosen.add(g);
  render();
}
