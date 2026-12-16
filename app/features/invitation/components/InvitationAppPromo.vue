<script setup lang="ts">
const { t } = useI18n()
const { storesEnabled } = useStoresEnabled()

const stores = computed(() => [
  { key: 'ios', href: STORE_LINKS.ios, line: t('invitation.promo.iosLine'), name: t('invitation.promo.ios') },
  {
    key: 'android',
    href: STORE_LINKS.android,
    line: t('invitation.promo.androidLine'),
    name: t('invitation.promo.android'),
  },
])
</script>

<template>
  <div class="bg-lp-meepy flex flex-col gap-3 rounded-[22px] p-5 lg:rounded-3xl lg:p-5.5">
    <h2 class="font-display text-lp-primary m-0 text-[19px] font-semibold lg:text-xl">{{ t('invitation.promo.title') }}</h2>
    <p class="m-0 text-[15.5px] leading-normal text-lp-ink-2">{{ t('invitation.promo.text') }}</p>
    <div v-if="storesEnabled" class="flex gap-2.5">
      <a
        v-for="store in stores"
        :key="store.key"
        :href="store.href"
        class="bg-lp-primary flex h-13 flex-1 flex-col items-center justify-center rounded-[14px] text-white no-underline lg:h-13.5"
      >
        <span class="text-xs opacity-80">{{ store.line }}</span>
        <span class="text-[15.5px] font-semibold lg:text-base">{{ store.name }}</span>
      </a>
    </div>
    <p v-else class="text-lp-primary m-0 text-[15px] font-semibold">{{ t('hero.soon') }}</p>
  </div>
</template>
