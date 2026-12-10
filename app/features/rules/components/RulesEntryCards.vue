<script setup lang="ts">
import { formatPlayerCounts } from '../sheet'
import type { SheetTitledEntry } from '../types'

interface Props {
  entries: readonly SheetTitledEntry[]
}

const { entries } = defineProps<Props>()
const { t } = useI18n()

const items = computed(() =>
  entries.map((entry) => {
    const counts = formatPlayerCounts(entry.playerCounts)
    return { ...entry, countsLabel: counts ? t('rules.sheet.playerCounts', { counts }) : null }
  }),
)
</script>

<template>
  <ul class="m-0 flex list-none flex-col gap-2.5 p-0">
    <li v-for="item in items" :key="item.id" class="bg-linen flex flex-col gap-0.5 rounded-2xl px-4 py-3.5">
      <span class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-navy text-[17px] font-bold">{{ item.title }}</span>
        <span
          v-if="item.countsLabel"
          class="bg-apricot text-rust inline-flex h-6 items-center rounded-full px-2.25 text-[13.5px] font-semibold"
        >
          {{ item.countsLabel }}
        </span>
      </span>
      <span class="text-base leading-normal whitespace-pre-line text-[#2B3036] lg:text-[16.5px]">{{ item.text }}</span>
    </li>
  </ul>
</template>
