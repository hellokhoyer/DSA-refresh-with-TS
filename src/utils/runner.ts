import { formatMs, logger, startTimer } from "@utils/logger";

/** Definition of a single runnable test case for an algorithm. */
export type Case<I, O> = {
  name?: string;
  input: I;
  expected?: O;
  cmp?: (a: O, b: O) => boolean;
};

/**
 * Solver signature used by `runCases`. The generic input can be a tuple to
 * support multi-argument algorithms without extra ceremony.
 */
type Fn<I, O> = (input: I) => O;

/**
 * Recursive comparison that covers primitives, arrays, and plain objects.
 * Designed for common DSA outputs without pulling in a heavy deep-equal lib.
 */
export function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
    return true;
  }

  if (a && b && typeof a === "object" && typeof b === "object") {
    const aProto = Object.getPrototypeOf(a);
    const bProto = Object.getPrototypeOf(b);
    // Only treat plain objects equally
    if (aProto !== Object.prototype || bProto !== Object.prototype)
      return false;
    const ak = Object.keys(a as Record<string, unknown>);
    const bk = Object.keys(b as Record<string, unknown>);
    if (ak.length !== bk.length) return false;
    for (const k of ak) {
      // @ts-expect-error index
      if (!deepEqual((a as any)[k], (b as any)[k])) return false;
    }
    return true;
  }

  return false;
}

/** Execute a batch of cases with rich logging and automatic comparisons. */
export function runCases<I, O>(
  label: string,
  solve: Fn<I, O>,
  cases: Case<I, O>[]
) {
  logger.divider(label);
  let passed = 0;
  const tAll = startTimer();

  cases.forEach((c, idx) => {
    const name = c.name ?? `case #${idx + 1}`;
    const stop = startTimer();
    let output: O;
    try {
      // Allow tuple inputs seamlessly
      const input = c.input as unknown;
      if (Array.isArray(input) && (solve as any).length > 1) {
        // If solve expects multiple args, spread tuple
        output = (solve as unknown as (...args: unknown[]) => O)(
          ...(input as unknown[])
        );
      } else {
        output = solve(c.input);
      }
    } catch (e) {
      logger.error(`${name}: threw error`, e);
      return;
    }
    const dt = stop();

    let ok = true;
    if ("expected" in c && c.expected !== undefined) {
      ok = c.cmp
        ? c.cmp(output, c.expected as O)
        : deepEqual(output, c.expected as O);
    }

    if (ok) {
      logger.success(`${name}: PASS (${formatMs(dt)})`);
    } else {
      logger.error(`${name}: FAIL (${formatMs(dt)})`);
      logger.debug("input   →", c.input);
      logger.debug("got     →", output);
      logger.debug("expected→", c.expected);
    }
  });

  const totalMs = tAll();
  logger.info(`${label} finished in ${formatMs(totalMs)}`);
  logger.divider();
}

/** Convenience helper for authoring cases inline without manual objects. */
export function cases<I, O>(
  ...rows: [
    name: string,
    input: I,
    expected?: O,
    cmp?: (a: O, b: O) => boolean
  ][]
) {
  return rows.map(([name, input, expected, cmp]) => ({
    name,
    input,
    expected,
    cmp,
  })) as Case<I, O>[];
}

/** Simple ad-hoc benchmark helper to compare implementations quickly. */
export function bench(label: string, fn: () => unknown, times = 1_000) {
  logger.divider(`${label} bench x${times}`);
  const stop = startTimer();
  for (let i = 0; i < times; i++) fn();
  logger.info(`${label} avg/run ≈ ${formatMs(stop() / times)}`);
  logger.divider();
}
