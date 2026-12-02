<script setup lang="ts">
const { t } = useI18n()

const cards = computed(() => [
  { key: 'delay', title: t('contact.info.delay.title'), text: t('contact.info.delay.text') },
  { key: 'rules', title: t('contact.info.rules.title'), text: t('contact.info.rules.text') },
  { key: 'email', title: t('contact.info.email.title'), text: LEGAL_INFO.contactEmail },
])
</script>

<template>
  <div class="flex flex-col gap-3 lg:gap-3.5">
    <div
      v-for="card in cards"
      :key="card.key"
      class="border-line flex flex-col gap-1 rounded-[20px] border bg-white px-5 py-4.5"
    >
      <span class="text-navy text-base font-semibold">{{ card.title }}</span>
      <span class="text-ink-muted text-[14.5px] leading-normal">{{ card.text }}</span>
    </div>
  </div>
</template>
