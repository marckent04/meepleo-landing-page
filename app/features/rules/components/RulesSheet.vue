<script setup lang="ts">
import { readingSeconds, type Chapter } from '../sheet'
import type { GameSheet } from '../types'
import RulesChapter from './RulesChapter.vue'
import RulesEntryCards from './RulesEntryCards.vue'
import RulesStepList from './RulesStepList.vue'

interface Props {
  /** The sheet, already filtered for the chosen player count. */
  sheet: GameSheet
  chapters: readonly Chapter[]
  /** Player counts the rules are shown for, formatted ("2", "3–5"), or null when all the rules are shown. */
  playersLabel?: string | null
  /** Number of rules hidden by the player-count filter. */
  hidden?: number
  /** Player counts whose rules are hidden, formatted. */
  hiddenLabel?: string | null
}

const { sheet, chapters, playersLabel = null, hidden = 0, hiddenLabel = null } = defineProps<Props>()
const emit = defineEmits<{ 'show-all': [] }>()
const { t } = useI18n()

const briefLabel = computed(() =>
  [
    t('rules.sheet.brief'),
    playersLabel ? t('rules.sheet.playerCounts', { counts: playersLabel }) : null,
    t('rules.sheet.seconds', { n: readingSeconds(sheet.turn.summary) }),
  ]
    .filter(Boolean)
    .join(' · '),
)
const endTexts = computed(() =>
  [...sheet.endOfGame.triggers.map((entry) => entry.text), sheet.endOfGame.timing].filter((text) => text.trim()),
)
const warningsLabel = computed(() =>
  sheet.warnings.length ? t('rules.sheet.warnings', { n: sheet.warnings.length }, sheet.warnings.length) : '',
)

function scopeOf(chapter: Chapter) {
  if (!playersLabel) return null
  return chapter.specific ? t('rules.sheet.playerCounts', { counts: playersLabel }) : t('rules.sheet.sameForAll')
}
</script>

<template>
  <article class="flex min-w-0 flex-1 flex-col gap-4.5 lg:gap-6">
    <section
      v-if="sheet.turn.summary"
      :aria-label="t('rules.sheet.brief')"
      class="border-lp-accent rounded-[20px] border-l-5 bg-white px-4.5 py-4 shadow-[0_1px_2px_rgba(27,36,51,0.05),0_6px_20px_rgba(27,36,51,0.06)] lg:rounded-[22px] lg:border-l-6 lg:px-6 lg:py-5"
    >
      <span class="text-rust block text-[13.5px] font-bold tracking-[0.4px] uppercase lg:text-sm">{{ briefLabel }}</span>
      <p class="m-0 mt-1 text-lg leading-normal lg:mt-1.5 lg:text-xl">{{ sheet.turn.summary }}</p>
    </section>

    <slot name="after-brief" />

    <RulesChapter
      v-for="(chapter, index) in chapters"
      :key="chapter.section"
      :chapter="chapter"
      :number="index + 1"
      :scope="scopeOf(chapter)"
      :scope-specific="chapter.specific"
    >
      <p v-if="chapter.section === 'goal'" class="rules-text">{{ sheet.goal }}</p>
      <template v-else-if="chapter.section === 'end'">
        <p v-for="text in endTexts" :key="text" class="rules-text">{{ text }}</p>
        <template v-if="chapter.steps.length">
          <h3 class="rules-subheading">{{ t('rules.sheet.scoring') }}</h3>
          <RulesStepList :steps="chapter.steps" />
        </template>
        <template v-if="sheet.endOfGame.winner.length">
          <h3 class="rules-subheading">{{ t('rules.sheet.winner') }}</h3>
          <p v-for="entry in sheet.endOfGame.winner" :key="entry.id" class="rules-text">{{ entry.text }}</p>
        </template>
      </template>
      <RulesEntryCards v-else-if="chapter.section === 'components'" :entries="sheet.components" />
      <RulesEntryCards v-else-if="chapter.section === 'variants'" :entries="sheet.variants" />
      <RulesStepList v-else :steps="chapter.steps" />
    </RulesChapter>

    <button
      v-if="hidden > 0 && hiddenLabel"
      type="button"
      class="border-lp-line text-lp-ink-2 flex items-center gap-3 rounded-[20px] border-[1.5px] border-dashed px-4 py-3.5 text-left lg:px-5 lg:py-4"
      @click="emit('show-all')"
    >
      <UiBaseIcon name="eyeOff" :size="18" />
      <span class="flex-1 text-[15px] lg:text-base">{{ t('rules.players.hidden', { counts: hiddenLabel }) }}</span>
      <span class="text-lp-primary text-base font-bold">{{ t('rules.players.show') }}</span>
    </button>

    <div class="text-lp-ink-2 flex flex-col gap-2 px-0 text-sm leading-normal lg:px-2 lg:text-[14.5px]">
      <p class="m-0">
        {{ t('rules.sheet.credit') }} {{ warningsLabel }}
        <a v-if="sheet.game.ruleBookUrl" :href="sheet.game.ruleBookUrl" target="_blank" rel="noopener" class="font-semibold">
          {{ t('rules.sheet.rulebook') }}
        </a>
      </p>
      <details v-if="sheet.sources.length">
        <summary class="text-lp-primary cursor-pointer font-semibold">{{ t('rules.sheet.sources') }}</summary>
        <ul class="m-0 mt-2 flex list-disc flex-col gap-1 pl-5">
          <li v-for="source in sheet.sources" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener nofollow">{{ source.title }}</a>
          </li>
        </ul>
      </details>
    </div>
  </article>
</template>

<style scoped>
@reference '../../../assets/main.css';

.rules-subheading {
  @apply text-lp-primary m-0 text-lg font-semibold;
}
.rules-text {
  @apply m-0 text-[16.5px] leading-[1.55] whitespace-pre-line text-lp-ink lg:text-[17.5px] lg:leading-[1.6];
}
</style>
