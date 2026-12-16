<script setup lang="ts">
import type { FeatureCopy } from '~/types/landing'

interface FeatureConfig {
  /** Section id and i18n namespace. */
  id: 'game' | 'meepy' | 'dictation' | 'tonight' | 'collection'
  image: string
  tinted: boolean
  imageFirst: boolean
  /** Point keys of the desktop copy (`<id>.points.*`); `null` hides the section on desktop. */
  desktopPoints: string[] | null
  /** Point keys of the mobile copy (`<id>.short.points.*`); `null` hides the section on mobile. */
  mobilePoints: string[] | null
}

const { t } = useI18n()

// Order and backgrounds follow the design: mobile shows game, meepy, dictation, tonight;
// desktop shows meepy, dictation, tonight, collection.
const FEATURES: FeatureConfig[] = [
  {
    id: 'game',
    image: '/screens/v2/game.webp',
    tinted: false,
    imageFirst: false,
    desktopPoints: null,
    mobilePoints: ['standings', 'rules', 'table'],
  },
  {
    id: 'meepy',
    image: '/screens/v2/meepy.webp',
    tinted: true,
    imageFirst: true,
    desktopPoints: ['context', 'sources', 'honest'],
    mobilePoints: ['context', 'honest'],
  },
  {
    id: 'dictation',
    image: '/screens/v2/dictation.webp',
    tinted: false,
    imageFirst: false,
    desktopPoints: ['voice', 'asks', 'keyboard'],
    mobilePoints: ['asks', 'keyboard'],
  },
  {
    id: 'tonight',
    image: '/screens/v2/tonight.webp',
    tinted: true,
    imageFirst: true,
    desktopPoints: ['players', 'mood', 'again'],
    mobilePoints: ['friends'],
  },
  {
    id: 'collection',
    image: '/screens/v2/games.webp',
    tinted: false,
    imageFirst: false,
    desktopPoints: ['games', 'players', 'nights'],
    mobilePoints: null,
  },
]

const features = computed(() => FEATURES.map((feature) => ({
  id: feature.id,
  image: feature.image,
  tinted: feature.tinted,
  imageFirst: feature.imageFirst,
  alt: t(`${feature.id}.alt`),
  desktop: feature.desktopPoints ? copy(feature.id, feature.desktopPoints) : undefined,
  mobile: feature.mobilePoints ? copy(`${feature.id}.short`, feature.mobilePoints) : undefined,
})))

function copy(prefix: string, points: string[]): FeatureCopy {
  return {
    eyebrow: t(`${prefix}.eyebrow`),
    title: t(`${prefix}.title`),
    text: t(`${prefix}.text`),
    points: points.map((key) => t(`${prefix}.points.${key}`)),
  }
}
</script>

<template>
  <LandingFeature
    v-for="feature in features"
    :id="feature.id"
    :key="feature.id"
    :image="feature.image"
    :alt="feature.alt"
    :desktop="feature.desktop"
    :mobile="feature.mobile"
    :tinted="feature.tinted"
    :image-first="feature.imageFirst"
  />
</template>
