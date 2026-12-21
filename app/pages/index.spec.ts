// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import IndexPage from './index.vue'

describe('landing page', () => {
  it('renders the beta hero and every anchored section', async () => {
    const wrapper = await mountSuspended(IndexPage)
    // Locale files are precompiled by @nuxtjs/i18n in this environment, so compare against literals.
    expect(wrapper.get('h1').text()).toMatch(/Ouvrez la boîte|Open the box/)
    for (const id of ['problem', 'how-it-works', 'table', 'ai', 'beta', 'pricing', 'join', 'faq']) {
      expect(wrapper.find(`#${id}`).exists()).toBe(true)
    }
  })

  it('offers the beta signup form in the hero and in the join band', async () => {
    const wrapper = await mountSuspended(IndexPage)
    expect(wrapper.findAll('form')).toHaveLength(2)
  })
})
