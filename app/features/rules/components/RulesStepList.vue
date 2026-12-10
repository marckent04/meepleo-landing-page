<script setup lang="ts">
import { formatPlayerCounts } from '../sheet'

export interface StepItem {
  id: string
  /** Number shown in the circle; several items may share one (a choice). */
  number: number
  title: string | null
  text: string
  playerCounts: number[] | null
  optional?: boolean
}

export interface StepGroup {
  number: number
  items: StepItem[]
}

interface Props {
  groups: readonly StepGroup[]
}

const { groups } = defineProps<Props>()
const { t } = useI18n()

const countsLabel = (counts: number[] | null) => {
  const formatted = formatPlayerCounts(counts)
  return formatted ? t('rules.sheet.playerCounts', { counts: formatted }) : null
}
</script>

<template>
  <ol class="m-0 flex list-none flex-col gap-4.5 p-0">
    <li v-for="group in groups" :key="group.number" class="flex gap-3.5">
      <span
        aria-hidden="true"
        class="font-display text-navy flex size-7.5 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold shadow-[inset_0_0_0_2px_var(--color-navy)]"
      >
        {{ group.number }}
      </span>
      <div class="flex min-w-0 flex-1 flex-col gap-2.5 pt-0.75">
        <span v-if="group.items.length > 1" class="text-ink-muted text-[15px] font-semibold">
          {{ t('rules.sheet.choice') }}
        </span>
        <div v-for="item in group.items" :key="item.id" class="flex flex-col gap-0.5">
          <span v-if="item.title || item.optional || item.playerCounts" class="flex flex-wrap items-center gap-2">
            <span v-if="item.title" class="text-[17px] font-bold lg:text-[17.5px]">{{ item.title }}</span>
            <span v-if="item.optional && group.items.length === 1" class="bg-shade rounded-full px-2 py-0.5 text-[13px] font-medium">
              {{ t('rules.sheet.optional') }}
            </span>
            <span v-if="countsLabel(item.playerCounts)" class="bg-mist text-navy rounded-full px-2 py-0.5 text-[13px] font-medium">
              {{ countsLabel(item.playerCounts) }}
            </span>
          </span>
          <span class="text-[16.5px] leading-[1.55] whitespace-pre-line text-[#343A40] lg:text-[17px]">{{ item.text }}</span>
        </div>
      </div>
    </li>
  </ol>
</template>
