// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingShowcase from './LandingShowcase.vue'

describe('LandingShowcase', () => {
  it('renders the feature section with its points and screenshot', async () => {
    const wrapper = await mountSuspended(LandingShowcase, { props: { feature: 'tonight' } })

    expect(wrapper.get('section').attributes('id')).toBe('tonight')
    expect(wrapper.find('h2').exists()).toBe(true)
    expect(wrapper.findAll('li')).toHaveLength(4)
    expect(wrapper.get('img').attributes('src')).toBe('/screens/tonight.jpg')
  })
})
