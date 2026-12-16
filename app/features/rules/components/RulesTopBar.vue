<script setup lang="ts">
interface Props {
  gameName: string
  imageUrl?: string | null
  /** Where the reader is ("Turn · step 7 of 10"). */
  position: string
}

const { gameName, imageUrl = null, position } = defineProps<Props>()
</script>

<template>
  <div
    class="border-sand-line fixed inset-x-0 top-0 z-30 h-16 border-b bg-white/96 px-12 shadow-[0_4px_16px_rgba(27,36,51,0.06)] backdrop-blur-sm"
  >
    <div class="mx-auto flex h-16 max-w-[1240px] items-center gap-4">
      <span aria-hidden="true" class="bg-lp-tint size-9 shrink-0 overflow-hidden rounded-[10px]">
        <img v-if="imageUrl" :src="imageUrl" alt="" class="size-full object-cover" />
      </span>
      <span class="font-display text-lp-primary text-[19px] font-semibold">{{ gameName }}</span>
      <span class="text-lp-ink-2 min-w-0 flex-1 truncate text-[15px]">› {{ position }}</span>
      <div class="w-65 shrink-0">
        <slot name="players" />
      </div>
    </div>
  </div>
</template>
