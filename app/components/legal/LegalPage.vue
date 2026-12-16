<script setup lang="ts">
import type { LegalDocumentName } from '~/utils/legal'

interface Props {
  name: LegalDocumentName
  /** The related document linked at the end of the page. */
  seeAlso: LegalDocumentName
}

const { name, seeAlso } = defineProps<Props>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { summary, sections } = useLegalDocument(() => name)

const title = computed(() => t(`${name}.title`))
const lead = computed(() => t(`${name}.lead`))
const updatedDate = computed(() =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(LEGAL_INFO.updatedAt),
  ),
)
const updated = computed(() => t('legal.updated', { date: updatedDate.value }))
const seeAlsoLink = computed(() => ({
  to: localePath(LEGAL_PATHS[seeAlso]),
  label: t(`${seeAlso}.title`),
}))
</script>

<template>
  <main class="px-5 pt-8 pb-12 lg:px-12 lg:pt-16 lg:pb-24">
    <div class="mx-auto flex max-w-[1100px] items-start gap-18">
      <aside class="hidden w-65 shrink-0 lg:block">
        <nav :aria-label="t('legal.toc')" class="sticky top-8 flex flex-col gap-2">
          <span class="text-lp-ink-2 text-[13px] font-semibold tracking-[0.6px] uppercase">{{
            t('legal.toc')
          }}</span>
          <ol class="m-0 list-none p-0">
            <li v-for="section in sections" :key="section.id">
              <a
                :href="`#${section.id}`"
                class="text-lp-ink hover:text-lp-primary block py-1.5 text-[14.5px] no-underline"
              >
                {{ section.title }}
              </a>
            </li>
          </ol>
        </nav>
      </aside>

      <div class="flex max-w-190 min-w-0 flex-1 flex-col gap-8 lg:gap-11">
        <div class="flex flex-col gap-3.5">
          <span class="text-lp-ink-2 text-[13px] font-semibold tracking-[0.6px] uppercase">{{
            t('legal.eyebrow')
          }}</span>
          <h1
            class="font-display text-lp-primary m-0 text-[34px] leading-[1.08] font-semibold tracking-[-0.8px] lg:text-[52px] lg:tracking-[-1.4px]"
          >
            {{ title }}
          </h1>
          <p class="text-lp-ink-2 m-0 text-[16.5px] leading-normal lg:text-[19px]">{{ lead }}</p>
          <span class="text-lp-ink-2 text-sm">{{ updated }}</span>
        </div>

        <div v-if="summary.length" class="bg-sand-line rounded-[22px] p-5 lg:px-7 lg:py-6.5">
          <h2 class="font-display text-lp-primary m-0 mb-3 text-[19px] font-semibold">
            {{ t('legal.summaryTitle') }}
          </h2>
          <ul class="m-0 flex list-none flex-col gap-2.5 p-0">
            <li
              v-for="point in summary"
              :key="point.key"
              class="text-lp-primary flex gap-2.5 text-[15px] leading-[23px] lg:text-base"
            >
              <UiBaseIcon
                name="check"
                :size="18"
                :stroke-width="2.6"
                class="text-lp-success mt-0.75"
              />
              <span>{{ point.text }}</span>
            </li>
          </ul>
        </div>

        <section
          v-for="section in sections"
          :id="section.id"
          :key="section.id"
          class="flex scroll-mt-6 flex-col gap-3.5"
        >
          <h2
            class="font-display text-lp-primary m-0 text-[22px] leading-tight font-semibold tracking-[-0.3px] lg:text-[26px]"
          >
            {{ section.title }}
          </h2>
          <LegalPageBlock v-for="block in section.blocks" :key="block.key" :block="block" />
        </section>

        <slot />

        <NuxtLink
          :to="seeAlsoLink.to"
          class="border-lp-line text-lp-primary flex items-center justify-between gap-3 rounded-[18px] border bg-white px-5 py-4.5 no-underline hover:border-lp-primary"
        >
          <span class="flex flex-col gap-0.5">
            <span class="text-lp-ink-2 text-[13px]">{{ t('legal.seeAlso') }}</span>
            <span class="text-[17px] font-semibold">{{ seeAlsoLink.label }}</span>
          </span>
          <UiBaseIcon name="chevronRight" :size="20" />
        </NuxtLink>
      </div>
    </div>
  </main>
</template>
