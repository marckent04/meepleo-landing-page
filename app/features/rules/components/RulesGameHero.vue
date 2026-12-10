<script setup lang="ts">
import { toRange } from '../sheet'
import type { GameCategory } from '../types'

interface Props {
  /** Game name; null when unknown (sheet still pending, reached by a direct link). */
  name: string | null
  imageUrl?: string | null
  /** Publisher / year line under the title, when known. */
  subtitle?: string | null
  players?: { min: number | null; max: number | null } | null
  durationMinutes?: { min: number | null; max: number | null } | null
  minAge?: number | null
  categories?: readonly GameCategory[]
}

const {
  name,
  imageUrl = null,
  subtitle = null,
  players = null,
  durationMinutes = null,
  minAge = null,
  categories = [],
} = defineProps<Props>()
const { t } = useI18n()
const localePath = useLocalePath()

const rulesPath = computed(() => localePath('/rules'))
const title = computed(() => (name ? t('rules.game.title', { game: name }) : t('rules.game.titleFallback')))
const chips = computed(() => {
  const items: string[] = []
  const playerRange = toRange(players?.min ?? null, players?.max ?? null)
  if (playerRange.kind === 'single') items.push(t('rules.game.players', { n: playerRange.value }, playerRange.value))
  if (playerRange.kind === 'range') items.push(t('rules.game.playersRange', playerRange))
  const duration = toRange(durationMinutes?.min ?? null, durationMinutes?.max ?? null)
  if (duration.kind === 'single') items.push(t('rules.game.duration', { n: duration.value }))
  if (duration.kind === 'range') items.push(t('rules.game.durationRange', duration))
  if (minAge) items.push(t('rules.game.age', { n: minAge }))
  for (const category of categories) items.push(t(`rules.categories.${category}`))
  return items
})
</script>

<template>
  <div class="flex flex-col gap-4 lg:gap-7">
    <nav :aria-label="t('rules.game.breadcrumb')" class="text-ink-muted text-sm lg:text-[14.5px]">
      <NuxtLink :to="rulesPath" class="text-navy no-underline hover:underline">{{ t('rules.nav.rules') }}</NuxtLink>
      <span aria-hidden="true"> › </span>
      <span>{{ name ?? t('rules.game.titleFallback') }}</span>
    </nav>
    <div class="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:gap-8">
      <div class="flex items-center gap-4 lg:gap-8">
        <span
          class="bg-cream size-18 shrink-0 overflow-hidden rounded-[18px] lg:size-35 lg:rounded-[28px]"
          aria-hidden="true"
        >
          <img v-if="imageUrl" :src="imageUrl" alt="" class="size-full object-cover" />
        </span>
        <div class="flex min-w-0 flex-col gap-1.5 lg:gap-3">
          <h1
            class="font-display text-navy m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.6px] lg:text-5xl lg:leading-[1.08] lg:tracking-[-1px]"
          >
            {{ title }}
          </h1>
          <span v-if="subtitle" class="text-[15px] text-[#4A5159] lg:text-[17px]">{{ subtitle }}</span>
          <ul v-if="chips.length" class="m-0 hidden list-none flex-wrap gap-2 p-0 lg:flex">
            <li
              v-for="chip in chips"
              :key="chip"
              class="border-line flex h-8.5 items-center rounded-full border bg-white px-3.5 text-[15px] font-medium"
            >
              {{ chip }}
            </li>
          </ul>
        </div>
      </div>
      <ul v-if="chips.length" class="m-0 flex list-none flex-wrap gap-2 p-0 lg:hidden">
        <li
          v-for="chip in chips"
          :key="chip"
          class="border-line flex h-8 items-center rounded-full border bg-white px-3 text-sm font-medium"
        >
          {{ chip }}
        </li>
      </ul>
    </div>
  </div>
</template>
