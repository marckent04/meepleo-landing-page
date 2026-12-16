<script setup lang="ts">
const { t } = useI18n()
const { storesEnabled } = useStoresEnabled()
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-5 py-12 lg:px-10 lg:py-22.5">
    <div
      class="bg-lp-primary flex flex-col gap-4 rounded-[28px] px-5.5 py-7 text-center text-white lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-10 lg:rounded-[36px] lg:px-15 lg:py-14 lg:text-left"
    >
      <div class="flex flex-col gap-4 lg:gap-5">
        <h2 class="font-display m-0 text-[32px] leading-[38px] font-bold tracking-[-0.6px] lg:text-5xl lg:leading-[54px]">
          {{ t('download.title') }}
        </h2>
        <p v-if="!storesEnabled" class="m-0 leading-normal opacity-85 lg:text-[19px] lg:leading-[1.55]">
          {{ t('download.soonText') }}
        </p>
        <p v-else class="m-0 leading-normal opacity-85 lg:text-[19px] lg:leading-[1.55]">
          <span class="lg:hidden">{{ t('download.textShort') }}</span>
          <span class="hidden lg:inline">{{ t('download.text') }}</span>
        </p>
        <LandingStoreButtons v-if="storesEnabled" />
        <LandingNotifyForm v-else tone="dark" class="text-left" />
      </div>
      <div v-if="storesEnabled" class="hidden items-center justify-end gap-4.5 lg:flex">
        <LandingQrCode :size="128" />
        <span class="max-w-42.5 text-base leading-[1.45] opacity-85">{{ t('download.qr') }}</span>
      </div>
    </div>
  </section>
</template>
