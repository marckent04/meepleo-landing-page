// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { createTestingPinia } from '@pinia/testing'
import { describe, expect, it, vi } from 'vitest'
import { useRulesStore } from '../store'
import { buildMessage } from '../testing'
import RulesMeepyDialog from './RulesMeepyDialog.vue'

const mountDialog = async (initialState: Record<string, unknown> = {}) => {
  const pinia = createTestingPinia({ createSpy: vi.fn, initialState: { rules: initialState } })
  const wrapper = await mountSuspended(RulesMeepyDialog, {
    props: { gameName: 'Skyjo', open: true },
    global: { plugins: [pinia] },
  })
  return { wrapper, store: useRulesStore(pinia) }
}

describe('RulesMeepyDialog', () => {
  it('shows the conversation and the questions left today', async () => {
    const { wrapper } = await mountDialog({
      messages: [buildMessage(), buildMessage({ id: 'm2', role: 'assistant', content: 'Non, seulement 1 pomme.' })],
      remainingToday: 2,
    })

    expect(wrapper.text()).toContain('Une pomme de pin compte pour un pain ?')
    expect(wrapper.text()).toContain('Non, seulement 1 pomme.')
    expect(wrapper.text()).toMatch(/Encore 2 questions|2 questions left/)
  })

  it('sends the typed question', async () => {
    const { wrapper, store } = await mountDialog({ remainingToday: 3 })

    await wrapper.get('input').setValue('On peut passer son tour ?')
    await wrapper.get('form').trigger('submit')

    expect(store.ask).toHaveBeenCalledWith('On peut passer son tour ?')
  })

  it('disables the question once the daily quota is reached', async () => {
    const { wrapper, store } = await mountDialog({
      remainingToday: 0,
      askError: { status: 429, code: 'MEEPLY_DAILY_QUOTA_REACHED', message: 'Quota' },
    })

    expect(wrapper.get('input').attributes('disabled')).toBeDefined()
    expect(wrapper.get('[role="alert"]').text()).toMatch(/Reviens demain|Come back tomorrow/)
    await wrapper.get('form').trigger('submit')
    expect(store.ask).not.toHaveBeenCalled()
  })

  it('closes from the close button', async () => {
    const { wrapper } = await mountDialog()

    await wrapper.get('button[aria-label="Fermer et revenir aux règles"], button[aria-label="Close and go back to the rules"]').trigger('click')

    expect(wrapper.emitted('update:open')).toEqual([[false]])
  })
})
