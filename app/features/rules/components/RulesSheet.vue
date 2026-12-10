<script setup lang="ts">
import { byOrder, groupTurnSteps, presentSections, sectionAnchor } from '../sheet'
import type { GameSheet } from '../types'
import RulesEntryCards from './RulesEntryCards.vue'
import RulesStepList, { type StepGroup } from './RulesStepList.vue'

interface Props {
  sheet: GameSheet
}

const { sheet } = defineProps<Props>()
const { t } = useI18n()

const sections = computed(() => presentSections(sheet))
const has = (section: (typeof sections.value)[number]) => sections.value.includes(section)
const heading = (section: (typeof sections.value)[number]) => t(`rules.sheet.sections.${section}`)

const setupGroups = computed<StepGroup[]>(() =>
  byOrder(sheet.setup).map((entry, index) => ({
    number: index + 1,
    items: [{ id: entry.id, number: index + 1, title: null, text: entry.text, playerCounts: entry.playerCounts }],
  })),
)
const turnGroups = computed<StepGroup[]>(() =>
  groupTurnSteps(sheet.turn.steps).map((group, index) => ({
    number: index + 1,
    items: group.steps.map((step) => ({ ...step, number: index + 1 })),
  })),
)
// Special cases continue the numbering of the turn, as in the printed rulebooks.
const specialGroups = computed<StepGroup[]>(() =>
  sheet.specialRules.map((rule, index) => {
    const number = turnGroups.value.length + index + 1
    return { number, items: [{ ...rule, number }] }
  }),
)
const scoringGroups = computed<StepGroup[]>(() =>
  byOrder(sheet.endOfGame.scoring).map((entry, index) => ({
    number: index + 1,
    items: [{ ...entry, number: index + 1 }],
  })),
)
const endTexts = computed(() =>
  [...sheet.endOfGame.triggers.map((entry) => entry.text), sheet.endOfGame.timing].filter((text) => text.trim()),
)
const warningsLabel = computed(() =>
  sheet.warnings.length ? t('rules.sheet.warnings', { n: sheet.warnings.length }, sheet.warnings.length) : '',
)
</script>

<template>
  <article class="flex min-w-0 flex-1 flex-col gap-8 lg:gap-10">
    <section v-if="sheet.turn.summary" :aria-label="t('rules.sheet.brief')" class="bg-peach rounded-[20px] px-5 py-4.5">
      <span class="block text-[13.5px] font-bold tracking-[0.4px] text-[#8A4A1F] uppercase">{{ t('rules.sheet.brief') }}</span>
      <p class="m-0 mt-1.5 text-[17.5px] leading-[1.45] lg:text-[19px]">{{ sheet.turn.summary }}</p>
    </section>

    <slot name="after-brief" />

    <section v-if="has('goal')" :aria-labelledby="sectionAnchor('goal')" class="rules-section">
      <h2 :id="sectionAnchor('goal')" class="rules-heading">{{ heading('goal') }}</h2>
      <p class="rules-text">{{ sheet.goal }}</p>
    </section>

    <section v-if="has('setup')" :aria-labelledby="sectionAnchor('setup')" class="rules-section">
      <h2 :id="sectionAnchor('setup')" class="rules-heading">{{ heading('setup') }}</h2>
      <RulesStepList :groups="setupGroups" />
    </section>

    <section v-if="has('turn')" :aria-labelledby="sectionAnchor('turn')" class="rules-section">
      <h2 :id="sectionAnchor('turn')" class="rules-heading">{{ heading('turn') }}</h2>
      <RulesStepList :groups="turnGroups" />
    </section>

    <section v-if="has('special')" :aria-labelledby="sectionAnchor('special')" class="rules-section">
      <h2 :id="sectionAnchor('special')" class="rules-heading">{{ heading('special') }}</h2>
      <RulesStepList :groups="specialGroups" />
    </section>

    <section v-if="has('end')" :aria-labelledby="sectionAnchor('end')" class="rules-section">
      <h2 :id="sectionAnchor('end')" class="rules-heading">{{ heading('end') }}</h2>
      <p v-for="text in endTexts" :key="text" class="rules-text">{{ text }}</p>
      <template v-if="scoringGroups.length">
        <h3 class="rules-subheading">{{ t('rules.sheet.scoring') }}</h3>
        <RulesStepList :groups="scoringGroups" />
      </template>
      <template v-if="sheet.endOfGame.winner.length">
        <h3 class="rules-subheading">{{ t('rules.sheet.winner') }}</h3>
        <p v-for="entry in sheet.endOfGame.winner" :key="entry.id" class="rules-text">{{ entry.text }}</p>
      </template>
    </section>

    <section v-if="has('components')" :aria-labelledby="sectionAnchor('components')" class="rules-section">
      <h2 :id="sectionAnchor('components')" class="rules-heading">{{ heading('components') }}</h2>
      <RulesEntryCards :entries="sheet.components" />
    </section>

    <section v-if="has('variants')" :aria-labelledby="sectionAnchor('variants')" class="rules-section">
      <h2 :id="sectionAnchor('variants')" class="rules-heading">{{ heading('variants') }}</h2>
      <RulesEntryCards :entries="sheet.variants" />
    </section>

    <div class="text-ink-muted flex flex-col gap-2 text-sm leading-normal lg:text-[14.5px]">
      <p class="m-0">
        {{ t('rules.sheet.credit') }} {{ warningsLabel }}
        <a v-if="sheet.game.ruleBookUrl" :href="sheet.game.ruleBookUrl" target="_blank" rel="noopener" class="font-semibold">
          {{ t('rules.sheet.rulebook') }}
        </a>
      </p>
      <details v-if="sheet.sources.length">
        <summary class="text-navy cursor-pointer font-semibold">{{ t('rules.sheet.sources') }}</summary>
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

.rules-section {
  @apply flex scroll-mt-6 flex-col gap-4;
}
.rules-heading {
  @apply font-display text-navy m-0 text-[23px] leading-[1.25] font-semibold tracking-[-0.3px] lg:text-[26px];
}
.rules-subheading {
  @apply text-navy m-0 mt-2 text-lg font-semibold;
}
.rules-text {
  @apply m-0 text-[16.5px] leading-[1.55] whitespace-pre-line text-[#343A40] lg:text-[17px];
}
</style>
