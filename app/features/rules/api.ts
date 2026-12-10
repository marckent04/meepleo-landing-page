import type { ApiClient } from '~/types/api'
import {
  AskResultSchema,
  GamePendingSchema,
  GameSearchResultSchema,
  GameSheetSchema,
  QuestionsSchema,
  type AskResult,
  type GameSearchResult,
  type GameSheetLookup,
  type Questions,
} from './types'

export type { ApiClient }

interface RequestOptions {
  /** Content language (game names, sheet, answers). */
  language: string
  /** Anonymous visitor (`X-Device-Id`): counts sheet views, owns the questions. */
  deviceId?: string | null
  signal?: AbortSignal
}

const gamePath = (gameId: string) => `/v1/games/${encodeURIComponent(gameId)}`

function headers({ language, deviceId }: RequestOptions): Record<string, string> {
  return deviceId ? { 'Accept-Language': language, 'X-Device-Id': deviceId } : { 'Accept-Language': language }
}

/** Games whose name contains `search` (at least 2 characters), most relevant first. */
export async function searchGames(
  api: ApiClient,
  search: string,
  options: RequestOptions & { limit?: number },
): Promise<GameSearchResult[]> {
  const data = await api<unknown>('/v1/games', {
    query: { search, limit: options.limit ?? 10 },
    headers: headers(options),
    signal: options.signal,
  })
  return GameSearchResultSchema.array().parse(data)
}

/**
 * Reads the rule sheet of a game: 200 with the sheet, or 202 while Meepy writes it
 * (the first request in a language starts the writing).
 */
export async function fetchGameSheet(api: ApiClient, gameId: string, options: RequestOptions): Promise<GameSheetLookup> {
  const response = await api.raw<unknown>(gamePath(gameId), { headers: headers(options), signal: options.signal })
  if (response.status === 202) return GamePendingSchema.parse(response._data)
  return { status: 'ready', sheet: GameSheetSchema.parse(response._data) }
}

/** This device's questions about a game, and how many it may still ask today. */
export async function fetchQuestions(
  api: ApiClient,
  gameId: string,
  options: RequestOptions & { deviceId: string },
): Promise<Questions> {
  const data = await api<unknown>(`${gamePath(gameId)}/questions`, { headers: headers(options), signal: options.signal })
  return QuestionsSchema.parse(data)
}

/** Asks Meepy a question about the game, without an account (daily quota per device). */
export async function askQuestion(
  api: ApiClient,
  gameId: string,
  question: string,
  options: RequestOptions & { deviceId: string },
): Promise<AskResult> {
  const data = await api<unknown>(`${gamePath(gameId)}/questions`, {
    method: 'POST',
    body: { question },
    headers: headers(options),
    signal: options.signal,
  })
  return AskResultSchema.parse(data)
}
