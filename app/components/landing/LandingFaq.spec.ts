// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingFaq from './LandingFaq.vue'

describe('LandingFaq', () => {
  it('lists the beta questions as an accordion with the first one open', async () => {
    const wrapper = await mountSuspended(LandingFaq)
    const items = wrapper.findAll('details')

    expect(items).toHaveLength(6)
    expect(items.map((item) => item.attributes('open') !== undefined)).toEqual([true, false, false, false, false, false])
    expect(items[0]!.get('summary').text()).toMatch(/gratuit|free/)
  })
})
