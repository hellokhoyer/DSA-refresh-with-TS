import { expect, test, describe } from "bun:test";
import { findMaximum } from "@problems/arrays/findMaximum";

describe("Find Maximum Spec", () => {
  test("returns maximum value from array with positive numbers", () => {
    expect(findMaximum([1, 3, 2, 5, 4])).toBe(5);
  });

  test("returns maximum value from array with negative numbers", () => {
    expect(findMaximum([-1, -3, -2, -5, -4])).toBe(-1);
  });

  test("returns maximum value from mixed positive and negative numbers", () => {
    expect(findMaximum([-5, 3, -2, 10, -1])).toBe(10);
  });

  test("returns the value when array has single element", () => {
    expect(findMaximum([42])).toBe(42);
  });

  test("returns null for empty array", () => {
    expect(findMaximum([])).toBeNull();
  });

  test("handles array with duplicate maximum values", () => {
    expect(findMaximum([1, 5, 3, 5, 2])).toBe(5);
  });

  test("handles array with zeros", () => {
    expect(findMaximum([0, -1, 0, 1])).toBe(1);
  });

  test("handles array with all zeros", () => {
    expect(findMaximum([0, 0, 0])).toBe(0);
  });
});

