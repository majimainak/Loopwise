// Build fictional transactions relative to today, including a price change and two equal Spotify debits.

function demo() {
  const rows = [];
  [649, 119, 1675, 149, 299, 130, 799, 4500, 930].forEach((amount, i) => {
    const due = today + [2, 4, 6, 9, 11, 14, 18, 21, 25][i] * day;
    for (let j = 1; j <= 13; j++) {
      if (i === 2 && [4, 5, 10].includes(j)) continue;
      const name = i === 0 && j % 2 ? "NETFLIX.COM" : brands[i][0];
      const value =
        i === 0 && j > 1
          ? 499
          : i === 8
            ? [930, 510, 890, 630, 1120, 740, 650][(j - 1) % 7]
            : amount;
      rows.push({ t: shift(due, -j), name, value });
      if (i === 1 && j === 1) rows.push({ t: shift(due, -j) - day, name, value });
    }
  });
  rows.push({ t: today - day, name: "Swiggy", value: 385 });
  return rows;
}

