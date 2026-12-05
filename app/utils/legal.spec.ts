import { describe, expect, it } from 'vitest'
import fr from '../../i18n/locales/fr'
import { LEGAL_DOCUMENTS, type LegalBlock, type LegalDocumentName } from './legal'

const lookup = (path: string): unknown =>
  path
    .split('.')
    .reduce<unknown>(
      (node, key) =>
        node && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined,
      fr,
    )

const blockKeys = (base: string, block: LegalBlock): string[] => {
  if (block.kind === 'paragraph') return [`${base}.${block.key}`]
  if (block.kind === 'list') {
    return block.items.flatMap((item) =>
      block.labelled ? [`${base}.${item}.label`, `${base}.${item}.text`] : [`${base}.${item}`],
    )
  }
  return [
    `${base}.purposeHeader`,
    `${base}.basisHeader`,
    ...block.rows.flatMap((row) => [`${base}.rows.${row}.purpose`, `${base}.rows.${row}.basis`]),
  ]
}

const documentKeys = (name: LegalDocumentName): string[] => {
  const doc = LEGAL_DOCUMENTS[name]
  return [
    `${name}.title`,
    `${name}.lead`,
    ...doc.summary.map((key) => `${name}.summary.${key}`),
    ...doc.sections.flatMap((section) => {
      const base = `${name}.sections.${section.id}`
      return [`${base}.title`, ...section.blocks.flatMap((block) => blockKeys(base, block))]
    }),
  ]
}

// Locale messages may be precompiled to objects by @nuxtjs/i18n here, so only presence is checked.
describe('legal documents', () => {
  it.each(['terms', 'privacy', 'legalNotice'] as const)('only reference existing messages (%s)', (name) => {
    const missing = documentKeys(name).filter((key) => lookup(key) === undefined)
    expect(missing).toEqual([])
  })

  it.each(['terms', 'privacy', 'legalNotice'] as const)('use unique section ids (%s)', (name) => {
    const ids = LEGAL_DOCUMENTS[name].sections.map((section) => section.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
