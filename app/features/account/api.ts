import type { ApiClient, RequestOptions } from '~/types/api'
import { AuthTokensSchema, type AuthTokens, type Credentials } from './types'

export type { ApiClient }

/**
 * Signs in with an e-mail and a password (401 `INVALID_CREDENTIALS` when they do not match,
 * also for an account created with Google only, which has no password).
 */
export async function signIn(
  api: ApiClient,
  credentials: Credentials & { deviceId: string },
  { signal }: RequestOptions = {},
): Promise<AuthTokens> {
  const data = await api<unknown>('/v1/auth/login', {
    method: 'POST',
    body: credentials,
    signal,
  })
  return AuthTokensSchema.parse(data)
}

/** Deletes the signed-in account and signs it out on every device (204). */
export async function deleteCurrentUser(
  api: ApiClient,
  accessToken: string,
  { signal }: RequestOptions = {},
): Promise<void> {
  await api('/v1/auth/me', {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  })
}

/** Revokes the refresh token (204, idempotent). */
export async function signOut(
  api: ApiClient,
  refreshToken: string,
  { signal }: RequestOptions = {},
): Promise<void> {
  await api('/v1/auth/logout', { method: 'POST', body: { refreshToken }, signal })
}
