<script setup lang="ts">
type Showcase = 'dictation' | 'tonight' | 'friends'

interface Props {
  /** Which feature to show; also the section id and its i18n namespace. */
  feature: Showcase
}

interface ShowcaseConfig {
  image: string
  tone: 'white' | 'cream' | 'page'
  disc: string
  /** Phone tilt, as a Tailwind rotate class. */
  rotate: string
  pointCount: number
  /** Phone on the left on desktop. */
  imageFirst: boolean
}

const { feature } = defineProps<Props>()
const { t } = useI18n()

const SHOWCASES: Record<Showcase, ShowcaseConfig> = {
  dictation: { image: '/screens/dictation.jpg', tone: 'white', disc: 'bg-peach', rotate: 'rotate-4', pointCount: 3, imageFirst: false },
  tonight: { image: '/screens/tonight.jpg', tone: 'cream', disc: 'bg-white', rotate: '-rotate-4', pointCount: 4, imageFirst: true },
  friends: { image: '/screens/friends.jpg', tone: 'page', disc: 'bg-mist', rotate: 'rotate-4', pointCount: 4, imageFirst: false },
}

const config = computed(() => SHOWCASES[feature])
const points = computed(() =>
  Array.from({ length: config.value.pointCount }, (_, i) => t(`${feature}.point${i + 1}`)),
)
</script>

<template>
  <LandingSection :id="feature" :tone="config.tone" class="overflow-hidden">
    <div
      class="flex flex-col gap-8 lg:items-center lg:gap-18"
      :class="config.imageFirst ? 'lg:flex-row-reverse' : 'lg:flex-row'"
    >
      <div class="flex max-w-140 flex-col gap-3.5 lg:flex-[1_1_420px] lg:gap-4.5">
        <LandingSectionHeading :eyebrow="t(`${feature}.eyebrow`)" :title="t(`${feature}.title`)" />
        <p class="text-ink-muted m-0 text-[16.5px] leading-[1.55] lg:text-[19px]">{{ t(`${feature}.text`) }}</p>
        <LandingCheckList :items="points" size="lg" class="mt-1.5" />
      </div>
      <div class="relative flex min-h-105 items-center justify-center lg:min-h-140 lg:flex-[1_1_380px]">
        <div aria-hidden="true" class="absolute size-80 rounded-full lg:size-110" :class="config.disc" />
        <UiBasePhoneFrame
          :src="config.image"
          :alt="t(`${feature}.alt`)"
          class="relative w-60 lg:w-72.5"
          :class="config.rotate"
        />
      </div>
    </div>
  </LandingSection>
</template>
