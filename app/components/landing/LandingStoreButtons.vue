<script setup lang="ts">
const { t } = useI18n()

const badges = computed(() => [
  { key: 'ios', href: STORE_LINKS.ios, icon: 'smartphone', iconSize: 26 },
  { key: 'android', href: STORE_LINKS.android, icon: 'play', iconSize: 24 },
] as const)
</script>

<template>
  <div class="flex flex-col gap-3 lg:flex-row lg:flex-wrap">
    <a
      v-for="badge in badges"
      :key="badge.key"
      :href="badge.href"
      :aria-label="t(`stores.${badge.key}.aria`)"
      class="bg-lp-badge flex h-15 items-center justify-center gap-3 rounded-2xl pr-5.5 pl-4.5 text-white no-underline transition-opacity hover:opacity-90 lg:justify-start"
    >
      <UiBaseIcon :name="badge.icon" :size="badge.iconSize" :stroke-width="1.8" />
      <span class="flex flex-col text-left leading-[1.1]">
        <span class="text-[12.5px] opacity-80">{{ t(`stores.${badge.key}.label`) }}</span>
        <span class="font-display text-[21px] font-semibold">{{ t(`stores.${badge.key}.name`) }}</span>
      </span>
    </a>
  </div>
</template>
