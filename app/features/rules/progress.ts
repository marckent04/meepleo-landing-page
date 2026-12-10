export interface PreparationProgress {
  /** Estimated progress, 0–100, never shown as done before the sheet is ready. */
  percent: number
  /** Whole minutes left (at least 1), or 0 once the estimate is exceeded. */
  minutesLeft: number
}

const MIN_PERCENT = 3
const MAX_PERCENT = 95

/** Progress of a sheet being written, estimated from the elapsed time and the API's expected duration. */
export function estimateProgress(sinceMs: number, nowMs: number, estimatedSeconds: number): PreparationProgress {
  const elapsedSeconds = Math.max(0, (nowMs - sinceMs) / 1000)
  const ratio = estimatedSeconds > 0 ? elapsedSeconds / estimatedSeconds : 1
  const percent = Math.round(Math.min(MAX_PERCENT, Math.max(MIN_PERCENT, ratio * 100)))
  const secondsLeft = estimatedSeconds - elapsedSeconds
  const minutesLeft = secondsLeft > 0 ? Math.max(1, Math.ceil(secondsLeft / 60)) : 0
  return { percent, minutesLeft }
}
