// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { buildSheet } from '../testing'
import RulesSheet from './RulesSheet.vue'

describe('RulesSheet', () => {
  it('renders the sections that have content', async () => {
    const wrapper = await mountSuspended(RulesSheet, { props: { sheet: buildSheet() } })

    const headings = wrapper.findAll('h2').map((heading) => heading.attributes('id'))
    expect(headings).toEqual(['r-goal', 'r-setup', 'r-turn', 'r-special', 'r-end', 'r-components'])
    expect(wrapper.text()).toContain('Pose une carte')
    expect(wrapper.find('a[href="https://example.com/rules.pdf"]').exists()).toBe(true)
  })

  it('continues the numbering of the turn in the special cases', async () => {
    const wrapper = await mountSuspended(RulesSheet, { props: { sheet: buildSheet() } })

    const special = wrapper.get('section[aria-labelledby="r-special"]')
    expect(special.get('li span[aria-hidden="true"]').text()).toBe('3')
  })

  it('shows a choice between steps sharing a number', async () => {
    const sheet = buildSheet({
      turn: {
        summary: '',
        steps: [
          { id: 'a', order: 1, playerCounts: null, optional: true, title: 'Piocher', text: '' },
          { id: 'b', order: 1, playerCounts: [2, 3], optional: true, title: 'Échanger', text: '' },
        ],
      },
    })
    const wrapper = await mountSuspended(RulesSheet, { props: { sheet } })

    const turn = wrapper.get('section[aria-labelledby="r-turn"]')
    expect(turn.text()).toMatch(/Au choix|Pick one/)
    expect(turn.text()).toMatch(/À 2–3 joueurs|With 2–3 players/)
  })
})
