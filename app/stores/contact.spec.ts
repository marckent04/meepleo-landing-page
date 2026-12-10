// @vitest-environment nuxt
import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ContactRequest } from '~/utils/contact'
import { useContactStore } from './contact'

const REQUEST: ContactRequest = {
  topic: 'feedback',
  name: 'Ada',
  email: 'ada@example.com',
  message: 'Hello',
}

describe('contact store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts unsent', () => {
    expect(useContactStore().sent).toBe(false)
  })

  it('posts the message and records the request once accepted', async () => {
    const handler = vi.fn(() => new Response(null, { status: 204 }))
    registerEndpoint('/v1/contact', { method: 'POST', handler })
    const store = useContactStore()

    expect(await store.send(REQUEST)).toBe(true)

    expect(handler).toHaveBeenCalledTimes(1)
    expect(store.sent).toBe(true)
    expect(store.lastRequest).toEqual(REQUEST)
  })

  it('keeps an error and stays unsent on failure', async () => {
    registerEndpoint('/v1/contact', {
      method: 'POST',
      handler: () => new Response(null, { status: 500 }),
    })
    const store = useContactStore()

    expect(await store.send(REQUEST)).toBe(false)

    expect(store.sent).toBe(false)
    expect(store.error?.status).toBe(500)
  })
})
