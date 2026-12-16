<script setup lang="ts">
import { estimateProgress } from '../progress'
import type { PendingSheet } from '../store'

interface Props {
  pending: PendingSheet
}

const { pending } = defineProps<Props>()
const { t } = useI18n()
const { now } = useNow()

const progress = computed(() => estimateProgress(pending.since, now.value, pending.estimatedDurationSeconds))
const remainingLabel = computed(() =>
  progress.value.minutesLeft > 0
    ? t('rules.preparing.remaining', { n: progress.value.minutesLeft }, progress.value.minutesLeft)
    : t('rules.preparing.almost'),
)
const valueText = computed(() =>
  t('rules.preparing.valueText', { percent: progress.value.percent, minutes: progress.value.minutesLeft }),
)
</script>

<template>
  <section
    role="status"
    :aria-label="t('rules.preparing.label')"
    class="border-lp-line flex flex-col gap-3.5 rounded-[22px] border bg-white px-5 py-5 lg:px-6.5 lg:py-6"
  >
    <div class="flex items-center gap-3.5">
      <span class="flex size-14 shrink-0 items-end justify-center overflow-hidden rounded-2xl bg-lp-meepy" aria-hidden="true">
        <LandingMascot variant="avatar" class="size-13" tone="mist" />
      </span>
      <span class="flex flex-1 flex-col gap-0.5">
        <span class="font-display text-lp-primary text-xl font-semibold lg:text-[22px]">{{ t('rules.preparing.title') }}</span>
        <span class="text-[15px] text-lp-ink-2 lg:text-[15.5px]">{{ t('rules.preparing.text') }}</span>
      </span>
    </div>
    <div
      role="progressbar"
      :aria-label="t('rules.preparing.label')"
      :aria-valuenow="progress.percent"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuetext="valueText"
      class="flex flex-col gap-1.5"
    >
      <div class="bg-sand-line relative h-2.5 overflow-hidden rounded-full">
        <div class="bg-lp-primary absolute inset-y-0 left-0 rounded-full transition-[width] duration-1000" :style="{ width: `${progress.percent}%` }" />
      </div>
      <div class="flex justify-between text-[15px] text-lp-ink-2">
        <span>{{ remainingLabel }}</span>
        <span class="text-lp-primary font-semibold">{{ t('rules.preparing.percent', { n: progress.percent }) }}</span>
      </div>
    </div>
    <p class="border-lp-bg m-0 border-t pt-3 text-[15px] leading-normal text-lp-ink-2">
      <strong class="text-lp-ink font-semibold">{{ t('rules.preparing.leaveTitle') }}</strong>
      {{ t('rules.preparing.leaveText') }}
    </p>
  </section>
</template>
