<script setup lang="ts">
import { SEARCH_MIN_LENGTH, useGameSearch } from '../composables/useGameSearch'
import { useRulesStore } from '../store'
import type { GameSearchResult } from '../types'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const store = useRulesStore()

const query = ref('')
const { results, searching, failed, searchedQuery } = useGameSearch(query, locale)

const trimmed = computed(() => query.value.trim())
const tooShort = computed(() => trimmed.value.length > 0 && trimmed.value.length < SEARCH_MIN_LENGTH)
const noResult = computed(
  () => !searching.value && !failed.value && searchedQuery.value !== '' && results.value.length === 0,
)
const cards = computed(() =>
  results.value.map((game) => ({
    game,
    to: localePath({ name: 'rules-id', params: { id: game.id } }),
    meta: [...game.categories.map((category) => t(`rules.categories.${category}`)), game.year]
      .filter(Boolean)
      .join(' · '),
  })),
)

function onPick(game: GameSearchResult) {
  store.remember(game)
}
</script>

<template>
  <div class="flex flex-col gap-6 lg:gap-8">
    <label
      class="border-lp-line text-lp-ink-2 focus-within:border-lp-primary flex h-14 max-w-190 items-center gap-3 rounded-[18px] border bg-white px-4.5 lg:h-15"
    >
      <span class="text-lp-primary flex" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      </span>
      <span class="sr-only">{{ t('rules.index.searchLabel') }}</span>
      <input
        v-model="query"
        type="search"
        autocomplete="off"
        :placeholder="t('rules.index.searchPlaceholder')"
        class="text-lp-ink min-w-0 flex-1 border-none bg-transparent text-[17px] outline-none lg:text-lg"
      />
    </label>

    <div aria-live="polite" class="flex flex-col gap-4">
      <p v-if="tooShort" class="text-lp-ink-2 m-0 text-[15px]">{{ t('rules.index.searchHint') }}</p>
      <p v-else-if="searching" role="status" class="text-lp-ink-2 m-0 text-[15px]">{{ t('rules.index.searching') }}</p>
      <p v-else-if="failed" role="alert" class="text-danger m-0 text-[15px]">{{ t('rules.index.searchError') }}</p>
      <p v-else-if="noResult" class="text-lp-ink-2 m-0 text-[15px]">
        {{ t('rules.index.noResult', { query: searchedQuery }) }}
      </p>
      <ul
        v-if="cards.length && !searching"
        :aria-label="t('rules.index.resultsLabel')"
        class="m-0 grid list-none grid-cols-1 gap-2.5 p-0 lg:grid-cols-4 lg:gap-4"
      >
        <li v-for="card in cards" :key="card.game.id">
          <NuxtLink
            :to="card.to"
            class="border-lp-line text-lp-ink hover:border-lp-primary flex items-center gap-3.5 rounded-[18px] border bg-white p-2.5 no-underline lg:flex-col lg:items-stretch lg:gap-2.5 lg:rounded-[20px] lg:p-3"
            @click="onPick(card.game)"
          >
            <span aria-hidden="true" class="bg-lp-tint size-14 shrink-0 overflow-hidden rounded-[14px] lg:h-30 lg:w-full">
              <img v-if="card.game.imageUrl" :src="card.game.imageUrl" alt="" class="size-full object-cover" />
            </span>
            <span class="flex min-w-0 flex-1 flex-col gap-0.5 lg:px-0.5 lg:pb-0.5">
              <span class="text-[16.5px] font-semibold lg:text-[17px]">{{ card.game.name }}</span>
              <span v-if="card.meta" class="text-lp-ink-2 text-sm">{{ card.meta }}</span>
            </span>
            <UiBaseIcon name="chevronRight" :size="20" class="text-lp-ink-2 lg:hidden" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
