<script setup lang="ts">
import InvitationHeader from '~/features/invitation/components/InvitationHeader.vue'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { storesEnabled } = useStoresEnabled()

const code = computed(() => String(route.params.code))
const valid = computed(() => isFriendCode(code.value))
// The shared link the app claims, opened as is.
const sharedPath = computed(() => `/ami/${encodeURIComponent(code.value)}`)
const homePath = computed(() => localePath('/'))
// During the beta the app is not on the stores: sign up on the home page.
const betaPath = computed(() => ({ path: homePath.value, hash: '#beta' }))

useSeoMeta({
  title: () => t('friendInvite.seoTitle'),
  description: () => t('friendInvite.text'),
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div>
    <InvitationHeader />
    <main class="px-4 pt-6 pb-10 lg:px-12 lg:pt-14 lg:pb-20">
      <section
        class="border-lp-line mx-auto flex max-w-[560px] flex-col gap-5 rounded-[22px] border bg-white px-4.5 py-6 lg:rounded-3xl lg:px-10 lg:py-9"
      >
        <template v-if="valid">
          <h1 class="font-display text-lp-primary m-0 text-[28px] leading-tight font-semibold lg:text-4xl">
            {{ t('friendInvite.title') }}
          </h1>
          <p class="text-lp-ink m-0 text-[17px] leading-normal">{{ t('friendInvite.text') }}</p>
          <p class="text-lp-ink-2 m-0 text-[15px]">
            {{ t('friendInvite.codeLabel') }}
            <strong class="text-lp-ink">{{ code }}</strong>
          </p>
          <AppLinkOpen :path="sharedPath" />
          <div class="bg-lp-meepy flex flex-col gap-3 rounded-[22px] p-5">
            <p class="text-lp-ink-2 m-0 text-[15.5px] leading-normal">{{ t(storesEnabled ? 'friendInvite.noApp' : 'friendInvite.beta.text') }}</p>
            <AppLinkStores v-if="storesEnabled" />
            <NuxtLink
              v-else
              :to="betaPath"
              class="bg-lp-primary flex h-13 items-center justify-center rounded-[14px] text-base font-semibold text-white no-underline"
            >
              {{ t('friendInvite.beta.action') }}
            </NuxtLink>
          </div>
        </template>
        <template v-else>
          <h1 class="font-display text-lp-primary m-0 text-[28px] leading-tight font-semibold">
            {{ t('friendInvite.invalid.title') }}
          </h1>
          <p class="text-lp-ink-2 m-0 text-base leading-normal">{{ t('friendInvite.invalid.text') }}</p>
          <NuxtLink :to="homePath" class="text-lp-primary font-semibold">{{ t('invitation.discover') }}</NuxtLink>
        </template>
      </section>
    </main>
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
