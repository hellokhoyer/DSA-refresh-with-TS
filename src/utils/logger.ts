/** Log levels supported by the lightweight console logger. */
type Level = "debug" | "info" | "warn" | "error" | "success";

const COLORS = {
  reset: "\x1b[0m",
  dim: "\x1b[2m",
  gray: "\x1b[90m",
  blue: "\x1b[34m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  green: "\x1b[32m",
};

/** Wrap a string with the given ANSI color code when provided. */
function colorize(s: string, c?: string) {
  return c ? c + s + COLORS.reset : s;
}

/** Format milliseconds into a human readable string (µs/ms/s). */
export function formatMs(ms: number): string {
  if (ms < 1) return `${(ms * 1000).toFixed(2)}µs`;
  if (ms < 1000) return `${ms.toFixed(2)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

/**
 * Serialize an arbitrary value for logging, guarding against large payloads
 * and data types (Map/Set) that JSON.stringify drops by default.
 */
export function stringify(value: unknown, maxLen = 200): string {
  try {
    const text =
      typeof value === "string" ? value : JSON.stringify(value, replacer, 2);
    return text.length > maxLen ? text.slice(0, maxLen) + " …" : text;
  } catch {
    return String(value);
  }
  function replacer(_k: string, v: unknown) {
    if (v instanceof Map) return { __type: "Map", entries: [...v.entries()] };
    if (v instanceof Set) return { __type: "Set", values: [...v.values()] };
    return v;
  }
}

/**
 * Print a structured log line with timestamp, level tag, and optional metadata.
 */
export function log(level: Level, message: string, meta?: unknown) {
  const now = colorize(new Date().toLocaleTimeString(), COLORS.dim);
  const tag =
    level === "debug"
      ? colorize("[debug]", COLORS.gray)
      : level === "info"
      ? colorize("[info ]", COLORS.blue)
      : level === "warn"
      ? colorize("[warn ]", COLORS.yellow)
      : level === "error"
      ? colorize("[error]", COLORS.red)
      : colorize("[ ok  ]", COLORS.green);

  const metaStr =
    meta === undefined ? "" : " " + colorize(stringify(meta), COLORS.dim);
  // eslint-disable-next-line no-console
  console.log(`${now} ${tag} ${message}${metaStr}`);
}

/** Thin façade that exposes ergonomic logging helpers for the project. */
export const logger = {
  debug: (msg: string, m?: unknown) => log("debug", msg, m),
  info: (msg: string, m?: unknown) => log("info", msg, m),
  warn: (msg: string, m?: unknown) => log("warn", msg, m),
  error: (msg: string, m?: unknown) => log("error", msg, m),
  success: (msg: string, m?: unknown) => log("success", msg, m),
  divider: (label?: string) => {
    const line = "─".repeat(40);
    const text = label ? ` ${label} ` : "";
    log("info", colorize(`${line}${text}${line}`, COLORS.gray));
  },
};

export function startTimer(): () => number {
  const t0 = performance.now();
  return () => performance.now() - t0;
}

/** Measure a synchronous function, logging the elapsed wall time once. */
export function time<T>(label: string, fn: () => T): T {
  const stop = startTimer();
  const result = fn();
  logger.info(`${label} took ${formatMs(stop())}`);
  return result;
}
