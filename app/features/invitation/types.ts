import { z } from 'zod'

/** Answers a guest can give (`pending` is only the state before answering). */
export const INVITATION_ANSWERS = ['yes', 'maybe', 'no'] as const
export type InvitationAnswer = (typeof INVITATION_ANSWERS)[number]

const GuestResponseSchema = z.enum(['pending', ...INVITATION_ANSWERS])
export type GuestResponse = z.infer<typeof GuestResponseSchema>

/** `GET /v1/invitations/{token}`: a game night as seen from its invitation link. */
export const InvitationSchema = z.object({
  hostName: z.string(),
  scheduledAt: z.iso.datetime(),
  location: z.string().nullable(),
  voteClosesAt: z.iso.datetime().nullable(),
  bringListEnabled: z.boolean(),
  status: z.enum(['planned', 'cancelled']),
  games: z.array(z.object({ id: z.string(), name: z.string(), imageUrl: z.string().nullable() })),
  guests: z.array(z.object({ name: z.string(), response: GuestResponseSchema, isHost: z.boolean() })),
  items: z.array(z.object({ label: z.string(), assigneeName: z.string().nullable() })),
})
export type Invitation = z.infer<typeof InvitationSchema>
export type InvitationGame = Invitation['games'][number]
export type InvitationGuest = Invitation['guests'][number]

/** `POST /v1/invitations/{token}/answers`. */
export const InvitationAnswerResultSchema = z.object({
  guestId: z.string(),
  responseToken: z.string(),
  invitation: InvitationSchema,
})
export type InvitationAnswerResult = z.infer<typeof InvitationAnswerResultSchema>

/** What the guest fills in on the invitation page. */
export interface InvitationAnswerForm {
  name: string
  response: InvitationAnswer
  voteGameId: string | null
}

/** Answer sent from this device, kept to show it again and to edit it. */
export const SavedAnswerSchema = z.object({
  guestId: z.string(),
  responseToken: z.string(),
  name: z.string(),
  response: z.enum(INVITATION_ANSWERS),
  voteGameId: z.string().nullable(),
})
export type SavedAnswer = z.infer<typeof SavedAnswerSchema>
