import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ6.txt"),
  "utf-8",
);

const lightConnections: { [k: string]: Set<string> } = {};
function addOrEditConnection(a: string[], b: string[]) {
  for (const aa of a) {
    if (lightConnections[aa]) {
      for (const bb of b) {
        lightConnections[aa].add(bb);
      }
    } else {
      lightConnections[aa] = new Set(b);
    }
  }
}

function processInput() {
  const lines = input
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => !!l);

  for (const line of lines) {
    const [id, rest] = line.split("-");
    const connectionIds = rest.split(",");
    addOrEditConnection([id], connectionIds);
    addOrEditConnection(connectionIds, [id]);
  }
}

function createEmptyGrid(gridLength: number) {
  const grid: string[][] = [];
  for (let i = 0; i < gridLength; i++) {
    const newRow: string[] = [];
    for (let y = 0; y < gridLength; y++) {
      newRow.push("x");
    }
    grid.push(newRow);
  }
  return grid;
}

processInput();
const uniqueIds = Object.keys(lightConnections);
const gridLength = Math.sqrt(uniqueIds.length);
const grid = createEmptyGrid(gridLength);
const allocatedIds = new Set<string>();

const firstCorner =
  uniqueIds[uniqueIds.findIndex((id) => lightConnections[id].size === 2)];

grid[0][0] = firstCorner;
allocatedIds.add(firstCorner);

for (let i = 1; i < gridLength; i++) {
  const next =
    uniqueIds[
      uniqueIds.findIndex(
        (id) =>
          !allocatedIds.has(id) &&
          lightConnections[id].size <= 3 &&
          lightConnections[id].has(grid[i - 1][0]),
      )
    ];
  grid[i][0] = next;
  allocatedIds.add(next);
}

for (let rowInd = 0; rowInd < gridLength; rowInd++) {
  for (let cellInd = 1; cellInd < gridLength; cellInd++) {
    let next = "";
    if (rowInd === 0) {
      next =
        uniqueIds[
          uniqueIds.findIndex(
            (id) =>
              !allocatedIds.has(id) &&
              lightConnections[id].size <= 3 &&
              lightConnections[id].has(grid[rowInd][cellInd - 1]),
          )
        ];
    } else {
      next =
        uniqueIds[
          uniqueIds.findIndex(
            (id) =>
              !allocatedIds.has(id) &&
              lightConnections[id].has(grid[rowInd - 1][cellInd]) &&
              lightConnections[id].has(grid[rowInd][cellInd - 1]),
          )
        ];
    }

    grid[rowInd][cellInd] = next;
    allocatedIds.add(next);
  }
}

const middleIndex = Math.floor(gridLength / 2);
const middleLightId = grid[middleIndex][middleIndex];

function validateOrientation(testGrid: string[][]) {
  const fixedCoordinates = {
    "1": [47, 30],
    "2": [29, 59],
    "3": [56, 35],
  };
  // The light with ID 1 goes at coordinates 47,30.
  // The light with ID 2 goes at coordinates 29,59.
  // The light with ID 3 goes at coordinates 56,35.

  const rowIndexOne = testGrid.findIndex((row) => row.includes("1"));
  const cellIndexOne = testGrid[rowIndexOne].findIndex((cell) => cell === "1");
  const rowIndexTwo = testGrid.findIndex((row) => row.includes("2"));
  const cellIndexTwo = testGrid[rowIndexTwo].findIndex((cell) => cell === "2");
  const rowIndexThree = testGrid.findIndex((row) => row.includes("3"));
  const cellIndexThree = testGrid[rowIndexThree].findIndex(
    (cell) => cell === "3",
  );
  console.log("--------------------------");
  console.log("One", rowIndexOne, cellIndexOne);
  console.log("Two", rowIndexTwo, cellIndexTwo);
  console.log("Three", rowIndexThree, cellIndexThree);

  return (
    rowIndexTwo - rowIndexOne === 59 - 30 &&
    cellIndexTwo - cellIndexOne === 47 - 29 &&
    rowIndexThree - rowIndexOne === 35 - 30 &&
    cellIndexThree - cellIndexOne === 47 - 56
  );
}

function rotateGrid(startGrid: string[][]) {
  const newGrid = createEmptyGrid(gridLength);

  for (let rowIndex = 0; rowIndex < gridLength; rowIndex++) {
    for (let cellIndex = 0; cellIndex < gridLength; cellIndex++) {
      newGrid[gridLength - 1 - cellIndex][rowIndex] =
        startGrid[rowIndex][cellIndex];
    }
  }
  return newGrid;
}

let rotatedGrid = rotateGrid(grid);
while (!validateOrientation(rotatedGrid)) {
  const newRotatedGrid = rotateGrid(rotatedGrid);
  rotatedGrid = newRotatedGrid;
}

const rowIndex = rotatedGrid.findIndex((row) => row.includes("2026"));
const cellIndex = rotatedGrid[rowIndex].findIndex((cell) => cell === "2026");
const coordinate = `${cellIndex - 1},${rowIndex + 1}`;

console.log(`Answer to Q6 A: ${middleLightId}`);
console.log(`Answer to Q6 A: ${coordinate}`);
