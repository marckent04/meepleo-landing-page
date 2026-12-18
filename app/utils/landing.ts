import type { BetaPlatform } from '~/types/landing'

/** In-page anchors linked from the header navigation, in display order. */
export const LANDING_NAV = ['problem', 'how-it-works', 'table', 'ai', 'beta', 'faq'] as const

/** Platforms offered by the beta signup form, in display order. */
export const BETA_PLATFORMS: readonly BetaPlatform[] = ['ios', 'android']

// TODO: replace with the real App Store / Play Store URLs once the apps are published.
export const STORE_LINKS = { ios: '#', android: '#' } as const
