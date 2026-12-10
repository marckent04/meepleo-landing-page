import { describe, expect, it } from 'vitest'
import {
  buildChapters,
  filterSheet,
  formatPlayerCounts,
  groupTurnSteps,
  playerOptions,
  presentSections,
  readingMinutes,
  readingSeconds,
  toRange,
} from './sheet'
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

  it('groups the player counts by the rules they see', () => {
    expect(playerOptions(buildSheet())).toEqual([])

    const sheet = buildSheet({
      players: { min: 2, max: 5 },
      setup: [
        { id: 's1', order: 1, playerCounts: [2], text: 'Deux zones.' },
        { id: 's2', order: 2, playerCounts: null, text: 'Distribue.' },
      ],
    })
    expect(playerOptions(sheet)).toEqual([
      { counts: [2], special: true },
      { counts: [3, 4, 5], special: false },
    ])
  })

  it('filters the rules for a player count and counts the hidden ones', () => {
    const sheet = buildSheet({
      setup: [
        { id: 's1', order: 1, playerCounts: [2], text: 'Deux zones.' },
        { id: 's2', order: 2, playerCounts: null, text: 'Distribue.' },
      ],
    })
    expect(filterSheet(sheet, null).hidden).toBe(0)
    expect(filterSheet(sheet, 2).sheet.setup.map((entry) => entry.id)).toEqual(['s1', 's2'])
    const forFour = filterSheet(sheet, 4)
    expect(forFour.sheet.setup.map((entry) => entry.id)).toEqual(['s2'])
    expect(forFour.hidden).toBe(1)
  })

  it('builds chapters with steps numbered through the sheet', () => {
    const chapters = buildChapters(buildSheet())
    expect(chapters.map((chapter) => [chapter.section, chapter.steps.map((item) => item.number)])).toEqual([
      ['goal', []],
      ['setup', [1]],
      ['turn', [2, 3]],
      ['special', [4]],
      ['end', []],
      ['components', []],
    ])
    expect(chapters[1]!.steps[0]!.anchor).toBe('r-step-s1')
    expect(chapters.every((chapter) => chapter.minutes >= 1)).toBe(true)
  })

  it('estimates reading times', () => {
    const words = (n: number) => Array.from({ length: n }, () => 'mot').join(' ')
    expect(readingMinutes([words(50)])).toBe(1)
    expect(readingMinutes([words(250), null])).toBe(2)
    expect(readingSeconds(words(100))).toBe(30)
    expect(readingSeconds('')).toBe(5)
  })

  it('reduces a min/max pair to what to display', () => {
    expect(toRange(null, null)).toEqual({ kind: 'none' })
    expect(toRange(null, 30)).toEqual({ kind: 'single', value: 30 })
    expect(toRange(2, 2)).toEqual({ kind: 'single', value: 2 })
    expect(toRange(2, 6)).toEqual({ kind: 'range', min: 2, max: 6 })
  })
})
