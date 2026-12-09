<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))
</script>

<template>
  <header class="border-line border-b px-5 py-4 lg:px-12 lg:py-5">
    <div class="mx-auto flex max-w-[1100px] items-center justify-between gap-4">
      <LandingLogo :to="homePath" />
      <NuxtLink :to="homePath" class="text-navy text-[15px] font-medium no-underline hover:underline">
        <span class="lg:hidden">{{ t('invitation.discoverShort') }}</span>
        <span class="hidden lg:inline">{{ t('invitation.discover') }}</span>
      </NuxtLink>
    </div>
  </header>
</template>
