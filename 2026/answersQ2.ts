import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ2.txt"),
  "utf-8",
);
const initialInstructions = input.trim();

const sequence = "roygbv";
const startPosition = "r";

function countSteps(instructions: string) {
  let stepCount = 0;
  let position = startPosition;

  for (let i = 0; i < instructions.length; i++) {
    const target = instructions[i];
    const currIndex = sequence.indexOf(position);
    const nextIndex = sequence.indexOf(target);

    if (currIndex === nextIndex) {
      stepCount += sequence.length;
    } else if (nextIndex > currIndex) {
      stepCount += nextIndex - currIndex;
    } else {
      stepCount += sequence.length - currIndex + nextIndex;
    }
    position = target;
  }

  return stepCount;
}

function getFurthestInstruction(instructions: string, current: string) {
  if (instructions.includes(current)) {
    return current;
  }

  const currIndex = sequence.indexOf(current);
  let nextIndex = currIndex;

  while (true) {
    if (nextIndex === 0) {
      nextIndex = sequence.length - 1;
    } else {
      nextIndex -= 1;
    }

    const newTarget = sequence[nextIndex];
    if (instructions.includes(newTarget)) {
      return newTarget;
    }
  }
}

let ogInstructions = initialInstructions;
let rearrangedInstructions = "";
let currPosition = startPosition;

while (!!ogInstructions.length) {
  const nextFurthestPosition = getFurthestInstruction(
    ogInstructions,
    currPosition,
  );

  rearrangedInstructions += nextFurthestPosition;
  ogInstructions = ogInstructions.replace(nextFurthestPosition, "");
  currPosition = nextFurthestPosition;
}

console.log(`Answer A: ${countSteps(initialInstructions)}`);
console.log(`Answer B: ${countSteps(rearrangedInstructions)}`);
