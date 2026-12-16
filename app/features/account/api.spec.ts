import { describe, expect, it, vi } from 'vitest'
import { deleteCurrentUser, signIn, signOut, type ApiClient } from './api'

const fakeClient = (response: unknown) =>
  vi.fn(async () => response) as unknown as ApiClient & ReturnType<typeof vi.fn>

const TOKENS = {
  accessToken: 'access',
  refreshToken: 'refresh',
  expiresIn: 900,
  nameRequired: false,
}

describe('account api', () => {
  it('signs in with the credentials and a device id', async () => {
    const api = fakeClient(TOKENS)
    const credentials = { email: 'ada@example.com', password: 'secret', deviceId: 'device' }

    const tokens = await signIn(api, credentials)

    expect(tokens).toEqual({ accessToken: 'access', refreshToken: 'refresh' })
    expect(api).toHaveBeenCalledWith(
      '/v1/auth/login',
      expect.objectContaining({ method: 'POST', body: credentials }),
    )
  })

  it('rejects a sign-in response that does not match the contract', async () => {
    const api = fakeClient({ accessToken: 'access' })
    await expect(
      signIn(api, { email: 'ada@example.com', password: 'secret', deviceId: 'device' }),
    ).rejects.toThrow()
  })

  it('deletes the current user with the access token', async () => {
    const api = fakeClient(undefined)

    await deleteCurrentUser(api, 'access')

    expect(api).toHaveBeenCalledWith(
      '/v1/auth/me',
      expect.objectContaining({ method: 'DELETE', headers: { Authorization: 'Bearer access' } }),
    )
  })

  it('signs out with the refresh token', async () => {
    const api = fakeClient(undefined)

    await signOut(api, 'refresh')

    expect(api).toHaveBeenCalledWith(
      '/v1/auth/logout',
      expect.objectContaining({ method: 'POST', body: { refreshToken: 'refresh' } }),
    )
  })
})
