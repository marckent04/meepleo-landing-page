<script setup lang="ts">
import { storeToRefs } from 'pinia'
import InvitationAppPromo from '~/features/invitation/components/InvitationAppPromo.vue'
import InvitationEvent from '~/features/invitation/components/InvitationEvent.vue'
import InvitationForm from '~/features/invitation/components/InvitationForm.vue'
import InvitationGuests from '~/features/invitation/components/InvitationGuests.vue'
import InvitationHeader from '~/features/invitation/components/InvitationHeader.vue'
import InvitationMessage from '~/features/invitation/components/InvitationMessage.vue'
import InvitationSent from '~/features/invitation/components/InvitationSent.vue'
import { useInvitationDate } from '~/features/invitation/composables/useInvitationDate'
import { useInvitationStore } from '~/features/invitation/store'

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const store = useInvitationStore()
const { invitation, loadError, savedAnswer } = storeToRefs(store)

const editing = ref(false)

const token = computed(() => String(route.params.token))
const { day } = useInvitationDate(() => invitation.value?.scheduledAt ?? new Date().toISOString())
const view = computed(() => {
  if (loadError.value) {
    return loadError.value.status === 404 || loadError.value.status === 400 ? 'notFound' : 'error'
  }
  if (!invitation.value) return 'loading'
  if (invitation.value.status === 'cancelled') return 'cancelled'
  return savedAnswer.value && !editing.value ? 'sent' : 'form'
})
const homePath = computed(() => localePath('/'))

useSeoMeta({
  title: () =>
    invitation.value
      ? t('invitation.seoTitleHost', { host: invitation.value.hostName })
      : t('invitation.seoTitle'),
  robots: 'noindex, nofollow',
})

const { refresh } = await useAsyncData(
  () => `invitation:${token.value}:${locale.value}`,
  (_nuxtApp, { signal }) => store.load(token.value, locale.value, signal),
)

function onSent() {
  editing.value = false
}

onMounted(() => {
  store.restoreAnswer()
})
</script>

<template>
  <div>
    <InvitationHeader />
    <main class="px-4 pt-6 pb-10 lg:px-12 lg:pt-14 lg:pb-20">
      <div class="mx-auto flex max-w-[1100px] flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
        <section
          class="border-lp-line flex min-w-0 flex-1 flex-col gap-5.5 rounded-[22px] border bg-white px-4.5 py-5.5 lg:gap-7 lg:rounded-3xl lg:px-10 lg:py-9"
        >
          <p v-if="view === 'loading'" role="status" class="text-lp-ink-2 m-0 text-base">
            {{ t('invitation.loading') }}
          </p>
          <InvitationMessage
            v-else-if="view === 'notFound'"
            :title="t('invitation.notFound.title')"
            :text="t('invitation.notFound.text')"
          >
            <NuxtLink :to="homePath" class="text-lp-primary font-semibold">{{ t('invitation.discover') }}</NuxtLink>
          </InvitationMessage>
          <InvitationMessage
            v-else-if="view === 'error'"
            role="alert"
            :title="t('invitation.loadError.title')"
            :text="t('invitation.loadError.text')"
          >
            <button
              type="button"
              class="bg-lp-primary h-12 rounded-2xl px-6 text-base font-semibold text-white"
              @click="refresh()"
            >
              {{ t('invitation.loadError.retry') }}
            </button>
          </InvitationMessage>
          <template v-else-if="invitation && view === 'cancelled'">
            <InvitationMessage
              :title="t('invitation.cancelled.title')"
              :text="t('invitation.cancelled.text', { host: invitation.hostName, day })"
            />
          </template>
          <InvitationSent
            v-else-if="invitation && savedAnswer && view === 'sent'"
            :invitation="invitation"
            :answer="savedAnswer"
            :token="token"
            @edit="editing = true"
          />
          <template v-else-if="invitation">
            <InvitationEvent :invitation="invitation" />
            <div class="bg-lp-line h-px" />
            <InvitationForm :invitation="invitation" @sent="onSent" />
          </template>
        </section>
        <aside class="flex flex-col gap-5 lg:w-[380px] lg:shrink-0">
          <InvitationGuests
            v-if="invitation && (view === 'form' || view === 'sent')"
            :guests="invitation.guests"
            :class="{ 'hidden lg:block': view === 'sent' }"
          />
          <InvitationAppPromo :token="token" />
        </aside>
      </div>
    </main>
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
