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

/** Entries of a sheet that may be limited to some player counts. */
function playerEntries(sheet: GameSheet): { id: string; playerCounts: number[] | null }[] {
  return [
    ...sheet.setup,
    ...sheet.turn.steps,
    ...sheet.specialRules,
    ...sheet.variants,
    ...sheet.components,
    ...sheet.endOfGame.triggers,
    ...sheet.endOfGame.scoring,
    ...sheet.endOfGame.winner,
  ]
}

/** Whether an entry applies when playing with `players` (null: all the rules are shown). */
export function appliesTo(playerCounts: readonly number[] | null, players: number | null): boolean {
  return players === null || !playerCounts?.length || playerCounts.includes(players)
}

/** A choice of the "how many players?" picker: player counts that see exactly the same rules. */
export interface PlayerOption {
  /** Player counts of the option, sorted; the first one stands for the option. */
  counts: number[]
  /** True when some rules are specific to these counts; false for the standard rules. */
  special: boolean
}

const MAX_PICKER_COUNTS = 20

/**
 * Options of the "how many players?" picker: the player counts of the game grouped by the rules they
 * see. Empty when no rule depends on the player count (nothing to choose).
 */
export function playerOptions(sheet: GameSheet): PlayerOption[] {
  const specific = playerEntries(sheet).filter((entry) => entry.playerCounts?.length)
  if (specific.length === 0) return []
  const { min, max } = sheet.players
  const counts =
    min !== null && max !== null && max >= min && max - min <= MAX_PICKER_COUNTS
      ? Array.from({ length: max - min + 1 }, (_, index) => min + index)
      : [...new Set(specific.flatMap((entry) => entry.playerCounts!))].sort((a, b) => a - b)
  const groups = new Map<string, number[]>()
  for (const count of counts) {
    const signature = specific
      .filter((entry) => entry.playerCounts!.includes(count))
      .map((entry) => entry.id)
      .join(',')
    groups.set(signature, [...(groups.get(signature) ?? []), count])
  }
  if (groups.size < 2) return []
  return [...groups].map(([signature, groupCounts]) => ({ counts: groupCounts, special: signature !== '' }))
}

/** The sheet with only the rules that apply when playing with `players`, and how many were hidden. */
export function filterSheet(sheet: GameSheet, players: number | null): { sheet: GameSheet; hidden: number } {
  const keep = <T extends { playerCounts: number[] | null }>(entries: readonly T[]) =>
    entries.filter((entry) => appliesTo(entry.playerCounts, players))
  const hidden = playerEntries(sheet).filter((entry) => !appliesTo(entry.playerCounts, players)).length
  return {
    hidden,
    sheet: {
      ...sheet,
      setup: keep(sheet.setup),
      turn: { ...sheet.turn, steps: keep(sheet.turn.steps) },
      specialRules: keep(sheet.specialRules),
      variants: keep(sheet.variants),
      components: keep(sheet.components),
      endOfGame: {
        ...sheet.endOfGame,
        triggers: keep(sheet.endOfGame.triggers),
        scoring: keep(sheet.endOfGame.scoring),
        winner: keep(sheet.endOfGame.winner),
      },
    },
  }
}

const WORDS_PER_MINUTE = 200

const countWords = (texts: readonly (string | null)[]) =>
  texts.reduce((total, text) => total + (text?.trim() ? text.trim().split(/\s+/).length : 0), 0)

/** Reading time of some texts, in whole minutes (at least 1). */
export function readingMinutes(texts: readonly (string | null)[]): number {
  return Math.max(1, Math.ceil(countWords(texts) / WORDS_PER_MINUTE))
}

/** Reading time of a short text, in seconds rounded to 5 (at least 5). */
export function readingSeconds(text: string): number {
  return Math.max(5, Math.round((countWords([text]) / WORDS_PER_MINUTE) * 12) * 5)
}

/** One of the actions of a step where the player picks one. */
export interface StepOption {
  id: string
  title: string | null
  text: string
  playerCounts: number[] | null
}

/** A numbered step of a chapter. The numbering runs through the whole sheet, as in printed rulebooks. */
export interface ChapterStep {
  id: string
  /** Anchor of the step in the page. */
  anchor: string
  number: number
  title: string | null
  text: string
  playerCounts: number[] | null
  optional: boolean
  /** Actions to pick from (two or more), or empty for a plain step. */
  options: StepOption[]
}

/** A chapter of the rules: a section of the sheet, its numbered steps and reading time. */
export interface Chapter {
  section: SheetSection
  anchor: string
  steps: ChapterStep[]
  /** Titled entries listed without numbers (components, variants). */
  entryCount: number
  minutes: number
  /** True when some of its rules are limited to some player counts. */
  specific: boolean
}

export const stepAnchor = (id: string) => `r-step-${id}`

/** Chapters of a (filtered) sheet, in reading order, with the steps numbered through the sheet. */
export function buildChapters(sheet: GameSheet): Chapter[] {
  let number = 0
  const next = () => ++number
  const plain = (entry: { id: string; text: string; playerCounts: number[] | null; title?: string; optional?: boolean }) => ({
    id: entry.id,
    anchor: stepAnchor(entry.id),
    number: next(),
    title: entry.title ?? null,
    text: entry.text,
    playerCounts: entry.playerCounts,
    optional: entry.optional ?? false,
    options: [],
  })
  const steps: Record<SheetSection, ChapterStep[]> = {
    goal: [],
    setup: byOrder(sheet.setup).map(plain),
    turn: groupTurnSteps(sheet.turn.steps).map((group) => {
      if (group.steps.length === 1) return plain(group.steps[0]!)
      const first = group.steps[0]!
      return {
        id: first.id,
        anchor: stepAnchor(first.id),
        number: next(),
        title: null,
        text: '',
        playerCounts: null,
        optional: false,
        options: group.steps.map(({ id, title, text, playerCounts }) => ({ id, title, text, playerCounts })),
      }
    }),
    special: sheet.specialRules.map(plain),
    end: byOrder(sheet.endOfGame.scoring).map(plain),
    components: [],
    variants: [],
  }
  const texts: Record<SheetSection, (string | null)[]> = {
    goal: [sheet.goal],
    setup: sheet.setup.map((entry) => entry.text),
    turn: sheet.turn.steps.flatMap((step) => [step.title, step.text]),
    special: sheet.specialRules.flatMap((rule) => [rule.title, rule.text]),
    end: [
      sheet.endOfGame.timing,
      ...sheet.endOfGame.triggers.map((entry) => entry.text),
      ...sheet.endOfGame.scoring.flatMap((entry) => [entry.title, entry.text]),
      ...sheet.endOfGame.winner.map((entry) => entry.text),
    ],
    components: sheet.components.flatMap((entry) => [entry.title, entry.text]),
    variants: sheet.variants.flatMap((entry) => [entry.title, entry.text]),
  }
  const counts: Record<SheetSection, (number[] | null)[]> = {
    goal: [],
    setup: sheet.setup.map((entry) => entry.playerCounts),
    turn: sheet.turn.steps.map((entry) => entry.playerCounts),
    special: sheet.specialRules.map((entry) => entry.playerCounts),
    end: [...sheet.endOfGame.triggers, ...sheet.endOfGame.scoring, ...sheet.endOfGame.winner].map(
      (entry) => entry.playerCounts,
    ),
    components: sheet.components.map((entry) => entry.playerCounts),
    variants: sheet.variants.map((entry) => entry.playerCounts),
  }
  const entryCount: Partial<Record<SheetSection, number>> = {
    components: sheet.components.length,
    variants: sheet.variants.length,
  }
  return presentSections(sheet).map((section) => ({
    section,
    anchor: sectionAnchor(section),
    steps: steps[section],
    entryCount: entryCount[section] ?? 0,
    minutes: readingMinutes(texts[section]),
    specific: counts[section].some((playerCounts) => !!playerCounts?.length),
  }))
}

/** A min/max pair reduced to what to display: nothing, one value, or a range. */
export type Range = { kind: 'none' } | { kind: 'single'; value: number } | { kind: 'range'; min: number; max: number }

export function toRange(min: number | null, max: number | null): Range {
  if (min === null && max === null) return { kind: 'none' }
  if (min === null || max === null || min === max) return { kind: 'single', value: (min ?? max)! }
  return { kind: 'range', min, max }
}
