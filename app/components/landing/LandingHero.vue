<script setup lang="ts">
const { t } = useI18n()

const perks = computed(() => [t('hero.perks.free'), t('hero.perks.onePhone'), t('hero.perks.voice')])
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-5 pt-6 pb-11 lg:px-10 lg:pt-17.5 lg:pb-25">
    <div class="flex flex-col lg:flex-row lg:items-center lg:gap-17.5">
      <div class="flex min-w-0 flex-1 flex-col gap-5.5 lg:gap-6.5">
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('hero.eyebrow') }}</span>
        <h1
          class="font-display m-0 text-[40px] leading-[1.04] font-bold tracking-[-1.4px] lg:text-[68px]"
        >
          {{ t('hero.title') }}
        </h1>
        <p class="text-lp-ink-2 m-0 max-w-140 text-lg leading-[1.55] lg:text-[21px]">{{ t('hero.lead') }}</p>
        <LandingBetaForm />
        <LandingCheckList :items="perks" class="text-base lg:text-[17px]" />
      </div>
      <div class="mt-8.5 flex justify-center lg:mt-0">
        <LandingScreen src="/screens/beta/play.webp" :alt="t('hero.screenAlt')" eager class="w-70 lg:w-82.5" />
      </div>
    </div>
  </section>
</template>
