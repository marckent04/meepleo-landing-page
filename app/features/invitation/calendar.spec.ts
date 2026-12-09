import { describe, expect, it } from 'vitest'
import { buildInvitationIcs } from './calendar'

describe('buildInvitationIcs', () => {
  const event = {
    uid: 'p3Xq9Lw2Tz8Rk1VbN6Yc0A',
    title: 'Soirée jeux avec Léa',
    start: new Date('2026-11-19T19:00:00.000Z'),
    location: 'Chez Léa, 3 rue des Lilas; Lyon',
    url: 'https://meepleo.app/s/p3Xq9Lw2Tz8Rk1VbN6Yc0A',
  }

  it('describes the game night as a 4-hour event', () => {
    const ics = buildInvitationIcs(event, new Date('2026-11-01T10:00:00.000Z'))
    expect(ics).toContain('DTSTART:20261119T190000Z\r\n')
    expect(ics).toContain('DTEND:20261119T230000Z\r\n')
    expect(ics).toContain('DTSTAMP:20261101T100000Z\r\n')
    expect(ics).toContain('UID:p3Xq9Lw2Tz8Rk1VbN6Yc0A@meepleo.app\r\n')
    expect(ics).toContain('SUMMARY:Soirée jeux avec Léa\r\n')
  })

  it('escapes the text fields and leaves out a missing location', () => {
    expect(buildInvitationIcs(event)).toContain('LOCATION:Chez Léa\\, 3 rue des Lilas\\; Lyon\r\n')
    expect(buildInvitationIcs({ ...event, location: null })).not.toContain('LOCATION')
  })
})
