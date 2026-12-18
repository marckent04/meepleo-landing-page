// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingHeader from './LandingHeader.vue'

describe('LandingHeader', () => {
  it('links every section of the page from the navigation', async () => {
    const wrapper = await mountSuspended(LandingHeader)
    const hrefs = wrapper.findAll('nav a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(['#problem', '#how-it-works', '#table', '#ai', '#beta', '#faq'])
  })

  it('shows the beta badge and points the call to action at the join section', async () => {
    const wrapper = await mountSuspended(LandingHeader)
    expect(wrapper.text()).toMatch(/Bêta|Beta/)
    expect(wrapper.find('header > div > a[href="#join"]').exists()).toBe(true)
  })
})
