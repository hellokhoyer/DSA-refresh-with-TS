import { expect, test } from "bun:test";
import { twoSum } from "@problems/arrays/twoSum";

// Regression tests for the Two Sum solver covering basic scenarios.
test("finds indices for target", () => {
  expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
});

test("handles duplicates", () => {
  expect(twoSum([3, 3], 6)).toEqual([0, 1]);
});

test("returns null when not found", () => {
  expect(twoSum([1, 2, 3], 7)).toBeNull();
});
