export const capitalize = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1)

/** "jeudi 20 novembre" / "Thursday, November 20", in the viewer's time zone. */
export function formatInvitationDay(iso: string, locale: string): string {
  const day = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' })
  return day.format(new Date(iso))
}

/** "20 h" / "20 h 30" in French, "8 PM" / "8:30 PM" in English. */
export function formatInvitationTime(iso: string, locale: string): string {
  const date = new Date(iso)
  const minutes = date.getMinutes()
  if (locale.startsWith('fr')) {
    return minutes === 0
      ? `${date.getHours()} h`
      : `${date.getHours()} h ${String(minutes).padStart(2, '0')}`
  }
  const time = new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: minutes === 0 ? undefined : '2-digit',
  })
  return time.format(date)
}

/** First letter of a first name, for the avatar. */
export const initialOf = (name: string) => name.trim().charAt(0).toLocaleUpperCase()
