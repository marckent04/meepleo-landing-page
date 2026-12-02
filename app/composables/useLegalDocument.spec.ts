// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import type { LegalDocumentName } from '~/utils/legal'
import { useLegalDocument } from './useLegalDocument'

// useI18n() needs a component setup, so the composable runs inside a host component.
const resolve = async (name: LegalDocumentName) => {
  let result: ReturnType<typeof useLegalDocument> | undefined
  await mountSuspended(
    defineComponent({
      setup() {
        result = useLegalDocument(name)
        return () => h('div')
      },
    }),
  )
  if (!result) throw new Error('host component did not run setup')
  return result
}

describe('useLegalDocument', () => {
  it('numbers the sections and interpolates the legal facts', async () => {
    const { summary, sections } = await resolve('terms')

    expect(summary.value).toHaveLength(4)
    expect(sections.value[0]?.title).toMatch(/^1\. /)
    expect(sections.value.at(-1)?.title).toMatch(/^11\. /)

    const publisher = sections.value[0]?.blocks[0]
    expect(publisher?.kind === 'paragraph' && publisher.text).toContain(LEGAL_INFO.contactEmail)
  })

  it('resolves labelled lists and tables', async () => {
    const { sections } = await resolve('privacy')
    const blocks = sections.value.flatMap((section) => section.blocks)

    const labelled = blocks.find(
      (block) => block.kind === 'list' && block.items.some((item) => item.label),
    )
    expect(labelled).toBeDefined()

    const table = blocks.find((block) => block.kind === 'table')
    expect(table?.kind === 'table' && table.rows).toHaveLength(5)
  })
})
