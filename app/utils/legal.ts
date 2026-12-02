/** A block of a legal document section. Keys are resolved under `<doc>.sections.<sectionId>`. */
export type LegalBlock =
  | { kind: 'paragraph'; key: string }
  /** `labelled` items have a bold `.label` followed by `.text`. */
  | { kind: 'list'; items: readonly string[]; labelled?: boolean }
  /** Two columns (`.purposeHeader`, `.basisHeader`); each row has `.rows.<row>.purpose` and `.basis`. */
  | { kind: 'table'; rows: readonly string[] }

export interface LegalSection {
  /** Anchor id, also the i18n key of the section. */
  id: string
  blocks: readonly LegalBlock[]
}

export interface LegalDocument {
  /** Keys under `<doc>.summary`: the "in short" points. */
  summary: readonly string[]
  sections: readonly LegalSection[]
}

export type LegalDocumentName = 'terms' | 'privacy'

/**
 * Facts interpolated into the legal texts.
 * TODO: replace every bracketed placeholder (and confirm the e-mail addresses and durations) before going live.
 */
export const LEGAL_INFO = {
  publisher: '[Prénom Nom]',
  updatedAt: '[date]',
  contactEmail: 'contact@meepleo.app',
  privacyEmail: 'confidentialite@meepleo.app',
  dataHost: '[hosting provider]',
  aiProvider: '[AI model provider]',
  analyticsTool: '[analytics tool]',
  meepyRetentionMonths: 6,
  crashRetentionDays: 90,
} as const

export const TERMS_DOCUMENT: LegalDocument = {
  summary: ['free', 'meepy', 'content', 'deletion'],
  sections: [
    { id: 'publisher', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'account', blocks: [{ kind: 'list', items: ['age', 'accuracy', 'single'] }] },
    { id: 'service', blocks: [{ kind: 'paragraph', key: 'text' }] },
    {
      id: 'meepy',
      blocks: [
        { kind: 'paragraph', key: 'generation' },
        { kind: 'paragraph', key: 'advice' },
      ],
    },
    {
      id: 'content',
      blocks: [
        { kind: 'paragraph', key: 'ownership' },
        { kind: 'paragraph', key: 'conduct' },
      ],
    },
    {
      id: 'ip',
      blocks: [
        { kind: 'paragraph', key: 'app' },
        { kind: 'paragraph', key: 'games' },
      ],
    },
    { id: 'usage', blocks: [{ kind: 'list', items: ['protections', 'scraping', 'harassment'] }] },
    { id: 'liability', blocks: [{ kind: 'paragraph', key: 'text' }] },
    {
      id: 'termination',
      blocks: [
        { kind: 'paragraph', key: 'account' },
        { kind: 'paragraph', key: 'suspension' },
      ],
    },
    { id: 'changes', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'law', blocks: [{ kind: 'paragraph', key: 'text' }] },
  ],
}

export const PRIVACY_DOCUMENT: LegalDocument = {
  summary: ['noSale', 'voice', 'friends', 'control'],
  sections: [
    {
      id: 'controller',
      blocks: [
        { kind: 'paragraph', key: 'who' },
        { kind: 'paragraph', key: 'contact' },
      ],
    },
    {
      id: 'data',
      blocks: [
        {
          kind: 'list',
          labelled: true,
          items: [
            'account',
            'table',
            'collection',
            'meepy',
            'voice',
            'camera',
            'technical',
            'website',
          ],
        },
      ],
    },
    {
      id: 'purposes',
      blocks: [{ kind: 'table', rows: ['service', 'meepy', 'waitlist', 'improve', 'security'] }],
    },
    {
      id: 'friends',
      blocks: [
        { kind: 'paragraph', key: 'visibility' },
        { kind: 'paragraph', key: 'email' },
      ],
    },
    {
      id: 'guests',
      blocks: [
        { kind: 'paragraph', key: 'names' },
        { kind: 'paragraph', key: 'linking' },
      ],
    },
    {
      id: 'sharing',
      blocks: [
        { kind: 'paragraph', key: 'intro' },
        { kind: 'list', items: ['hosting', 'ai', 'analytics', 'signIn'] },
        { kind: 'paragraph', key: 'transfers' },
      ],
    },
    {
      id: 'retention',
      blocks: [{ kind: 'list', items: ['account', 'meepy', 'waitlist', 'crashes'] }],
    },
    {
      id: 'rights',
      blocks: [
        { kind: 'paragraph', key: 'list' },
        { kind: 'paragraph', key: 'contact' },
      ],
    },
    { id: 'security', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'minors', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'cookies', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'changes', blocks: [{ kind: 'paragraph', key: 'text' }] },
  ],
}

export const LEGAL_DOCUMENTS: Record<LegalDocumentName, LegalDocument> = {
  terms: TERMS_DOCUMENT,
  privacy: PRIVACY_DOCUMENT,
}
