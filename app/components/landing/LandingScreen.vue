<script setup lang="ts">
interface Props {
  src: string
  alt: string
  /** Part of the screenshot kept when the frame is shorter than the screen; `none` shows it whole. */
  crop?: 'none' | 'top' | 'bottom'
  eager?: boolean
}

const { src, alt, crop = 'none', eager = false } = defineProps<Props>()

const CROP_CLASSES = {
  none: 'rounded-[10.3cqw]',
  top: 'rounded-t-[10.3cqw]',
  bottom: 'rounded-b-[10.3cqw]',
} as const

const frameClass = computed(() => CROP_CLASSES[crop])
const imageClass = computed(() => (crop === 'none' ? 'h-auto' : 'h-full object-cover'))
const position = computed(() => (crop === 'bottom' ? 'object-bottom' : 'object-top'))
</script>

<template>
  <!-- Size is set by the parent through `class` (width, and height when cropped); radii scale with the width. -->
  <div class="@container shrink-0">
    <div class="shadow-lp-screen flex h-full overflow-hidden bg-white" :class="frameClass">
      <img
        :src="src"
        :alt="alt"
        width="390"
        height="844"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="block w-full"
        :class="[imageClass, position]"
      />
    </div>
  </div>
</template>
