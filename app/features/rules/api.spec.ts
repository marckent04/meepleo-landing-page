import { describe, expect, it, vi } from 'vitest'
import { askQuestion, fetchGameSheet, searchGames, type ApiClient } from './api'
import { buildMessage, buildSearchResult, buildSheet, GAME_ID } from './testing'

const fakeClient = (response: unknown) => vi.fn(async () => response) as unknown as ApiClient & ReturnType<typeof vi.fn>

const rawClient = (status: number, data: unknown) => {
  const raw = vi.fn(async () => ({ status, _data: data }))
  return Object.assign(vi.fn(), { raw }) as unknown as ApiClient & { raw: typeof raw }
}

describe('rules api', () => {
  it('searches games by name in the requested language', async () => {
    const api = fakeClient([buildSearchResult({ categories: ['party', 'unknown' as never] })])

    const results = await searchGames(api, 'pom', { language: 'en' })

    expect(results[0]?.categories).toEqual(['party'])
    expect(api).toHaveBeenCalledWith('/v1/games', {
      query: { search: 'pom', limit: 10 },
      headers: { 'Accept-Language': 'en' },
      signal: undefined,
    })
  })

  it('returns the sheet when it is ready, with the device id', async () => {
    const api = rawClient(200, buildSheet())

    const result = await fetchGameSheet(api, GAME_ID, { language: 'fr', deviceId: 'device-1' })

    expect(result.status).toBe('ready')
    expect(api.raw).toHaveBeenCalledWith(`/v1/games/${GAME_ID}`, {
      headers: { 'Accept-Language': 'fr', 'X-Device-Id': 'device-1' },
      signal: undefined,
    })
  })

  it('returns the pending state while Meepy writes the sheet', async () => {
    const api = rawClient(202, { status: 'pending', retryAfterSeconds: 2, estimatedDurationSeconds: 45 })

    const result = await fetchGameSheet(api, GAME_ID, { language: 'fr' })

    expect(result).toEqual({ status: 'pending', retryAfterSeconds: 2, estimatedDurationSeconds: 45 })
  })

  it('rejects a sheet that does not match the contract', async () => {
    await expect(fetchGameSheet(rawClient(200, { gameId: GAME_ID }), GAME_ID, { language: 'fr' })).rejects.toThrow()
  })

  it('posts a question as the device', async () => {
    const answer = buildMessage({ id: 'm2', role: 'assistant', content: 'Non.', answered: true })
    const api = fakeClient({ question: buildMessage(), answer, remainingToday: 2 })

    const result = await askQuestion(api, GAME_ID, 'Une question ?', { language: 'fr', deviceId: 'device-1' })

    expect(result.remainingToday).toBe(2)
    expect(api).toHaveBeenCalledWith(
      `/v1/games/${GAME_ID}/questions`,
      expect.objectContaining({
        method: 'POST',
        body: { question: 'Une question ?' },
        headers: { 'Accept-Language': 'fr', 'X-Device-Id': 'device-1' },
      }),
    )
  })
})
