// @vitest-environment nuxt
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { describe, expect, it, vi } from 'vitest'
import LandingBetaForm from './LandingBetaForm.vue'

describe('LandingBetaForm', () => {
  it('sends the e-mail with the chosen phone and shows a confirmation', async () => {
    const handler = vi.fn(() => new Response(null, { status: 204 }))
    registerEndpoint('/v1/waitlist', { method: 'POST', handler })
    const wrapper = await mountSuspended(LandingBetaForm, {
      global: { plugins: [createPinia()] },
    })
    const input = wrapper.get('input[type="email"]')

    expect(wrapper.find(`label[for="${input.attributes('id')}"]`).exists()).toBe(true)
    expect(wrapper.findAll('input[type="radio"]').map((radio) => radio.attributes('value'))).toEqual([
      'ios',
      'android',
    ])

    await wrapper.get('input[type="radio"][value="android"]').setValue()
    await input.setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(handler).toHaveBeenCalledTimes(1)
    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.get('[role="status"]').text()).toMatch(/compte Google|Google account/)
  })

  it('keeps the form and shows an error when the API fails', async () => {
    registerEndpoint('/v1/waitlist', {
      method: 'POST',
      handler: () => new Response(null, { status: 500 }),
    })
    const wrapper = await mountSuspended(LandingBetaForm, {
      global: { plugins: [createPinia()] },
    })

    await wrapper.get('input[type="email"]').setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.get('[role="alert"]').text()).toMatch(/pas pu être enregistrée|could not be saved/)
  })
})
