<script setup lang="ts">
const { t } = useI18n()
const { storesEnabled } = useStoresEnabled()

const QUESTIONS = ['free', 'account', 'missing', 'mistakes', 'everyone'] as const

const questions = computed(() =>
  (storesEnabled.value ? QUESTIONS : (['release', ...QUESTIONS] as const)).map((key) => ({
    key,
    question: t(`faq.${key}.question`),
    answer: t(`faq.${key}.answer`),
  })),
)
</script>

<template>
  <section
    id="faq"
    class="mx-auto max-w-[1200px] scroll-mt-20 px-5 pb-10 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-15 lg:px-10 lg:pb-22.5"
  >
    <div class="flex flex-col gap-3">
      <span class="text-lp-accent hidden text-sm font-bold tracking-[0.8px] uppercase lg:inline">{{ t('faq.eyebrow') }}</span>
      <h2
        class="font-display m-0 mb-1.5 text-[30px] leading-9 font-bold tracking-[-0.6px] lg:mb-0 lg:text-[40px] lg:leading-[46px]"
      >
        <span class="lg:hidden">{{ t('faq.titleShort') }}</span>
        <span class="hidden lg:inline">{{ t('faq.title') }}</span>
      </h2>
    </div>
    <div>
      <details
        v-for="(item, index) in questions"
        :key="item.key"
        :open="index === 0"
        class="group border-lp-line border-b py-4.5"
      >
        <summary
          class="flex cursor-pointer list-none justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden"
        >
          {{ item.question }}
          <UiBaseIcon name="chevronDown" :size="22" class="text-lp-ink-2 transition-transform group-open:rotate-180" />
        </summary>
        <p class="text-lp-ink-2 mt-2.5 mb-0 leading-[1.55]">{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>
