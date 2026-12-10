// @vitest-environment nuxt
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { describe, expect, it } from 'vitest'
import ContactForm from './ContactForm.vue'

describe('ContactForm', () => {
  it('asks for the account e-mail only for a deletion request', async () => {
    const wrapper = await mountSuspended(ContactForm, { global: { plugins: [createPinia()] } })
    expect(wrapper.findAll('input[type="email"]')).toHaveLength(1)
    expect(wrapper.get('textarea').attributes('required')).toBeDefined()

    await wrapper.get('input[value="deletion"]').setValue(true)

    expect(wrapper.findAll('input[type="email"]')).toHaveLength(2)
    expect(wrapper.get('textarea').attributes('required')).toBeUndefined()
    expect(wrapper.get('button[type="submit"]').text()).toMatch(
      /Demander la suppression|Request deletion/,
    )
  })

  it('shows a confirmation once the message is sent', async () => {
    registerEndpoint('/v1/contact', {
      method: 'POST',
      handler: () => new Response(null, { status: 204 }),
    })
    const wrapper = await mountSuspended(ContactForm, { global: { plugins: [createPinia()] } })
    const email = wrapper.get('input[type="email"]')

    expect(wrapper.find(`label[for="${email.attributes('id')}"]`).exists()).toBe(true)

    await email.setValue('ada@example.com')
    await wrapper.get('textarea').setValue('Nice app!')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.get('[role="status"]').text()).toMatch(/Message envoyé|Message sent/)
  })

  it('keeps the form and shows an error when the API fails', async () => {
    registerEndpoint('/v1/contact', {
      method: 'POST',
      handler: () => new Response(null, { status: 500 }),
    })
    const wrapper = await mountSuspended(ContactForm, { global: { plugins: [createPinia()] } })

    await wrapper.get('input[type="email"]').setValue('ada@example.com')
    await wrapper.get('textarea').setValue('Nice app!')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.get('[role="alert"]').text()).toMatch(/pas pu être envoyé|could not be sent/)
  })
})
