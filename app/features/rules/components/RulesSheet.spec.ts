// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { buildChapters } from '../sheet'
import { buildSheet } from '../testing'
import type { GameSheet } from '../types'
import RulesSheet from './RulesSheet.vue'

const mountSheet = (sheet: GameSheet, props: Record<string, unknown> = {}) =>
  mountSuspended(RulesSheet, { props: { sheet, chapters: buildChapters(sheet), ...props } })

describe('RulesSheet', () => {
  it('renders a numbered chapter for each section that has content', async () => {
    const wrapper = await mountSheet(buildSheet())

    const headings = wrapper.findAll('h2').map((heading) => heading.attributes('id'))
    expect(headings).toEqual(['r-goal', 'r-setup', 'r-turn', 'r-special', 'r-end', 'r-components'])
    expect(wrapper.text()).toMatch(/Chapitre 6|Chapter 6/)
    expect(wrapper.text()).toContain('Pose une carte')
    expect(wrapper.find('a[href="https://example.com/rules.pdf"]').exists()).toBe(true)
  })

  it('numbers the steps through the whole sheet', async () => {
    const wrapper = await mountSheet(buildSheet())

    const special = wrapper.get('section[aria-labelledby="r-special"]')
    expect(special.get('li span[aria-hidden="true"]').text()).toBe('4')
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
    const wrapper = await mountSheet(sheet)

    const turn = wrapper.get('section[aria-labelledby="r-turn"]')
    expect(turn.text()).toMatch(/Au choix|Pick one/)
    expect(turn.text()).toContain('Échanger')
    expect(turn.text()).toMatch(/À 2–3 joueurs|With 2–3 players/)
  })

  it('tells which rules are hidden and offers to show them', async () => {
    const wrapper = await mountSheet(buildSheet(), { playersLabel: '2', hidden: 1, hiddenLabel: '3–6' })

    expect(wrapper.text()).toMatch(/Les règles de 3–6 joueurs sont masquées|Rules for 3–6 players are hidden/)
    await wrapper.get('button.border-dashed').trigger('click')
    expect(wrapper.emitted('show-all')).toHaveLength(1)
  })
})
