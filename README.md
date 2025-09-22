# DSA Recap with TypeScript

Personal workbook for revisiting data structures, algorithms, and online judge problems using modern TypeScript tooling.

## Goals

- Re-implement core data structures (stacks, queues, linked lists, trees, graphs, etc.)
- Practice algorithmic patterns and problem solving across categories (arrays, recursion, DP, graph search, …)
- Write automated tests for every implementation to keep the exercises regression-safe
- Benchmark alternative approaches when performance intuition matters

## Project Layout

```
src/
  main.ts                 # Entry point wired to the current practice problem
  problems/               # Practice problems grouped by topic/category
    arrays/               # Array-centric problems, e.g. Two Sum
  structures/             # Core data structure implementations (stack, queue, ...)
    stack/                # Stack implementation + helpers
    linked-list/          # Linked list implementation + helpers
  algorithms/             # Reusable algorithm templates (sorts, search, DP scaffolds)
  utils/
    runner.ts             # Scenario runner with logging + benchmarking helpers
    logger.ts             # Minimal console logger shared across exercises

tests/
  *.test.ts               # Bun test suites mirroring items in `src/problems`
```

The `structures/` directory keeps the canonical implementations of data structures (e.g. `structures/linked-list/index.ts`). Each subfolder focuses on the implementation and any shared helpers for that structure. The `algorithms/` directory follows the same approach for canonical implementations.

Problem solving stays under `src/problems/...`.

Each practice session typically follows this loop:

1. Implement or refine the solver under `src/problems/...`
2. Point `src/main.ts` to that solver and describe scenarios with the `cases(...)` helper
3. Run and test
4. Add or update unit tests under `tests/` for long-term safety

## Tooling & Commands

All commands assume Bun is installed.

| Task                         | Command                                                      |
| ---------------------------- | ------------------------------------------------------------ |
| Install dependencies         | `bun install`                                                |
| Run the current kata harness | `npm run practice` (aliases `bun src/main.ts`)               |
| Run the entire test suite    | `npm test` or `bun test`                                     |
| Run a specific test file     | `bun test tests/<name>.test.ts`                              |
| Benchmark a helper           | Use the exported `bench` helper inside `src/utils/runner.ts` |

## Workflow Tips

- Use the path aliases `@problems/*` and `@utils/*` to keep imports tidy.
- For stateful structures (linked lists, stacks, …) create a small adapter in `main.ts` that replays operations and returns the observable state for assertions.
- When exploring multiple solutions, reuse the same `cases` array and drop in different solver functions to compare correctness and timing.
- Keep tests close to the implementation—mirroring file names makes targeted runs (`bun test tests/linkedList.test.ts`) straightforward.
