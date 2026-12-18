// @vitest-environment nuxt
import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useWaitlistStore } from './waitlist'

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('waitlist store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts unsubscribed', () => {
    expect(useWaitlistStore().subscribed).toBe(false)
  })

  it('posts the address and records it once accepted', async () => {
    const handler = vi.fn(() => new Response(null, { status: 204 }))
    registerEndpoint('/v1/waitlist', { method: 'POST', handler })
    const store = useWaitlistStore()

    expect(await store.subscribe('ada@example.com', 'android')).toBe(true)

    expect(handler).toHaveBeenCalledTimes(1)
    expect(store.subscribed).toBe(true)
    expect(store.email).toBe('ada@example.com')
    expect(store.platform).toBe('android')
    expect(store.submitting).toBe(false)
  })

  it('keeps the API error and stays unsubscribed on failure', async () => {
    registerEndpoint('/v1/waitlist', {
      method: 'POST',
      handler: () => json({ code: 'TOO_MANY_REQUESTS', message: 'Slow down' }, 429),
    })
    const store = useWaitlistStore()

    expect(await store.subscribe('ada@example.com', 'ios')).toBe(false)

    expect(store.subscribed).toBe(false)
    expect(store.error).toEqual({ status: 429, code: 'TOO_MANY_REQUESTS', message: 'Slow down' })
  })
})
