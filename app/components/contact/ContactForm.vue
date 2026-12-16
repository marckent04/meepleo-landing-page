<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useContactStore } from '~/stores/contact'
import type { ContactTopic } from '~/utils/contact'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const contact = useContactStore()
const { sent, submitting, error } = storeToRefs(contact)

const id = useId()
const topic = ref<ContactTopic>('feedback')
const name = ref('')
const email = ref('')
const message = ref('')
const accountEmail = ref('')

const INPUT_CLASS =
  'border-lp-line text-lp-ink h-13.5 w-full rounded-2xl border-[1.5px] bg-white px-4.5 text-base box-border'

const isDeletion = computed(() => topic.value === 'deletion')
const topics = computed(() =>
  CONTACT_TOPICS.map((key) => ({
    key,
    title: t(`contact.topics.${key}.title`),
    hint: t(`contact.topics.${key}.hint`),
    selected: topic.value === key,
  })),
)
const submitLabel = computed(() => {
  if (submitting.value) return t('contact.submitting')
  return isDeletion.value ? t('contact.submitDeletion') : t('contact.submit')
})
const errorMessage = computed(() =>
  error.value ? (error.value.message ?? t('contact.error')) : null,
)
const submitClass = computed(() =>
  isDeletion.value ? 'bg-danger text-white' : 'bg-lp-primary text-white hover:bg-[#3A5E8C]',
)
const homePath = computed(() => localePath('/'))
const privacyPath = computed(() => localePath('/privacy'))
const deleteAccountPath = computed(() => localePath('/delete-account'))

async function onSubmit() {
  if (submitting.value) return
  const request = {
    topic: topic.value,
    name: name.value,
    email: email.value,
    message: message.value,
    accountEmail: isDeletion.value ? accountEmail.value : undefined,
  }
  // The browser checks required fields; this guards a message made of spaces only.
  if (!hasContactContent(request)) return
  await contact.send(request)
}

// `?topic=deletion` preselects a subject (e.g. the account deletion link from the app).
// Applied after hydration: the prerendered page has no query string.
onMounted(() => {
  if (isContactTopic(route.query.topic)) topic.value = route.query.topic
})
</script>

<template>
  <div
    v-if="sent"
    role="status"
    class="bg-lp-success-tint flex flex-col items-start gap-3 rounded-[28px] p-8"
  >
    <UiBaseIcon name="check" :size="40" :stroke-width="2.6" class="text-lp-success" />
    <span class="font-display text-lp-success text-[26px] font-semibold">{{
      t('contact.sentTitle')
    }}</span>
    <span class="text-lp-ink text-base leading-normal">{{ t('contact.sentText') }}</span>
    <NuxtLink :to="homePath" class="text-lp-primary font-medium">{{
      t('legal.backToSite')
    }}</NuxtLink>
  </div>

  <form
    v-else
    :aria-label="t('contact.formLabel')"
    class="border-lp-line flex flex-col gap-5.5 rounded-[28px] border bg-white px-4.5 py-5.5 lg:p-8"
    @submit.prevent="onSubmit"
  >
    <fieldset class="m-0 flex flex-col gap-3 border-0 p-0">
      <legend class="text-lp-primary mb-3 p-0 text-[15px] font-semibold">
        {{ t('contact.topicLegend') }}
      </legend>
      <div class="grid grid-cols-2 gap-2.5">
        <label v-for="item in topics" :key="item.key" class="relative block cursor-pointer">
          <input v-model="topic" type="radio" name="topic" :value="item.key" class="peer sr-only" />
          <span
            class="peer-focus-visible:outline-lp-accent box-border flex min-h-16 flex-col justify-center gap-0.5 rounded-[18px] px-4 py-3 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2"
            :class="
              item.selected
                ? 'border-lp-primary bg-sand-line border-2'
                : 'border-lp-line border-[1.5px] bg-white'
            "
          >
            <strong
              class="text-[15.5px] font-semibold"
              :class="item.selected ? 'text-lp-primary' : 'text-lp-ink'"
              >{{ item.title }}</strong
            >
            <small class="text-lp-ink-2 text-[13px]">{{ item.hint }}</small>
          </span>
        </label>
      </div>
    </fieldset>

    <div v-if="isDeletion" class="bg-danger-soft flex flex-col gap-3.5 rounded-[20px] p-4.5">
      <div class="text-lp-ink flex gap-2.5 text-[14.5px] leading-[21px]">
        <UiBaseIcon name="warning" :size="20" class="text-danger mt-px" />
        <span>
          {{ t('contact.deletionWarning') }} <strong>{{ t('contact.deletionTipLabel') }}</strong>
          {{ t('contact.deletionTip') }}
          <NuxtLink :to="deleteAccountPath" class="text-lp-primary font-semibold">{{
            t('contact.deletionOnline')
          }}</NuxtLink>
        </span>
      </div>
      <label :for="`${id}-account`" class="text-lp-primary text-[15px] font-semibold">{{
        t('contact.accountEmailLabel')
      }}</label>
      <input
        :id="`${id}-account`"
        v-model.trim="accountEmail"
        type="email"
        required
        autocomplete="email"
        :placeholder="t('contact.accountEmailPlaceholder')"
        :aria-describedby="`${id}-account-help`"
        :class="INPUT_CLASS"
        class="border-danger-line!"
      />
      <span :id="`${id}-account-help`" class="text-lp-ink-2 text-[13px]">{{
        t('contact.accountEmailHelp')
      }}</span>
    </div>

    <div class="flex flex-col gap-4 lg:flex-row">
      <div class="flex flex-1 flex-col gap-2">
        <label :for="`${id}-name`" class="text-lp-primary text-[15px] font-semibold">
          {{ t('contact.nameLabel') }}
          <span class="text-lp-ink-2 font-normal">{{ t('contact.optional') }}</span>
        </label>
        <input
          :id="`${id}-name`"
          v-model.trim="name"
          type="text"
          :maxlength="CONTACT_NAME_MAX_LENGTH"
          autocomplete="given-name"
          :class="INPUT_CLASS"
        />
      </div>
      <div class="flex flex-1 flex-col gap-2">
        <label :for="`${id}-email`" class="text-lp-primary text-[15px] font-semibold">{{
          t('contact.emailLabel')
        }}</label>
        <input
          :id="`${id}-email`"
          v-model.trim="email"
          type="email"
          required
          autocomplete="email"
          :placeholder="t('contact.emailPlaceholder')"
          :class="INPUT_CLASS"
        />
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <label :for="`${id}-message`" class="text-lp-primary text-[15px] font-semibold">
        {{ t('contact.messageLabel') }}
        <span v-if="isDeletion" class="text-lp-ink-2 font-normal">{{ t('contact.optional') }}</span>
      </label>
      <textarea
        :id="`${id}-message`"
        v-model.trim="message"
        rows="6"
        :required="!isDeletion"
        :maxlength="CONTACT_TEXT_MAX_LENGTH"
        :placeholder="t('contact.messagePlaceholder')"
        class="border-lp-line text-lp-ink box-border w-full resize-y rounded-2xl border-[1.5px] bg-white px-4.5 py-3.5 text-base leading-normal"
      />
    </div>

    <p
      v-if="errorMessage"
      role="alert"
      class="bg-danger-soft text-danger m-0 rounded-2xl px-4 py-3 text-[15px]"
    >
      {{ errorMessage }}
    </p>

    <div class="flex flex-col items-stretch gap-3.5 lg:flex-row lg:items-center lg:justify-between">
      <span class="text-lp-ink-2 text-[13px] leading-[1.45]">
        {{ t('contact.privacyNote') }}
        <NuxtLink :to="privacyPath" class="text-lp-primary">{{
          t('contact.privacyLink')
        }}</NuxtLink>
      </span>
      <button
        type="submit"
        :disabled="submitting"
        class="h-14 rounded-full px-7.5 text-base font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        :class="submitClass"
      >
        {{ submitLabel }}
      </button>
    </div>
  </form>
</template>
