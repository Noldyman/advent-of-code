import fs from "fs";
import path from "path";

const input = fs.readFileSync(
  path.join(import.meta.dirname, "inputs/inputQ7.txt"),
  "utf-8",
);
const instructions = input
  .split("\n")
  .filter((l) => !!l)
  .map((l) => l.trim().split(" "));

type Coordinate = [number, number];
const coordinates: { [k: string]: Coordinate } = {};

let lastCount: number | null = null;
while (lastCount === null || Object.keys(coordinates).length !== lastCount) {
  lastCount = Object.keys(coordinates).length;

  for (const instruction of instructions) {
    const id = instruction[0];

    const coordsId = coordinates[id];
    if (instruction[2] === "at") {
      if (!!coordsId) {
        continue;
      }

      coordinates[id] = instruction[3].split(",").map(Number) as Coordinate;
    } else if (instruction[2] === "between") {
      const idA = instruction[3];
      const idB = instruction[5];
      const coordsIdA = coordinates[idA];
      const coordsIdB = coordinates[idB];

      if (!coordsId && !!coordsIdA && !!coordsIdB) {
        coordinates[id] = [
          (coordsIdA[0] + coordsIdB[0]) / 2,
          (coordsIdA[1] + coordsIdB[1]) / 2,
        ];
      } else if (!coordsIdA && !!coordsId && !!coordsIdB) {
        const xDiff = coordsIdB[0] - coordsId[0];
        const yDiff = coordsIdB[1] - coordsId[1];

        coordinates[idA] = [coordsId[0] + xDiff, coordsId[1] + yDiff];
      } else if (!coordsIdB && !!coordsId && !!coordsIdA) {
        const xDiff = coordsIdA[0] - coordsId[0];
        const yDiff = coordsIdA[1] - coordsId[1];

        coordinates[idB] = [coordsId[0] + xDiff, coordsId[1] + yDiff];
      }
    } else if (instruction[3] === "from") {
      const fromId = instruction[4];
      const fromCoords = coordinates[fromId];
      const coordDiffs = instruction[2].split(",").map(Number) as Coordinate;
      if (!coordsId && !!fromCoords) {
        coordinates[id] = [
          fromCoords[0] + coordDiffs[0],
          fromCoords[1] + coordDiffs[1],
        ];
      } else if (!!coordsId && !fromCoords) {
        // console.log("from 2");
        coordinates[fromId] = [
          coordsId[0] - coordDiffs[0],
          coordsId[1] - coordDiffs[1],
        ];
      }
    }
  }
}

// type Range = [number, number];
// function plotCoordinates() {
//   const ids = Object.keys(coordinates);
//   const coords = Object.values(coordinates);
//   const xRange: Range = [coordinates[ids[0]][0], coordinates[ids[0]][0]];
//   const yRange: Range = [coordinates[ids[0]][1], coordinates[ids[0]][1]];

//   for (let i = 1; i < ids.length; i++) {
//     const [x, y] = coordinates[ids[i]];
//     if (x < xRange[0]) {
//       xRange[0] = x;
//     } else if (x > xRange[1]) {
//       xRange[1] = x;
//     }
//     if (y < yRange[0]) {
//       yRange[0] = y;
//     } else if (y > yRange[1]) {
//       yRange[1] = y;
//     }
//   }

//   let plot = "";
//   for (let y = yRange[0]; y <= yRange[1]; y++) {
//     for (let x = xRange[0]; x <= xRange[1]; x++) {
//       const hasValue = coords.findIndex((c) => c[0] === x && c[1] === y) !== -1;

//       plot += hasValue ? "#" : " ";
//     }
//     plot += "\n";
//   }

//   fs.writeFileSync(
//     path.join(import.meta.dirname, "outputs/plotQ7.txt"),
//     plot,
//     "utf-8",
//   );
// }
// plotCoordinates(); //Plotting is not the answer.

console.log(`Answer to Q7 A: ${coordinates["SHOVEL"]}`);
console.log(`Answer to Q7 B: ${coordinates["x"]}`);
