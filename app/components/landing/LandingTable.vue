<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section id="table" class="bg-lp-primary scroll-mt-20 text-white">
    <div
      class="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 pt-14 pb-15 lg:flex-row lg:items-center lg:gap-20 lg:px-10 lg:py-22.5"
    >
      <div class="flex min-w-0 flex-1 flex-col gap-4">
        <span class="text-lp-game text-sm font-bold tracking-[0.8px] uppercase">{{ t('table.eyebrow') }}</span>
        <h2 class="font-display m-0 text-[30px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[44px]">
          {{ t('table.title') }}
        </h2>
        <p class="m-0 text-[17px] leading-[1.6] opacity-88 lg:text-[19px]">{{ t('table.shared') }}</p>
        <p class="m-0 text-[17px] leading-[1.6] opacity-88 lg:text-[19px]">{{ t('table.microphone') }}</p>
      </div>
      <div class="flex justify-center">
        <LandingScreen
          src="/screens/beta/table.webp"
          :alt="t('table.alt')"
          crop="bottom"
          class="h-100 w-62.5 lg:h-125 lg:w-75"
        />
      </div>
    </div>
  </section>
</template>
