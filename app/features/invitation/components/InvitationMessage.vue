<script setup lang="ts">
interface Props {
  title: string
  text: string
  /** `alert` for errors the guest can act on. */
  role?: 'status' | 'alert'
}

const { title, text, role = 'status' } = defineProps<Props>()
</script>

<template>
  <div :role="role" class="flex flex-col items-start gap-3">
    <h1 class="font-display text-navy m-0 text-[28px] leading-[1.15] font-semibold lg:text-[34px]">{{ title }}</h1>
    <p class="m-0 text-[17px] leading-normal text-[#4A5159]">{{ text }}</p>
    <slot />
  </div>
</template>
