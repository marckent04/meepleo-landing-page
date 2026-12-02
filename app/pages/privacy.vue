<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))

useSeoMeta({
  title: () => t('privacy.seoTitle'),
  description: () => t('privacy.seoDescription'),
  ogTitle: () => t('privacy.seoTitle'),
  ogDescription: () => t('privacy.seoDescription'),
})
</script>

<template>
  <div>
    <LegalHeader />
    <LegalPage name="privacy" see-also="terms" />
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
