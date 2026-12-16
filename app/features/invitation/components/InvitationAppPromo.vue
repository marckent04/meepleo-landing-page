<script setup lang="ts">
interface Props {
  /** Invitation token: on a phone, offers to open the invitation in the app. */
  token?: string
}

const { token = '' } = defineProps<Props>()
const { t } = useI18n()

// `/s/{token}` is the invitation path the app claims (App Links / Universal Links).
const openPath = computed(() => (token ? `/s/${encodeURIComponent(token)}` : null))
</script>

<template>
  <div class="bg-lp-meepy flex flex-col gap-3 rounded-[22px] p-5 lg:rounded-3xl lg:p-5.5">
    <h2 class="font-display text-lp-primary m-0 text-[19px] font-semibold lg:text-xl">{{ t('invitation.promo.title') }}</h2>
    <p class="m-0 text-[15.5px] leading-normal text-lp-ink-2">{{ t('invitation.promo.text') }}</p>
    <AppLinkOpen v-if="openPath" :path="openPath" />
    <AppLinkStores />
  </div>
</template>
