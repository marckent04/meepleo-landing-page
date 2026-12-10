<script setup lang="ts">
import { storeToRefs } from 'pinia'
import InvitationMessage from '~/features/invitation/components/InvitationMessage.vue'
import RulesAppPromo from '~/features/rules/components/RulesAppPromo.vue'
import RulesAskCard from '~/features/rules/components/RulesAskCard.vue'
import RulesGameHero from '~/features/rules/components/RulesGameHero.vue'
import RulesHeader from '~/features/rules/components/RulesHeader.vue'
import RulesMeepyDialog from '~/features/rules/components/RulesMeepyDialog.vue'
import RulesPreparing from '~/features/rules/components/RulesPreparing.vue'
import RulesSheet from '~/features/rules/components/RulesSheet.vue'
import RulesToc from '~/features/rules/components/RulesToc.vue'
import { useActiveSection } from '~/features/rules/composables/useActiveSection'
import { presentSections, sectionAnchor, SHEET_SECTIONS } from '~/features/rules/sheet'
import { useRulesStore } from '~/features/rules/store'

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const store = useRulesStore()
const { sheet, pending, loadError, knownGames } = storeToRefs(store)

const meepyOpen = ref(false)

const gameId = computed(() => String(route.params.id))
const knownGame = computed(() => knownGames.value[gameId.value] ?? null)
const gameName = computed(() => sheet.value?.game.localizedName ?? knownGame.value?.name ?? null)
const view = computed(() => {
  if (loadError.value) {
    return loadError.value.status === 404 || loadError.value.status === 400 ? 'notFound' : 'error'
  }
  if (sheet.value) return 'ready'
  return pending.value ? 'pending' : 'loading'
})
const subtitle = computed(() => {
  const parts = [sheet.value?.game.publisher ?? null, knownGame.value?.year ?? null].filter(Boolean)
  return parts.length ? parts.join(', ') : null
})
const sections = computed(() => (sheet.value ? presentSections(sheet.value) : []))
const anchors = computed(() => sections.value.map(sectionAnchor))
const { activeId } = useActiveSection(anchors)
const activeSection = computed(() => SHEET_SECTIONS.find((section) => sectionAnchor(section) === activeId.value) ?? null)
const homePath = computed(() => localePath('/'))
const rulesPath = computed(() => localePath('/rules'))

useSeoMeta({
  title: () => (gameName.value ? t('rules.game.seoTitle', { game: gameName.value }) : t('rules.game.seoTitleFallback')),
  description: () => sheet.value?.description || t('rules.index.seoDescription'),
  ogTitle: () => (gameName.value ? t('rules.game.seoTitle', { game: gameName.value }) : t('rules.game.seoTitleFallback')),
  ogDescription: () => sheet.value?.description || t('rules.index.seoDescription'),
})

const { refresh } = await useAsyncData(
  () => `rules:${gameId.value}:${locale.value}`,
  (_nuxtApp, { signal }) => store.load(gameId.value, locale.value, signal),
)

watch(pending, (value) => {
  if (value) store.startPolling()
})

onMounted(() => {
  store.startPolling()
})

onBeforeUnmount(() => {
  store.stopPolling()
})
</script>

<template>
  <div>
    <RulesHeader />
    <main class="px-5 pt-5 pb-12 lg:px-12 lg:pt-10 lg:pb-20">
      <div class="mx-auto flex max-w-[1100px] flex-col gap-6 lg:gap-7">
        <p v-if="view === 'loading'" role="status" class="text-ink-muted m-0 text-base">{{ t('rules.game.loading') }}</p>
        <InvitationMessage
          v-else-if="view === 'notFound'"
          :title="t('rules.game.notFound.title')"
          :text="t('rules.game.notFound.text')"
        >
          <NuxtLink :to="rulesPath" class="text-navy font-semibold">{{ t('rules.game.notFound.back') }}</NuxtLink>
        </InvitationMessage>
        <InvitationMessage
          v-else-if="view === 'error'"
          role="alert"
          :title="t('rules.game.loadError.title')"
          :text="t('rules.game.loadError.text')"
        >
          <button type="button" class="bg-navy h-12 rounded-2xl px-6 text-base font-semibold text-white" @click="refresh()">
            {{ t('rules.game.loadError.retry') }}
          </button>
        </InvitationMessage>

        <template v-else-if="view === 'pending' && pending">
          <RulesGameHero :name="gameName" :image-url="knownGame?.imageUrl" :categories="knownGame?.categories" />
          <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-14">
            <RulesPreparing :pending="pending" class="min-w-0 flex-1" />
            <aside class="flex flex-col gap-4 lg:w-80 lg:shrink-0">
              <RulesAskCard :available="false" class="hidden lg:flex" />
              <RulesAppPromo :title="t('rules.promo.pendingTitle')" :text="t('rules.promo.pendingText')" />
            </aside>
          </div>
        </template>

        <template v-else-if="sheet">
          <RulesGameHero
            :name="gameName"
            :image-url="sheet.game.imageUrl ?? knownGame?.imageUrl"
            :subtitle="subtitle"
            :players="sheet.players"
            :duration-minutes="sheet.durationMinutes"
            :min-age="sheet.minAge"
            :categories="knownGame?.categories"
          />
          <div class="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-14">
            <RulesToc :sections="sections" :active="activeSection" class="sticky top-6 hidden w-55 shrink-0 lg:flex" />
            <RulesSheet :sheet="sheet">
              <template #after-brief>
                <button
                  type="button"
                  class="border-line-strong text-ink-muted flex h-14 items-center gap-3 rounded-[18px] border bg-white pr-1.5 pl-2 text-left text-base lg:hidden"
                  @click="meepyOpen = true"
                >
                  <span class="flex size-10 shrink-0 items-end justify-center overflow-hidden rounded-xl bg-[#FFF1DC]" aria-hidden="true">
                    <LandingMascot variant="avatar" class="size-9" tone="mist" />
                  </span>
                  <span class="flex-1">{{ t('rules.ask.openMobile') }}</span>
                  <span class="bg-navy flex size-10.5 items-center justify-center rounded-xl text-white">
                    <UiBaseIcon name="chevronRight" :size="20" :stroke-width="2.2" />
                  </span>
                </button>
              </template>
            </RulesSheet>
            <aside class="sticky top-6 hidden w-80 shrink-0 flex-col gap-4 lg:flex">
              <RulesAskCard @open="meepyOpen = true" />
              <RulesAppPromo :title="t('rules.promo.title')" :text="t('rules.promo.text')" />
            </aside>
            <RulesAppPromo :title="t('rules.promo.mobileTitle')" :text="t('rules.promo.mobileText')" class="lg:hidden" />
          </div>
          <RulesMeepyDialog v-model:open="meepyOpen" :game-name="gameName ?? sheet.game.localizedName" />
        </template>
      </div>
    </main>
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
