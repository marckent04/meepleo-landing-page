import type { ApiClient, RequestOptions } from '~/types/api'
import type { BetaPlatform } from '~/types/landing'

export interface JoinWaitlistBody {
  email: string
  /** Phone the tester installs the beta on. */
  platform: BetaPlatform
}

/** Signs an e-mail up for the beta (204, idempotent: never reveals an existing entry). */
export async function joinWaitlist(
  api: ApiClient,
  body: JoinWaitlistBody,
  { signal }: RequestOptions = {},
): Promise<void> {
  await api('/v1/waitlist', { method: 'POST', body, signal })
}
