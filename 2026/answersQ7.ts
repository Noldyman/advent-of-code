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

const wrongAt = instructions.findIndex((l) => l[2] === "at" && l.length !== 4);
const wrongbetw = instructions.findIndex(
  (l) => l[2] === "between" && l.length !== 6,
);
const wrongFrom = instructions.findIndex(
  (l) => l[3] === "from" && l.length !== 5,
);
console.log(wrongAt, wrongbetw, wrongFrom);

// type Coordinate = [number, number];
// const coordinates: { [k: string]: Coordinate } = {};
// while (!coordinates["SHOVEL"] || !coordinates["X"]) {
//   for (const instruction of instructions) {
//     // console.log("again", Object.keys(coordinates).length);
//     const id = instruction[0];
//     // if (!!coordinates[id]) {
//     //   continue inner;
//     // }

//     const coordsId = coordinates[id];
//     if (instruction[2] === "at") {
//       if (!!coordsId) {
//         continue;
//       }

//       coordinates[id] = instruction[3].split(",").map(Number) as Coordinate;
//     } else if (instruction[2] === "between") {
//       //   console.log("between", id);
//       const idA = instruction[3];
//       const idB = instruction[5];
//       const coordsIdA = coordinates[idA];
//       const coordsIdB = coordinates[idB];

//       if (!coordsId && !!coordsIdA && !!coordsIdB) {
//         // console.log("between 1");
//         coordinates[id] = [
//           (coordsIdA[0] + coordsIdB[0]) / 2,
//           (coordsIdA[1] + coordsIdB[1]) / 2,
//         ];
//       } else if (!coordsIdA && !!coordsId && !!coordsIdB) {
//         // console.log("between 2");
//         const xDiff = coordsIdB[0] - coordsId[0];
//         const yDiff = coordsIdB[1] - coordsId[1];

//         coordinates[idA] = [coordsId[0] + xDiff, coordsId[1] + yDiff];
//       } else if (!coordsIdB && !!coordsId && !!coordsIdA) {
//         // console.log("between 3");
//         const xDiff = coordsIdA[0] - coordsId[0];
//         const yDiff = coordsIdA[1] - coordsId[1];

//         coordinates[idB] = [coordsId[0] + xDiff, coordsId[1] + yDiff];
//       }
//     } else if (instruction[3] === "from") {
//       //   console.log("from", id);
//       const fromId = instruction[4];
//       const fromCoords = coordinates[fromId];
//       const coordDiffs = instruction[2].split(",").map(Number) as Coordinate;
//       if (!coordsId && !!fromCoords) {
//         // console.log("from 1");
//         coordinates[id] = [
//           fromCoords[0] + coordDiffs[0],
//           fromCoords[1] + coordDiffs[1],
//         ];
//       } else if (!!coordsId && !fromCoords) {
//         // console.log("from 2");
//         coordinates[fromId] = [
//           coordsId[0] - coordDiffs[0],
//           coordsId[1] - coordDiffs[1],
//         ];
//       }
//     }
//   }
// }

// // console.log(JSON.stringify(coordinates));
// console.log(`Answer to Q7 A: ${coordinates["SHOVEL"]}`);
// console.log(`Answer to Q7 B: ${coordinates["X"]}`);
