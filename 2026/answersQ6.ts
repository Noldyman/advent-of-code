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

function getCoordinates(value: string, currGrid: string[][]) {
  const rowIndex = currGrid.findIndex((row) => row.includes(value));
  const cellIndex = currGrid[rowIndex].findIndex((cell) => cell === value);
  return { x: cellIndex + 1, y: currGrid.length - rowIndex };
}

function validateOrientation(testGrid: string[][]) {
  const fixedCoordinates = {
    "1": [47, 30],
    "2": [29, 59],
    "3": [56, 35],
  };

  const coordinatesOne = getCoordinates("1", testGrid);
  const xDiff = coordinatesOne.x - fixedCoordinates["1"][0];
  const yDiff = coordinatesOne.y - fixedCoordinates["1"][1];

  let match = true;
  for (const i of ["2", "3"]) {
    const { x, y } = getCoordinates(i, testGrid);

    if (
      xDiff !== x - fixedCoordinates[i as "2" | "3"]?.[0] ||
      yDiff !== y - fixedCoordinates[i as "2" | "3"]?.[1]
    ) {
      match = false;
    }
  }
  return { match, xDiff, yDiff };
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
while (!validateOrientation(rotatedGrid).match) {
  const newRotatedGrid = rotateGrid(rotatedGrid);
  rotatedGrid = newRotatedGrid;
}
const { xDiff, yDiff } = validateOrientation(rotatedGrid);
const { x, y } = getCoordinates("2026", rotatedGrid);
const coordinate = `${x + Math.abs(xDiff)},${y + Math.abs(yDiff)}`;

console.log(`Answer to Q6 A: ${middleLightId}`);
console.log(`Answer to Q6 A: ${coordinate}`);
