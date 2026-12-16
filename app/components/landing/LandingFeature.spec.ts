// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LandingFeature from './LandingFeature.vue'

const desktop = { eyebrow: 'Meepy', title: 'Desktop title', text: 'Desktop text', points: ['One', 'Two', 'Three'] }
const mobile = { eyebrow: 'Meepy', title: 'Mobile title', text: 'Mobile text', points: ['One', 'Two'] }

describe('LandingFeature', () => {
  it('renders the desktop and mobile copies with the screenshot', async () => {
    const wrapper = await mountSuspended(LandingFeature, {
      props: { id: 'meepy', image: '/screens/v2/meepy.webp', alt: 'Meepy screen', desktop, mobile },
    })

    expect(wrapper.get('section').attributes('id')).toBe('meepy')
    expect(wrapper.findAll('h2').map((h) => h.text())).toEqual(['Mobile title', 'Desktop title'])
    expect(wrapper.findAll('li')).toHaveLength(5)
    expect(wrapper.get('img').attributes('src')).toBe('/screens/v2/meepy.webp')
  })

  it('hides the section on desktop when it has no desktop copy', async () => {
    const wrapper = await mountSuspended(LandingFeature, {
      props: { id: 'game', image: '/screens/v2/game.webp', alt: 'Game screen', mobile },
    })

    expect(wrapper.get('section').classes()).toContain('lg:hidden')
    expect(wrapper.findAll('h2')).toHaveLength(1)
  })
})
