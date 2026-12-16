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

export type LegalDocumentName = 'terms' | 'privacy' | 'legalNotice'

/** Route of each legal document. */
export const LEGAL_PATHS: Record<LegalDocumentName, string> = {
  terms: '/terms',
  privacy: '/privacy',
  legalNotice: '/legal-notice',
}

/** Facts interpolated into the legal texts. */
export const LEGAL_INFO = {
  publisher: 'Marc-Henry Nanguy',
  /** ISO date, formatted per locale. */
  updatedAt: '2026-12-02',
  contactEmail: 'contact@meepleo.app',
  privacyEmail: 'privacy@meepleo.app',
  dataHost: 'Google Cloud (Firebase)',
  aiProvider: 'Anthropic (Claude)',
  siteHost: 'Google Ireland Limited (Firebase Hosting)',
  meepyRetentionMonths: 3,
  analyticsProvider: 'Google Firebase (Analytics, Crashlytics)',
  crashReportRetentionDays: 90,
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
      blocks: [{ kind: 'list', items: ['account', 'meepy', 'waitlist', 'crashReports'] }],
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

export const LEGAL_NOTICE_DOCUMENT: LegalDocument = {
  summary: ['personal', 'free', 'contact', 'games'],
  sections: [
    {
      id: 'publisher',
      blocks: [
        { kind: 'paragraph', key: 'text' },
        { kind: 'paragraph', key: 'director' },
        { kind: 'paragraph', key: 'contact' },
      ],
    },
    { id: 'hosting', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'distribution', blocks: [{ kind: 'paragraph', key: 'text' }] },
    {
      id: 'ip',
      blocks: [
        { kind: 'paragraph', key: 'brand' },
        { kind: 'paragraph', key: 'games' },
      ],
    },
    { id: 'credits', blocks: [{ kind: 'paragraph', key: 'text' }] },
    { id: 'data', blocks: [{ kind: 'paragraph', key: 'text' }] },
  ],
}

export const LEGAL_DOCUMENTS: Record<LegalDocumentName, LegalDocument> = {
  terms: TERMS_DOCUMENT,
  privacy: PRIVACY_DOCUMENT,
  legalNotice: LEGAL_NOTICE_DOCUMENT,
}
