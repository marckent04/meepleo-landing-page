<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))

useSeoMeta({
  title: () => t('legalNotice.seoTitle'),
  description: () => t('legalNotice.seoDescription'),
  ogTitle: () => t('legalNotice.seoTitle'),
  ogDescription: () => t('legalNotice.seoDescription'),
})
</script>

<template>
  <div>
    <LegalHeader />
    <LegalPage name="legalNotice" see-also="privacy" />
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
