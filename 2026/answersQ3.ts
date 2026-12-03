import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ3.txt"),
  "utf-8",
);
const rows = input.split("\n").filter((r) => !!r);

let alignedSquareCount = 0;
let rotatedSquareCount = 0;

for (let y = 0; y < rows.length; y++) {
  const row = rows[y];
  for (let x = 0; x < row.length; x++) {
    if (row[x] === ".") {
      continue;
    }

    // Aligned squares
    for (let i = x + 1; i < row.length; i++) {
      if (
        row[i] === "#" &&
        rows[y + i - x]?.[x] === "#" &&
        rows[y + i - x]?.[i] === "#"
      ) {
        alignedSquareCount += 1;
      }
    }

    // RotatedSquares
    for (let yIn = y + 1; yIn < rows.length; yIn++) {
      const rowIn = rows[yIn];
      for (let xIn = x + 1; xIn < rowIn.length; xIn++) {
        if (rowIn[xIn] === ".") {
          continue;
        }

        const yDiff = yIn - y;
        const xDiff = xIn - x;

        const candidate1 = rows[yIn + xDiff]?.[xIn - yDiff];
        const candidate2 = rows[yIn + xDiff - yDiff]?.[xIn - yDiff - xDiff];
        if (candidate1 + candidate2 === "##") {
          rotatedSquareCount += 1;
        }
      }
    }
  }
}

let totalSquareCount = alignedSquareCount + rotatedSquareCount;

console.log(`Answer to Q3A: ${alignedSquareCount}`);
console.log(`Answer to Q3B: ${totalSquareCount}`);
