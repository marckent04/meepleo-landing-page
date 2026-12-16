<script setup lang="ts">
import { toRange } from '../sheet'
import type { GameCategory } from '../types'

interface Props {
  /** Game name; null when unknown (sheet still pending, reached by a direct link). */
  name: string | null
  imageUrl?: string | null
  /** Publisher / year line under the title, when known. */
  subtitle?: string | null
  /** One or two sentences presenting the game. */
  description?: string | null
  players?: { min: number | null; max: number | null } | null
  durationMinutes?: { min: number | null; max: number | null } | null
  minAge?: number | null
  categories?: readonly GameCategory[]
}

const {
  name,
  imageUrl = null,
  subtitle = null,
  description = null,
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
  <section class="bg-sand-line px-4 pt-4.5 pb-5.5 lg:px-12 lg:pt-8 lg:pb-9">
    <div class="mx-auto flex max-w-[1240px] flex-col gap-3.5 lg:gap-5">
      <nav :aria-label="t('rules.game.breadcrumb')" class="text-lp-ink-2 text-sm lg:text-[14.5px]">
        <NuxtLink :to="rulesPath" class="text-lp-primary font-semibold no-underline hover:underline">{{ t('rules.nav.rules') }}</NuxtLink>
        <span aria-hidden="true"> › </span>
        <span>{{ name ?? t('rules.game.titleFallback') }}</span>
      </nav>
      <div class="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:gap-8">
        <div
          class="grid min-w-0 flex-1 grid-cols-[72px_1fr] items-center gap-x-3.5 gap-y-3.5 lg:grid-cols-[148px_1fr] lg:gap-x-8 lg:gap-y-3"
        >
          <span
            class="bg-lp-tint size-18 shrink-0 overflow-hidden rounded-[18px] lg:row-span-4 lg:size-37 lg:rounded-[34px]"
            aria-hidden="true"
          >
            <img v-if="imageUrl" :src="imageUrl" alt="" class="size-full object-cover" />
          </span>
          <h1
            class="font-display text-lp-primary m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.6px] lg:self-end lg:text-[52px] lg:leading-[1.05] lg:tracking-[-1.2px]"
          >
            {{ title }}
          </h1>
          <p
            v-if="description"
            class="col-span-2 m-0 text-[16.5px] leading-normal text-lp-ink lg:col-span-1 lg:col-start-2 lg:max-w-140 lg:text-[19px]"
          >
            {{ description }}
          </p>
          <span v-if="subtitle" class="text-lp-ink-2 col-span-2 text-[15px] lg:col-span-1 lg:col-start-2 lg:text-base">
            {{ subtitle }}
          </span>
          <ul
            v-if="chips.length"
            class="col-span-2 m-0 flex list-none flex-wrap gap-1.5 p-0 lg:col-span-1 lg:col-start-2 lg:gap-2 lg:self-start"
          >
            <li
              v-for="chip in chips"
              :key="chip"
              class="text-lp-primary flex h-8 items-center rounded-full bg-white/70 px-3 text-sm font-semibold lg:h-8.5 lg:px-3.5 lg:text-[15px]"
            >
              {{ chip }}
            </li>
          </ul>
        </div>
        <slot name="aside" />
      </div>
    </div>
  </section>
</template>
