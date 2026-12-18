<script setup lang="ts">
const { t } = useI18n()

const NAV_KEYS: Record<(typeof LANDING_NAV)[number], string> = {
  problem: 'nav.problem',
  'how-it-works': 'nav.howItWorks',
  table: 'nav.table',
  ai: 'nav.ai',
  beta: 'nav.beta',
  faq: 'nav.faq',
}

const links = computed(() => LANDING_NAV.map((id) => ({ id, to: `#${id}`, label: t(NAV_KEYS[id]) })))
</script>

<template>
  <header
    id="top"
    class="border-lp-line sticky top-0 z-10 border-b bg-[rgba(246,243,238,0.94)] lg:bg-[rgba(246,243,238,0.92)] lg:backdrop-blur-[10px]"
  >
    <div class="mx-auto flex h-16 max-w-[1200px] items-center gap-2.5 px-5 lg:h-19 lg:gap-7 lg:px-10">
      <div class="flex items-center gap-2.5 lg:gap-3">
        <LandingLogo />
        <span
          class="bg-lp-tint text-lp-ink rounded-full px-2.25 py-0.75 text-xs font-bold tracking-[0.4px] uppercase lg:px-2.5 lg:text-[13px]"
        >
          {{ t('nav.badge') }}
        </span>
      </div>

      <nav :aria-label="t('nav.label')" class="text-lp-ink-2 ml-5 hidden gap-6.5 text-[16.5px] font-semibold lg:flex">
        <a v-for="link in links" :key="link.id" :href="link.to" class="hover:text-lp-ink no-underline">{{ link.label }}</a>
      </nav>

      <a
        href="#join"
        class="bg-lp-primary ml-auto flex h-10.5 items-center justify-center rounded-2xl px-4 text-base font-semibold text-white no-underline transition-opacity hover:opacity-90 lg:h-11.5 lg:px-5 lg:text-[16.5px]"
      >
        <span class="lg:hidden">{{ t('nav.joinShort') }}</span>
        <span class="hidden lg:inline">{{ t('nav.join') }}</span>
      </a>
    </div>
  </header>
</template>
