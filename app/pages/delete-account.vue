<script setup lang="ts">
import AccountDeletionForm from '~/features/account/components/AccountDeletionForm.vue'
import AccountDeletionInfo from '~/features/account/components/AccountDeletionInfo.vue'

const { t } = useI18n()
const localePath = useLocalePath()

const homePath = computed(() => localePath('/'))

useLegibleFont()
useSeoMeta({
  title: () => t('accountDeletion.seoTitle'),
  description: () => t('accountDeletion.seoDescription'),
  ogTitle: () => t('accountDeletion.seoTitle'),
  ogDescription: () => t('accountDeletion.seoDescription'),
})
</script>

<template>
  <div class="bg-lp-bg text-lp-ink font-legible">
    <LegalHeader />
    <main class="px-5 pt-8 pb-12 lg:px-12 lg:pt-16 lg:pb-24">
      <div class="mx-auto flex max-w-[1100px] flex-col gap-6 lg:flex-row lg:items-start lg:gap-14">
        <div class="flex min-w-0 flex-1 flex-col gap-6 lg:gap-8">
          <div class="flex flex-col gap-3">
            <h1
              class="font-display text-lp-primary m-0 text-4xl leading-[1.08] font-semibold tracking-[-0.8px] lg:text-[52px] lg:tracking-[-1.4px]"
            >
              {{ t('accountDeletion.title') }}
            </h1>
            <p class="text-lp-ink-2 m-0 text-[16.5px] leading-normal lg:text-[19px]">
              {{ t('accountDeletion.lead') }}
            </p>
          </div>
          <AccountDeletionForm />
        </div>
        <AccountDeletionInfo class="lg:mt-37.5 lg:w-80 lg:shrink-0" />
      </div>
    </main>
    <LandingFooter :logo-to="homePath" />
  </div>
</template>
