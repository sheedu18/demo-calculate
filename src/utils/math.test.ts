import { computeSum, parseNumber } from "./math";

describe("parseNumber", () => {
  it("returns null for empty strings", () => {
    expect(parseNumber("")).toBeNull();
    expect(parseNumber("   ")).toBeNull();
  });

  it("parses integer and decimal values", () => {
    expect(parseNumber("5")).toBe(5);
    expect(parseNumber("-3.5")).toBe(-3.5);
  });

  it("returns null for invalid values", () => {
    expect(parseNumber("abc")).toBeNull();
  });
});

describe("computeSum", () => {
  it("adds two numbers", () => {
    expect(computeSum(2, 7)).toBe(9);
  });
});
