// Shared buttons, merchant logos, selectors and the reusable dialog.

const paths = {
  Calendar: "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h2m4 0h2",
  Overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  Payments: "M3 8l4-4m-4 4 4 4M3 8h17M21 16l-4-4m4 4-4 4M21 16H4",
  Activity: "M4 3h16v18H4zM8 8h8M8 12h8M8 16h5",
  Savings: "M3 8h18v12H3zM4 8V6l13-3v5m4 4h-6v4h6",
  Alerts: "M12 2l9 4v6q-1 6-9 10-8-4-9-10V6zM12 8v4m0 4h.01",
  bell: "M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4zM10 21h4",
  upload: "M12 16V3m-5 5 5-5 5 5M3 15v6h18v-6",
  up: "M2 17l7-7 4 4 8-9m-6 0h6v6",
  copy: "M8 8h13v13H8zM4 16H3V3h13v1",
  close: "M5 5l14 14M19 5 5 19",
};
const icon = (n) => /* HTML */ `
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="1.8"
  >
    <path d="${paths[n]}" />
  </svg>
`;
function logo(g) {
  let [, , bg, letter] = g.brand || [
    0,
    0,
    "#477b77",
    safe(g.name[0].toUpperCase()),
  ];
  if (letter === "S" && g.brand)
    letter = /* HTML */ `
      <svg
        width="31"
        height="31"
        viewBox="0 0 32 32"
        fill="none"
        stroke="#101b15"
        stroke-width="3"
        stroke-linecap="round"
      >
        <path d="M5 10Q16 6 27 12M6 16Q16 12 25 18M8 22Q16 19 23 23" />
      </svg>
    `;
  if (g.name === "YouTube Premium")
    letter = /* HTML */ `
      <span
        style="background:red;color:white;font-size:12px;padding:3px 7px;border-radius:5px"
      >
        ▶
      </span>
    `;
  return /* HTML */ `
    <span
      class="logo"
      style="background:${bg};color:${{ Netflix: "#ed142a", "Google One": "#357bea" }[g.name] || "white"}"
    >
      ${letter}
    </span>
  `;
}
const empty = /* HTML */ `
  <p class="empty">Nothing to show here yet.</p>
`;
const link = (p, t = "View all") => /* HTML */ `
  <button class="link" onclick="go('${p}')">${t}</button>
`;
const title = (t, extra = "") => /* HTML */ `
  <div class="more">
    <h2>${t}</h2>
    ${extra}
  </div>
`;
const detail = (g) => 'onclick="details(' + groups.indexOf(g) + ')"';
const merchant = (g, sub) => /* HTML */ `
  <div class="cell">
    ${logo(g)}
    <div>
      <b>${safe(g.name)}</b>
      <small>${sub}</small>
    </div>
  </div>
`;
const select = (values, value, change, suffix) => /* HTML */ `
  <select aria-label="Time range" onchange="${change}=+this.value;render()">
    ${values
      .map(
        (n) => /* HTML */ `
          <option value="${n}" ${value === n ? "selected" : ""}>
            ${n} ${suffix}
          </option>
        `,
      )
      .join("")}
  </select>
`;
const modal = $("dialog");
function show(name, content) {
  modal.innerHTML =
    title(
      name,
      /* HTML */ `
        <button aria-label="Close" onclick="modal.close()">
          ${icon("close")}
        </button>
      `,
    ) + content;
  modal.showModal();
  modal.scrollTop = 0;
}
