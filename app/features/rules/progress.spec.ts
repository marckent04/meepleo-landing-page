import { describe, expect, it } from 'vitest'
import { estimateProgress } from './progress'

describe('estimateProgress', () => {
  it('starts low with the whole estimate left', () => {
    expect(estimateProgress(0, 0, 180)).toEqual({ percent: 3, minutesLeft: 3 })
  })

  it('follows the elapsed time', () => {
    expect(estimateProgress(0, 72_000, 180)).toEqual({ percent: 40, minutesLeft: 2 })
  })

  it('never reaches 100 % and stops counting minutes past the estimate', () => {
    expect(estimateProgress(0, 600_000, 180)).toEqual({ percent: 95, minutesLeft: 0 })
  })
})
