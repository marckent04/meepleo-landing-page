<script setup lang="ts">
import type { ResolvedLegalBlock } from '~/composables/useLegalDocument'

interface Props {
  block: ResolvedLegalBlock
}

const { block } = defineProps<Props>()
const { t } = useI18n()

const labelSeparator = computed(() => t('legal.labelSeparator'))
</script>

<template>
  <p
    v-if="block.kind === 'paragraph'"
    class="text-lp-ink m-0 text-base leading-[25px] lg:text-[17px] lg:leading-[27px]"
  >
    {{ block.text }}
  </p>

  <ul v-else-if="block.kind === 'list'" class="m-0 flex list-disc flex-col gap-2 pl-5.5">
    <li
      v-for="item in block.items"
      :key="item.key"
      class="text-lp-ink text-base leading-[25px] lg:text-[17px] lg:leading-[27px]"
    >
      <template v-if="item.label">
        <strong>{{ item.label }}</strong
        >{{ labelSeparator }}
      </template>
      {{ item.text }}
    </li>
  </ul>

  <template v-else>
    <table
      class="border-lp-line hidden w-full border-separate border-spacing-0 overflow-hidden rounded-2xl border bg-white lg:table"
    >
      <thead>
        <tr>
          <th
            v-for="header in [block.purposeHeader, block.basisHeader]"
            :key="header"
            class="bg-lp-bg text-lp-ink-2 px-4.5 py-3 text-left text-[13px] font-semibold tracking-[0.4px] uppercase"
          >
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in block.rows" :key="row.key">
          <td class="border-lp-line border-t px-4.5 py-3.5 text-base leading-6">
            {{ row.purpose }}
          </td>
          <td
            class="border-lp-line text-lp-ink-2 border-t px-4.5 py-3.5 text-[15px] leading-[22px]"
          >
            {{ row.basis }}
          </td>
        </tr>
      </tbody>
    </table>

    <div class="flex flex-col gap-2.5 lg:hidden">
      <div
        v-for="row in block.rows"
        :key="row.key"
        class="border-lp-line rounded-2xl border bg-white px-4 py-3.5"
      >
        <div class="text-lp-ink text-[15.5px] leading-[22px]">{{ row.purpose }}</div>
        <div class="text-lp-ink-2 mt-1 text-[13.5px]">{{ row.basis }}</div>
      </div>
    </div>
  </template>
</template>
