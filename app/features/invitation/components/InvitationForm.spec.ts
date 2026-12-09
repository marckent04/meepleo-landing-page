// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { createTestingPinia } from '@pinia/testing'
import { describe, expect, it, vi } from 'vitest'
import { useInvitationStore } from '../store'
import { buildInvitation } from '../testing'
import InvitationForm from './InvitationForm.vue'

const mountForm = async (invitation = buildInvitation()) => {
  const pinia = createTestingPinia({ createSpy: vi.fn })
  const wrapper = await mountSuspended(InvitationForm, {
    props: { invitation },
    global: { plugins: [pinia] },
  })
  return { wrapper, store: useInvitationStore(pinia) }
}

const responseButton = (wrapper: Awaited<ReturnType<typeof mountForm>>['wrapper'], label: RegExp) =>
  wrapper.findAll('button[aria-pressed]').find((button) => label.test(button.text()))!

describe('InvitationForm', () => {
  it('sends the first name, the answer and the vote', async () => {
    const { wrapper, store } = await mountForm()
    const submit = wrapper.get('button[type="submit"]')
    expect(submit.attributes('disabled')).toBeDefined()

    await wrapper.get('input[autocomplete="given-name"]').setValue('  Marc ')
    await responseButton(wrapper, /^(Oui|Yes)$/).trigger('click')
    await responseButton(wrapper, /Forêt Mystique/).trigger('click')
    expect(submit.attributes('disabled')).toBeUndefined()
    await wrapper.get('form').trigger('submit')

    expect(store.submit).toHaveBeenCalledWith({
      name: 'Marc',
      response: 'yes',
      voteGameId: '7d0c8a8e-1b7a-4b8e-9b55-3f2f4a0b5a02',
    })
  })

  it('clears and disables the vote when the guest is not coming', async () => {
    const { wrapper, store } = await mountForm()
    await wrapper.get('input[autocomplete="given-name"]').setValue('Marc')
    await responseButton(wrapper, /Archipel/).trigger('click')
    await responseButton(wrapper, /^(Non|No)$/).trigger('click')

    expect(wrapper.get('fieldset[disabled]').text()).toMatch(/Archipel/)
    await wrapper.get('form').trigger('submit')

    expect(store.submit).toHaveBeenCalledWith({ name: 'Marc', response: 'no', voteGameId: null })
  })

  it('hides the vote once it is closed', async () => {
    const { wrapper } = await mountForm(buildInvitation({ voteClosesAt: '2000-01-01T00:00:00.000Z' }))
    expect(wrapper.text()).not.toMatch(/Archipel/)
  })
})
