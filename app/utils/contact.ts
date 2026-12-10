/** Subjects offered by the contact form, in display order. */
export const CONTACT_TOPICS = ['feedback', 'feature', 'partnership', 'deletion'] as const

/** Limits of `POST /v1/contact`. */
export const CONTACT_NAME_MAX_LENGTH = 100
export const CONTACT_MESSAGE_MAX_LENGTH = 5000
/** Room kept in the message for the account line of a deletion request. */
const ACCOUNT_LINE_MAX_LENGTH = 300

/** Max length of the free text typed in the form. */
export const CONTACT_TEXT_MAX_LENGTH = CONTACT_MESSAGE_MAX_LENGTH - ACCOUNT_LINE_MAX_LENGTH

export type ContactTopic = (typeof CONTACT_TOPICS)[number]

export interface ContactRequest {
  topic: ContactTopic
  name: string
  email: string
  message: string
  /** Login e-mail of the account to delete, only for the `deletion` topic. */
  accountEmail?: string
}

/** Body of `POST /v1/contact`: every field is required and non-blank. */
export interface ContactMessageBody {
  name: string
  email: string
  subject: ContactTopic
  message: string
}

export const isContactTopic = (value: unknown): value is ContactTopic =>
  typeof value === 'string' && (CONTACT_TOPICS as readonly string[]).includes(value)

/** Whether the request has the text the API requires (a deletion carries the account instead). */
export const hasContactContent = ({ topic, message, accountEmail }: ContactRequest): boolean =>
  topic === 'deletion' ? Boolean(accountEmail?.trim()) : Boolean(message.trim())

/**
 * Maps the form to the API body: the topic becomes the subject, the account to delete
 * is written at the top of the message, and an empty first name falls back to the e-mail.
 */
export function toContactMessageBody(request: ContactRequest): ContactMessageBody {
  const email = request.email.trim()
  const text = request.message.trim()
  const accountLine =
    request.topic === 'deletion' && request.accountEmail
      ? `Account to delete: ${request.accountEmail.trim()}`
      : null
  return {
    name: (request.name.trim() || email).slice(0, CONTACT_NAME_MAX_LENGTH),
    email,
    subject: request.topic,
    message: [accountLine, text].filter(Boolean).join('\n\n'),
  }
}
