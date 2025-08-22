import { describe, it, expect } from "vitest";
import { isEven } from "../src/isEven";

describe("isEven", () => {
  it("returns true for even numbers", () => {
    expect(isEven(2)).toBe(true);
    expect(isEven(0)).toBe(true);
  });
  it("returns false for odd numbers", () => {
    expect(isEven(3)).toBe(false);
  });
});
