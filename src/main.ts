import { twoSum } from "@problems/arrays/twoSum";
import { findMaximum } from "@problems/arrays/findMaximum";
import { cases, runCases } from "@utils/runner";

runCases(
  "[Two Sum]",
  twoSum,
  cases(
    ["basic", [[2, 7, 11, 15], 9] as const, [0, 1]],
    ["no-solution", [[1, 2, 3], 100] as const, null]
  )
);


runCases(
  "[Find Maximum]",
  findMaximum,
  cases(
    ["positive-numbers", [1, 3, 2, 5, 4], 5],
    ["negative-numbers", [-1, -3, -2, -5, -4], -1],
    ["mixed-numbers", [-5, 3, -2, 10, -1], 10],
    ["single-element", [42], 42],
    ["empty-array", [], null],
    ["duplicates", [1, 5, 3, 5, 2], 5],
    ["with-zeros", [0, -1, 0, 1], 1]
  )
);