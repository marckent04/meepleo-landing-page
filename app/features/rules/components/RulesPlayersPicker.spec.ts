// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import RulesPlayersPicker from './RulesPlayersPicker.vue'

const options = [
  { counts: [2], special: true },
  { counts: [3, 4, 5], special: false },
]

describe('RulesPlayersPicker', () => {
  it('shows all the rules until a player count is chosen', async () => {
    const wrapper = await mountSuspended(RulesPlayersPicker, { props: { options, players: null } })

    const trigger = wrapper.get('button[aria-expanded]')
    expect(trigger.text()).toMatch(/Toutes les règles|All the rules/)
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('emits the first count of the chosen option', async () => {
    const wrapper = await mountSuspended(RulesPlayersPicker, { props: { options, players: null } })

    await wrapper.get('button[aria-expanded]').trigger('click')
    expect(wrapper.get('button[aria-expanded]').attributes('aria-expanded')).toBe('true')
    const choices = wrapper.findAll('button[aria-pressed]')
    expect(choices.map((choice) => choice.text())).toEqual([
      expect.stringMatching(/2 joueurs|2 players/),
      expect.stringMatching(/Autre nombre \(3–5\)|Other count \(3–5\)/),
      expect.stringMatching(/Toutes les règles|All the rules/),
    ])

    await choices[1]!.trigger('click')
    expect(wrapper.emitted('update:players')).toEqual([[3]])
  })
})
