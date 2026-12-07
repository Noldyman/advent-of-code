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

function testInstruction(instruction: string, barcode: string) {
  let currInstrunction = instruction;
  const instructionLength = instruction.length;

  outer: for (
    let i = instructionLength;
    i < barcode.length;
    i += instructionLength
  ) {
    let newInstruction = "";
    for (let y = 0; y < instructionLength; y++) {
      if (!barcode[i + y]) {
        continue outer;
      } else if (currInstrunction[y] === barcode[i + y]) {
        newInstruction += currInstrunction[y];
      } else if (currInstrunction[y] === "?") {
        newInstruction += barcode[i + y];
      } else if (barcode[i + y] === "?") {
        newInstruction += currInstrunction[y];
      } else {
        return false;
      }
    }
    currInstrunction = newInstruction;
  }
  return true;
}

function getInstructionsCount(barcode: string) {
  let currString = "";
  for (let i = 0; i < barcode.length; i++) {
    currString += barcode[i];
    const match = testInstruction(currString, barcode);
    if (match) {
      return currString.length;
    }
  }
  return currString.length;
}

function getTotalMultipleBarcodes() {
  let total = 0;
  multipleBarcodes.forEach((barcode) => {
    total += getInstructionsCount(barcode);
  });
  return total;
}

console.log(`Answer to Q4 A: ${getTotalMultipleBarcodes()}`);
console.log(`Answer to Q4 B: ${getInstructionsCount(singleBarcode)}`);
