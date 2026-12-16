<script setup lang="ts">
import { buildInvitationIcs } from '../calendar'
import { useInvitationDate } from '../composables/useInvitationDate'
import type { Invitation, SavedAnswer } from '../types'

interface Props {
  invitation: Invitation
  answer: SavedAnswer
  /** Invitation link token, for the calendar event. */
  token: string
}

const { invitation, answer, token } = defineProps<Props>()
const emit = defineEmits<{ edit: [] }>()
const { t } = useI18n()
const requestUrl = useRequestURL()
const { day, time } = useInvitationDate(() => invitation.scheduledAt)

const summary = computed(() =>
  t(`invitation.sent.${answer.response}`, { host: invitation.hostName, day: day.value, time: time.value }),
)
const votedGame = computed(
  () => invitation.games.find((game) => game.id === answer.voteGameId)?.name ?? t('invitation.sent.noVote'),
)
const calendarHref = computed(() => {
  const ics = buildInvitationIcs({
    uid: token,
    title: t('invitation.sent.calendarTitle', { host: invitation.hostName }),
    start: new Date(invitation.scheduledAt),
    location: invitation.location,
    url: `${requestUrl.origin}/s/${token}`,
  })
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
})
</script>

<template>
  <div role="status" class="flex flex-col gap-4.5 lg:gap-5.5">
    <span class="bg-lp-success flex size-14 items-center justify-center rounded-full text-white lg:size-16">
      <UiBaseIcon name="check" :size="30" :stroke-width="2.6" />
    </span>
    <div class="flex flex-col gap-1.5 lg:gap-2">
      <h1
        class="font-display text-lp-primary m-0 text-[30px] leading-[1.15] font-semibold tracking-[-0.4px] lg:text-[38px] lg:tracking-[-0.5px]"
      >
        {{ t('invitation.sent.title', { name: answer.name }) }}
      </h1>
      <p class="m-0 text-[17px] leading-normal text-lp-ink-2 lg:text-lg">{{ summary }}</p>
    </div>
    <dl
      class="bg-lp-bg m-0 flex flex-col gap-2.5 rounded-2xl p-4 text-base lg:grid lg:grid-cols-[180px_1fr] lg:gap-x-0 lg:gap-y-3 lg:rounded-[18px] lg:px-5.5 lg:py-5 lg:text-[16.5px]"
    >
      <div class="flex justify-between gap-3 lg:contents">
        <dt class="text-lp-ink-2">{{ t('invitation.sent.responseLabel') }}</dt>
        <dd class="m-0 font-semibold">{{ t(`invitation.sent.answers.${answer.response}`) }}</dd>
      </div>
      <div v-if="answer.response !== 'no' && invitation.games.length > 0" class="flex justify-between gap-3 lg:contents">
        <dt class="text-lp-ink-2">{{ t('invitation.sent.voteLabel') }}</dt>
        <dd class="m-0 font-semibold">{{ votedGame }}</dd>
      </div>
    </dl>
    <div class="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-4">
      <a
        v-if="answer.response !== 'no'"
        :href="calendarHref"
        download="meepleo-soiree.ics"
        class="bg-lp-primary flex h-13.5 items-center justify-center gap-2.5 rounded-2xl px-6 text-[17px] font-semibold text-white no-underline"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
        {{ t('invitation.sent.addToCalendar') }}
      </a>
      <button
        type="button"
        class="text-lp-primary hover:text-[#3A5E8C] h-11 text-base font-semibold no-underline"
        @click="emit('edit')"
      >
        {{ t('invitation.sent.edit') }}
      </button>
    </div>
    <p class="text-lp-ink-2 m-0 text-[14.5px] leading-normal lg:text-[15px]">{{ t('invitation.sent.keepLink') }}</p>
  </div>
</template>
