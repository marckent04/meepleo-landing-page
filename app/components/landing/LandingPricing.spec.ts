// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingPricing from './LandingPricing.vue'

describe('LandingPricing', () => {
  it('shows the free plan and Meepleo+ with their features', async () => {
    const wrapper = await mountSuspended(LandingPricing)
    const cards = wrapper.findAll('article')

    expect(cards).toHaveLength(2)
    expect(cards[0]!.text()).toMatch(/Gratuit|Free/)
    expect(cards[1]!.text()).toContain('Meepleo+')
    expect(cards[1]!.text()).toMatch(/19[,.]99/)
    expect(cards.map((card) => card.findAll('li').length)).toEqual([4, 4])
  })

  it('sends visitors to the game rules and to the beta signup', async () => {
    const wrapper = await mountSuspended(LandingPricing)
    const hrefs = wrapper.findAll('article a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual([expect.stringMatching(/^\/(fr|en)\/rules$/), '#join'])
  })
})
