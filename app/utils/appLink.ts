/** Android package of the Meepleo app (App Links, `intent://` URLs). */
export const ANDROID_PACKAGE = 'app.meepleo.mobile'

/** Friend code shared by the app (`https://meepleo.app/ami/{code}`), as checked by the app. */
const FRIEND_CODE = /^[a-z0-9][a-z0-9-]{2,40}$/i

export type MobilePlatform = 'ios' | 'android'

export function isFriendCode(code: string): boolean {
  return FRIEND_CODE.test(code)
}

/**
 * Phone platform from a user agent, null on a computer. iPadOS 13+ reports a Mac user agent:
 * `touchPoints` (navigator.maxTouchPoints) tells it apart.
 */
export function detectMobilePlatform(userAgent: string, touchPoints = 0): MobilePlatform | null {
  if (/android/i.test(userAgent)) return 'android'
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios'
  if (/macintosh/i.test(userAgent) && touchPoints > 1) return 'ios'
  return null
}

/**
 * Link that opens `url` in the app on Android. A plain link to the same site is not handed to
 * the app by Chrome; an `intent://` URL is, and falls back to the app's Play Store page.
 */
export function androidIntentUrl(url: string): string {
  const { host, pathname, search } = new URL(url)
  return `intent://${host}${pathname}${search}#Intent;scheme=https;package=${ANDROID_PACKAGE};end`
}
