<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))
const deleteAccountPath = computed(() => localePath('/delete-account'))

useSeoMeta({
  title: () => t('privacy.seoTitle'),
  description: () => t('privacy.seoDescription'),
  ogTitle: () => t('privacy.seoTitle'),
  ogDescription: () => t('privacy.seoDescription'),
})
</script>

<template>
  <div>
    <LegalHeader />
    <LegalPage name="privacy" see-also="terms">
      <NuxtLink
        :to="deleteAccountPath"
        class="border-lp-line text-lp-primary hover:border-lp-primary flex items-center justify-between gap-3 rounded-[18px] border bg-white px-5 py-4.5 no-underline"
      >
        <span class="flex flex-col gap-0.5">
          <span class="text-lp-ink-2 text-[13px]">{{
            t('accountDeletion.privacyCard.label')
          }}</span>
          <span class="text-[17px] font-semibold">{{
            t('accountDeletion.privacyCard.title')
          }}</span>
        </span>
        <UiBaseIcon name="chevronRight" :size="20" />
      </NuxtLink>
    </LegalPage>
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
