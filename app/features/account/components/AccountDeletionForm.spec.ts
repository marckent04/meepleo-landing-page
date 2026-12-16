// @vitest-environment nuxt
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { describe, expect, it } from 'vitest'
import AccountDeletionForm from './AccountDeletionForm.vue'

const TOKENS = {
  accessToken: 'access',
  refreshToken: 'refresh',
  expiresIn: 900,
  nameRequired: false,
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

async function signIn(wrapper: Awaited<ReturnType<typeof mountSuspended>>) {
  await wrapper.get('input[type="email"]').setValue('ada@example.com')
  await wrapper.get('input[type="password"]').setValue('secret')
  await wrapper.get('form').trigger('submit')
  await flushPromises()
}

describe('AccountDeletionForm', () => {
  it('signs in, asks for confirmation, then deletes the account', async () => {
    registerEndpoint('/v1/auth/login', { method: 'POST', handler: () => json(TOKENS) })
    registerEndpoint('/v1/auth/me', {
      method: 'DELETE',
      handler: () => new Response(null, { status: 204 }),
    })
    const wrapper = await mountSuspended(AccountDeletionForm, {
      global: { plugins: [createPinia()] },
    })

    await signIn(wrapper)

    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.text()).toContain('ada@example.com')

    const deleteButton = wrapper
      .findAll('button')
      .find((button) => /Supprimer définitivement|Delete permanently/.test(button.text()))
    await deleteButton?.trigger('click')
    await flushPromises()

    expect(wrapper.get('[role="status"]').text()).toMatch(
      /Ton compte est supprimé|Your account is deleted/,
    )
  })

  it('shows an error and keeps the form for wrong credentials', async () => {
    registerEndpoint('/v1/auth/login', {
      method: 'POST',
      handler: () => json({ code: 'INVALID_CREDENTIALS', message: 'Wrong' }, 401),
    })
    const wrapper = await mountSuspended(AccountDeletionForm, {
      global: { plugins: [createPinia()] },
    })

    await signIn(wrapper)

    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.get('[role="alert"]').text()).toMatch(
      /mot de passe incorrect|Wrong e-mail or password/,
    )
  })

  it('goes back to the sign-in form when the user keeps the account', async () => {
    registerEndpoint('/v1/auth/login', { method: 'POST', handler: () => json(TOKENS) })
    registerEndpoint('/v1/auth/logout', {
      method: 'POST',
      handler: () => new Response(null, { status: 204 }),
    })
    const wrapper = await mountSuspended(AccountDeletionForm, {
      global: { plugins: [createPinia()] },
    })

    await signIn(wrapper)
    const keepButton = wrapper
      .findAll('button')
      .find((button) => /Garder mon compte|Keep my account/.test(button.text()))
    await keepButton?.trigger('click')

    expect(wrapper.find('form').exists()).toBe(true)
  })
})
