<script setup lang="ts">
interface Props {
  name: string
  badge: string
  price: string
  /** Billing period, shown next to the price. */
  period?: string
  /** Line under the price. */
  note: string
  features: string[]
  /** Line under the call to action. */
  footnote: string
  highlighted?: boolean
}

const { name, badge, price, period = '', note, features, footnote, highlighted = false } = defineProps<Props>()
</script>

<template>
  <article
    class="shadow-lp-card flex flex-col gap-5.5 rounded-[20px] bg-white p-6 lg:p-8"
    :class="{ 'outline-lp-game outline-2 -outline-offset-2': highlighted }"
  >
    <div class="flex flex-col gap-1.5">
      <span
        class="text-lp-ink self-start rounded-full px-3 py-1.25 text-[13.5px] font-bold tracking-[0.03em] uppercase"
        :class="highlighted ? 'bg-lp-game' : 'bg-lp-surface-2'"
      >
        {{ badge }}
      </span>
      <h3 class="font-display m-0 mt-1.5 text-2xl leading-8 font-semibold tracking-[-0.3px]">{{ name }}</h3>
      <p class="m-0 flex items-baseline gap-2.5">
        <span class="font-display text-[44px] leading-none font-bold lg:text-[54px]">{{ price }}</span>
        <span v-if="period" class="text-lp-ink-2 text-[15px]">{{ period }}</span>
      </p>
      <p class="text-lp-ink-2 m-0 text-[15px] leading-[21px]">{{ note }}</p>
    </div>
    <ul class="m-0 flex list-none flex-col gap-3 p-0">
      <li v-for="feature in features" :key="feature" class="flex gap-2.5 text-base leading-[1.45] lg:text-[17px]">
        <UiBaseIcon name="check" :size="20" :stroke-width="2.6" class="text-lp-success mt-0.5" />
        <span>{{ feature }}</span>
      </li>
    </ul>
    <div class="mt-auto flex flex-col gap-2">
      <!-- Call to action -->
      <slot />
      <p class="text-lp-ink-2 m-0 text-center text-[15px] leading-[21px]">{{ footnote }}</p>
    </div>
  </article>
</template>
