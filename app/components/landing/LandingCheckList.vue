<script setup lang="ts">
interface Props {
  items: string[]
  /** `lg` for the larger lists of the showcase sections. */
  size?: 'md' | 'lg'
}

const { items, size = 'md' } = defineProps<Props>()

const isLarge = computed(() => size === 'lg')
</script>

<template>
  <ul class="m-0 flex list-none flex-col gap-3 p-0">
    <li
      v-for="item in items"
      :key="item"
      class="text-ink flex items-start leading-[1.45]"
      :class="isLarge ? 'gap-2.5 text-base lg:text-[17px]' : 'gap-2.5 text-[15.5px]'"
    >
      <UiBaseIcon
        name="check"
        :size="isLarge ? 20 : 18"
        :stroke-width="isLarge ? 2.6 : 2.4"
        class="text-teal"
        :class="isLarge ? 'mt-0.5' : 'mt-px'"
      />
      {{ item }}
    </li>
  </ul>
</template>
