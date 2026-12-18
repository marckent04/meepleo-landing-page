<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section id="join" class="bg-lp-primary scroll-mt-20 text-white">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-4.5 px-5 pt-13 pb-14 lg:items-start lg:px-10 lg:py-20">
      <i18n-t
        keypath="join.title"
        tag="h2"
        class="font-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[46px]"
      >
        <template #weekend>
          <span class="whitespace-nowrap">{{ t('join.weekend') }}</span>
        </template>
      </i18n-t>
      <p class="m-0 max-w-140 text-[17px] leading-[1.55] opacity-88 lg:text-[19px]">{{ t('join.text') }}</p>
      <LandingBetaForm tone="dark" />
    </div>
  </section>
</template>
