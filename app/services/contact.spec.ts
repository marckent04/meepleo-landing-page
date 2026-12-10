import { describe, expect, it, vi } from 'vitest'
import type { ApiClient } from '~/types/api'
import { sendContactMessage } from './contact'

describe('sendContactMessage', () => {
  it('posts the message to the contact endpoint', async () => {
    const api = vi.fn(async () => undefined) as unknown as ApiClient
    const signal = new AbortController().signal
    const body = {
      name: 'Ada',
      email: 'ada@example.com',
      subject: 'feedback' as const,
      message: 'Hi',
    }

    await sendContactMessage(api, body, { signal })

    expect(api).toHaveBeenCalledWith('/v1/contact', { method: 'POST', body, signal })
  })
})
