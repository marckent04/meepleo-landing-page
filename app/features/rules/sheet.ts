import type { GameSheet, TurnStep } from './types'

/** Sections of a rule sheet, in reading order (also the anchors of the table of contents). */
export const SHEET_SECTIONS = ['goal', 'setup', 'turn', 'special', 'end', 'components', 'variants'] as const
export type SheetSection = (typeof SHEET_SECTIONS)[number]

/** Anchor of a section in the page. */
export const sectionAnchor = (section: SheetSection) => `r-${section}`

/** Sections that have content, in reading order. */
export function presentSections(sheet: GameSheet): SheetSection[] {
  const filled: Record<SheetSection, boolean> = {
    goal: sheet.goal.trim() !== '',
    setup: sheet.setup.length > 0,
    turn: sheet.turn.steps.length > 0,
    special: sheet.specialRules.length > 0,
    end:
      sheet.endOfGame.timing.trim() !== '' ||
      sheet.endOfGame.triggers.length > 0 ||
      sheet.endOfGame.scoring.length > 0 ||
      sheet.endOfGame.winner.length > 0,
    components: sheet.components.length > 0,
    variants: sheet.variants.length > 0,
  }
  return SHEET_SECTIONS.filter((section) => filled[section])
}

/** Sorts entries by `order`, keeping the API order for equal ones. */
export function byOrder<T extends { order: number }>(entries: readonly T[]): T[] {
  return [...entries].sort((a, b) => a.order - b.order)
}

export interface TurnStepGroup {
  order: number
  /** Several steps sharing an order form a choice: the player does exactly one of them. */
  steps: TurnStep[]
}

/** Groups the turn steps by number; a group of several steps is a choice. */
export function groupTurnSteps(steps: readonly TurnStep[]): TurnStepGroup[] {
  const groups: TurnStepGroup[] = []
  for (const step of byOrder(steps)) {
    const last = groups.at(-1)
    if (last && last.order === step.order) last.steps.push(step)
    else groups.push({ order: step.order, steps: [step] })
  }
  return groups
}

/** Player counts an entry applies to, as `2–4` for a run or `2, 4` otherwise; null for all counts. */
export function formatPlayerCounts(counts: readonly number[] | null): string | null {
  if (!counts || counts.length === 0) return null
  const sorted = [...new Set(counts)].sort((a, b) => a - b)
  const first = sorted[0]!
  const last = sorted.at(-1)!
  if (sorted.length === 1) return String(first)
  const isRun = last - first === sorted.length - 1
  return isRun ? `${first}–${last}` : sorted.join(', ')
}

/** A min/max pair reduced to what to display: nothing, one value, or a range. */
export type Range = { kind: 'none' } | { kind: 'single'; value: number } | { kind: 'range'; min: number; max: number }

export function toRange(min: number | null, max: number | null): Range {
  if (min === null && max === null) return { kind: 'none' }
  if (min === null || max === null || min === max) return { kind: 'single', value: (min ?? max)! }
  return { kind: 'range', min, max }
}
