<script setup lang="ts">
const { t } = useI18n()
const { pricingEnabled } = usePricingEnabled()

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
})
</script>

<template>
  <div>
    <LandingHeader />
    <main>
      <LandingHero />
      <LandingFeatures />
      <LandingMeepy />
      <LandingShowcase feature="dictation" />
      <LandingPrepare />
      <LandingShowcase feature="tonight" />
      <LandingCollection />
      <LandingShowcase feature="friends" />
      <LandingPricing v-if="pricingEnabled" />
      <LandingFaq />
      <LandingDownload />
    </main>
    <LandingFooter />
  </div>
</template>
