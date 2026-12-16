// @vitest-environment nuxt
import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAccountDeletionStore } from './store'

const CREDENTIALS = { email: 'ada@example.com', password: 'secret' }
const TOKENS = {
  accessToken: 'access',
  refreshToken: 'refresh',
  expiresIn: 900,
  nameRequired: false,
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('account deletion store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('goes to the confirmation step once signed in, without exposing the tokens', async () => {
    registerEndpoint('/v1/auth/login', { method: 'POST', handler: () => json(TOKENS) })
    const store = useAccountDeletionStore()

    expect(await store.authenticate(CREDENTIALS)).toBe(true)

    expect(store.step).toBe('confirm')
    expect(store.email).toBe('ada@example.com')
    expect(JSON.stringify(store.$state)).not.toContain('access')
  })

  it('stays on the sign-in step with an error for wrong credentials', async () => {
    registerEndpoint('/v1/auth/login', {
      method: 'POST',
      handler: () => json({ code: 'INVALID_CREDENTIALS', message: 'Wrong' }, 401),
    })
    const store = useAccountDeletionStore()

    expect(await store.authenticate(CREDENTIALS)).toBe(false)

    expect(store.step).toBe('signIn')
    expect(store.error?.status).toBe(401)
  })

  it('deletes the account with the access token', async () => {
    registerEndpoint('/v1/auth/login', { method: 'POST', handler: () => json(TOKENS) })
    const handler = vi.fn(() => new Response(null, { status: 204 }))
    registerEndpoint('/v1/auth/me', { method: 'DELETE', handler })
    const store = useAccountDeletionStore()

    await store.authenticate(CREDENTIALS)
    expect(await store.confirmDeletion()).toBe(true)

    expect(handler).toHaveBeenCalledTimes(1)
    expect(store.step).toBe('deleted')
  })

  it('asks to sign in again when the session expired', async () => {
    registerEndpoint('/v1/auth/login', { method: 'POST', handler: () => json(TOKENS) })
    registerEndpoint('/v1/auth/me', {
      method: 'DELETE',
      handler: () => json({ code: 'UNAUTHORIZED', message: 'Expired' }, 401),
    })
    const store = useAccountDeletionStore()

    await store.authenticate(CREDENTIALS)
    expect(await store.confirmDeletion()).toBe(false)

    expect(store.step).toBe('signIn')
    expect(store.sessionExpired).toBe(true)
  })

  it('goes back to the sign-in step when the user keeps the account', async () => {
    registerEndpoint('/v1/auth/login', { method: 'POST', handler: () => json(TOKENS) })
    const logout = vi.fn(() => new Response(null, { status: 204 }))
    registerEndpoint('/v1/auth/logout', { method: 'POST', handler: logout })
    const store = useAccountDeletionStore()

    await store.authenticate(CREDENTIALS)
    store.cancel()

    expect(store.step).toBe('signIn')
    expect(store.email).toBeNull()
    await vi.waitFor(() => expect(logout).toHaveBeenCalledTimes(1))
  })
})
