<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useWaitlistStore } from '~/stores/waitlist'
import type { BetaPlatform } from '~/types/landing'

interface Props {
  /** `dark` for the navy bands. */
  tone?: 'light' | 'dark'
}

const { tone = 'light' } = defineProps<Props>()
const { t } = useI18n()
const waitlist = useWaitlistStore()
const { subscribed, submitting, error, platform: subscribedPlatform } = storeToRefs(waitlist)

const id = useId()
const email = ref('')
const platform = ref<BetaPlatform>('ios')

const isDark = computed(() => tone === 'dark')
const platforms = computed(() =>
  BETA_PLATFORMS.map((value) => ({ value, label: t(`beta.form.platforms.${value}`) })),
)
const submitLabel = computed(() => (submitting.value ? t('beta.form.submitting') : t('beta.form.submit')))
const errorMessage = computed(() => (error.value ? (error.value.message ?? t('beta.form.error')) : null))
const thanksText = computed(() => t(`beta.form.thanks.${subscribedPlatform.value ?? platform.value}`))
// The iOS beta is open to anyone with the link; Android testers must first be added to the closed test.
const canInstall = computed(() => subscribedPlatform.value === 'ios')

function pillClass(value: BetaPlatform) {
  const selected = platform.value === value
  if (isDark.value) {
    return selected ? 'text-lp-primary bg-white' : 'bg-transparent text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]'
  }
  return selected ? 'bg-lp-primary text-white' : 'text-lp-ink shadow-[inset_0_0_0_1px_var(--color-lp-line)] bg-white'
}

async function onSubmit() {
  if (submitting.value) return
  await waitlist.subscribe(email.value, platform.value)
}

// Pre-select Android on Android phones; the visitor can still change it.
onMounted(() => {
  if (/android/i.test(navigator.userAgent)) platform.value = 'android'
})
</script>

<template>
  <div v-if="subscribed" class="bg-lp-success-tint flex w-full flex-col gap-3.5 rounded-[20px] px-4.5 py-3.5 lg:max-w-140">
    <div role="status" class="flex items-center gap-3">
      <UiBaseIcon name="check" :size="22" :stroke-width="2.6" class="text-lp-success shrink-0" />
      <span class="flex flex-col gap-0.5">
        <span class="text-lp-success text-base font-semibold">{{ t('beta.form.thanks.title') }}</span>
        <span class="text-lp-ink text-sm">{{ thanksText }}</span>
      </span>
    </div>
    <a
      v-if="canInstall"
      :href="TESTFLIGHT_URL"
      class="font-display bg-lp-primary flex h-13 items-center justify-center rounded-2xl px-6.5 text-[17px] font-semibold text-white no-underline transition-opacity hover:opacity-90"
    >
      {{ t('beta.form.thanks.install') }}
    </a>
  </div>

  <form v-else :aria-label="t('beta.form.label')" class="flex w-full flex-col gap-3.5 lg:max-w-140" @submit.prevent="onSubmit">
    <fieldset class="m-0 flex gap-2 border-0 p-0">
      <legend class="sr-only">{{ t('beta.form.platformLabel') }}</legend>
      <label
        v-for="option in platforms"
        :key="option.value"
        class="flex h-10 cursor-pointer items-center rounded-full px-4.5 text-[15.5px] font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
        :class="pillClass(option.value)"
      >
        <input v-model="platform" type="radio" :name="`${id}-platform`" :value="option.value" class="sr-only" />
        {{ option.label }}
      </label>
    </fieldset>

    <div class="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap">
      <label :for="`${id}-email`" class="sr-only">{{ t('beta.form.emailLabel') }}</label>
      <input
        :id="`${id}-email`"
        v-model.trim="email"
        type="email"
        required
        maxlength="254"
        autocomplete="email"
        :placeholder="t('beta.form.placeholder')"
        :aria-describedby="`${id}-help`"
        class="h-15 w-full min-w-0 rounded-2xl border-0 px-4.5 text-[17px] lg:w-auto lg:min-w-62.5 lg:flex-1"
        :class="
          isDark
            ? 'bg-white/14 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] placeholder:text-white/72'
            : 'text-lp-ink placeholder:text-lp-ink-2 shadow-[inset_0_0_0_1px_var(--color-lp-line)] bg-white'
        "
      />
      <button
        type="submit"
        :disabled="submitting"
        class="font-display h-15 rounded-2xl px-6.5 text-[19px] font-semibold whitespace-nowrap transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        :class="isDark ? 'text-lp-primary bg-white' : 'bg-lp-primary text-white'"
      >
        {{ submitLabel }}
      </button>
    </div>

    <p v-if="errorMessage" role="alert" class="bg-danger-soft text-danger m-0 rounded-2xl px-4 py-3 text-sm">
      {{ errorMessage }}
    </p>
    <i18n-t
      :id="`${id}-help`"
      keypath="beta.form.help"
      tag="p"
      class="m-0 text-[15px] leading-normal"
      :class="isDark ? 'opacity-82' : 'text-lp-ink-2'"
    >
      <template #android>
        <b>{{ t('beta.form.helpAndroid') }}</b>
      </template>
    </i18n-t>
  </form>
</template>
