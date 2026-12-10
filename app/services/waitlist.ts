import type { ApiClient, RequestOptions } from '~/types/api'

/** Adds an e-mail to the release waitlist (204, idempotent: never reveals an existing entry). */
export async function joinWaitlist(
  api: ApiClient,
  email: string,
  { signal }: RequestOptions = {},
): Promise<void> {
  await api('/v1/waitlist', { method: 'POST', body: { email }, signal })
}
