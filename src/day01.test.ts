import { describe, expect, it } from "vitest";
import { solveA, solveB } from "./day01.js";

describe("day 1", () => {
  it("multiplies 3 highest occurences", () => {
    expect(solveA('inputs/day01s.txt')).toBe(186276);
  });

    it("multiplies 3 rarest occurences", () => {
    expect(solveB('inputs/day01s.txt')).toBe(193050);
  });
});