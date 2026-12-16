<script setup lang="ts">
const { t } = useI18n()

const cards = computed(() => [
  { key: 'delay', title: t('contact.info.delay.title'), text: t('contact.info.delay.text') },
  { key: 'rules', title: t('contact.info.rules.title'), text: t('contact.info.rules.text') },
])
const email = LEGAL_INFO.contactEmail
</script>

<template>
  <div class="flex flex-col gap-3 lg:gap-3.5">
    <div
      v-for="card in cards"
      :key="card.key"
      class="border-lp-line flex flex-col gap-1 rounded-[20px] border bg-white px-5 py-4.5"
    >
      <span class="text-lp-primary text-base font-semibold">{{ card.title }}</span>
      <span class="text-lp-ink-2 text-[14.5px] leading-normal">{{ card.text }}</span>
    </div>
    <div class="border-lp-line flex flex-col gap-1 rounded-[20px] border bg-white px-5 py-4.5">
      <span class="text-lp-primary text-base font-semibold">{{
        t('contact.info.email.title')
      }}</span>
      <a :href="`mailto:${email}`" class="text-lp-primary text-[14.5px] leading-normal">{{
        email
      }}</a>
    </div>
  </div>
</template>
