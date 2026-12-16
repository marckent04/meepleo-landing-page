<script setup lang="ts">
interface Props {
  /** False while the sheet is being written: Meepy needs it to answer. */
  available?: boolean
}

const { available = true } = defineProps<Props>()
const emit = defineEmits<{ open: [] }>()
const { t } = useI18n()
</script>

<template>
  <section class="flex flex-col gap-3 rounded-[22px] bg-white p-4.5 shadow-[0_1px_2px_rgba(27,36,51,0.05),0_6px_20px_rgba(27,36,51,0.06)]">
    <div class="flex items-center gap-3">
      <span class="flex size-12 shrink-0 items-end justify-center overflow-hidden rounded-2xl bg-lp-meepy" aria-hidden="true">
        <LandingMascot variant="avatar" class="size-11" tone="mist" />
      </span>
      <h2 class="font-display text-lp-primary m-0 text-[19px] leading-[1.25] font-semibold">{{ t('rules.ask.title') }}</h2>
    </div>
    <template v-if="available">
      <p class="m-0 text-[15px] leading-normal text-lp-ink-2">{{ t('rules.ask.text') }}</p>
      <button
        type="button"
        class="border-lp-line text-lp-ink-2 hover:border-lp-primary flex h-13 items-center gap-2 rounded-2xl border bg-white pr-1.5 pl-3.5 text-left text-[15.5px]"
        @click="emit('open')"
      >
        <span class="flex-1">{{ t('rules.ask.open') }}</span>
        <span class="bg-lp-primary flex size-10 items-center justify-center rounded-xl text-white">
          <UiBaseIcon name="chevronRight" :size="20" :stroke-width="2.2" />
        </span>
      </button>
    </template>
    <div
      v-else
      aria-disabled="true"
      class="border-lp-line bg-lp-bg flex h-13 items-center gap-2 rounded-2xl border pr-1.5 pl-3.5 text-[15.5px] text-lp-ink-2"
    >
      <span class="flex-1">{{ t('rules.ask.unavailable') }}</span>
      <span class="bg-lp-line flex size-10 items-center justify-center rounded-xl">
        <UiBaseIcon name="chevronRight" :size="20" :stroke-width="2.2" />
      </span>
    </div>
  </section>
</template>
