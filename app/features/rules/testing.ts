import type { GameSearchResult, GameSheet, MeepyMessage } from './types'

export const GAME_ID = '0195d1a2-0000-7000-8000-000000000001'

/** Rule sheet as returned by the API, for specs. */
export const buildSheet = (overrides: Partial<GameSheet> = {}): GameSheet => ({
  gameId: GAME_ID,
  language: 'fr',
  game: {
    localizedName: '2 Pommes 3 Pains',
    edition: null,
    publisher: 'Cocktail Games',
    ruleBookUrl: 'https://example.com/rules.pdf',
    imageUrl: null,
  },
  players: { min: 2, max: 6 },
  minAge: 8,
  durationMinutes: { min: 5, max: 15 },
  description: 'Un jeu d’ambiance où l’on annonce vite ce qu’on voit.',
  goal: 'Avoir le moins de cartes quand la pioche est vide.',
  setup: [{ id: 's1', order: 1, playerCounts: null, text: 'Mélange les cartes.' }],
  turn: {
    summary: 'Retourne une carte, puis annonce les pommes et les pains visibles.',
    steps: [
      { id: 't1', order: 1, playerCounts: null, optional: false, title: 'Pose une carte', text: 'Sur une des 3 piles.' },
      { id: 't2', order: 2, playerCounts: null, optional: false, title: 'Annonce', text: 'En 5 secondes.' },
    ],
  },
  specialRules: [{ id: 'r1', playerCounts: null, title: 'Contester', text: 'Dis « Y’a un pépin ! ».' }],
  variants: [],
  components: [{ id: 'c1', playerCounts: null, title: 'Pomme de pin', text: 'Compte pour 1 pomme et 2 pains.' }],
  endOfGame: {
    triggers: [{ id: 'e1', playerCounts: null, text: 'La pioche est vide.' }],
    timing: 'Immédiatement.',
    scoring: [],
    winner: [{ id: 'w1', playerCounts: null, text: 'Le moins de cartes gagne.' }],
  },
  confidence: 'high',
  sources: [{ title: 'Livret', url: 'https://example.com/rules.pdf' }],
  warnings: ['Le nombre de cartes n’est pas précisé.'],
  ...overrides,
})

export const buildSearchResult = (overrides: Partial<GameSearchResult> = {}): GameSearchResult => ({
  id: GAME_ID,
  name: '2 Pommes 3 Pains',
  year: 2021,
  categories: ['party'],
  imageUrl: null,
  ...overrides,
})

export const buildMessage = (overrides: Partial<MeepyMessage> = {}): MeepyMessage => ({
  id: 'm1',
  role: 'user',
  content: 'Une pomme de pin compte pour un pain ?',
  answered: null,
  createdAt: '2026-12-10T20:00:00.000Z',
  ...overrides,
})
