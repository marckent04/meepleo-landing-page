<script setup lang="ts">
import type { Chapter } from '../sheet'

interface Props {
  chapter: Chapter
  /** Position of the chapter, from 1. */
  number: number
  /** Who the chapter is for ("With 2 players", "Same for everyone"), or null when all the rules are shown. */
  scope?: string | null
  /** True when the scope is specific to the chosen player count (highlighted). */
  scopeSpecific?: boolean
}

const { chapter, number, scope = null, scopeSpecific = false } = defineProps<Props>()
const { t } = useI18n()
</script>

<template>
  <section
    :aria-labelledby="chapter.anchor"
    class="flex flex-col gap-4.5 rounded-[22px] bg-white px-4.5 pt-5 pb-5.5 shadow-[0_1px_2px_rgba(27,36,51,0.05),0_6px_20px_rgba(27,36,51,0.06)] lg:gap-5.5 lg:rounded-[28px] lg:px-8 lg:pt-7 lg:pb-7.5"
  >
    <header class="flex flex-col gap-1.5 lg:flex-row lg:items-center lg:gap-3.5">
      <div class="flex items-center gap-2 lg:contents">
        <span
          class="font-display bg-lp-bg text-lp-primary flex h-6.5 items-center rounded-lg px-2.25 text-[13.5px] font-semibold lg:order-1 lg:h-8 lg:rounded-[10px] lg:px-3 lg:text-[15px]"
        >
          {{ t('rules.sheet.chapter', { n: number }) }}
        </span>
        <span class="flex items-center gap-2 lg:order-3">
          <span
            v-if="scope"
            class="inline-flex h-6 items-center rounded-full px-2.25 text-[13.5px] font-semibold whitespace-nowrap"
            :class="scopeSpecific ? 'bg-lp-meepy text-rust' : 'bg-lp-bg text-lp-ink-2'"
          >
            {{ scope }}
          </span>
          <span class="text-lp-ink-2 text-[13.5px] whitespace-nowrap lg:text-[14.5px]">
            {{ t('rules.sheet.minutes', { n: chapter.minutes }) }}
          </span>
        </span>
      </div>
      <h2
        :id="chapter.anchor"
        class="font-display text-lp-primary m-0 scroll-mt-40 text-2xl leading-[1.2] font-semibold lg:order-2 lg:flex-1 lg:scroll-mt-24 lg:text-[30px] lg:tracking-[-0.4px]"
      >
        {{ t(`rules.sheet.sections.${chapter.section}`) }}
      </h2>
    </header>
    <slot />
  </section>
</template>
