<script setup lang="ts">
import { initialOf } from '../format'
import type { InvitationGuest } from '../types'

interface Props {
  guests: InvitationGuest[]
}

const { guests } = defineProps<Props>()
const { t } = useI18n()
const id = useId()

/** Avatar colours, by position (host first, as in the design). */
const AVATAR_TINTS = ['bg-[#8ECAE6]', 'bg-accent', 'bg-[#E5989B]', 'bg-sun', 'bg-[#A8DADC]']
const STATUS_CLASSES = {
  host: 'text-lp-primary',
  yes: 'text-lp-success',
  maybe: 'text-[#7A2E17]',
  no: 'text-lp-ink-2',
  pending: 'text-lp-ink-2',
} as const

const answered = computed(() => guests.filter((guest) => guest.isHost || guest.response !== 'pending'))
const pendingCount = computed(() => guests.length - answered.value.length)
const rows = computed(() =>
  answered.value.map((guest, index) => {
    const status = guest.isHost ? 'host' : guest.response
    return {
      key: `${index}-${guest.name}`,
      name: guest.name,
      initial: initialOf(guest.name),
      tint: AVATAR_TINTS[index % AVATAR_TINTS.length],
      status: t(`invitation.guestStatus.${status}`),
      statusClass: STATUS_CLASSES[status],
    }
  }),
)
</script>

<template>
  <section :aria-labelledby="id" class="border-lp-line rounded-[22px] border bg-white px-4.5 pt-4.5 pb-2 lg:rounded-3xl lg:p-5.5">
    <h2 :id="id" class="font-display text-lp-primary m-0 mb-1 text-[19px] font-semibold lg:mb-1.5 lg:text-xl">
      {{ t('invitation.guestsTitle') }}
    </h2>
    <ul class="m-0 list-none p-0">
      <li v-for="row in rows" :key="row.key" class="flex items-center gap-3 border-t border-lp-bg py-2.5">
        <span
          aria-hidden="true"
          class="font-display text-lp-primary flex size-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold lg:size-8.5 lg:text-sm"
          :class="row.tint"
        >
          {{ row.initial }}
        </span>
        <span class="flex-1 text-base">{{ row.name }}</span>
        <span class="text-sm font-semibold" :class="row.statusClass">{{ row.status }}</span>
      </li>
      <li v-if="pendingCount > 0" class="flex items-center gap-3 border-t border-lp-bg py-2.5">
        <span
          aria-hidden="true"
          class="font-display flex size-8 shrink-0 items-center justify-center rounded-full bg-sand-line text-[13px] font-semibold text-lp-ink-2 lg:size-8.5 lg:text-sm"
        >
          +{{ pendingCount }}
        </span>
        <span class="flex-1 text-base">{{ t('invitation.others', { count: pendingCount }, pendingCount) }}</span>
        <span class="text-lp-ink-2 text-sm font-semibold">{{ t('invitation.guestStatus.pending') }}</span>
      </li>
    </ul>
  </section>
</template>
