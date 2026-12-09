import type { Invitation } from './types'

/** Invitation as returned by the API, for specs. */
export const buildInvitation = (overrides: Partial<Invitation> = {}): Invitation => ({
  hostName: 'Léa',
  scheduledAt: '2099-11-19T19:00:00.000Z',
  location: 'Chez Léa',
  voteClosesAt: null,
  bringListEnabled: false,
  status: 'planned',
  games: [
    { id: '7d0c8a8e-1b7a-4b8e-9b55-3f2f4a0b5a01', name: 'Archipel', imageUrl: null },
    { id: '7d0c8a8e-1b7a-4b8e-9b55-3f2f4a0b5a02', name: 'Forêt Mystique', imageUrl: null },
  ],
  guests: [
    { name: 'Léa', response: 'pending', isHost: true },
    { name: 'Paul', response: 'yes', isHost: false },
    { name: 'Inès', response: 'maybe', isHost: false },
    { name: 'Hugo', response: 'pending', isHost: false },
    { name: 'Zoé', response: 'pending', isHost: false },
  ],
  items: [],
  ...overrides,
})
