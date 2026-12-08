const input = {
  seed: "gwcsktvn",
  pwdStart: 1573,
  pwdLength: 16,
};

//Test
// const input = {
//   seed: "abcde",
//   pwdStart: 60,
//   pwdLength: 8,
// };

const minLength = input.pwdStart + input.pwdLength;

let generatedString = input.seed;

let step = 1;
while (generatedString.length < minLength) {
  const slice = generatedString.slice(step - 1, step - 1 + step);

  let newSuffix = "";
  for (let i = slice.length - 1; i >= 0; i--) {
    newSuffix += slice[i];
  }
  generatedString += newSuffix;
  step += 1;
}

const answerA = generatedString.slice(
  input.pwdStart - 1,
  input.pwdStart - 1 + input.pwdLength,
);

console.log(`Answer to Q8A: ${answerA}`);
