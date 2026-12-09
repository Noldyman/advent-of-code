import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ9.txt"),
  "utf-8",
);

const grid = input
  .split("\n")
  .filter((l) => !!l)
  .map((l) => l.split(""));

type PossibleConnections = {
  top: boolean;
  right: boolean;
  bottom: boolean;
  left: boolean;
};

function getNewTrace(possibleConnections: PossibleConnections) {
  let optionsCount = 0;
  Object.values(possibleConnections).forEach((can) => {
    if (can) {
      optionsCount += 1;
    }
  });
  if (optionsCount !== 2) {
    return;
  }

  const { top, right, bottom, left } = possibleConnections;

  if (top && bottom) {
    return "|";
  } else if (right && left) {
    return "-";
  } else if (top && right) {
    return "L";
  } else if (top && left) {
    return "J";
  } else if (bottom && left) {
    return "7";
  } else if (bottom && right) {
    return "F";
  }
}

let done = false;
let count = 0;
while (!done) {
  let newDone = true;
  count += 1;

  yLoop: for (let y = 0; y < grid.length; y++) {
    xLoop: for (let x = 0; x < grid[0].length; x++) {
      if (grid[y][x] !== ".") {
        continue xLoop;
      }

      const adjacent = {
        top: grid[y - 1]?.[x],
        right: grid[y][x + 1],
        bottom: grid[y + 1]?.[x],
        left: grid[y][x - 1],
      };

      const canConnect = {
        top: ["|", "F", "7"].includes(adjacent.top),
        right: ["-", "7", "J"].includes(adjacent.right),
        bottom: ["|", "L", "J"].includes(adjacent.bottom),
        left: ["-", "F", "L"].includes(adjacent.left),
      };

      let newTrace = getNewTrace(canConnect);
      if (!newTrace) {
        canConnect.top = canConnect.top || adjacent.top === ".";
        canConnect.right = canConnect.right || adjacent.right === ".";
        canConnect.bottom = canConnect.bottom || adjacent.bottom === ".";
        canConnect.left = canConnect.left || adjacent.left === ".";
      }
      newTrace = getNewTrace(canConnect);

      if (newTrace) {
        newDone = false;
        grid[y][x] = newTrace;
      }
    }
  }

  done = newDone;
}

function getPrintTime(grid: string[][]) {
  const printTimes = {
    "|": 2,
    "-": 3,
    F: 5,
    "7": 7,
    L: 11,
    J: 13,
  };
  const xFactor = 1000;
  const yFactor = 1;

  let totalTime = 0;
  yLoop: for (let y = 0; y < grid.length; y++) {
    xLoop: for (let x = 0; x < grid[0].length; x++) {
      const current = grid[y][x] as keyof typeof printTimes;
      if ([".", "#"].includes(current)) {
        continue xLoop;
      }
      const factor = 1 + y * yFactor + x * xFactor;
      totalTime += printTimes[current] * factor;
    }
  }
  return totalTime;
}

console.log(`Answer to Q9A: ${getPrintTime(grid)}`);
