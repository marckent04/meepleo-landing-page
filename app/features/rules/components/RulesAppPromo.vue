<script setup lang="ts">
interface Props {
  title: string
  text: string
}

const { title, text } = defineProps<Props>()
const { t } = useI18n()
const { storesEnabled } = useStoresEnabled()

const stores = computed(() => [
  { key: 'ios', href: STORE_LINKS.ios, line: t('rules.promo.iosLine'), name: t('rules.promo.ios') },
  { key: 'android', href: STORE_LINKS.android, line: t('rules.promo.androidLine'), name: t('rules.promo.android') },
])
</script>

<template>
  <div class="bg-peach flex flex-col gap-2.5 rounded-[22px] p-4.5">
    <h2 class="font-display text-navy m-0 text-[17px] font-semibold lg:font-sans lg:text-[15.5px]">{{ title }}</h2>
    <p class="m-0 text-[14.5px] leading-normal text-[#4A5159]">{{ text }}</p>
    <div v-if="storesEnabled" class="flex gap-2">
      <a
        v-for="store in stores"
        :key="store.key"
        :href="store.href"
        class="bg-navy flex h-12.5 flex-1 flex-col items-center justify-center rounded-[14px] text-white no-underline"
      >
        <span class="text-xs opacity-80">{{ store.line }}</span>
        <span class="text-[15px] font-semibold">{{ store.name }}</span>
      </a>
    </div>
    <p v-else class="text-navy m-0 text-[15px] font-semibold">{{ t('hero.soon') }}</p>
  </div>
</template>
