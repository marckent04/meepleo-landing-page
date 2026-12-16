<script setup lang="ts">
import type { FeatureCopy } from '~/types/landing'

interface Props {
  id: string
  image: string
  alt: string
  /** Copy shown from `lg` up; omit to hide the section on desktop. */
  desktop?: FeatureCopy
  /** Shorter copy shown below `lg`; omit to hide the section on mobile. */
  mobile?: FeatureCopy
  /** Warm yellow background. */
  tinted?: boolean
  /** Phone on the left on desktop. */
  imageFirst?: boolean
}

const { id, image, alt, desktop = undefined, mobile = undefined, tinted = false, imageFirst = false } = defineProps<Props>()

const variants = computed(() => [
  ...(mobile ? [{ key: 'mobile', copy: mobile, visibility: 'flex lg:hidden' }] : []),
  ...(desktop ? [{ key: 'desktop', copy: desktop, visibility: 'hidden lg:flex' }] : []),
])
const sectionVisibility = computed(() => {
  if (!desktop) return 'lg:hidden'
  if (!mobile) return 'hidden lg:block'
  return ''
})
</script>

<template>
  <section :id="id" class="scroll-mt-20" :class="[sectionVisibility, { 'bg-lp-tint': tinted }]">
    <div
      class="mx-auto flex max-w-[1200px] flex-col gap-6.5 px-5 py-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-18 lg:px-10 lg:py-22.5"
    >
      <div
        v-for="variant in variants"
        :key="variant.key"
        class="flex-col gap-4 lg:gap-4.5"
        :class="[variant.visibility, { 'lg:order-2': imageFirst }]"
      >
        <span class="text-lp-accent text-sm font-bold tracking-[0.8px] uppercase">{{ variant.copy.eyebrow }}</span>
        <h2 class="font-display m-0 text-[32px] leading-[38px] font-bold tracking-[-0.6px] lg:text-[44px] lg:leading-[50px]">
          {{ variant.copy.title }}
        </h2>
        <p class="text-lp-ink-2 m-0 leading-[1.55] lg:text-[19px]">{{ variant.copy.text }}</p>
        <ul class="m-0 flex list-none flex-col gap-3 p-0">
          <li v-for="point in variant.copy.points" :key="point" class="flex items-start gap-3 leading-[1.45]">
            <span class="bg-lp-success-tint text-lp-success flex size-6.5 shrink-0 items-center justify-center rounded-full">
              <UiBaseIcon name="check" :size="15" :stroke-width="3" />
            </span>
            <span>{{ point }}</span>
          </li>
        </ul>
      </div>
      <div class="flex justify-center" :class="{ 'lg:order-1': imageFirst }">
        <UiBasePhoneFrame :src="image" :alt="alt" class="w-64 lg:w-74" />
      </div>
    </div>
  </section>
</template>
