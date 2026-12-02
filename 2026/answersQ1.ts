import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ1.txt"),
  "utf-8",
);
const idArr = input
  .split("\n")
  .map((s) => s.trim())
  .filter((s) => !!s);

const idCount: { [id: string]: number } = {};

for (const id of idArr) {
  if (idCount[id]) {
    idCount[id] += 1;
  } else {
    idCount[id] = 1;
  }
}

function getIdProduct(occurance: "most" | "least") {
  const sorted = Object.entries(idCount).sort((entry1, entry2) => {
    if (occurance === "most") {
      return entry2[1] - entry1[1];
    }
    return entry1[1] - entry2[1];
  });

  return (
    parseInt(sorted[0][0]) * parseInt(sorted[1][0]) * parseInt(sorted[2][0])
  );
}

console.log(`Answer to Q1A: ${getIdProduct("most")}`);
console.log(`Answer to Q1B: ${getIdProduct("least")}`);
