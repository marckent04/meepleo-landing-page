// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import ContactForm from './ContactForm.vue'

describe('ContactForm', () => {
  it('asks for the account e-mail only for a deletion request', async () => {
    const wrapper = await mountSuspended(ContactForm)
    expect(wrapper.findAll('input[type="email"]')).toHaveLength(1)

    await wrapper.get('input[value="deletion"]').setValue(true)

    expect(wrapper.findAll('input[type="email"]')).toHaveLength(2)
    expect(wrapper.get('button[type="submit"]').text()).toMatch(
      /Demander la suppression|Request deletion/,
    )
  })

  it('shows a confirmation once the message is sent', async () => {
    const wrapper = await mountSuspended(ContactForm)
    const email = wrapper.get('input[type="email"]')

    expect(wrapper.find(`label[for="${email.attributes('id')}"]`).exists()).toBe(true)

    await email.setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')

    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.get('[role="status"]').text()).toMatch(/Message envoyé|Message sent/)
  })
})
