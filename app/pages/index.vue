<script setup lang="ts">
const { t } = useI18n()
const { pricingEnabled } = usePricingEnabled()

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
})

// The landing design uses Atkinson Hyperlegible Next for body text and Outfit 700 for headings.
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@700&family=Atkinson+Hyperlegible+Next:wght@400;500;600;700&display=swap',
    },
  ],
})
</script>

<template>
  <div class="bg-lp-bg text-lp-ink font-legible text-lg">
    <LandingHeader />
    <main>
      <LandingHero />
      <LandingHowItWorks />
      <LandingFeatures />
      <LandingPricing v-if="pricingEnabled" />
      <LandingDownload />
      <LandingFaq />
    </main>
    <LandingFooter />
  </div>
</template>
