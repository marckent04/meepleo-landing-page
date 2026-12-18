<script setup lang="ts">
interface Props {
  items: string[]
}

const { items } = defineProps<Props>()
</script>

<template>
  <ul class="m-0 flex list-none flex-col gap-3 p-0">
    <li v-for="item in items" :key="item" class="flex items-start gap-3 leading-[1.45]">
      <span class="bg-lp-success-tint text-lp-success flex size-6.5 shrink-0 items-center justify-center rounded-full">
        <UiBaseIcon name="check" :size="15" :stroke-width="3" />
      </span>
      <span>{{ item }}</span>
    </li>
  </ul>
</template>
