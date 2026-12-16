<script setup lang="ts">
import RulesHeader from '~/features/rules/components/RulesHeader.vue'
import RulesSearch from '~/features/rules/components/RulesSearch.vue'

const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))
const downloadPath = computed(() => `${homePath.value}#download`)

useSeoMeta({
  title: () => t('rules.index.seoTitle'),
  description: () => t('rules.index.seoDescription'),
  ogTitle: () => t('rules.index.seoTitle'),
  ogDescription: () => t('rules.index.seoDescription'),
})
</script>

<template>
  <div>
    <RulesHeader />
    <main class="px-5 pt-8 pb-12 lg:px-12 lg:pt-14 lg:pb-20">
      <div class="mx-auto flex max-w-[1100px] flex-col gap-7 lg:gap-8">
        <div class="flex max-w-190 flex-col gap-3 lg:gap-4.5">
          <h1
            class="font-display text-lp-primary m-0 text-[34px] leading-[1.08] font-semibold tracking-[-0.8px] lg:text-[52px] lg:leading-[1.05] lg:tracking-[-1.2px]"
          >
            {{ t('rules.index.title') }}
          </h1>
          <p class="m-0 text-[16.5px] leading-normal text-lp-ink-2 lg:text-[19px]">{{ t('rules.index.lead') }}</p>
        </div>

        <RulesSearch />

        <section class="bg-lp-meepy flex items-center gap-4 rounded-[22px] px-5 py-5 lg:rounded-3xl lg:px-7 lg:py-6">
          <span
            aria-hidden="true"
            class="flex size-14 shrink-0 items-end justify-center overflow-hidden rounded-[18px] bg-lp-meepy lg:size-16"
          >
            <LandingMascot variant="avatar" class="size-13 lg:size-15" tone="mist" />
          </span>
          <span class="flex flex-1 flex-col gap-1">
            <span class="font-display text-lp-primary text-lg font-semibold lg:text-[22px]">{{ t('rules.index.doubtTitle') }}</span>
            <span class="text-[15px] leading-normal text-lp-ink-2 lg:text-base">{{ t('rules.index.doubtText') }}</span>
          </span>
        </section>

        <p class="m-0 text-[15px] text-lp-ink-2 lg:text-base">
          {{ t('rules.index.missing') }}
          <NuxtLink :to="downloadPath" class="font-semibold">{{ t('rules.index.missingLink') }}</NuxtLink
          >{{ t('rules.index.missingEnd') }}
        </p>
      </div>
    </main>
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
