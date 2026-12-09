import { describe, expect, it, vi } from 'vitest'
import { answerInvitation, fetchInvitation, updateInvitationAnswer, type ApiClient } from './api'
import { buildInvitation } from './testing'

const TOKEN = 'p3Xq9Lw2Tz8Rk1VbN6Yc0A'

const fakeClient = (response: unknown) => vi.fn(async () => response) as unknown as ApiClient & ReturnType<typeof vi.fn>

describe('invitation api', () => {
  it('reads an invitation in the requested language', async () => {
    const api = fakeClient(buildInvitation())
    const signal = new AbortController().signal

    const invitation = await fetchInvitation(api, TOKEN, { language: 'en', signal })

    expect(invitation.hostName).toBe('Léa')
    expect(api).toHaveBeenCalledWith(`/v1/invitations/${TOKEN}`, {
      headers: { 'Accept-Language': 'en' },
      signal,
    })
  })

  it('rejects a response that does not match the contract', async () => {
    const api = fakeClient({ hostName: 'Léa' })
    await expect(fetchInvitation(api, TOKEN, { language: 'fr' })).rejects.toThrow()
  })

  it('posts a first answer and returns the response token', async () => {
    const api = fakeClient({ guestId: 'g1', responseToken: 'secret', invitation: buildInvitation() })
    const form = { name: 'Marc', response: 'yes' as const, voteGameId: null }

    const result = await answerInvitation(api, TOKEN, form, { language: 'fr' })

    expect(result.responseToken).toBe('secret')
    expect(api).toHaveBeenCalledWith(
      `/v1/invitations/${TOKEN}/answers`,
      expect.objectContaining({ method: 'POST', body: form }),
    )
  })

  it('edits an answer with its response token', async () => {
    const api = fakeClient(buildInvitation())
    const form = { name: 'Marc', response: 'maybe' as const, voteGameId: null }

    await updateInvitationAnswer(api, TOKEN, { guestId: 'g1', responseToken: 'secret' }, form, { language: 'fr' })

    expect(api).toHaveBeenCalledWith(
      `/v1/invitations/${TOKEN}/answers/g1`,
      expect.objectContaining({ method: 'PUT', body: { ...form, responseToken: 'secret' } }),
    )
  })
})
