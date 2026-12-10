import type { ApiClient, RequestOptions } from '~/types/api'
import type { ContactMessageBody } from '~/utils/contact'

/** Sends a contact form message (204). */
export async function sendContactMessage(
  api: ApiClient,
  body: ContactMessageBody,
  { signal }: RequestOptions = {},
): Promise<void> {
  await api('/v1/contact', { method: 'POST', body, signal })
}
