<script setup lang="ts">
import { formatPlayerCounts, type ChapterStep } from '../sheet'

interface Props {
  steps: readonly ChapterStep[]
}

const { steps } = defineProps<Props>()
const { t } = useI18n()

const OPTION_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

const countsLabel = (counts: number[] | null) => {
  const formatted = formatPlayerCounts(counts)
  return formatted ? t('rules.sheet.playerCounts', { counts: formatted }) : null
}
</script>

<template>
  <ol class="m-0 list-none p-0">
    <li
      v-for="(step, index) in steps"
      :id="step.anchor"
      :key="step.id"
      class="relative flex scroll-mt-40 gap-3 lg:scroll-mt-24 lg:gap-4"
      :class="{ 'pb-4.5 lg:pb-5.5': index < steps.length - 1 }"
    >
      <span
        v-if="index < steps.length - 1"
        aria-hidden="true"
        class="bg-sand-line absolute top-9 -bottom-1 left-3.75 w-0.5 lg:top-10 lg:left-4.25"
      />
      <span
        aria-hidden="true"
        class="font-display bg-lp-primary relative flex size-8 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white lg:size-9 lg:text-base"
      >
        {{ step.number }}
      </span>
      <div class="min-w-0 flex-1 pt-1 lg:pt-1.25">
        <div
          v-if="step.title || step.optional || countsLabel(step.playerCounts)"
          class="flex flex-wrap items-center gap-2"
        >
          <h3 v-if="step.title" class="text-lp-ink m-0 text-[17.5px] leading-[1.35] font-bold lg:text-[19px]">{{ step.title }}</h3>
          <span v-if="step.optional" class="rules-badge bg-lp-bg text-lp-ink-2">{{ t('rules.sheet.optional') }}</span>
          <span v-if="countsLabel(step.playerCounts)" class="rules-badge bg-lp-meepy text-rust">
            {{ countsLabel(step.playerCounts) }}
          </span>
        </div>
        <p v-if="step.text" class="rules-text" :class="{ 'mt-0.75 lg:mt-1': step.title }">{{ step.text }}</p>
        <template v-if="step.options.length">
          <h3 class="text-lp-ink m-0 text-[17.5px] leading-[1.35] font-bold lg:text-[19px]">{{ t('rules.sheet.choice') }}</h3>
          <ul class="m-0 mt-3 grid list-none grid-cols-1 gap-2 p-0 lg:grid-cols-2">
            <li v-for="(option, optionIndex) in step.options" :key="option.id" class="bg-lp-bg flex gap-2.5 rounded-[14px] p-3">
              <span
                aria-hidden="true"
                class="font-display bg-lp-meepy text-lp-primary flex size-7.5 shrink-0 items-center justify-center rounded-[9px] text-[15px] font-semibold"
              >
                {{ OPTION_LETTERS[optionIndex] }}
              </span>
              <span class="flex min-w-0 flex-col gap-0.5 leading-[1.35]">
                <span class="flex flex-wrap items-center gap-1.5">
                  <span v-if="option.title" class="text-lp-primary text-base font-bold">{{ option.title }}</span>
                  <span v-if="countsLabel(option.playerCounts)" class="rules-badge bg-lp-meepy text-rust">
                    {{ countsLabel(option.playerCounts) }}
                  </span>
                </span>
                <span v-if="option.text" class="text-lp-ink-2 text-[15px] whitespace-pre-line">{{ option.text }}</span>
              </span>
            </li>
          </ul>
        </template>
      </div>
    </li>
  </ol>
</template>

<style scoped>
@reference '../../../assets/main.css';

.rules-badge {
  @apply inline-flex h-6 items-center rounded-full px-2.25 text-[13.5px] font-semibold whitespace-nowrap;
}
.rules-text {
  @apply m-0 text-[16.5px] leading-[1.55] whitespace-pre-line text-lp-ink lg:text-[17.5px] lg:leading-[1.6];
}
</style>
