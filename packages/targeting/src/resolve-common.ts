/** Infrastructure directories excluded from every target walk. */
export const COMMON_TARGET_IGNORE = Object.freeze([
  '**/node_modules/**',
  '**/dist/**',
  '**/.git/**',
]);

/**
 * Strip a leading `./` (repeated) from a glob pattern before compiling it.
 *
 * `glob`'s own `ignore` option strips a leading `./` from a pattern before
 * matching (isaacs/node-glob#570), but a bare `minimatch`/`new Minimatch(...)`
 * does not — candidate paths here are root-relative with no `./` prefix, so a
 * pattern like `./generated/**` would otherwise never match `generated/drop.ts`.
 * Mirrors the identically-named helper in `bounded-resolve-matchers.ts`.
 */
export function stripLeadingDotSegments(pattern: string): string {
  let normalized = pattern;
  while (normalized.startsWith('./')) normalized = normalized.slice(2);
  return normalized;
}
