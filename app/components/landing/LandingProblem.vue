<script setup lang="ts">
const { t } = useI18n()

const SCENES = ['reread', 'dispute', 'count'] as const

const scenes = computed(() =>
  SCENES.map((key) => ({ key, title: t(`problem.${key}.title`), text: t(`problem.${key}.text`) })),
)
</script>

<template>
  <section id="problem" class="bg-lp-surface-2 scroll-mt-20">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 py-14 lg:gap-9 lg:px-10 lg:py-22.5">
      <div class="flex flex-col gap-3.5 lg:items-center lg:text-center">
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ t('problem.eyebrow') }}</span>
        <h2 class="font-display m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] lg:text-[46px]">
          {{ t('problem.title') }}
        </h2>
      </div>
      <div class="grid gap-4 lg:grid-cols-3 lg:gap-6">
        <article
          v-for="scene in scenes"
          :key="scene.key"
          class="shadow-lp-card flex flex-col gap-2.5 rounded-[20px] bg-white p-6 lg:p-7"
        >
          <h3 class="font-display m-0 text-[21px] leading-8 font-semibold tracking-[-0.3px] lg:text-2xl">
            {{ scene.title }}
          </h3>
          <p class="text-lp-ink-2 m-0 leading-[1.55]">{{ scene.text }}</p>
        </article>
      </div>
      <p class="m-0 max-w-190 text-[17px] leading-[1.6] lg:mx-auto lg:text-center lg:text-[19px]">
        {{ t('problem.conclusion') }}
      </p>
    </div>
  </section>
</template>
