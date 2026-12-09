// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { buildInvitation } from '../testing'
import InvitationGuests from './InvitationGuests.vue'

describe('InvitationGuests', () => {
  it('lists the host and the answers, and groups the guests who have not answered', async () => {
    const wrapper = await mountSuspended(InvitationGuests, { props: { guests: buildInvitation().guests } })
    const rows = wrapper.findAll('li').map((row) => row.text())

    expect(rows).toHaveLength(4)
    expect(rows[0]).toMatch(/Léa.*(Organise|Hosting)/)
    expect(rows[1]).toMatch(/Paul.*(Vient|Coming)/)
    expect(rows[3]).toMatch(/\+2.*(2 autres|2 others).*(En attente|Pending)/)
  })
})
