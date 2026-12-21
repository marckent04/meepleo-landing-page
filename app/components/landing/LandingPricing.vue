<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const FREE_FEATURES = ['rules', 'stats', 'meepy', 'games'] as const
const PLUS_FEATURES = ['everything', 'meepy', 'noAds', 'support'] as const

const rulesPath = computed(() => localePath('/rules'))
const freeFeatures = computed(() => FREE_FEATURES.map((key) => t(`pricing.free.features.${key}`)))
const plusFeatures = computed(() => PLUS_FEATURES.map((key) => t(`pricing.plus.features.${key}`)))
</script>

<template>
  <section id="pricing" class="scroll-mt-20">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-6.5 px-5 pt-14 pb-15 lg:gap-9 lg:px-10 lg:pt-22.5 lg:pb-24">
      <div class="flex flex-col gap-3.5 lg:items-center lg:text-center">
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('pricing.eyebrow') }}</span>
        <h2 class="font-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[46px]">
          {{ t('pricing.title') }}
        </h2>
        <p class="text-lp-ink-2 m-0 max-w-160 text-[17px] leading-[1.55] lg:text-lg">{{ t('pricing.lead') }}</p>
      </div>
      <p
        class="bg-lp-success-tint m-0 flex items-center gap-2.5 self-center rounded-full px-4.5 py-2.5 text-[15px] font-semibold lg:text-base"
      >
        <UiBaseIcon name="check" :size="20" :stroke-width="2.6" class="text-lp-success" />
        {{ t('pricing.betaOffer') }}
      </p>
      <div class="mx-auto grid w-full max-w-230 gap-4 lg:grid-cols-2 lg:gap-6">
        <LandingPricingCard
          :name="t('pricing.free.name')"
          :badge="t('pricing.free.badge')"
          :price="t('pricing.free.price')"
          :note="t('pricing.free.note')"
          :features="freeFeatures"
          :footnote="t('pricing.free.footnote')"
        >
          <NuxtLink
            :to="rulesPath"
            class="bg-lp-surface-2 text-lp-ink hover:bg-lp-line flex h-13 items-center justify-center gap-2.5 rounded-2xl text-[17px] font-semibold no-underline transition-colors"
          >
            <UiBaseIcon name="book" :size="20" />
            {{ t('pricing.free.cta') }}
          </NuxtLink>
        </LandingPricingCard>
        <LandingPricingCard
          :name="t('pricing.plus.name')"
          :badge="t('pricing.plus.badge')"
          :price="t('pricing.plus.price')"
          :period="t('pricing.plus.period')"
          :note="t('pricing.plus.note')"
          :features="plusFeatures"
          :footnote="t('pricing.plus.footnote')"
          highlighted
        >
          <a
            href="#join"
            class="bg-lp-primary flex h-14 items-center justify-center gap-2.5 rounded-2xl text-lg font-semibold text-white no-underline transition-opacity hover:opacity-90"
          >
            {{ t('pricing.plus.cta') }}
            <UiBaseIcon name="arrowRight" :size="20" :stroke-width="2.2" />
          </a>
        </LandingPricingCard>
      </div>
    </div>
  </section>
</template>
