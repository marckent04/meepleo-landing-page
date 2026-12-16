// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingFooter from './LandingFooter.vue'

describe('LandingFooter', () => {
  it('links the legal pages, contact and game rules in the current locale', async () => {
    const wrapper = await mountSuspended(LandingFooter)
    const hrefs = wrapper.findAll('nav a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual([
      expect.stringMatching(/^\/(fr|en)\/legal-notice$/),
      expect.stringMatching(/^\/(fr|en)\/terms$/),
      expect.stringMatching(/^\/(fr|en)\/privacy$/),
      expect.stringMatching(/^\/(fr|en)\/contact$/),
      expect.stringMatching(/^\/(fr|en)\/rules$/),
      expect.stringMatching(/^\/(fr|en)\/delete-account$/),
    ])
  })
})
