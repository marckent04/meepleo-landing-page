import { describe, expect, it, vi } from 'vitest'
import type { ApiClient } from '~/types/api'
import { joinWaitlist } from './waitlist'

describe('joinWaitlist', () => {
  it('posts the e-mail to the waitlist', async () => {
    const api = vi.fn(async () => undefined) as unknown as ApiClient
    const signal = new AbortController().signal

    await joinWaitlist(api, 'ada@example.com', { signal })

    expect(api).toHaveBeenCalledWith('/v1/waitlist', {
      method: 'POST',
      body: { email: 'ada@example.com' },
      signal,
    })
  })
})
