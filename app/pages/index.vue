<script setup lang="ts">
const { t, locale } = useI18n()

const ogLocale = computed(() => (locale.value === 'en' ? OG_LOCALES.en : OG_LOCALES.fr))
const shareImage = computed(() => `${SITE_URL}/partage-${locale.value === 'en' ? 'en' : 'fr'}.png`)

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogType: 'website',
  ogUrl: () => `${SITE_URL}/${locale.value}`,
  ogSiteName: () => t('brand.name'),
  ogLocale: ogLocale,
  ogTitle: () => t('seo.shareTitle'),
  ogDescription: () => t('seo.description'),
  ogImage: shareImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t('seo.imageAlt'),
  twitterCard: 'summary_large_image',
  twitterImage: shareImage,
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
