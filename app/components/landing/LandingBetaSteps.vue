<script setup lang="ts">
const { t } = useI18n()

const STEPS = ['signup', 'play', 'feedback'] as const

const steps = computed(() =>
  STEPS.map((key, index) => ({
    key,
    number: index + 1,
    title: t(`betaSteps.${key}.title`),
    text: t(`betaSteps.${key}.text`),
  })),
)
</script>

<template>
  <section id="beta" class="bg-lp-surface-2 scroll-mt-20">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 py-14 lg:gap-9 lg:px-10 lg:py-22.5">
      <div class="flex flex-col gap-3.5 lg:items-center lg:text-center">
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('betaSteps.eyebrow') }}</span>
        <h2 class="font-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[46px]">
          {{ t('betaSteps.title') }}
        </h2>
      </div>
      <ol class="m-0 grid list-none gap-4 p-0 lg:grid-cols-3 lg:gap-6">
        <li
          v-for="step in steps"
          :key="step.key"
          class="shadow-lp-card flex flex-col gap-3 rounded-[20px] bg-white p-6.5"
        >
          <span
            aria-hidden="true"
            class="bg-lp-tint text-lp-ink font-display flex size-11 items-center justify-center rounded-full text-[22px] font-bold"
          >
            {{ step.number }}
          </span>
          <h3 class="font-display m-0 text-[21px] leading-8 font-semibold tracking-[-0.3px] lg:text-2xl">
            {{ step.title }}
          </h3>
          <p class="text-lp-ink-2 m-0 leading-[1.55]">{{ step.text }}</p>
        </li>
      </ol>
      <p class="text-lp-ink-2 m-0 max-w-190 text-base leading-[1.6] lg:mx-auto lg:text-center lg:text-[17px]">
        {{ t('betaSteps.duration') }}
      </p>
    </div>
  </section>
</template>
