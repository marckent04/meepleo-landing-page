<script setup lang="ts">
import { sectionAnchor, type SheetSection } from '../sheet'

interface Props {
  sections: readonly SheetSection[]
  /** Section currently read, highlighted. */
  active?: SheetSection | null
}

const { sections, active = null } = defineProps<Props>()
const { t } = useI18n()

const links = computed(() =>
  sections.map((section) => ({
    section,
    href: `#${sectionAnchor(section)}`,
    label: t(`rules.sheet.sections.${section}`),
  })),
)
</script>

<template>
  <nav :aria-label="t('rules.sheet.toc')" class="flex flex-col gap-1.5">
    <span class="text-ink-muted px-3 text-[13px] font-bold tracking-[0.5px] uppercase">{{ t('rules.sheet.toc') }}</span>
    <ol class="m-0 list-none p-0">
      <li v-for="link in links" :key="link.section">
        <a
          :href="link.href"
          :aria-current="link.section === active ? 'location' : undefined"
          class="text-ink hover:bg-shade block rounded-[10px] px-3 py-2 text-[15.5px] no-underline"
          :class="{ 'bg-mist font-semibold': link.section === active }"
        >
          {{ link.label }}
        </a>
      </li>
    </ol>
  </nav>
</template>
