<script setup lang="ts">
const { t } = useI18n()

const MOMENTS = [
  { key: 'before', image: '/screens/v2/rules.webp' },
  { key: 'during', image: '/screens/v2/game.webp' },
  { key: 'after', image: '/screens/v2/table.webp' },
] as const

const moments = computed(() =>
  MOMENTS.map(({ key, image }) => ({
    key,
    image,
    eyebrow: t(`howItWorks.${key}.eyebrow`),
    title: t(`howItWorks.${key}.title`),
    text: t(`howItWorks.${key}.text`),
    alt: t(`howItWorks.${key}.alt`),
  })),
)
</script>

<template>
  <!-- Desktop only: the mobile design replaces it with the "During the game" feature section. -->
  <section
    id="how-it-works"
    class="mx-auto hidden max-w-[1200px] scroll-mt-20 flex-col gap-9 px-10 pt-10 pb-22.5 lg:flex"
  >
    <div class="flex flex-col items-center gap-3 text-center">
      <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('howItWorks.eyebrow') }}</span>
      <h2 class="font-display m-0 text-[46px] leading-[52px] font-bold tracking-[-0.6px]">
        {{ t('howItWorks.title') }}
      </h2>
    </div>
    <div class="grid grid-cols-3 gap-6">
      <article
        v-for="moment in moments"
        :key="moment.key"
        class="shadow-lp-card flex flex-col gap-3.5 overflow-hidden rounded-[20px] bg-white px-6.5 pt-6.5"
      >
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ moment.eyebrow }}</span>
        <h3 class="font-display m-0 text-[26px] leading-8 font-semibold tracking-[-0.3px]">{{ moment.title }}</h3>
        <p class="text-lp-ink-2 m-0 leading-[1.55]">{{ moment.text }}</p>
        <div class="mt-auto flex h-75 justify-center overflow-hidden">
          <UiBasePhoneFrame :src="moment.image" :alt="moment.alt" class="w-61.5" />
        </div>
      </article>
    </div>
  </section>
</template>
