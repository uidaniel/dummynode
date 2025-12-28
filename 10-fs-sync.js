const { readFileSync, writeFileSync } = require("fs");

const firstText = readFileSync("./content/first.txt", "utf-8");
const secondText = readFileSync("./content/second.txt", "utf-8");

console.log(firstText, secondText);

writeFileSync("./content/result-sync.txt", "Here is the result rewritted", {
  flag: "a",
});

console.log('done with this task')
console.log('starting the next one')