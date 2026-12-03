import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ3.txt"),
  "utf-8",
);
const rows = input.split("\n").filter((r) => !!r);

let squareCount = 0;

for (let y = 0; y < rows.length; y++) {
  const row = rows[y];
  for (let x = 0; x < row.length; x++) {
    if (row[x] === ".") {
      continue;
    }

    for (let i = x + 1; i < row.length; i++) {
      if (
        row[i] === "#" &&
        rows[y + i - x]?.[x] === "#" &&
        rows[y + i - x]?.[i] === "#"
      ) {
        squareCount += 1;
      }
    }
  }
}
console.log(`Answer to Q3A: ${squareCount}`);
