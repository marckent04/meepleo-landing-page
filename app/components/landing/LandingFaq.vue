<script setup lang="ts">
const { t } = useI18n()

const QUESTIONS = ['free', 'expectations', 'listening', 'google', 'keep', 'addGames'] as const

const questions = computed(() =>
  QUESTIONS.map((key) => ({
    key,
    question: t(`faq.${key}.question`),
    answer: t(`faq.${key}.answer`),
  })),
)
</script>

<template>
  <section id="faq" class="scroll-mt-20">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-14 lg:gap-8 lg:px-10 lg:py-22.5">
      <div class="flex flex-col gap-3.5 lg:items-center lg:text-center">
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('faq.eyebrow') }}</span>
        <h2 class="font-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[46px]">
          {{ t('faq.title') }}
        </h2>
      </div>
      <div class="w-full max-w-205 lg:mx-auto">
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
            <UiBaseIcon name="chevronDown" :size="22" class="text-lp-ink-2 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <p class="text-lp-ink-2 mt-2.5 mb-0 leading-[1.55]">{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
