<script setup lang="ts">
const { t } = useI18n()
const { storesEnabled } = useStoresEnabled()
const { pricingEnabled } = usePricingEnabled()
const localePath = useLocalePath()

const NAV_KEYS: Record<(typeof LANDING_NAV)[number], string> = {
  'how-it-works': 'nav.howItWorks',
  meepy: 'nav.meepy',
  tonight: 'nav.tonight',
  pricing: 'nav.pricing',
  faq: 'nav.faq',
}

const anchors = computed(() =>
  LANDING_NAV.filter((id) => id !== 'pricing' || pricingEnabled.value).map((id) => ({
    id,
    to: `#${id}`,
    label: t(NAV_KEYS[id]),
    route: false,
  })),
)
// The rules page link sits just before the FAQ anchor, as in the design.
const links = computed(() => {
  const rules = { id: 'rules', to: localePath('/rules'), label: t('nav.rules'), route: true }
  const faqIndex = anchors.value.findIndex((link) => link.id === 'faq')
  return [...anchors.value.slice(0, faqIndex), rules, ...anchors.value.slice(faqIndex)]
})
const ctaLabel = computed(() => (storesEnabled.value ? t('nav.download') : t('nav.notify')))
const ctaLabelShort = computed(() => (storesEnabled.value ? t('nav.downloadShort') : t('nav.notify')))
</script>

<template>
  <header
    id="top"
    class="border-lp-line sticky top-0 z-10 border-b bg-[rgba(246,243,238,0.94)] lg:bg-[rgba(246,243,238,0.92)] lg:backdrop-blur-[10px]"
  >
    <div class="mx-auto flex h-16 max-w-[1200px] items-center gap-2.5 px-5 lg:h-19 lg:gap-7 lg:px-10">
      <LandingLogo />

      <nav :aria-label="t('nav.label')" class="text-lp-ink-2 ml-5 hidden gap-6.5 text-[16.5px] font-semibold lg:flex">
        <template v-for="link in links" :key="link.id">
          <NuxtLink v-if="link.route" :to="link.to" class="hover:text-lp-ink no-underline">{{ link.label }}</NuxtLink>
          <a v-else :href="link.to" class="hover:text-lp-ink no-underline">{{ link.label }}</a>
        </template>
      </nav>

      <a
        href="#download"
        class="bg-lp-primary ml-auto flex h-10.5 items-center justify-center rounded-2xl px-4 text-base font-semibold text-white no-underline transition-opacity hover:opacity-90 lg:h-11.5 lg:px-5 lg:text-[16.5px]"
      >
        <span class="lg:hidden">{{ ctaLabelShort }}</span>
        <span class="hidden lg:inline">{{ ctaLabel }}</span>
      </a>
    </div>
  </header>
</template>
