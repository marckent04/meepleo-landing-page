import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useContactStore } from './contact'

describe('contact store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts unsent', () => {
    expect(useContactStore().sent).toBe(false)
  })

  it('records the request on send', () => {
    const store = useContactStore()
    const request = {
      topic: 'feedback',
      name: 'Ada',
      email: 'ada@example.com',
      message: 'Hello',
    } as const
    store.send(request)
    expect(store.sent).toBe(true)
    expect(store.lastRequest).toEqual(request)
  })
})
