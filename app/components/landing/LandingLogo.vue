<script setup lang="ts">
interface Props {
  /** `default` for the header, `small` for the footer. */
  size?: 'default' | 'small'
  /** Link target: the top of the landing page by default, the home page elsewhere. */
  to?: string
}

const { size = 'default', to = '#top' } = defineProps<Props>()
const { t } = useI18n()

// Unique per instance: the logo is rendered in both the header and the footer.
const clipId = useId()

const isSmall = computed(() => size === 'small')
</script>

<template>
  <NuxtLink :to="to" :aria-label="t('brand.home')" class="text-navy flex items-center gap-2.5 no-underline">
    <svg viewBox="0 0 100 100" aria-hidden="true" class="block shrink-0" :class="isSmall ? 'size-7.5' : 'size-8 lg:size-9'">
      <defs>
        <clipPath :id="clipId">
          <rect width="100" height="100" rx="22.37" />
        </clipPath>
      </defs>
      <g :clip-path="`url(#${clipId})`">
        <rect width="100" height="100" class="fill-navy" />
        <path d="M12 100 C14 80 30 72 50 72 C70 72 86 80 88 100 Z" class="fill-sun" />
        <circle cx="50" cy="50" r="23" class="fill-sun" />
        <circle cx="42.5" cy="49" r="2.6" class="fill-navy" />
        <circle cx="57.5" cy="49" r="2.6" class="fill-navy" />
        <path d="M42 57 q8 7 16 0" class="stroke-navy" stroke-width="2.6" fill="none" stroke-linecap="round" />
        <circle cx="36" cy="56" r="3.4" class="fill-accent" opacity="0.75" />
        <circle cx="64" cy="56" r="3.4" class="fill-accent" opacity="0.75" />
        <rect x="39" y="17" width="22" height="13" rx="3.5" class="fill-accent" transform="rotate(-8 50 23)" />
        <circle cx="50" cy="23.5" r="2" class="fill-white" />
      </g>
    </svg>
    <span
      class="font-display font-semibold"
      :class="isSmall ? 'text-[21px] tracking-[-0.6px]' : 'text-[22px] tracking-[-0.6px] lg:text-[25px] lg:tracking-[-0.7px]'"
    >
      {{ t('brand.name') }}
    </span>
  </NuxtLink>
</template>
