import { describe, expect, it } from 'vitest'
import { pickLocale } from './pickLocale'

describe('pickLocale', () => {
  const available = ['fr', 'en'] as const

  it('returns the first available candidate', () => {
    expect(pickLocale([undefined, 'de', 'en', 'fr'], available, 'fr')).toBe('en')
  })

  it('falls back when no candidate is available', () => {
    expect(pickLocale([null, 'de'], available, 'fr')).toBe('fr')
  })
})
