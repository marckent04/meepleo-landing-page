<script setup lang="ts">
const { t } = useI18n()

const points = computed(() => [t('trust.points.sources'), t('trust.points.report'), t('trust.points.shared')])
</script>

<template>
  <section id="ai" class="scroll-mt-20">
    <div
      class="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 py-14 lg:flex-row lg:items-center lg:gap-20 lg:px-10 lg:py-22.5"
    >
      <div class="flex min-w-0 flex-1 flex-col gap-4 lg:order-2">
        <div class="flex flex-col gap-3.5">
          <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('trust.eyebrow') }}</span>
          <h2 class="font-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[46px]">
            {{ t('trust.title') }}
          </h2>
          <p class="text-lp-ink-2 m-0 max-w-170 text-lg leading-[1.55] lg:text-xl">{{ t('trust.lead') }}</p>
        </div>
        <LandingCheckList :items="points" class="mt-1 text-[17px] lg:text-lg" />
      </div>
      <div class="flex justify-center lg:order-1">
        <LandingScreen
          src="/screens/beta/meepy.webp"
          :alt="t('trust.alt')"
          crop="bottom"
          class="h-95 w-65 lg:h-117.5 lg:w-85"
        />
      </div>
    </div>
  </section>
</template>
