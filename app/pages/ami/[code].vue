<script setup lang="ts">
// Friend link shared from the app (`https://meepleo.app/ami/{code}`, also claimed by the app
// through Universal Links / App Links). Without the app, it lands here: open the friend
// invitation page in the visitor's language.
defineI18nRoute(false)

const route = useRoute()
const { t, locales } = useI18n()
const localePath = useLocalePath()
const cookieLocale = useCookieLocale()
const browserLocale = useBrowserLocale()

const code = String(route.params.code)
// Browser language first, as for the game night links (`/s/{token}`).
const locale = pickLocale(
  [browserLocale, cookieLocale.value],
  locales.value.map((item) => item.code),
  'fr',
)

useSeoMeta({ title: () => t('friendInvite.seoTitle'), robots: 'noindex, nofollow' })

await navigateTo(localePath({ name: 'friend-code', params: { code } }, locale), { replace: true })
</script>

<template>
  <main class="flex min-h-screen items-center justify-center p-5">
    <p role="status" class="text-lp-ink-2 m-0 text-base">{{ t('friendInvite.opening') }}</p>
  </main>
</template>
