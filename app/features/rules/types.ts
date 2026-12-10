import { z } from 'zod'

/** Categories of the API catalog (`GAME_CATEGORIES`). */
export const GAME_CATEGORIES = ['abstract', 'card', 'children', 'family', 'party', 'strategy', 'thematic', 'war'] as const
export type GameCategory = (typeof GAME_CATEGORIES)[number]

/** `GET /v1/games?search=`: a game found by name. Unknown categories are dropped, not rejected. */
export const GameSearchResultSchema = z.object({
  id: z.string(),
  name: z.string(),
  year: z.number().nullable(),
  categories: z
    .array(z.string())
    .transform((items) => items.filter((item): item is GameCategory => GAME_CATEGORIES.includes(item as GameCategory))),
  imageUrl: z.string().nullable(),
})
export type GameSearchResult = z.infer<typeof GameSearchResultSchema>

const PlayerCountsSchema = z.array(z.number()).nullable()

const EntrySchema = z.object({ id: z.string(), playerCounts: PlayerCountsSchema, text: z.string() })
const TitledEntrySchema = EntrySchema.extend({ title: z.string() })
const OrderedEntrySchema = EntrySchema.extend({ order: z.number() })

/** `GET /v1/games/{id}` (200): a game and its rule sheet in the requested language. */
export const GameSheetSchema = z.object({
  gameId: z.string(),
  language: z.string(),
  game: z.object({
    localizedName: z.string(),
    edition: z.string().nullable(),
    publisher: z.string().nullable(),
    ruleBookUrl: z.string().nullable(),
    imageUrl: z.string().nullable(),
  }),
  players: z.object({ min: z.number().nullable(), max: z.number().nullable() }),
  minAge: z.number().nullable(),
  durationMinutes: z.object({ min: z.number().nullable(), max: z.number().nullable() }),
  description: z.string(),
  goal: z.string(),
  setup: z.array(OrderedEntrySchema),
  turn: z.object({
    summary: z.string(),
    steps: z.array(OrderedEntrySchema.extend({ optional: z.boolean(), title: z.string() })),
  }),
  specialRules: z.array(TitledEntrySchema),
  variants: z.array(TitledEntrySchema),
  components: z.array(TitledEntrySchema),
  endOfGame: z.object({
    triggers: z.array(EntrySchema),
    timing: z.string(),
    scoring: z.array(OrderedEntrySchema.extend({ title: z.string() })),
    winner: z.array(EntrySchema),
  }),
  confidence: z.enum(['low', 'medium', 'high']),
  sources: z.array(z.object({ title: z.string(), url: z.string() })),
  warnings: z.array(z.string()),
})
export type GameSheet = z.infer<typeof GameSheetSchema>
export type SheetEntry = z.infer<typeof EntrySchema>
export type SheetTitledEntry = z.infer<typeof TitledEntrySchema>
export type TurnStep = GameSheet['turn']['steps'][number]

/** `GET /v1/games/{id}` (202): the sheet is being written; call again after `retryAfterSeconds`. */
export const GamePendingSchema = z.object({
  status: z.literal('pending'),
  retryAfterSeconds: z.number().positive(),
  estimatedDurationSeconds: z.number().positive(),
})
export type GamePending = z.infer<typeof GamePendingSchema>

export type GameSheetLookup = { status: 'ready'; sheet: GameSheet } | GamePending

/** A question or an answer of the conversation with Meepy. */
export const MeepyMessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  answered: z.boolean().nullable(),
  createdAt: z.iso.datetime(),
})
export type MeepyMessage = z.infer<typeof MeepyMessageSchema>

/** `GET /v1/games/{id}/questions`: this device's conversation about the game. */
export const QuestionsSchema = z.object({
  messages: z.array(MeepyMessageSchema),
  remainingToday: z.number().int().nonnegative(),
})
export type Questions = z.infer<typeof QuestionsSchema>

/** `POST /v1/games/{id}/questions`. */
export const AskResultSchema = z.object({
  question: MeepyMessageSchema,
  answer: MeepyMessageSchema,
  remainingToday: z.number().int().nonnegative(),
})
export type AskResult = z.infer<typeof AskResultSchema>

/** API error code of a device that used its questions of the day. */
export const QUOTA_REACHED_CODE = 'MEEPLY_DAILY_QUOTA_REACHED'
