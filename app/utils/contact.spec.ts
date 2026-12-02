import { describe, expect, it } from 'vitest'
import { isContactTopic } from './contact'

describe('isContactTopic', () => {
  it('accepts known topics only', () => {
    expect(isContactTopic('deletion')).toBe(true)
    expect(isContactTopic('spam')).toBe(false)
    expect(isContactTopic(['deletion'])).toBe(false)
    expect(isContactTopic(undefined)).toBe(false)
  })
})
