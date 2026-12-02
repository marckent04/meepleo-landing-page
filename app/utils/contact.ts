/** Subjects offered by the contact form, in display order. */
export const CONTACT_TOPICS = ['feedback', 'feature', 'partnership', 'deletion'] as const

export type ContactTopic = (typeof CONTACT_TOPICS)[number]

export interface ContactRequest {
  topic: ContactTopic
  name: string
  email: string
  message: string
  /** Login e-mail of the account to delete, only for the `deletion` topic. */
  accountEmail?: string
}

export const isContactTopic = (value: unknown): value is ContactTopic =>
  typeof value === 'string' && (CONTACT_TOPICS as readonly string[]).includes(value)
