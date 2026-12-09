// @vitest-environment nuxt
import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useInvitationStore } from './store'
import { buildInvitation } from './testing'

const TOKEN = 'p3Xq9Lw2Tz8Rk1VbN6Yc0A'
const PATH = `/v1/invitations/${TOKEN}`
const FORM = { name: 'Marc', response: 'yes' as const, voteGameId: null }

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('invitation store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('loads an invitation once per link and language', async () => {
    const handler = vi.fn(() => buildInvitation())
    registerEndpoint(PATH, { method: 'GET', handler })
    const store = useInvitationStore()

    await store.load(TOKEN, 'fr')
    await store.load(TOKEN, 'fr')

    expect(store.invitation?.hostName).toBe('Léa')
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('keeps the API error of an unknown link', async () => {
    registerEndpoint(PATH, {
      method: 'GET',
      handler: () => json({ code: 'INVITATION_NOT_FOUND', message: 'Introuvable', correlationId: 'c' }, 404),
    })
    const store = useInvitationStore()

    await store.load(TOKEN, 'fr')

    expect(store.invitation).toBeNull()
    expect(store.loadError).toEqual({ status: 404, code: 'INVITATION_NOT_FOUND', message: 'Introuvable' })
  })

  it('sends a first answer, then edits it with the saved response token', async () => {
    registerEndpoint(PATH, { method: 'GET', handler: () => buildInvitation() })
    registerEndpoint(`${PATH}/answers`, {
      method: 'POST',
      handler: () => ({ guestId: 'g1', responseToken: 'secret', invitation: buildInvitation() }),
    })
    const update = vi.fn(() => buildInvitation())
    registerEndpoint(`${PATH}/answers/g1`, { method: 'PUT', handler: update })
    const store = useInvitationStore()
    await store.load(TOKEN, 'fr')

    expect(await store.submit(FORM)).toBe(true)
    expect(store.savedAnswer).toEqual({ guestId: 'g1', responseToken: 'secret', ...FORM })

    expect(await store.submit({ ...FORM, response: 'maybe' })).toBe(true)
    expect(update).toHaveBeenCalledTimes(1)
    expect(store.savedAnswer?.response).toBe('maybe')
  })

  it('restores the answer sent from this device', async () => {
    registerEndpoint(PATH, { method: 'GET', handler: () => buildInvitation() })
    localStorage.setItem(
      `meepleo:invitation:${TOKEN}`,
      JSON.stringify({ guestId: 'g1', responseToken: 'secret', ...FORM }),
    )
    const store = useInvitationStore()
    await store.load(TOKEN, 'fr')

    store.restoreAnswer()

    expect(store.savedAnswer?.name).toBe('Marc')
  })

  it('keeps the translated error when the answer is refused', async () => {
    registerEndpoint(PATH, { method: 'GET', handler: () => buildInvitation() })
    registerEndpoint(`${PATH}/answers`, {
      method: 'POST',
      handler: () => json({ code: 'GAME_NIGHT_CANCELLED', message: 'Soirée annulée', correlationId: 'c' }, 422),
    })
    const store = useInvitationStore()
    await store.load(TOKEN, 'fr')

    expect(await store.submit(FORM)).toBe(false)
    expect(store.submitError?.message).toBe('Soirée annulée')
    expect(store.savedAnswer).toBeNull()
  })
})
