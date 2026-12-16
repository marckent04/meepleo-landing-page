<script setup lang="ts">
interface Props {
  /** `default` for the header, `small` for the footer. */
  size?: 'default' | 'small'
  /** Link target: the top of the landing page by default, the home page elsewhere. */
  to?: string
}

const { size = 'default', to = '#top' } = defineProps<Props>()
const { t } = useI18n()

const isSmall = computed(() => size === 'small')
</script>

<template>
  <NuxtLink :to="to" :aria-label="t('brand.home')" class="text-lp-ink flex items-center gap-2.5 no-underline">
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      class="block shrink-0 overflow-hidden rounded-[27%]"
      :class="isSmall ? 'size-7.5 lg:size-8' : 'size-8.5 lg:size-10'"
    >
      <rect width="100" height="100" class="fill-lp-primary" />
      <g transform="translate(8 14) scale(.84)" class="stroke-lp-ink" stroke-width="2.4">
        <path d="M12 100 C14 80 30 72 50 72 C70 72 86 80 88 100 Z" class="fill-sun" />
        <circle cx="50" cy="50" r="23" class="fill-sun" />
        <circle cx="42.5" cy="49" r="3" class="fill-lp-ink" stroke="none" />
        <circle cx="57.5" cy="49" r="3" class="fill-lp-ink" stroke="none" />
        <path d="M43 57 q7 5 14 0" stroke-width="2.8" fill="none" stroke-linecap="round" />
        <rect x="39" y="17" width="22" height="13" rx="3.5" class="fill-accent" transform="rotate(-8 50 23)" />
      </g>
    </svg>
    <span
      class="font-display font-bold"
      :class="isSmall ? 'text-[19px] lg:text-xl' : 'text-[21px] lg:text-2xl'"
    >
      {{ t('brand.name') }}
    </span>
  </NuxtLink>
</template>
