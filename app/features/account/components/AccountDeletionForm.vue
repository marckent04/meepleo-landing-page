<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAccountDeletionStore } from '../store'

const { t } = useI18n()
const localePath = useLocalePath()
const store = useAccountDeletionStore()
const { step, email: signedInEmail, submitting, error, sessionExpired } = storeToRefs(store)

const id = useId()
const email = ref('')
const password = ref('')

const INPUT_CLASS =
  'border-lp-line text-lp-ink h-13.5 w-full rounded-2xl border-[1.5px] bg-white px-4.5 text-base box-border'
const LABEL_CLASS = 'text-lp-primary text-[15px] font-semibold'

const errorMessage = computed(() => {
  if (sessionExpired.value) return t('accountDeletion.errors.sessionExpired')
  if (!error.value) return null
  if (error.value.status === null) return t('accountDeletion.errors.network')
  if (error.value.status === 401) return t('accountDeletion.errors.invalidCredentials')
  if (error.value.status === 429) return t('accountDeletion.errors.tooManyRequests')
  return error.value.message ?? t('accountDeletion.errors.generic')
})
const homePath = computed(() => localePath('/'))

async function onSignIn() {
  if (submitting.value) return
  const signedIn = await store.authenticate({ email: email.value, password: password.value })
  if (signedIn) password.value = ''
}

async function onConfirm() {
  if (submitting.value) return
  await store.confirmDeletion()
}

function onCancel() {
  store.cancel()
}

// Leaving the page drops the session kept in memory.
onBeforeUnmount(() => store.reset())
</script>

<template>
  <div
    v-if="step === 'deleted'"
    role="status"
    class="bg-lp-success-tint flex flex-col items-start gap-3 rounded-[28px] p-6 lg:p-8"
  >
    <UiBaseIcon name="check" :size="40" :stroke-width="2.6" class="text-lp-success" />
    <h2 class="font-display text-lp-success m-0 text-[26px] font-semibold">
      {{ t('accountDeletion.deleted.title') }}
    </h2>
    <p class="text-lp-ink m-0 text-base leading-normal">{{ t('accountDeletion.deleted.text') }}</p>
    <NuxtLink :to="homePath" class="text-lp-primary font-medium">{{
      t('legal.backToSite')
    }}</NuxtLink>
  </div>

  <div
    v-else-if="step === 'confirm'"
    class="border-lp-line flex flex-col gap-5.5 rounded-[28px] border bg-white px-4.5 py-5.5 lg:p-8"
  >
    <div class="flex flex-col gap-2">
      <h2 class="font-display text-lp-primary m-0 text-[24px] font-semibold">
        {{ t('accountDeletion.confirm.title') }}
      </h2>
      <p class="text-lp-ink-2 m-0 text-base">
        {{ t('accountDeletion.confirm.signedInAs') }}
        <strong class="text-lp-ink">{{ signedInEmail }}</strong>
      </p>
    </div>
    <div
      class="bg-danger-soft text-lp-ink flex gap-2.5 rounded-[20px] p-4.5 text-[14.5px] leading-[21px]"
    >
      <UiBaseIcon name="warning" :size="20" class="text-danger mt-px shrink-0" />
      <span>{{ t('accountDeletion.confirm.warning') }}</span>
    </div>
    <p
      v-if="errorMessage"
      role="alert"
      class="bg-danger-soft text-danger m-0 rounded-2xl px-4 py-3 text-[15px]"
    >
      {{ errorMessage }}
    </p>
    <div class="flex flex-col-reverse gap-3 lg:flex-row lg:justify-end">
      <button
        type="button"
        class="border-lp-line text-lp-primary h-14 rounded-full border-[1.5px] bg-white px-7.5 text-base font-medium"
        @click="onCancel"
      >
        {{ t('accountDeletion.confirm.cancel') }}
      </button>
      <button
        type="button"
        :disabled="submitting"
        class="bg-danger h-14 rounded-full px-7.5 text-base font-medium whitespace-nowrap text-white disabled:cursor-not-allowed disabled:opacity-60"
        @click="onConfirm"
      >
        {{
          submitting ? t('accountDeletion.confirm.submitting') : t('accountDeletion.confirm.submit')
        }}
      </button>
    </div>
  </div>

  <form
    v-else
    :aria-label="t('accountDeletion.signIn.formLabel')"
    class="border-lp-line flex flex-col gap-5.5 rounded-[28px] border bg-white px-4.5 py-5.5 lg:p-8"
    @submit.prevent="onSignIn"
  >
    <div class="flex flex-col gap-2">
      <h2 class="font-display text-lp-primary m-0 text-[24px] font-semibold">
        {{ t('accountDeletion.signIn.title') }}
      </h2>
      <p class="text-lp-ink-2 m-0 text-base leading-normal">
        {{ t('accountDeletion.signIn.text') }}
      </p>
    </div>
    <div class="flex flex-col gap-2">
      <label :for="`${id}-email`" :class="LABEL_CLASS">{{
        t('accountDeletion.signIn.emailLabel')
      }}</label>
      <input
        :id="`${id}-email`"
        v-model.trim="email"
        type="email"
        required
        autocomplete="email"
        :placeholder="t('accountDeletion.signIn.emailPlaceholder')"
        :class="INPUT_CLASS"
      />
    </div>
    <div class="flex flex-col gap-2">
      <label :for="`${id}-password`" :class="LABEL_CLASS">{{
        t('accountDeletion.signIn.passwordLabel')
      }}</label>
      <input
        :id="`${id}-password`"
        v-model="password"
        type="password"
        required
        autocomplete="current-password"
        :class="INPUT_CLASS"
      />
    </div>
    <p
      v-if="errorMessage"
      role="alert"
      class="bg-danger-soft text-danger m-0 rounded-2xl px-4 py-3 text-[15px]"
    >
      {{ errorMessage }}
    </p>
    <div class="flex flex-col items-stretch lg:items-end">
      <button
        type="submit"
        :disabled="submitting"
        class="bg-lp-primary h-14 rounded-full px-7.5 text-base font-medium whitespace-nowrap text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {{
          submitting ? t('accountDeletion.signIn.submitting') : t('accountDeletion.signIn.submit')
        }}
      </button>
    </div>
  </form>
</template>
