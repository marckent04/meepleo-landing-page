/** The API has no end time: the calendar event lasts this long. */
export const GAME_NIGHT_DURATION_HOURS = 4

interface CalendarEvent {
  /** Stable identifier, so re-importing updates the same event. */
  uid: string
  title: string
  start: Date
  location: string | null
  url: string
}

const toIcsDate = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

const escapeIcs = (text: string) =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

/** iCalendar (.ics) file of a game night, for "Add to my calendar". */
export function buildInvitationIcs(event: CalendarEvent, now = new Date()): string {
  const end = new Date(event.start.getTime() + GAME_NIGHT_DURATION_HOURS * 3_600_000)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Meepleo//Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${event.uid}@meepleo.app`,
    `DTSTAMP:${toIcsDate(now)}`,
    `DTSTART:${toIcsDate(event.start)}`,
    `DTEND:${toIcsDate(end)}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    ...(event.location ? [`LOCATION:${escapeIcs(event.location)}`] : []),
    `URL:${event.url}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `${lines.join('\r\n')}\r\n`
}
