<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRulesStore } from '../store'
import { QUOTA_REACHED_CODE } from '../types'

interface Props {
  gameName: string
}

const { gameName } = defineProps<Props>()
const open = defineModel<boolean>('open', { required: true })
const { t } = useI18n()
const localePath = useLocalePath()
const store = useRulesStore()
const { messages, remainingToday, askingQuestion, askError } = storeToRefs(store)

const question = ref('')
const input = useTemplateRef<HTMLInputElement>('input')
const thread = useTemplateRef<HTMLElement>('thread')

const quotaReached = computed(() => remainingToday.value === 0)
const canSend = computed(() => question.value.trim() !== '' && !askingQuestion.value && !quotaReached.value)
const downloadPath = computed(() => `${localePath('/')}#download`)
const remainingLabel = computed(() =>
  remainingToday.value === null ? null : t('rules.meepy.remaining', { n: remainingToday.value }, remainingToday.value),
)
const errorText = computed(() => {
  if (!askError.value) return null
  if (askError.value.code === QUOTA_REACHED_CODE) return t('rules.meepy.quotaReached')
  return askError.value.message ?? t('rules.meepy.error')
})

watch(open, async (isOpen) => {
  if (!isOpen) return
  await store.loadQuestions()
  await nextTick()
  scrollToEnd()
  input.value?.focus()
})
watch([() => messages.value.length, askingQuestion], async () => {
  await nextTick()
  scrollToEnd()
})

function scrollToEnd() {
  thread.value?.scrollTo?.({ top: thread.value.scrollHeight })
}

function close() {
  open.value = false
}

async function send() {
  if (!canSend.value) return
  const text = question.value
  question.value = ''
  const answered = await store.ask(text)
  if (!answered && !quotaReached.value) question.value = text
  await nextTick()
  input.value?.focus()
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50" @keydown.esc="close">
    <button type="button" :aria-label="t('rules.meepy.backdrop')" class="absolute inset-0 bg-[rgba(27,36,51,0.4)]" @click="close" />
    <section
      role="dialog"
      aria-modal="true"
      :aria-label="t('rules.meepy.dialogLabel')"
      class="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-[26px] bg-white shadow-[0_-12px_40px_rgba(27,36,51,0.18)] lg:inset-y-0 lg:right-0 lg:left-auto lg:max-h-none lg:w-115 lg:rounded-none lg:shadow-[-12px_0_40px_rgba(27,36,51,0.18)]"
    >
      <span aria-hidden="true" class="bg-lp-line mx-auto mt-2 h-1.25 w-10 shrink-0 rounded-full lg:hidden" />
      <div class="border-lp-line flex shrink-0 items-center gap-3 border-b px-4 py-3.5">
        <span class="flex size-11 shrink-0 items-end justify-center overflow-hidden rounded-[14px] bg-lp-meepy" aria-hidden="true">
          <LandingMascot variant="avatar" class="size-10" tone="mist" />
        </span>
        <span class="flex min-w-0 flex-1 flex-col">
          <h2 class="font-display text-lp-primary m-0 text-[19px] font-semibold">{{ t('rules.meepy.name') }}</h2>
          <span class="text-lp-ink-2 truncate text-[13.5px]">{{ t('rules.meepy.subtitle', { game: gameName }) }}</span>
        </span>
        <button
          type="button"
          :aria-label="t('rules.meepy.close')"
          class="bg-lp-bg text-lp-primary flex size-11 items-center justify-center rounded-full"
          @click="close"
        >
          <UiBaseIcon name="close" :size="20" />
        </button>
      </div>

      <div ref="thread" aria-live="polite" class="bg-lp-bg flex min-h-48 flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-4.5">
        <p v-if="!messages.length && !askingQuestion" class="text-lp-ink-2 m-0 text-[15.5px] leading-normal">
          {{ t('rules.meepy.empty', { game: gameName }) }}
        </p>
        <template v-for="message in messages" :key="message.id">
          <p v-if="message.role === 'user'" class="meepy-question">{{ message.content }}</p>
          <div v-else class="flex max-w-[92%] items-start gap-2.5">
            <span class="flex size-9 shrink-0 items-end justify-center overflow-hidden rounded-xl bg-lp-meepy" aria-hidden="true">
              <LandingMascot variant="avatar" class="size-8" tone="mist" />
            </span>
            <p class="meepy-answer">{{ message.content }}</p>
          </div>
        </template>
        <template v-if="askingQuestion">
          <p class="meepy-question">{{ askingQuestion }}</p>
          <p role="status" class="text-lp-ink-2 m-0 pl-11.5 text-[15px] italic">{{ t('rules.meepy.thinking') }}</p>
        </template>
        <p v-if="errorText" role="alert" class="bg-danger-soft text-danger m-0 rounded-2xl px-3.5 py-2.5 text-[15px]">
          {{ errorText }}
        </p>
      </div>

      <form class="border-lp-line flex shrink-0 flex-col gap-2 border-t px-3.5 pt-3 pb-4" @submit.prevent="send">
        <label
          class="border-lp-line flex h-14 items-center gap-2 rounded-[18px] border bg-white pr-1.5 pl-4"
          :class="{ 'bg-lp-bg': quotaReached }"
        >
          <span class="sr-only">{{ t('rules.meepy.inputLabel') }}</span>
          <input
            ref="input"
            v-model="question"
            type="text"
            maxlength="1000"
            :disabled="quotaReached"
            :placeholder="t('rules.meepy.placeholder')"
            class="text-lp-ink min-w-0 flex-1 border-none bg-transparent text-[16.5px] outline-none"
          />
          <button
            type="submit"
            :disabled="!canSend"
            :aria-label="t('rules.meepy.send')"
            class="bg-lp-primary flex size-11 shrink-0 items-center justify-center rounded-[14px] text-white disabled:opacity-40"
          >
            <UiBaseIcon name="chevronRight" :size="20" :stroke-width="2.2" />
          </button>
        </label>
        <p class="text-lp-ink-2 m-0 text-center text-[13.5px]">
          <template v-if="remainingLabel">{{ remainingLabel }} · </template>
          <NuxtLink :to="downloadPath" class="font-semibold">{{ t('rules.meepy.unlimited') }}</NuxtLink>
        </p>
      </form>
    </section>
  </div>
</template>

<style scoped>
@reference '../../../assets/main.css';

.meepy-question {
  @apply bg-lp-primary m-0 max-w-[82%] self-end rounded-[18px_18px_4px_18px] px-3.75 py-2.75 text-[16.5px] leading-[1.45] whitespace-pre-line text-white;
}
.meepy-answer {
  @apply border-lp-line m-0 rounded-[4px_18px_18px_18px] border bg-white px-3.75 py-3 text-[16.5px] leading-normal whitespace-pre-line;
}
</style>
