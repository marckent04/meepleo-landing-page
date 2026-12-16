<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))
</script>

<template>
  <header class="border-lp-line border-b px-5 py-4 lg:px-12 lg:py-5">
    <div class="mx-auto flex max-w-[1100px] items-center justify-between gap-4">
      <LandingLogo :to="homePath" />
      <NuxtLink :to="homePath" class="text-lp-primary text-[15px] font-medium no-underline hover:text-[#3A5E8C]">
        <span class="lg:hidden">{{ t('invitation.discoverShort') }}</span>
        <span class="hidden lg:inline">{{ t('invitation.discover') }}</span>
      </NuxtLink>
    </div>
  </header>
</template>
