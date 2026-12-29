// Draw completed months with an SVG curve. The points use a 600 by 128 coordinate system.

function chart() {
  const months = Array.from({ length: span }, (_, i) => shift(today, i - span));
  const data = months.map((t) =>
    sum(
      rows
        .filter((r) => r.group.frequency && month(t) === month(r.t))
        .map((r) => r.value),
    ),
  );
  const low = Math.min(...data),
    range = Math.max(...data) - low || 1;
  const pts = data.map((v, i) => [
    (i * 600) / (span - 1),
    104 - (89 * (v - low)) / range,
  ]);
  let d = "M" + pts[0];
  pts.slice(1).forEach(([x, y], i) => {
    const mid = (pts[i][0] + x) / 2;
    d += " C" + mid + " " + pts[i][1] + " " + mid + " " + y + " " + x + " " + y;
  });
  return /* HTML */ `
    <svg class="plot" viewBox="0 0 600 128" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lime" x2="0" y2="1">
          <stop stop-color="#bafa77" stop-opacity=".36" />
          <stop offset="1" stop-color="#bafa77" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 20H600M0 62H600M0 104H600"
        stroke="#ffffff24"
        stroke-dasharray="4 5"
      />
      <path d="${d} V128H0Z" fill="url(#lime)" />
      <path
        d="${d}"
        fill="none"
        stroke="#bffa81"
        stroke-width="3"
        vector-effect="non-scaling-stroke"
      />
      ${pts
        .map(
          ([x, y], i) => /* HTML */ `
            <circle
              cx="${x}"
              cy="${y}"
              r="4.5"
              fill="#c5fa88"
              stroke="#164b3a"
              stroke-width="2"
            >
              <title>
                ${date(months[i], { month: "long" })} · ${money(data[i])}
              </title>
            </circle>
          `,
        )
        .join("")}
    </svg>
    <div class="row axis" style="padding:0;border:none;font-size:13px">
      ${months
        .map(
          (t) => /* HTML */ `
            <span>${date(t, { month: "short" })}</span>
          `,
        )
        .join("")}
    </div>
  `;
}
