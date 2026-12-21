<script setup lang="ts">
const { t } = useI18n()

// Screens alternate sides on desktop: right, left, right.
const MOMENTS = [
  { key: 'before', image: '/screens/beta/rules.webp', crop: 'top', imageFirst: false },
  { key: 'during', image: '/screens/beta/meepy-answer.webp', crop: 'top', imageFirst: true },
  { key: 'end', image: '/screens/beta/dictation.webp', crop: 'bottom', imageFirst: false },
] as const

const moments = computed(() =>
  MOMENTS.map((moment) => ({
    ...moment,
    eyebrow: t(`moments.${moment.key}.eyebrow`),
    title: t(`moments.${moment.key}.title`),
    text: t(`moments.${moment.key}.text`),
    alt: t(`moments.${moment.key}.alt`),
  })),
)
</script>

<template>
  <section id="how-it-works" class="scroll-mt-20">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-14 px-5 py-14 lg:gap-25 lg:px-10 lg:py-22.5">
      <article
        v-for="moment in moments"
        :key="moment.key"
        class="flex flex-col items-center gap-5.5 lg:flex-row lg:gap-20"
      >
        <div class="flex min-w-0 flex-1 flex-col gap-3.5" :class="{ 'lg:order-2': moment.imageFirst }">
          <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ moment.eyebrow }}</span>
          <h3 class="font-display m-0 text-[26px] leading-[1.12] font-bold tracking-[-0.6px] lg:text-[38px]">
            {{ moment.title }}
          </h3>
          <p class="text-lp-ink-2 m-0 text-[17px] leading-[1.6] lg:text-[19px]">{{ moment.text }}</p>
        </div>
        <LandingScreen
          :src="moment.image"
          :alt="moment.alt"
          :crop="moment.crop"
          class="h-95 w-65 lg:h-117.5 lg:w-85"
          :class="{ 'lg:order-1': moment.imageFirst }"
        />
      </article>
    </div>
  </section>
</template>
