import {
  InvitationAnswerResultSchema,
  InvitationSchema,
  type Invitation,
  type InvitationAnswerForm,
  type InvitationAnswerResult,
} from './types'

/** The `$api` client (or any `$fetch`-compatible function). */
export type ApiClient = typeof $fetch

interface RequestOptions {
  /** Locale of the game names. */
  language: string
  signal?: AbortSignal
}

const invitationPath = (token: string) => `/v1/invitations/${encodeURIComponent(token)}`

/** Reads an invitation (404 `INVITATION_NOT_FOUND` for an unknown or replaced link). */
export async function fetchInvitation(
  api: ApiClient,
  token: string,
  { language, signal }: RequestOptions,
): Promise<Invitation> {
  const data = await api<unknown>(invitationPath(token), {
    headers: { 'Accept-Language': language },
    signal,
  })
  return InvitationSchema.parse(data)
}

/** First answer from this device, without an account. */
export async function answerInvitation(
  api: ApiClient,
  token: string,
  form: InvitationAnswerForm,
  { language, signal }: RequestOptions,
): Promise<InvitationAnswerResult> {
  const data = await api<unknown>(`${invitationPath(token)}/answers`, {
    method: 'POST',
    body: form,
    headers: { 'Accept-Language': language },
    signal,
  })
  return InvitationAnswerResultSchema.parse(data)
}

/** Edits an answer, proven by the `responseToken` returned with the first one. */
export async function updateInvitationAnswer(
  api: ApiClient,
  token: string,
  guest: { guestId: string; responseToken: string },
  form: InvitationAnswerForm,
  { language, signal }: RequestOptions,
): Promise<Invitation> {
  const data = await api<unknown>(
    `${invitationPath(token)}/answers/${encodeURIComponent(guest.guestId)}`,
    {
      method: 'PUT',
      body: { ...form, responseToken: guest.responseToken },
      headers: { 'Accept-Language': language },
      signal,
    },
  )
  return InvitationSchema.parse(data)
}
