// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingHeader from './LandingHeader.vue'

describe('LandingHeader', () => {
  it('links the page sections and the game rules from the navigation', async () => {
    const wrapper = await mountSuspended(LandingHeader)
    const hrefs = wrapper.findAll('nav a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual([
      '#how-it-works',
      '#table',
      '#ai',
      '#beta',
      '#pricing',
      expect.stringMatching(/^\/(fr|en)\/rules$/),
    ])
  })

  it('shows the beta badge and points the call to action at the join section', async () => {
    const wrapper = await mountSuspended(LandingHeader)
    expect(wrapper.text()).toMatch(/Bêta|Beta/)
    expect(wrapper.find('header > div > a[href="#join"]').exists()).toBe(true)
  })
})
