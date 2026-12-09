import { describe, expect, it } from 'vitest'
import { capitalize, formatInvitationDay, formatInvitationTime, initialOf } from './format'

// Local time, so the result does not depend on the machine's time zone.
const at = (hours: number, minutes: number) => new Date(2026, 10, 19, hours, minutes).toISOString()

describe('invitation formatting', () => {
  it('formats the day in the locale', () => {
    expect(formatInvitationDay(at(20, 0), 'fr')).toBe('jeudi 19 novembre')
    expect(capitalize(formatInvitationDay(at(20, 0), 'fr'))).toBe('Jeudi 19 novembre')
    expect(formatInvitationDay(at(20, 0), 'en')).toBe('Thursday, November 19')
  })

  it('formats the time the French way, minutes only when needed', () => {
    expect(formatInvitationTime(at(20, 0), 'fr')).toBe('20 h')
    expect(formatInvitationTime(at(20, 5), 'fr')).toBe('20 h 05')
  })

  it('formats the time the English way', () => {
    expect(formatInvitationTime(at(20, 0), 'en')).toBe('8 PM')
    expect(formatInvitationTime(at(20, 30), 'en')).toBe('8:30 PM')
  })

  it('takes the initial of a first name', () => {
    expect(initialOf(' émile')).toBe('É')
  })
})
