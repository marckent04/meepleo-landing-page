<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useWaitlistStore } from '~/stores/waitlist'

interface Props {
  /** `dark` for the navy download band. */
  tone?: 'light' | 'dark'
}

const { tone = 'light' } = defineProps<Props>()
const { t } = useI18n()
const waitlist = useWaitlistStore()
const { subscribed, submitting, error } = storeToRefs(waitlist)

const id = useId()
const email = ref('')

const isDark = computed(() => tone === 'dark')
const submitClass = computed(() =>
  isDark.value ? 'text-lp-primary bg-white hover:bg-white/90' : 'bg-lp-primary text-white hover:opacity-90',
)
const submitLabel = computed(() => (submitting.value ? t('notify.submitting') : t('notify.submit')))
const errorMessage = computed(() =>
  error.value ? (error.value.message ?? t('notify.error')) : null,
)

async function onSubmit() {
  if (submitting.value) return
  await waitlist.subscribe(email.value)
}
</script>

<template>
  <div
    v-if="subscribed"
    role="status"
    class="bg-lp-success-tint flex w-full max-w-135 items-center gap-3 rounded-[20px] px-4.5 py-3.5"
  >
    <UiBaseIcon name="check" :size="22" :stroke-width="2.6" class="text-lp-success" />
    <span class="flex flex-col gap-0.5">
      <span class="text-lp-success text-base font-semibold">{{ t('notify.thanksTitle') }}</span>
      <span class="text-lp-ink text-sm">{{ t('notify.thanksText') }}</span>
    </span>
  </div>

  <form
    v-else
    :aria-label="t('notify.formLabel')"
    class="flex w-full max-w-135 flex-col gap-2.5"
    @submit.prevent="onSubmit"
  >
    <label :for="`${id}-email`" class="text-[15px] font-semibold" :class="isDark ? 'text-white' : 'text-lp-ink'">
      {{ t('notify.label') }}
    </label>
    <div class="flex flex-col gap-2 lg:flex-row lg:flex-wrap">
      <input
        :id="`${id}-email`"
        v-model.trim="email"
        type="email"
        required
        maxlength="254"
        autocomplete="email"
        :placeholder="t('notify.placeholder')"
        :aria-describedby="`${id}-help`"
        class="border-lp-line text-lp-ink h-14 w-full min-w-0 rounded-2xl border-[1.5px] bg-white px-5 text-base lg:w-auto lg:flex-[1_1_260px]"
      />
      <button
        type="submit"
        :disabled="submitting"
        class="h-14 rounded-2xl px-6 text-[17px] font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        :class="submitClass"
      >
        {{ submitLabel }}
      </button>
    </div>
    <p v-if="errorMessage" role="alert" class="bg-danger-soft text-danger m-0 rounded-2xl px-4 py-3 text-sm">
      {{ errorMessage }}
    </p>
    <span :id="`${id}-help`" class="text-[13px] leading-[1.45]" :class="isDark ? 'text-white/85' : 'text-lp-ink-2'">
      {{ t('notify.help') }}
    </span>
  </form>
</template>
