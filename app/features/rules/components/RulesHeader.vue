<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { storesEnabled } = useStoresEnabled()

const homePath = computed(() => localePath('/'))
const rulesPath = computed(() => localePath('/rules'))
const downloadPath = computed(() => `${homePath.value}#download`)
const ctaLabel = computed(() => (storesEnabled.value ? t('rules.nav.download') : t('rules.nav.notify')))
</script>

<template>
  <header class="border-lp-line border-b px-5 py-3.5 lg:px-12 lg:py-5">
    <div class="mx-auto flex max-w-[1100px] items-center justify-between gap-4">
      <LandingLogo :to="homePath" />
      <nav :aria-label="t('rules.nav.label')" class="flex items-center gap-7">
        <NuxtLink
          :to="rulesPath"
          class="text-lp-primary text-[15px] font-semibold no-underline lg:text-[15.5px]"
          exact-active-class="underline lg:no-underline"
        >
          {{ t('rules.nav.rules') }}
        </NuxtLink>
        <NuxtLink :to="homePath" class="text-lp-ink hover:text-lp-primary hidden text-[15.5px] font-medium no-underline lg:inline">
          {{ t('rules.nav.app') }}
        </NuxtLink>
        <NuxtLink
          :to="downloadPath"
          class="bg-lp-primary hidden h-10.5 items-center rounded-full px-4.5 text-[15px] font-semibold text-white no-underline lg:flex"
        >
          {{ ctaLabel }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
