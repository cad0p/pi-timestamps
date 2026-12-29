/**
 * The line and where it stands, for the pi CLI (extensions/message-timestamps) and Pi Roam (web.tsx) alike: one under
 * every message of a person and one under every turn of the agent (an answer with its tools' results), saying when the
 * last message above it was made. Where Pi Roam folds several turns into one row, that row has its last finished turn's.
 * No imports, so that both load this same file.
 */

/** A moment as the line says it: "2026-06-05T21:44:02Z". */
export function fmtUtc(ts: number): string {
  return new Date(ts).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/** The moment of the line under `messages`, a turn's in order or a person's one: its last message's own time. */
export function stampOf(messages: readonly object[]): number | undefined {
  const last = messages.at(-1) as { readonly timestamp?: unknown } | undefined;
  const at = last?.timestamp;
  // Past what a Date holds, toISOString throws.
  return typeof at === 'number' && Math.abs(at) <= 8.64e15 ? at : undefined;
}
