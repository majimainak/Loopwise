// Combine recorded charges and forecasts. The end of each month is exclusive.

function firstOf(t) {
  return t - (new Date(t).getUTCDate() - 1) * day;
}

function schedule(start, end) {
  const items = [];
  for (const r of rows)
    if (r.group.frequency && r.t >= start && r.t < end)
      items.push({ t: r.t, g: r.group, v: r.value, paid: true });
  for (const g of active)
    for (let i = 1; g.next(i) < end; i++) {
      const t = g.next(i);
      if (t >= today && t >= start) items.push({ t, g, v: g.value, paid: false });
    }
  return items.sort((a, b) => a.t - b.t);
}

function jump(m) {
  const start = shift(firstOf(selectedDay), m);
  selectedDay = schedule(start, shift(start, 1))[0]?.t ?? start;
  render();
}

function calendar() {
  const start = firstOf(selectedDay),
    end = shift(start, 1),
    items = schedule(start, end);
  const paid = items.filter((e) => e.paid),
    future = items.filter((e) => !e.paid);
  const chosenItems = items.filter((e) => e.t === selectedDay);
  let cells =
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      .map(
        (s) => /* HTML */ `
          <b>${s}</b>
        `,
      )
      .join("") +
    /* HTML */ `<div></div>`.repeat((new Date(start).getUTCDay() + 6) % 7);
  for (let t = start; t < end; t += day) {
    const matches = items.filter((e) => e.t === t);
    cells += /* HTML */ `
      <button
        aria-label="${date(t)}, ${matches.length}${matches.length === 1 ? " payment" : " payments"}"
        aria-pressed="${selectedDay === t}"
        class="${t === today ? "today" : ""}"
        onclick="selectedDay=${t};render()"
      >
        ${new Date(t).getUTCDate()}
        <span>
          ${matches
            .slice(0, 3)
            .map(
              (e) => /* HTML */ `
                <i class="${e.paid ? "paid" : "forecast"}"></i>
              `,
            )
            .join("")}
        </span>
      </button>
    `;
  }
  const list = (a) =>
    a
      .map(
        ({ t, g, v, paid }) => /* HTML */ `
          <button class="row" ${detail(g)}>
            ${merchant(g, date(t) + " · " + (paid ? "Recorded" : "Estimated"))}
            <b>${money(v)}</b>
          </button>
        `,
      )
      .join("");
  return /* HTML */ `
    <div class="grid">
      <section>
        ${title(
          date(start, { month: "long", year: "numeric" }),
          /* HTML */ `
            <div class="cell">
              <button onclick="jump(-1)" aria-label="Previous month">‹</button>
              <button onclick="selectedDay=today;render()">Today</button>
              <button onclick="jump(1)" aria-label="Next month">›</button>
            </div>
          `,
        )}
        <div class="calendar">${cells}</div>
        <div class="legend">
          <span>
            <i class="paid"></i>
            Recorded ${money(sum(paid.map((e) => e.v)))}
          </span>
          <span>
            <i class="forecast"></i>
            Forecast ${money(sum(future.map((e) => e.v)))}
          </span>
        </div>
      </section>
      <section>
        ${title(date(selectedDay, { weekday: "long", day: "numeric", month: "short" }))}${
          list(chosenItems) ||
          /* HTML */ `
            <p>No recurring payments on this date.</p>
          `
        }
        <br />
        ${title("This month")}${list(items) || empty}
      </section>
    </div>
  `;
}
