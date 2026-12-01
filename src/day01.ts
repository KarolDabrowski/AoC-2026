import { readFileSync } from "node:fs";

export function solveA(inputPath: string): number {
  const contents = readFileSync(inputPath, "utf8").trim();

  const input = contents.split(/\r?\n/).map(x => Number.parseInt(x));

  const map = new Map();

  const uniq = [...new Set(input)];

  uniq.forEach(distinctValue => {
    map.set(distinctValue, input.reduce((acc, curr) => (curr === distinctValue ? acc + 1 : acc), 0))
  });

  return [...map].sort((a, b) => a[1] - b[1]).slice(-3).reduce((acc, curr) => (acc * curr[0]), 1);

}

export function solveB(inputPath: string): number {
  const contents = readFileSync(inputPath, "utf8").trim();

  const input = contents.split(/\r?\n/).map(x => Number.parseInt(x));

  const map = new Map();

  const uniq = [...new Set(input)];

  uniq.forEach(distinctValue => {
    map.set(distinctValue, input.reduce((acc, curr) => (curr === distinctValue ? acc + 1 : acc), 0))
  });

  return [...map].sort((a, b) => a[1] - b[1]).slice(0,3).reduce((acc, curr) => (acc * curr[0]), 1);
}

console.log(solveA('inputs/day01.txt'));
console.log(solveB('inputs/day01.txt'));