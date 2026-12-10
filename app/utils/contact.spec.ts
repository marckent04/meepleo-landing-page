import { describe, expect, it } from 'vitest'
import { hasContactContent, isContactTopic, toContactMessageBody } from './contact'

describe('isContactTopic', () => {
  it('accepts known topics only', () => {
    expect(isContactTopic('deletion')).toBe(true)
    expect(isContactTopic('spam')).toBe(false)
    expect(isContactTopic(['deletion'])).toBe(false)
    expect(isContactTopic(undefined)).toBe(false)
  })
})

describe('hasContactContent', () => {
  it('requires a message, or the account e-mail for a deletion', () => {
    expect(hasContactContent({ topic: 'feedback', name: '', email: 'a@b.c', message: '  ' })).toBe(
      false,
    )
    expect(hasContactContent({ topic: 'feedback', name: '', email: 'a@b.c', message: 'Hi' })).toBe(
      true,
    )
    expect(
      hasContactContent({
        topic: 'deletion',
        name: '',
        email: 'a@b.c',
        message: '',
        accountEmail: 'x@y.z',
      }),
    ).toBe(true)
  })
})

describe('toContactMessageBody', () => {
  it('uses the topic as subject', () => {
    expect(
      toContactMessageBody({
        topic: 'partnership',
        name: ' Ada ',
        email: 'ada@example.com',
        message: ' Hi ',
      }),
    ).toEqual({ name: 'Ada', email: 'ada@example.com', subject: 'partnership', message: 'Hi' })
  })

  it('falls back to the e-mail when no first name is given', () => {
    expect(
      toContactMessageBody({ topic: 'feedback', name: '', email: 'ada@example.com', message: 'Hi' })
        .name,
    ).toBe('ada@example.com')
  })

  it('writes the account to delete at the top of the message', () => {
    const body = toContactMessageBody({
      topic: 'deletion',
      name: 'Ada',
      email: 'ada@example.com',
      message: 'Thanks',
      accountEmail: 'login@example.com',
    })
    expect(body.message).toBe('Account to delete: login@example.com\n\nThanks')
    expect(
      toContactMessageBody({
        ...body,
        topic: 'deletion',
        message: '',
        accountEmail: 'login@example.com',
      }).message,
    ).toBe('Account to delete: login@example.com')
  })
})
