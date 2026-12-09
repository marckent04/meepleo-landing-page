/**
 * First candidate that is an available locale (e.g. cookie, then browser language),
 * otherwise the fallback.
 */
export function pickLocale<T extends string>(
  candidates: ReadonlyArray<string | null | undefined>,
  available: readonly T[],
  fallback: T,
): T {
  for (const candidate of candidates) {
    const match = available.find((code) => code === candidate)
    if (match) return match
  }
  return fallback
}
