<script setup lang="ts">
import type { Chapter } from '../sheet'

interface Props {
  gameName: string
  /** Where the reader is ("Turn · step 7 of 10"). */
  position: string
  chapters: readonly Chapter[]
  activeChapter?: string | null
  /** How much of the rules has been read, 0–100. */
  progress?: number
}

const { gameName, position, chapters, activeChapter = null, progress = 0 } = defineProps<Props>()
/** Whether the table of contents (slot `toc`) is unfolded under the bar. */
const tocOpen = defineModel<boolean>('tocOpen', { default: false })
const { t } = useI18n()

const chips = useTemplateRef<HTMLElement>('chips')
const tocId = useId()

const links = computed(() =>
  chapters.map((chapter) => ({
    anchor: chapter.anchor,
    label: t(`rules.sheet.sections.${chapter.section}`),
    active: chapter.anchor === activeChapter,
  })),
)

// Keep the chip of the chapter being read visible in the scrolling row.
watch(
  () => activeChapter,
  (anchor) => {
    const chip = anchor ? chips.value?.querySelector<HTMLElement>(`[data-anchor="${anchor}"]`) : null
    if (chip && chips.value?.scrollTo) chips.value.scrollTo({ left: chip.offsetLeft - 16, behavior: 'smooth' })
  },
  { flush: 'post' },
)
</script>

<template>
  <div class="bg-lp-bg/97 sticky top-0 z-30 shadow-[0_4px_14px_rgba(27,36,51,0.07)] backdrop-blur-sm">
    <div class="flex items-center gap-2.5 px-4 pt-2.5 pb-2">
      <span class="flex min-w-0 flex-1 flex-col leading-[1.25]">
        <span class="font-display text-lp-primary truncate text-[17px] font-semibold">{{ gameName }}</span>
        <span class="text-lp-ink-2 truncate text-[13.5px]">{{ position }}</span>
      </span>
      <slot name="players" />
      <button
        type="button"
        :aria-expanded="tocOpen"
        :aria-controls="tocId"
        :aria-label="tocOpen ? t('rules.sheet.closeToc') : t('rules.sheet.openToc')"
        class="bg-lp-primary flex h-9 items-center gap-1.5 rounded-[10px] px-2.5 text-[14.5px] font-bold text-white"
        @click="tocOpen = !tocOpen"
      >
        <UiBaseIcon :name="tocOpen ? 'close' : 'menu'" :size="18" />
        {{ t('rules.sheet.toc') }}
      </button>
    </div>
    <nav
      ref="chips"
      :aria-label="t('rules.sheet.chapters')"
      class="flex gap-1.5 overflow-x-auto px-4 pb-2.5 [scrollbar-width:none]"
    >
      <a
        v-for="link in links"
        :key="link.anchor"
        :href="`#${link.anchor}`"
        :data-anchor="link.anchor"
        :aria-current="link.active ? 'location' : undefined"
        class="flex h-9 shrink-0 items-center rounded-full px-3 text-[14.5px] font-semibold no-underline"
        :class="link.active ? 'bg-lp-primary text-white' : 'text-lp-primary bg-white shadow-[inset_0_0_0_1px_#E6DFD4]'"
      >
        {{ link.label }}
      </a>
    </nav>
    <span aria-hidden="true" class="bg-sand-line block h-0.75">
      <span class="bg-lp-accent block h-0.75 transition-[width]" :style="{ width: `${progress}%` }" />
    </span>
    <div v-show="tocOpen" :id="tocId" class="max-h-[70vh] overflow-y-auto px-4 pt-3 pb-4">
      <slot name="toc" />
    </div>
  </div>
</template>
