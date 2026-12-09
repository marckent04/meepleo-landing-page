<script setup lang="ts">
import { useInvitationStore } from '~/features/invitation/store'

// Invitation link shared from the app (`https://meepleo.app/s/{token}`, also claimed by the
// app through Universal Links / App Links). Without the app, it lands here: load the
// invitation, then open its page in the visitor's language.
defineI18nRoute(false)

const route = useRoute()
const { t, locales } = useI18n()
const localePath = useLocalePath()
const cookieLocale = useCookieLocale()
const browserLocale = useBrowserLocale()
const store = useInvitationStore()

const token = String(route.params.token)
// Browser language first: on this unprefixed route the i18n module may already have set
// the locale cookie to the default locale, so the cookie only decides for other languages.
const locale = pickLocale(
  [browserLocale, cookieLocale.value],
  locales.value.map((item) => item.code),
  'fr',
)

useSeoMeta({ title: () => t('invitation.seoTitle'), robots: 'noindex, nofollow' })

// Errors (unknown link, offline…) are shown by the invitation page.
await useAsyncData(`invitation:${token}:${locale}`, (_nuxtApp, { signal }) =>
  store.load(token, locale, signal),
)
await navigateTo(localePath({ name: 'invitation-token', params: { token } }, locale), {
  replace: true,
})
</script>

<template>
  <main class="flex min-h-screen items-center justify-center p-5">
    <p role="status" class="text-ink-muted m-0 text-base">{{ t('invitation.loading') }}</p>
  </main>
</template>
