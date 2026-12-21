<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
})

// The landing design uses Atkinson Hyperlegible Next for body text and Outfit for headings.
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&family=Atkinson+Hyperlegible+Next:wght@400;500;600;700&display=swap',
    },
  ],
})
</script>

<template>
  <div class="bg-lp-bg text-lp-ink font-legible text-lg">
    <LandingHeader />
    <main>
      <LandingHero />
      <LandingProblem />
      <LandingMoments />
      <LandingTable />
      <LandingTrust />
      <LandingBetaSteps />
      <LandingPricing />
      <LandingJoin />
      <LandingFaq />
    </main>
    <LandingFooter />
  </div>
</template>
