<script setup lang="ts">
interface Props {
  /** Logo link target: the top of the landing page by default, the home page elsewhere. */
  logoTo?: string
}

const { logoTo = '#top' } = defineProps<Props>()
const { t } = useI18n()
const localePath = useLocalePath()

const LEGAL_LINKS = [
  { key: 'legal', path: '/legal-notice' },
  { key: 'privacy', path: '/privacy' },
  { key: 'terms', path: '/terms' },
  { key: 'contact', path: '/contact' },
  { key: 'deleteAccount', path: '/delete-account' },
] as const

const links = computed(() =>
  LEGAL_LINKS.map(({ key, path }) => ({
    key,
    label: t(`footer.${key}`),
    to: localePath(path),
  })),
)
const copyright = computed(() => t('footer.copyright', { year: new Date().getFullYear() }))
</script>

<template>
  <footer class="border-line bg-page border-t px-5 py-8 lg:px-12 lg:py-10">
    <div
      class="mx-auto flex max-w-[1200px] flex-col gap-5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-6"
    >
      <LandingLogo size="small" :to="logoTo" />
      <nav :aria-label="t('footer.label')" class="flex flex-wrap gap-x-5.5 gap-y-3.5 lg:gap-7">
        <NuxtLink
          v-for="link in links"
          :key="link.key"
          :to="link.to"
          class="text-ink hover:text-navy text-[14.5px] no-underline"
          exact-active-class="text-navy! font-semibold underline!"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <span class="text-ink-muted text-sm">{{ copyright }}</span>
    </div>
  </footer>
</template>
