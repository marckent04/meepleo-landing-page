import { describe, expect, it } from 'vitest'
import { androidIntentUrl, detectMobilePlatform, isFriendCode } from './appLink'

const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
const ANDROID =
  'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'
const MAC =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'

describe('appLink', () => {
  it('detects the phone platform from the user agent', () => {
    expect(detectMobilePlatform(IPHONE)).toBe('ios')
    expect(detectMobilePlatform(ANDROID)).toBe('android')
    expect(detectMobilePlatform(MAC)).toBeNull()
    expect(detectMobilePlatform(MAC, 5)).toBe('ios')
  })

  it('accepts the friend codes the app shares', () => {
    expect(isFriendCode('alex-7Q4K')).toBe(true)
    expect(isFriendCode('ab')).toBe(false)
    expect(isFriendCode('-alex')).toBe(false)
    expect(isFriendCode('alex/7q4k')).toBe(false)
  })

  it('builds an Android intent URL for the app', () => {
    expect(androidIntentUrl('https://meepleo.app/ami/alex-7q4k')).toBe(
      'intent://meepleo.app/ami/alex-7q4k#Intent;scheme=https;package=app.meepleo.mobile;end',
    )
  })
})
