<script setup lang="ts">
interface Props {
  /** Rendered size of the code, in px. */
  size?: number
}

const { size = 96 } = defineProps<Props>()
const { t } = useI18n()

const cells = computed(() =>
  DOWNLOAD_QR.flatMap((row, y) => [...row].flatMap((cell, x) => (cell === '1' ? [{ x: x * 10, y: y * 10 }] : []))),
)
</script>

<template>
  <span class="shadow-[inset_0_0_0_1px_var(--color-lp-line)] flex shrink-0 rounded-2xl bg-white p-2.5">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 210 210"
      role="img"
      :aria-label="t('stores.qr.alt')"
      class="fill-lp-ink block"
    >
      <rect v-for="cell in cells" :key="`${cell.x}-${cell.y}`" :x="cell.x" :y="cell.y" width="10" height="10" />
    </svg>
  </span>
</template>
