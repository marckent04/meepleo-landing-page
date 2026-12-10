// @vitest-environment nuxt
import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useRulesStore } from './store'
import { buildMessage, buildSheet, GAME_ID } from './testing'

const PATH = `/v1/games/${GAME_ID}`

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('rules store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('loads a sheet once per game and language', async () => {
    const handler = vi.fn(() => buildSheet())
    registerEndpoint(PATH, { method: 'GET', handler })
    const store = useRulesStore()

    await store.load(GAME_ID, 'fr')
    await store.load(GAME_ID, 'fr')

    expect(store.sheet?.game.localizedName).toBe('2 Pommes 3 Pains')
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('keeps the pending state while the sheet is being written', async () => {
    registerEndpoint(PATH, {
      method: 'GET',
      handler: () => json({ status: 'pending', retryAfterSeconds: 2, estimatedDurationSeconds: 90 }, 202),
    })
    const store = useRulesStore()

    await store.load(GAME_ID, 'fr')

    expect(store.sheet).toBeNull()
    expect(store.pending).toMatchObject({ retryAfterSeconds: 2, estimatedDurationSeconds: 90 })
  })

  it('keeps the API error of an unknown game', async () => {
    registerEndpoint(PATH, {
      method: 'GET',
      handler: () => json({ code: 'GAME_NOT_FOUND', message: 'Introuvable', correlationId: 'c' }, 404),
    })
    const store = useRulesStore()

    await store.load(GAME_ID, 'fr')

    expect(store.loadError).toEqual({ status: 404, code: 'GAME_NOT_FOUND', message: 'Introuvable' })
  })

  it('adds the question and its answer to the conversation', async () => {
    registerEndpoint(PATH, { method: 'GET', handler: () => buildSheet() })
    const answer = buildMessage({ id: 'm2', role: 'assistant', content: 'Non.', answered: true })
    registerEndpoint(`${PATH}/questions`, {
      method: 'POST',
      handler: () => ({ question: buildMessage(), answer, remainingToday: 1 }),
    })
    const store = useRulesStore()
    await store.load(GAME_ID, 'fr')

    expect(await store.ask('  Une pomme de pin compte pour un pain ?  ')).toBe(true)

    expect(store.messages.map((message) => message.content)).toEqual(['Une pomme de pin compte pour un pain ?', 'Non.'])
    expect(store.remainingToday).toBe(1)
    expect(localStorage.getItem('meepleo:device-id')).toBeTruthy()
  })

  it('stops asking once the daily quota is reached', async () => {
    registerEndpoint(PATH, { method: 'GET', handler: () => buildSheet() })
    registerEndpoint(`${PATH}/questions`, {
      method: 'POST',
      handler: () => json({ code: 'MEEPLY_DAILY_QUOTA_REACHED', message: 'Quota', correlationId: 'c' }, 429),
    })
    const store = useRulesStore()
    await store.load(GAME_ID, 'fr')

    expect(await store.ask('Encore une ?')).toBe(false)

    expect(store.remainingToday).toBe(0)
    expect(store.askError?.code).toBe('MEEPLY_DAILY_QUOTA_REACHED')
  })
})
