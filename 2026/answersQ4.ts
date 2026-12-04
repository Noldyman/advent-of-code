import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ4.txt"),
  "utf-8",
);
const multipleBarcodes = input
  .split("\n")
  .map((b) => b.trim())
  .filter((b) => !!b);
const singleBarcode = multipleBarcodes.join("");

function testInstructions(instructions: string, barcode: string) {
  let crudeCandidate = instructions;
  while (crudeCandidate.length < barcode.length) {
    crudeCandidate += instructions;
  }
  const candidate = crudeCandidate.slice(0, barcode.length);

  if (barcode.includes("?")) {
    for (let i = 0; i < barcode.length; i++) {
      if (barcode[i] === "?") {
        continue;
      }
      if (barcode[i] !== candidate[i]) {
        return false;
      }
    }
    return true;
  }
  return candidate === barcode;
}

function getTotalInstructions(barcodes: string[]) {
  let totalInstructions = 0;
  outerLoop: for (const barcode of barcodes) {
    const uniqueColors = [...new Set(barcode.replaceAll("?", ""))];
    const length = uniqueColors.length;

    if (length <= 1) {
      totalInstructions += 1;
      continue outerLoop;
    }
    let lastCandidates: string[] = [];
    for (let i = 0; i < barcode.length; i++) {
      const newCandidates: string[] = [];
      if (barcode[i] !== "?") {
        if (i === 0) {
          newCandidates.push(barcode[i]);
        } else {
          lastCandidates.forEach((can) => {
            newCandidates.push(can + barcode[i]);
          });
        }
      } else {
        if (i === 0) {
          uniqueColors.forEach((col) => {
            newCandidates.push(col);
          });
        } else {
          lastCandidates.forEach((can) => {
            uniqueColors.forEach((col) => {
              newCandidates.push(can + col);
            });
          });
        }
      }

      for (const candidate of newCandidates) {
        if (testInstructions(candidate, barcode)) {
          totalInstructions += candidate.length;
          continue outerLoop;
        }
      }
      lastCandidates = [...newCandidates];
    }
  }
  return totalInstructions;
}

console.log(`Answer to Q4 A: ${getTotalInstructions(multipleBarcodes)}`);
console.log(`Answer to Q4 B: ${getTotalInstructions([singleBarcode])}`);
