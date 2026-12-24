// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import FriendPage from './[code].vue'

describe('friend invitation page', () => {
  it('invites to be friends with the shared code', async () => {
    const wrapper = await mountSuspended(FriendPage, { route: '/fr/friend/alex-7Q4K' })

    expect(wrapper.get('h1').text()).toMatch(/devenir amis|be friends/)
    expect(wrapper.text()).toContain('alex-7Q4K')
  })

  it('leads to the beta sign-up while the app is not on the stores', async () => {
    const wrapper = await mountSuspended(FriendPage, { route: '/fr/friend/alex-7Q4K' })

    expect(wrapper.find('a[href$="#beta"]').exists()).toBe(true)
  })

  it('explains that a malformed link does not work', async () => {
    const wrapper = await mountSuspended(FriendPage, { route: '/fr/friend/a' })

    expect(wrapper.get('h1').text()).toMatch(/ne fonctionne pas|doesn’t work/)
  })
})
