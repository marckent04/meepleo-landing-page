<script setup lang="ts">
const { t } = useI18n()
const { storesEnabled } = useStoresEnabled()

const perks = computed(() => [t('hero.perks.free'), t('hero.perks.noAds'), t('hero.perks.noAccount')])
</script>

<template>
  <section
    id="download"
    class="mx-auto grid max-w-[1200px] scroll-mt-20 gap-4.5 px-5 pt-8 pb-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:px-10 lg:pt-16 lg:pb-20"
  >
    <div class="flex flex-col gap-4.5 lg:gap-5.5">
      <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">
        <span class="lg:hidden">{{ t('hero.eyebrowShort') }}</span>
        <span class="hidden lg:inline">{{ t('hero.eyebrow') }}</span>
      </span>
      <h1
        class="font-display m-0 text-[44px] leading-12 font-bold tracking-[-1px] lg:text-[68px] lg:leading-[72px] lg:tracking-[-1.4px]"
      >
        {{ t('hero.titleLine1') }}<br />{{ t('hero.titleLine2') }}
      </h1>
      <p class="text-lp-ink-2 m-0 max-w-[540px] text-lg leading-[1.55] lg:text-[21px]">
        <span class="lg:hidden">{{ t('hero.leadShort') }}</span>
        <span class="hidden lg:inline">{{ t('hero.lead') }}</span>
      </p>

      <template v-if="storesEnabled">
        <LandingStoreButtons />
        <div class="mt-1 hidden items-center gap-4.5 lg:flex">
          <LandingQrCode :size="96" />
          <span class="flex flex-col gap-1">
            <strong class="text-[17px]">{{ t('stores.qr.title') }}</strong>
            <span class="text-lp-ink-2 max-w-65 text-base leading-[21px]">{{ t('stores.qr.text') }}</span>
          </span>
        </div>
      </template>
      <LandingNotifyForm v-else />

      <span class="text-lp-ink-2 text-center text-[15px] leading-[21px] lg:hidden">{{ t('hero.perksShort') }}</span>
      <span class="text-lp-ink-2 hidden gap-4 text-base leading-[21px] lg:flex">
        <span v-for="perk in perks" :key="perk">✓ {{ perk }}</span>
      </span>
    </div>

    <div class="relative mt-2.5 h-[470px] lg:mt-0 lg:h-160">
      <div class="absolute top-10 left-0 lg:top-17.5 lg:left-7.5">
        <UiBasePhoneFrame src="/screens/v2/rules.webp" :alt="t('hero.rulesAlt')" eager class="w-49 -rotate-6 lg:w-66.5" />
      </div>
      <div class="absolute top-0 right-0 lg:right-5">
        <UiBasePhoneFrame src="/screens/v2/game.webp" :alt="t('hero.gameAlt')" eager class="w-53 rotate-4 lg:w-71.5" />
      </div>
      <span
        aria-hidden="true"
        class="shadow-lp-card absolute bottom-2.5 left-57.5 hidden items-center gap-2.5 rounded-full bg-white py-2.5 pr-4 pl-2.5 text-base font-semibold lg:flex"
      >
        <LandingMeepyAvatar />
        {{ t('hero.bubble') }}
      </span>
    </div>
  </section>
</template>
