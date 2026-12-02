import type { MaybeRefOrGetter } from 'vue'
import type { LegalBlock, LegalDocumentName } from '~/utils/legal'

export interface LegalListItem {
  key: string
  label?: string
  text: string
}

export interface LegalTableRow {
  key: string
  purpose: string
  basis: string
}

export type ResolvedLegalBlock =
  | { kind: 'paragraph'; key: string; text: string }
  | { kind: 'list'; key: string; items: LegalListItem[] }
  | {
      kind: 'table'
      key: string
      purposeHeader: string
      basisHeader: string
      rows: LegalTableRow[]
    }

export interface ResolvedLegalSection {
  id: string
  title: string
  blocks: ResolvedLegalBlock[]
}

/** Resolves a legal document's structure (`LEGAL_DOCUMENTS`) into translated, numbered sections. */
export function useLegalDocument(name: MaybeRefOrGetter<LegalDocumentName>) {
  const { t } = useI18n()

  const resolveBlock = (base: string, block: LegalBlock, index: number): ResolvedLegalBlock => {
    const key = `${block.kind}-${index}`
    if (block.kind === 'paragraph') {
      return { kind: 'paragraph', key, text: t(`${base}.${block.key}`, LEGAL_INFO) }
    }
    if (block.kind === 'list') {
      return {
        kind: 'list',
        key,
        items: block.items.map((item) =>
          block.labelled
            ? {
                key: item,
                label: t(`${base}.${item}.label`),
                text: t(`${base}.${item}.text`, LEGAL_INFO),
              }
            : { key: item, text: t(`${base}.${item}`, LEGAL_INFO) },
        ),
      }
    }
    return {
      kind: 'table',
      key,
      purposeHeader: t(`${base}.purposeHeader`),
      basisHeader: t(`${base}.basisHeader`),
      rows: block.rows.map((row) => ({
        key: row,
        purpose: t(`${base}.rows.${row}.purpose`),
        basis: t(`${base}.rows.${row}.basis`),
      })),
    }
  }

  const summary = computed(() => {
    const doc = toValue(name)
    return LEGAL_DOCUMENTS[doc].summary.map((key) => ({ key, text: t(`${doc}.summary.${key}`) }))
  })

  const sections = computed<ResolvedLegalSection[]>(() => {
    const doc = toValue(name)
    return LEGAL_DOCUMENTS[doc].sections.map((section, index) => {
      const base = `${doc}.sections.${section.id}`
      return {
        id: section.id,
        title: `${index + 1}. ${t(`${base}.title`)}`,
        blocks: section.blocks.map((block, blockIndex) => resolveBlock(base, block, blockIndex)),
      }
    })
  })

  return { summary, sections }
}
