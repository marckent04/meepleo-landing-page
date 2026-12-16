<script setup lang="ts">
interface Props {
  /** Path of the shared link the app claims (App Links / Universal Links), e.g. `/ami/{code}`. */
  path: string
}

const { path } = defineProps<Props>()
const { t } = useI18n()
const requestUrl = useRequestURL()
const { platform } = useMobilePlatform()

const href = computed(() => {
  const url = new URL(path, requestUrl.origin).toString()
  return platform.value === 'android' ? androidIntentUrl(url) : url
})
</script>

<template>
  <!-- Phones only: on a computer there is no app to open. -->
  <a
    v-if="platform"
    :href="href"
    class="bg-lp-primary flex h-14 items-center justify-center rounded-2xl px-6 text-[17px] font-semibold text-white no-underline"
  >
    {{ t('appLink.open') }}
  </a>
</template>
