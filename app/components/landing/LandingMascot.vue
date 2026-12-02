<script setup lang="ts">
interface Props {
  /** `face`: full Meepy; `avatar`: small chat avatar, without the finer details. */
  variant?: 'face' | 'avatar'
  /** Background disc color. */
  tone?: 'white' | 'mist'
  /** Accessible label; omit to make the mascot decorative. */
  label?: string
}

const { variant = 'face', tone = 'white', label = '' } = defineProps<Props>()

const discClass = computed(() => (tone === 'white' ? 'fill-white' : 'fill-mascot'))
const isFace = computed(() => variant === 'face')
</script>

<template>
  <svg
    viewBox="0 0 100 100"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    class="block shrink-0"
  >
    <circle cx="50" cy="50" r="50" :class="discClass" />
    <path
      d="M25 83 C26 68 36 61 50 61 C64 61 74 68 75 83 Z"
      class="fill-sun stroke-navy"
      stroke-width="2.2"
      stroke-linejoin="round"
    />
    <circle cx="50" cy="43" r="16" class="fill-sun stroke-navy" stroke-width="2.2" />
    <circle cx="44.5" cy="42" r="1.8" class="fill-navy" />
    <circle cx="55.5" cy="42" r="1.8" class="fill-navy" />
    <path d="M44.5 48 q5.5 4.5 11 0" class="stroke-navy" stroke-width="2" fill="none" stroke-linecap="round" />
    <template v-if="isFace">
      <circle cx="40" cy="47" r="2.4" class="fill-accent" opacity="0.7" />
      <circle cx="60" cy="47" r="2.4" class="fill-accent" opacity="0.7" />
    </template>
    <rect
      x="42"
      y="21"
      width="16"
      height="9.5"
      rx="2.5"
      class="fill-accent stroke-navy"
      stroke-width="1.8"
      transform="rotate(-8 50 25.75)"
    />
    <circle v-if="isFace" cx="50" cy="25.75" r="1.6" class="fill-white" />
  </svg>
</template>
