<script setup lang="ts">
import { useActiveSection } from '../composables/useActiveSection'
import { useInView } from '../composables/useInView'
import { useReadingProgress } from '../composables/useReadingProgress'
import { buildChapters, filterSheet, formatPlayerCounts, playerOptions } from '../sheet'
import type { GameCategory, GameSheet } from '../types'
import RulesAppPromo from './RulesAppPromo.vue'
import RulesAskCard from './RulesAskCard.vue'
import RulesGameHero from './RulesGameHero.vue'
import RulesPlayersPicker from './RulesPlayersPicker.vue'
import RulesReadingBar from './RulesReadingBar.vue'
import RulesSheet from './RulesSheet.vue'
import RulesToc from './RulesToc.vue'
import RulesTopBar from './RulesTopBar.vue'

interface Props {
  sheet: GameSheet
  gameName: string
  imageUrl?: string | null
  subtitle?: string | null
  categories?: readonly GameCategory[]
}

const { sheet, gameName, imageUrl = null, subtitle = null, categories = [] } = defineProps<Props>()
const emit = defineEmits<{ ask: [] }>()
const { t } = useI18n()

/** Chosen player count (first count of a picker option), or null to show all the rules. */
const players = ref<number | null>(null)
const tocOpen = ref(false)
const hero = useTemplateRef<HTMLElement>('hero')
const content = useTemplateRef<HTMLElement>('content')

const options = computed(() => playerOptions(sheet))
const selected = computed(() => options.value.find((option) => option.counts[0] === players.value) ?? null)
const filtered = computed(() => filterSheet(sheet, selected.value ? players.value : null))
const chapters = computed(() => buildChapters(filtered.value.sheet))
const steps = computed(() => chapters.value.flatMap((chapter) => chapter.steps))
const playersLabel = computed(() => (selected.value ? formatPlayerCounts(selected.value.counts) : null))
const hiddenLabel = computed(() => {
  if (!selected.value) return null
  const others = options.value.flatMap((option) => option.counts).filter((count) => !selected.value!.counts.includes(count))
  return formatPlayerCounts(others)
})
const chapterAnchors = computed(() => chapters.value.map((chapter) => chapter.anchor))
const stepAnchors = computed(() => steps.value.map((step) => step.anchor))
const { activeId: activeChapter } = useActiveSection(chapterAnchors)
const { activeId: activeStep } = useActiveSection(stepAnchors)
const { percent: progress } = useReadingProgress(content)
const { inView: heroInView } = useInView(hero)

const position = computed(() => {
  const chapter = chapters.value.find((item) => item.anchor === activeChapter.value) ?? chapters.value[0]
  const title = chapter ? t(`rules.sheet.sections.${chapter.section}`) : ''
  // Step tracking can lag behind the chapter heading: only name a step of the chapter being read.
  const step = chapter?.steps.find((item) => item.anchor === activeStep.value)
  return step ? `${title} · ${t('rules.sheet.stepOf', { n: step.number, total: steps.value.length })}` : title
})
</script>

<template>
  <div>
    <div ref="hero">
      <RulesGameHero
        :name="gameName"
        :image-url="imageUrl"
        :subtitle="subtitle"
        :description="sheet.description"
        :players="sheet.players"
        :duration-minutes="sheet.durationMinutes"
        :min-age="sheet.minAge"
        :categories="categories"
      >
        <template v-if="options.length" #aside>
          <div
            class="flex flex-col gap-2 lg:w-90 lg:shrink-0 lg:gap-3 lg:rounded-[22px] lg:bg-white lg:p-4.5 lg:shadow-[0_1px_2px_rgba(27,36,51,0.05),0_6px_20px_rgba(27,36,51,0.06)]"
          >
            <span class="font-display text-lp-primary text-base font-semibold lg:text-lg">{{ t('rules.players.title') }}</span>
            <RulesPlayersPicker v-model:players="players" :options="options" />
            <span class="text-lp-ink-2 text-sm leading-[1.45] lg:text-[14.5px]">
              {{ players === null ? t('rules.players.hintAll') : t('rules.players.hintSelected') }}
            </span>
          </div>
        </template>
      </RulesGameHero>
    </div>

    <RulesReadingBar
      v-model:toc-open="tocOpen"
      :game-name="gameName"
      :position="position"
      :chapters="chapters"
      :active-chapter="activeChapter"
      :progress="progress"
      class="lg:hidden"
    >
      <template v-if="options.length" #players>
        <RulesPlayersPicker v-model:players="players" :options="options" compact />
      </template>
      <template #toc>
        <RulesToc
          :chapters="chapters"
          :active-chapter="activeChapter"
          :active-step="activeStep"
          :progress="progress"
          :flag-specific="players !== null"
          @navigate="tocOpen = false"
        />
      </template>
    </RulesReadingBar>

    <RulesTopBar v-if="!heroInView" :game-name="gameName" :image-url="imageUrl" :position="position" class="hidden lg:block">
      <template v-if="options.length" #players>
        <RulesPlayersPicker v-model:players="players" :options="options" />
      </template>
    </RulesTopBar>

    <main class="px-4 pt-4.5 pb-10 lg:px-12 lg:pt-9 lg:pb-20">
      <div class="mx-auto flex max-w-[1240px] flex-col gap-4.5 lg:flex-row lg:items-start lg:gap-8">
        <RulesToc
          :chapters="chapters"
          :active-chapter="activeChapter"
          :active-step="activeStep"
          :progress="progress"
          :flag-specific="players !== null"
          class="sticky top-22 hidden w-67 shrink-0 lg:flex"
        />
        <div ref="content" class="min-w-0 flex-1">
          <RulesSheet
            :sheet="filtered.sheet"
            :chapters="chapters"
            :players-label="playersLabel"
            :hidden="filtered.hidden"
            :hidden-label="hiddenLabel"
            @show-all="players = null"
          >
            <template #after-brief>
              <button
                type="button"
                class="border-lp-line text-lp-ink-2 flex h-15 items-center gap-2.5 rounded-[18px] border bg-white pr-1.5 pl-2 text-left text-base lg:hidden"
                @click="emit('ask')"
              >
                <span class="flex size-11 shrink-0 items-end justify-center overflow-hidden rounded-[14px] bg-lp-meepy" aria-hidden="true">
                  <LandingMascot variant="avatar" class="size-10" tone="mist" />
                </span>
                <span class="flex-1">{{ t('rules.ask.openMobile') }}</span>
                <span class="bg-lp-primary flex size-11 items-center justify-center rounded-[14px] text-white">
                  <UiBaseIcon name="chevronRight" :size="20" :stroke-width="2.2" />
                </span>
              </button>
            </template>
          </RulesSheet>
        </div>
        <aside class="sticky top-22 hidden w-75 shrink-0 flex-col gap-3.5 lg:flex">
          <RulesAskCard @open="emit('ask')" />
          <RulesAppPromo :title="t('rules.promo.title')" :text="t('rules.promo.text')" />
        </aside>
        <RulesAppPromo :title="t('rules.promo.mobileTitle')" :text="t('rules.promo.mobileText')" class="lg:hidden" />
      </div>
    </main>
  </div>
</template>
