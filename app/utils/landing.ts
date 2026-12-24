import type { BetaPlatform } from '~/types/landing'

/** In-page anchors linked from the header navigation, in display order. */
export const LANDING_NAV = ['how-it-works', 'table', 'ai', 'beta', 'pricing'] as const

/** Platforms offered by the beta signup form, in display order. */
export const BETA_PLATFORMS: readonly BetaPlatform[] = ['ios', 'android']

/** Public TestFlight link of the iOS beta, given right after the signup. */
export const TESTFLIGHT_URL = 'https://testflight.apple.com/join/aMgYxhWU'

// TODO: replace with the real App Store / Play Store URLs once the apps are published.
export const STORE_LINKS = { ios: '#', android: '#' } as const

/** Public origin of the site, used for absolute URLs in social sharing tags (they must be absolute). */
export const SITE_URL = 'https://meepleo.app'

/** Open Graph locale for each site locale. */
export const OG_LOCALES = { fr: 'fr_FR', en: 'en_US' } as const
