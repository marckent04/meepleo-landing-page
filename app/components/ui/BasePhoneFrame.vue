<script setup lang="ts">
interface Props {
  src: string
  alt: string
  eager?: boolean
}

const { src, alt, eager = false } = defineProps<Props>()
</script>

<template>
  <!-- Width is set by the parent through `class`; radii scale with it (container units), the bezel stays 8px. -->
  <div class="@container shrink-0">
    <div class="bg-lp-bezel shadow-lp-phone rounded-[12cqw] p-2">
      <img
        :src="src"
        :alt="alt"
        width="390"
        height="844"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="block aspect-[390/844] h-auto w-full rounded-[10.2cqw]"
      />
    </div>
  </div>
</template>
