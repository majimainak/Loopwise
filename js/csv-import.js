// Read and validate the entire statement before replacing the current data.

function importer() {
  show(
    "Import transactions",
    /* HTML */ `
      <p>
        Choose a CSV with three columns in this order. Use positive INR debits,
        one per row. Use fictional or anonymised data only.
      </p>
      <pre>
date,merchant,amount
2026-10-10,Netflix,499
2026-11-10,Netflix,649</pre>
      <input type="file" accept=".csv" id="csv" />
      <p id="error" role="alert"></p>
      <p>
        The file is analysed in this browser. Refresh to clear your session.
      </p>
      <button class="primary" onclick="readCSV()">Analyze payments</button>
    `,
  );
}

function parseCSV(text) {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  if (
    head.toLowerCase().replace(/[" ]/g, "") !== "date,merchant,amount" ||
    !lines.length ||
    lines.length > 5000
  )
    throw Error("Use the sample headers and 1–5,000 rows.");
  return lines.map((line, i) => {
    const m = line.match(
      /^"?(\d{4}-\d\d-\d\d)"?\s*,\s*(?:"((?:[^"]|"")*)"|([^,"]+))\s*,\s*"?(\d+(?:\.\d{1,2})?)"?\s*$/,
    );
    const t = Date.parse(m?.[1]),
      name = (m?.[2] || m?.[3] || "").replaceAll('""', '"').trim();
    if (
      !name ||
      name.length > 100 ||
      !Number.isFinite(t) ||
      t > today ||
      new Date(t).toISOString().slice(0, 10) !== m[1] ||
      !(+m[4] > 0 && +m[4] < 1e10)
    )
      throw Error(
        "Check the date, merchant and amount on line " + (i + 2) + ".",
      );
    return { name, t, value: +m[4] };
  });
}

async function readCSV() {
  try {
    const file = $("#csv").files[0];
    if (!file || file.size > 1000000) throw Error("Choose a CSV up to 1 MB.");
    switchAccount(-2, parseCSV(await file.text()));
  } catch (e) {
    $("#error").textContent = e.message;
  }
}
