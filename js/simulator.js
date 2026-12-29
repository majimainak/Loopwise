// Each fictional account remembers its own session.
const banks = ["SBI", "HDFC", "ICICI", "Axis"];
const plans = [
  [
    ["Netflix", 499],
    ["Spotify", 119],
    ["Home EMI", 4500],
  ],
  [
    ["City Gym", 650],
    ["Google One", 130],
    ["Rent", 7900],
  ],
  [
    ["YouTube Premium", 149],
    ["Airtel", 799],
    ["Music Club", 250],
  ],
  [
    ["Adobe Creative Cloud", 1675],
    ["Amazon Prime", 299],
    ["Insurance", 1250],
  ],
];
const accounts = new Map();
let account = 0;
let feedback = "";

function initialRows(index) {
  const history = [];
  plans[index].forEach(([name, value], position) => {
    for (let month = position === 1 ? 0 : 1; month <= 6; month++) {
      // A fictional older plan and varying historical debits make the chart meaningful.
      const changes = [0, 0, 0, 45, 30, -70, -90];
      const cost = position === 0 ? value + changes[month] : value;
      history.push({ name, value: cost, t: shift(today - position * day, -month) });
    }
  });
  return history;
}

function switchAccount(index, imported = null, reset = false) {
  if (account >= 0 && !reset)
    accounts.set(account, { rows, overrides, chosen });
  if (reset) accounts.delete(index);
  const saved = accounts.get(index);
  account = index;
  rows =
    imported || saved?.rows || (index === -1 ? demo() : initialRows(index));
  overrides = saved?.overrides || new Map();
  chosen = saved?.chosen || new Set();
  feedback = "";
  selectedDay = today;
  ran = index === -1;
  modal.close();
  go("Overview");
}

function accountPicker() {
  show(
    "Simulated accounts",
    `
 <p>Choose a fictional history. No bank login is needed. Changes last for this session.</p>
 ${banks.map((bank, i) => `<button class="bank" onclick="switchAccount(${i})"><b>${bank} demo</b><small>${plans[i][0][0]} · ${plans[i][1][0]}</small></button>`).join("")}
 <button class="bank" onclick="switchAccount(-1)">Pitch sample · 116 transactions</button>
 <button onclick="importer()">Import test CSV</button>
 <button onclick="resetDemo()">Reset demo</button>`,
  );
}

function lab() {
  return `<section class="lab">
 <div class="more"><h2>Payment simulator</h2><button class="link" onclick="resetDemo()">Reset</button></div>
 <p>Try a fictional payment. No bank is connected.</p>
 ${
   account < 0
     ? ""
     : `<div class="quick">
 <button onclick="simulate(0)">Price rise</button>
 <button onclick="simulate(1)">Duplicate</button>
 <button onclick="simulate(2)">Bill spike</button></div>`
 }
 <div role="status" class="result">${feedback || "Choose a scenario or add your own debit to see what changes."}</div>
 <div class="actions"><button class="primary" onclick="editDebit()">+ Add debit</button>
 <button onclick="messageForm()">Try SMS text</button></div></section>`;
}

function simulate(kind) {
  const [name, base] = plans[account][kind];
  const latest = rows.find((r) => r.name === name);
  const value =
    kind === 1 ? latest?.value || base : kind === 0 ? base + 150 : base * 2.2;
  if (latest && latest.t === today && kind !== 1 && latest.value === +value.toFixed(2)) {
    feedback = "Already applied. Reset the demo to run it again.";
    render();
    return;
  }
  record({ name, t: today, value: +value.toFixed(2) });
}

function record(entry, index = -1) {
  const old = sum(active.map((g) => g.annual)) / 12;
  if (index === -1) rows.unshift(entry);
  else rows[index] = entry;
  prepare();
  const current = sum(active.map((g) => g.annual)) / 12;
  const group = entry.group;
  const reasons =
    group.alerts.map((item) => item[0]).join(" · ") ||
    "No alert for this merchant";
  feedback = `<b>${safe(entry.name)} · ${money(entry.value)}</b><div>${reasons}</div>
 <small>Monthly estimate: ${money(old)} → ${money(current)}</small>
 <button class="link" onclick="details(${groups.indexOf(group)})">Review history</button>`;
  modal.close();
  go("Overview");
}

function editDebit(index = -1, suggestion = null) {
  const item = rows[index] || suggestion || { name: "", value: "", t: today };
  const iso = (t) => new Date(t).toISOString().slice(0, 10);
  show(
    index === -1 ? "Add a fictional debit" : "Edit debit",
    `
 <form id="debit">
 <label>Merchant<input id="merchant" required maxlength="80" placeholder="Music Club"></label>
 <label>Amount in INR<input id="amount" type="number" min="0.01" max="999999999" step="0.01" required></label>
 <label>Date<input id="when" type="date" required min="2000-01-01" max="${iso(today)}"></label>
 <button class="primary">Save debit</button>
 ${index < 0 ? "" : '<button type="button" id="remove">Remove debit</button>'}</form>`,
  );
  $("#merchant").value = item.name;
  $("#amount").value = item.value;
  $("#when").value = iso(item.t);
  $("#debit").onsubmit = (event) => {
    event.preventDefault();
    const name = $("#merchant").value.trim();
    if (!name) return $("#merchant").focus();
    record(
      {
        name,
        value: Number($("#amount").value),
        t: Date.parse($("#when").value),
      },
      index,
    );
  };
  if (index >= 0)
    $("#remove").onclick = () => {
      rows.splice(index, 1);
      feedback = "Debit removed. Estimates updated.";
      modal.close();
      go("Overview");
    };
}

function messageForm() {
  show(
    "Try a fictional SMS",
    `<p>Use sample text only. Never paste account details or OTPs.</p>
 <label>Message<input id="msg" maxlength="180" value="Paid ₹649 to Netflix"></label>
 <p role="alert" id="warning"></p>
 <button class="primary" onclick="previewText()">Preview debit</button>`,
  );
}

function previewText() {
  const text = $("#msg").value.trim();
  const match = text.match(
    /^(?:paid|sent)\s+(?:₹|inr|rs\.?)\s*([\d,]+(?:\.\d{1,2})?)\s+to\s+(.{1,80})$/i,
  );
  if (!match || /otp|password|pin\b|failed|refunded|pending/i.test(text)) {
    $("#warning").textContent = "Try Paid ₹199 to Music Club.";
    return;
  }
  editDebit(-1, {
    name: match[2],
    value: Number(match[1].replaceAll(",", "")),
    t: today,
  });
}
