<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const cards = computed(() =>
  (['deleted', 'kept', 'google'] as const).map((key) => ({
    key,
    title: t(`accountDeletion.info.${key}.title`),
    text: t(`accountDeletion.info.${key}.text`),
  })),
)
const contactPath = computed(() => localePath({ path: '/contact', query: { topic: 'deletion' } }))
</script>

<template>
  <div class="flex flex-col gap-3 lg:gap-3.5">
    <div
      v-for="card in cards"
      :key="card.key"
      class="border-lp-line flex flex-col gap-1 rounded-[20px] border bg-white px-5 py-4.5"
    >
      <h2 class="text-lp-primary m-0 text-base font-semibold">{{ card.title }}</h2>
      <p class="text-lp-ink-2 m-0 text-[14.5px] leading-normal">{{ card.text }}</p>
      <NuxtLink
        v-if="card.key === 'google'"
        :to="contactPath"
        class="text-lp-primary mt-1 text-[14.5px] font-medium"
      >
        {{ t('accountDeletion.info.google.link') }}
      </NuxtLink>
    </div>
  </div>
</template>
