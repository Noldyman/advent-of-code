function add(value: number, addition: number) {
  if (value === 0) {
    return addition;
  }
  return parseInt(value.toString() + addition.toString());
}

function replace(value: number, from: string, to: string) {
  return parseInt(value.toString().replaceAll(from, to));
}

type Operation =
  | "[bksp]"
  | "[0->3]"
  | "[*6]"
  | "[7]"
  | "[oct]"
  | "[*8]"
  | "[1]"
  | "[1->9]"
  | "[/2]";

const operations: { [key in Operation]: (value: number) => number } = {
  "[bksp]": (value: number) => {
    if (value === 0) {
      return 0;
    }
    const valString = value.toString();
    const newValueString = valString.slice(0, valString.length - 1);
    if (!newValueString) {
      return 0;
    }
    return parseInt(newValueString);
  },
  "[0->3]": (value: number) => {
    return replace(value, "0", "3");
  },
  "[*6]": (value: number) => {
    return value * 6;
  },
  "[7]": (value: number) => {
    return add(value, 7);
  },
  "[oct]": (value: number) => {
    return parseInt(value.toString(8));
  },
  "[*8]": (value: number) => {
    return value * 8;
  },
  "[1]": (value: number) => {
    return add(value, 1);
  },
  "[1->9]": (value: number) => {
    return replace(value, "1", "9");
  },
  "[/2]": (value: number) => {
    return Math.floor(value / 2);
  },
};

// TEST DATA
// type Operation = "[9]" | "[*9]" | "[/2]" | "[1->9]" | "[oct]" | "[bksp]";
// const operations: { [key in Operation]: (value: number) => number } = {
//   "[bksp]": (value: number) => {
//     if (value === 0) {
//       return 0;
//     }
//     const valString = value.toString();
//     const newValueString = valString.slice(0, valString.length - 1);
//     if (!newValueString) {
//       return 0;
//     }
//     return parseInt(newValueString);
//   },
//   "[oct]": (value: number) => {
//     return parseInt(value.toString(8));
//   },
//   "[1->9]": (value: number) => {
//     return replace(value, "1", "9");
//   },
//   "[/2]": (value: number) => {
//     return Math.floor(value / 2);
//   },
//   "[*9]": (value: number) => {
//     return value * 9;
//   },
//   "[9]": (value: number) => {
//     return add(value, 9);
//   },
// };

const operationArr = Object.keys(operations) as Operation[];

function getOptionsSum(options: Set<number>) {
  let sum = 0;
  options.forEach((o) => (sum += o));
  return sum;
}

function getRestrictedOptionsTotal() {
  const options = new Set<number>();
  options.add(0);
  for (const currOperation of operationArr) {
    let currValue = operations[currOperation](0);
    options.add(currValue);
    const newCandidates: number[] = [];

    operationArr.forEach((op) => {
      newCandidates.push(operations[op](currValue));
    });

    newCandidates.forEach((can) => {
      operationArr.forEach((op) => {
        newCandidates.push(operations[op](can));
      });
    });

    newCandidates.forEach((can) => {
      options.add(can);
    });
  }

  return getOptionsSum(options);
}

function getTotalOptionsTotal() {
  const options = new Set<number>();
  options.add(0);

  // IMPLEMENT PART 2
  return getOptionsSum(options);
}

console.log(`Answer to Q5A: ${getRestrictedOptionsTotal()}`);
console.log(`Answer to Q5B: ${getTotalOptionsTotal()}`);
