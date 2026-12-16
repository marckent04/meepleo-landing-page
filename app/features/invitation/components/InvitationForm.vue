<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useInvitationStore } from '../store'
import { INVITATION_ANSWERS, type Invitation, type InvitationAnswer } from '../types'
import InvitationVote from './InvitationVote.vue'

interface Props {
  invitation: Invitation
}

const { invitation } = defineProps<Props>()
const emit = defineEmits<{ sent: [] }>()
const { t } = useI18n()
const store = useInvitationStore()
const { savedAnswer, submitting, submitError } = storeToRefs(store)

const id = useId()
// Editing an answer sent from this device: start from it.
const name = ref(savedAnswer.value?.name ?? '')
const response = ref<InvitationAnswer | null>(savedAnswer.value?.response ?? null)
const voteGameId = ref<string | null>(savedAnswer.value?.voteGameId ?? null)

const responses = computed(() =>
  INVITATION_ANSWERS.map((answer) => ({
    answer,
    label: t(`invitation.responses.${answer}`),
    pressed: response.value === answer,
  })),
)
const voteOpen = computed(
  () =>
    invitation.games.length > 0 &&
    (!invitation.voteClosesAt || new Date(invitation.voteClosesAt).getTime() > Date.now()),
)
const canSubmit = computed(() => name.value.trim() !== '' && response.value !== null && !submitting.value)
const submitLabel = computed(() => {
  if (submitting.value) return t('invitation.submitting')
  return savedAnswer.value ? t('invitation.update') : t('invitation.submit')
})
const errorMessage = computed(() =>
  submitError.value ? (submitError.value.message ?? t('invitation.submitError')) : null,
)

function selectResponse(answer: InvitationAnswer) {
  response.value = answer
  if (answer === 'no') voteGameId.value = null
}

async function onSubmit() {
  if (!canSubmit.value || !response.value) return
  const sent = await store.submit({
    name: name.value.trim(),
    response: response.value,
    voteGameId: voteGameId.value,
  })
  if (sent) emit('sent')
}
</script>

<template>
  <form class="flex flex-col gap-5.5 lg:gap-7" novalidate @submit.prevent="onSubmit">
    <div class="flex flex-col gap-2 lg:max-w-[360px]">
      <label :for="`${id}-name`" class="text-base font-semibold">{{ t('invitation.nameLabel') }}</label>
      <input
        :id="`${id}-name`"
        v-model="name"
        type="text"
        required
        maxlength="40"
        autocomplete="given-name"
        class="border-lp-line text-lp-ink box-border h-13 w-full rounded-[14px] border bg-white px-4 text-[17px]"
      />
    </div>

    <fieldset class="m-0 border-0 p-0">
      <legend class="mb-2.5 p-0 text-base font-semibold">{{ t('invitation.responseLegend') }}</legend>
      <div class="flex gap-2 lg:max-w-[520px] lg:gap-2.5">
        <button
          v-for="item in responses"
          :key="item.answer"
          type="button"
          :aria-pressed="item.pressed"
          class="h-12.5 flex-1 rounded-[14px] border text-[16.5px] font-semibold lg:h-13 lg:text-[17px]"
          :class="item.pressed ? 'bg-lp-primary border-lp-primary text-white' : 'text-lp-ink border-lp-line bg-white'"
          @click="selectResponse(item.answer)"
        >
          {{ item.label }}
        </button>
      </div>
    </fieldset>

    <InvitationVote
      v-if="voteOpen"
      v-model="voteGameId"
      :games="invitation.games"
      :host-name="invitation.hostName"
      :disabled="response === 'no'"
    />

    <p v-if="errorMessage" role="alert" class="bg-danger-soft text-danger m-0 rounded-2xl px-4 py-3 text-[15px]">
      {{ errorMessage }}
    </p>

    <div class="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-5">
      <button
        type="submit"
        :disabled="!canSubmit"
        class="bg-lp-primary flex h-14 items-center justify-center rounded-2xl text-lg font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 lg:h-14.5 lg:px-9"
      >
        {{ submitLabel }}
      </button>
      <span class="text-lp-ink-2 text-center text-[14.5px] lg:text-left lg:text-[15px]">{{ t('invitation.noAccount') }}</span>
    </div>
  </form>
</template>
