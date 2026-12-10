import { describe, expect, it } from 'vitest'
import { formatPlayerCounts, groupTurnSteps, presentSections, toRange } from './sheet'
import { buildSheet } from './testing'
import type { TurnStep } from './types'

const step = (id: string, order: number): TurnStep => ({
  id,
  order,
  playerCounts: null,
  optional: false,
  title: id,
  text: '',
})

describe('rule sheet helpers', () => {
  it('lists only the sections that have content, in reading order', () => {
    expect(presentSections(buildSheet())).toEqual(['goal', 'setup', 'turn', 'special', 'end', 'components'])
    expect(presentSections(buildSheet({ setup: [], specialRules: [], components: [] }))).toEqual([
      'goal',
      'turn',
      'end',
    ])
  })

  it('groups the turn steps sharing a number into a choice', () => {
    const groups = groupTurnSteps([step('c', 2), step('a', 1), step('d', 2)])
    expect(groups.map((group) => [group.order, group.steps.map((item) => item.id)])).toEqual([
      [1, ['a']],
      [2, ['c', 'd']],
    ])
  })

  it('formats the player counts of an entry', () => {
    expect(formatPlayerCounts(null)).toBeNull()
    expect(formatPlayerCounts([3])).toBe('3')
    expect(formatPlayerCounts([4, 2, 3])).toBe('2–4')
    expect(formatPlayerCounts([2, 4])).toBe('2, 4')
  })

  it('reduces a min/max pair to what to display', () => {
    expect(toRange(null, null)).toEqual({ kind: 'none' })
    expect(toRange(null, 30)).toEqual({ kind: 'single', value: 30 })
    expect(toRange(2, 2)).toEqual({ kind: 'single', value: 2 })
    expect(toRange(2, 6)).toEqual({ kind: 'range', min: 2, max: 6 })
  })
})
