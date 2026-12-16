<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))
</script>

<template>
  <header id="top" class="border-lp-line bg-lp-bg border-b px-5 py-4 lg:px-12 lg:py-5">
    <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
      <LandingLogo :to="homePath" />
      <NuxtLink
        :to="homePath"
        class="text-lp-primary flex items-center gap-1.5 text-[15px] font-medium no-underline hover:text-[#3A5E8C]"
      >
        <UiBaseIcon name="chevronLeft" :size="18" />
        {{ t('legal.backToSite') }}
      </NuxtLink>
    </div>
  </header>
</template>
