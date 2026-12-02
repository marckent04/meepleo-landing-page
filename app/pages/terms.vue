<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))

useSeoMeta({
  title: () => t('terms.seoTitle'),
  description: () => t('terms.seoDescription'),
  ogTitle: () => t('terms.seoTitle'),
  ogDescription: () => t('terms.seoDescription'),
})
</script>

<template>
  <div>
    <LegalHeader />
    <LegalPage name="terms" see-also="privacy" />
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
