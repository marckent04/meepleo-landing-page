import { describe, expect, it, vi } from 'vitest'
import type { ApiClient } from '~/types/api'
import { joinWaitlist } from './waitlist'

describe('joinWaitlist', () => {
  it('posts the e-mail and the platform to the waitlist', async () => {
    const api = vi.fn(async () => undefined) as unknown as ApiClient
    const signal = new AbortController().signal

    await joinWaitlist(api, { email: 'ada@example.com', platform: 'android' }, { signal })

    expect(api).toHaveBeenCalledWith('/v1/waitlist', {
      method: 'POST',
      body: { email: 'ada@example.com', platform: 'android' },
      signal,
    })
  })
})
