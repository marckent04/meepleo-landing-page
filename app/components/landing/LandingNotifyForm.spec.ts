// @vitest-environment nuxt
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { describe, expect, it } from 'vitest'
import LandingNotifyForm from './LandingNotifyForm.vue'

describe('LandingNotifyForm', () => {
  it('shows a confirmation once the e-mail is submitted', async () => {
    registerEndpoint('/v1/waitlist', {
      method: 'POST',
      handler: () => new Response(null, { status: 204 }),
    })
    const wrapper = await mountSuspended(LandingNotifyForm, {
      global: { plugins: [createPinia()] },
    })
    const input = wrapper.get('input[type="email"]')

    expect(wrapper.find(`label[for="${input.attributes('id')}"]`).exists()).toBe(true)
    expect(wrapper.find('[role="status"]').exists()).toBe(false)

    await input.setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.get('[role="status"]').text()).toMatch(/C’est noté|Got it/)
  })

  it('keeps the form and shows an error when the API fails', async () => {
    registerEndpoint('/v1/waitlist', {
      method: 'POST',
      handler: () => new Response(null, { status: 500 }),
    })
    const wrapper = await mountSuspended(LandingNotifyForm, {
      global: { plugins: [createPinia()] },
    })

    await wrapper.get('input[type="email"]').setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.get('[role="alert"]').text()).toMatch(
      /pas pu être enregistré|could not be saved/,
    )
  })
})
