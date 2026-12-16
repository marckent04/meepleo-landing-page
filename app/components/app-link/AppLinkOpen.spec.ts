// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppLinkOpen from './AppLinkOpen.vue'

const ANDROID =
  'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'
const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'

describe('AppLinkOpen', () => {
  afterEach(() => vi.restoreAllMocks())

  it('is hidden on a computer', async () => {
    const wrapper = await mountSuspended(AppLinkOpen, { props: { path: '/ami/alex-7q4k' } })
    expect(wrapper.find('a').exists()).toBe(false)
  })

  it('opens the app through an intent URL on Android', async () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(ANDROID)
    const wrapper = await mountSuspended(AppLinkOpen, { props: { path: '/ami/alex-7q4k' } })

    expect(wrapper.get('a').attributes('href')).toMatch(
      /^intent:\/\/[^/]+\/ami\/alex-7q4k#Intent;scheme=https;package=app\.meepleo\.mobile;end$/,
    )
  })

  it('links to the shared URL on iOS (Universal Links)', async () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(IPHONE)
    const wrapper = await mountSuspended(AppLinkOpen, { props: { path: '/ami/alex-7q4k' } })

    expect(wrapper.get('a').attributes('href')).toMatch(/^https?:\/\/[^/]+\/ami\/alex-7q4k$/)
  })
})
