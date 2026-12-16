// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingHeader from './LandingHeader.vue'

describe('LandingHeader', () => {
  it('links the sections and the rules page from the navigation', async () => {
    const wrapper = await mountSuspended(LandingHeader)
    const hrefs = wrapper.findAll('nav a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual([
      '#how-it-works',
      '#meepy',
      '#tonight',
      expect.stringMatching(/^\/(fr|en)\/rules$/),
      '#faq',
    ])
  })

  it('points the call to action at the download section', async () => {
    const wrapper = await mountSuspended(LandingHeader)
    expect(wrapper.find('header > div > a[href="#download"]').exists()).toBe(true)
  })
})
