<script setup lang="ts">
import { computed } from 'vue'

export type IconName =
  | 'check'
  | 'phone'
  | 'menu'
  | 'close'
  | 'warning'
  | 'book'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chevronDown'
  | 'players'
  | 'eyeOff'
  | 'smartphone'
  | 'play'
  | 'arrowRight'

interface Props {
  name: IconName
  size?: number
  strokeWidth?: number
}

const { name, size = 24, strokeWidth = 2 } = defineProps<Props>()

const PATHS: Record<IconName, string[]> = {
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  phone: ['M9 2h6a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z', 'M11 18h2'],
  menu: ['M4 7h16M4 12h16M4 17h16'],
  close: ['M6 6l12 12M18 6L6 18'],
  warning: ['M12 3l9 16H3z', 'M12 10v4'],
  book: ['M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 19v2H6'],
  chevronLeft: ['M15 6l-6 6 6 6'],
  chevronRight: ['M9 6l6 6-6 6'],
  chevronDown: ['M6 9l6 6 6-6'],
  players: [
    'M9 4.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4z',
    'M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5',
    'M17 6.4a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2z',
    'M16.5 14c2.4.2 4 1.8 4.5 5',
  ],
  eyeOff: [
    'M3 3l18 18M10.6 6.2A9.7 9.7 0 0 1 12 6c5 0 8.5 4.5 9 6-.3.9-1.2 2.4-2.6 3.7M6.4 7.9C4.5 9.2 3.3 11 3 12c.5 1.5 4 6 9 6 1.5 0 2.9-.4 4.1-1',
    'M9.9 9.9a3 3 0 0 0 4.2 4.2',
  ],
  smartphone: ['M9 2.5h6a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 19V5A2.5 2.5 0 0 1 9 2.5z', 'M10.5 18.5h3'],
  play: ['M5 3.5v17l15-8.5z'],
  arrowRight: ['M5 12h14M13 6l6 6-6 6'],
}

const paths = computed(() => PATHS[name])
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="shrink-0"
  >
    <path v-for="d in paths" :key="d" :d="d" />
  </svg>
</template>
