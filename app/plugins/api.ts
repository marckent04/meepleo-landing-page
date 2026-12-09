/**
 * `$api`: fetch client of the Meepleo REST API (`NUXT_PUBLIC_API_BASE_URL`).
 * Sends the current locale as `Accept-Language` unless the call sets one.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()

  const api = $fetch.create({
    baseURL: config.public.apiBaseUrl,
    onRequest({ options }) {
      if (!options.headers.has('Accept-Language')) {
        options.headers.set('Accept-Language', nuxtApp.$i18n.locale.value)
      }
    },
  })

  return { provide: { api } }
})
