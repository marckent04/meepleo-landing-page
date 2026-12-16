<script setup lang="ts">
import type { Chapter } from '../sheet'

interface Props {
  chapters: readonly Chapter[]
  /** Anchor of the chapter being read. */
  activeChapter?: string | null
  /** Anchor of the step being read. */
  activeStep?: string | null
  /** How much of the rules has been read, 0–100. */
  progress?: number
  /** Flag the steps limited to some player counts (a player count is chosen). */
  flagSpecific?: boolean
}

const { chapters, activeChapter = null, activeStep = null, progress = 0, flagSpecific = false } = defineProps<Props>()
const emit = defineEmits<{ navigate: [] }>()
const { t } = useI18n()

const activeIndex = computed(() => chapters.findIndex((chapter) => chapter.anchor === activeChapter))
const items = computed(() =>
  chapters.map((chapter, index) => {
    const title = t(`rules.sheet.sections.${chapter.section}`)
    const meta = [
      chapter.steps.length ? t('rules.sheet.stepCount', { n: chapter.steps.length }, chapter.steps.length) : null,
      chapter.entryCount ? t('rules.sheet.entryCount', { n: chapter.entryCount }, chapter.entryCount) : null,
      t('rules.sheet.minutes', { n: chapter.minutes }),
    ]
      .filter(Boolean)
      .join(' · ')
    return {
      chapter,
      title,
      meta,
      number: index + 1,
      active: index === activeIndex.value,
      read: activeIndex.value > index,
      steps: chapter.steps.map((step) => ({
        anchor: step.anchor,
        label: step.title ?? (step.options.length ? t('rules.sheet.choice') : step.text),
        specific: flagSpecific && (!!step.playerCounts?.length || step.options.some((option) => !!option.playerCounts?.length)),
      })),
    }
  }),
)
const hasSpecific = computed(() => items.value.some((item) => item.steps.some((step) => step.specific)))
</script>

<template>
  <nav
    :aria-label="t('rules.sheet.toc')"
    class="flex flex-col gap-3 rounded-[22px] bg-white p-4 shadow-[0_1px_2px_rgba(27,36,51,0.05),0_6px_20px_rgba(27,36,51,0.06)]"
  >
    <div class="flex items-center justify-between">
      <span class="text-lp-ink-2 text-[13.5px] font-bold tracking-[0.5px] uppercase">{{ t('rules.sheet.toc') }}</span>
      <span class="text-lp-ink-2 text-[13.5px]">{{ t('rules.sheet.readPercent', { n: progress }) }}</span>
    </div>
    <span aria-hidden="true" class="bg-lp-bg h-1 overflow-hidden rounded-xs">
      <span class="bg-lp-accent block h-1 transition-[width]" :style="{ width: `${progress}%` }" />
    </span>
    <ol class="m-0 flex list-none flex-col gap-0.5 p-0">
      <li v-for="item in items" :key="item.chapter.section">
        <a
          :href="`#${item.chapter.anchor}`"
          :aria-current="item.active ? 'location' : undefined"
          class="text-lp-primary hover:bg-lp-bg flex items-center gap-2.5 rounded-xl px-2.5 py-2 no-underline"
          :class="{ 'bg-lp-meepy hover:bg-lp-meepy': item.active }"
          @click="emit('navigate')"
        >
          <span
            aria-hidden="true"
            class="font-display flex size-6.5 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
            :class="item.active ? 'bg-lp-primary text-white' : item.read ? 'bg-lp-success-tint text-lp-success' : 'bg-lp-bg text-lp-primary'"
          >
            <UiBaseIcon v-if="item.read" name="check" :size="15" :stroke-width="2.4" />
            <template v-else>{{ item.number }}</template>
          </span>
          <span class="flex flex-1 flex-col leading-[1.3]">
            <span class="text-base" :class="item.active ? 'font-bold' : 'font-semibold'">{{ item.title }}</span>
            <span class="text-lp-ink-2 text-[13.5px]">{{ item.meta }}</span>
          </span>
        </a>
        <ol
          v-if="item.active && item.steps.length"
          :aria-label="t('rules.sheet.stepsOf', { chapter: item.title })"
          class="m-0 mt-1 mb-1.5 ml-3 list-none p-0"
        >
          <li v-for="step in item.steps" :key="step.anchor">
            <a
              :href="`#${step.anchor}`"
              :aria-current="step.anchor === activeStep ? 'location' : undefined"
              class="ml-3 flex items-center gap-2 border-l-2 py-1.5 pr-2.5 pl-3.5 text-[15px] no-underline"
              :class="step.anchor === activeStep ? 'border-lp-accent text-lp-primary font-bold' : 'border-lp-line text-lp-ink-2'"
              @click="emit('navigate')"
            >
              <span class="line-clamp-1 flex-1">{{ step.label }}</span>
              <span v-if="step.specific" class="bg-lp-accent size-2 shrink-0 rounded-full">
                <span class="sr-only">{{ t('rules.sheet.specificLegend') }}</span>
              </span>
            </a>
          </li>
        </ol>
      </li>
    </ol>
    <p v-if="hasSpecific" class="text-lp-ink-2 m-0 flex items-center gap-1.5 text-[13.5px]">
      <span aria-hidden="true" class="bg-lp-accent size-2 rounded-full" />{{ t('rules.sheet.specificLegend') }}
    </p>
  </nav>
</template>
