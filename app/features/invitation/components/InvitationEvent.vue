<script setup lang="ts">
import { useInvitationDate } from '../composables/useInvitationDate'
import { capitalize, initialOf } from '../format'
import type { Invitation } from '../types'

interface Props {
  invitation: Invitation
}

const { invitation } = defineProps<Props>()
const { t } = useI18n()
const { day, time } = useInvitationDate(() => invitation.scheduledAt)

const title = computed(() => t('invitation.title', { day: capitalize(day.value), time: time.value }))
const hostInitial = computed(() => initialOf(invitation.hostName))
</script>

<template>
  <div class="flex flex-col gap-3 lg:gap-3.5">
    <div class="flex items-center gap-2.5 lg:gap-3">
      <span
        aria-hidden="true"
        class="font-display text-lp-primary flex size-9 shrink-0 items-center justify-center rounded-full bg-[#8ECAE6] text-[15px] font-semibold lg:size-10 lg:text-base"
      >
        {{ hostInitial }}
      </span>
      <i18n-t keypath="invitation.invitedBy" tag="span" class="text-[16.5px] lg:text-lg">
        <template #host>
          <strong class="font-semibold">{{ invitation.hostName }}</strong>
        </template>
      </i18n-t>
    </div>
    <h1
      class="font-display text-lp-primary m-0 text-[30px] leading-[1.15] font-semibold tracking-[-0.5px] lg:text-[40px] lg:tracking-[-0.6px]"
    >
      {{ title }}
    </h1>
    <div class="flex flex-col gap-3 lg:flex-row lg:gap-8">
      <div class="flex items-center gap-3 lg:items-start">
        <span class="bg-sand-line text-lp-primary flex size-9.5 shrink-0 items-center justify-center rounded-xl lg:size-10">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
        </span>
        <span class="flex flex-col">
          <span class="text-base font-semibold lg:text-[16.5px]">{{ capitalize(day) }}</span>
          <span class="text-lp-ink-2 text-[14.5px] lg:text-[15px]">{{ t('invitation.startsAt', { time }) }}</span>
        </span>
      </div>
      <div v-if="invitation.location" class="flex items-center gap-3 lg:items-start">
        <span class="bg-sand-line text-lp-primary flex size-9.5 shrink-0 items-center justify-center rounded-xl lg:size-10">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
        </span>
        <span class="self-center text-base font-semibold lg:text-[16.5px]">{{ invitation.location }}</span>
      </div>
    </div>
  </div>
</template>
