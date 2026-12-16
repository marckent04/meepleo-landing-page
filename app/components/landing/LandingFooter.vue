<script setup lang="ts">
interface Props {
  /** Logo link target: the top of the landing page by default, the home page elsewhere. */
  logoTo?: string
}

const { logoTo = '#top' } = defineProps<Props>()
const { t } = useI18n()
const localePath = useLocalePath()

const FOOTER_LINKS = [
  { key: 'legal', path: '/legal-notice' },
  { key: 'terms', path: '/terms' },
  { key: 'privacy', path: '/privacy' },
  { key: 'contact', path: '/contact' },
  { key: 'rules', path: '/rules' },
  { key: 'deleteAccount', path: '/delete-account' },
] as const

const links = computed(() =>
  FOOTER_LINKS.map(({ key, path }) => ({
    key,
    label: t(`footer.${key}`),
    to: localePath(path),
  })),
)
</script>

<template>
  <footer class="border-lp-line border-t">
    <div
      class="mx-auto flex max-w-[1200px] flex-col gap-3.5 px-5 pt-6 pb-8 lg:flex-row lg:items-center lg:gap-6 lg:px-10 lg:pt-8 lg:pb-10"
    >
      <LandingLogo size="small" :to="logoTo" />
      <nav
        :aria-label="t('footer.label')"
        class="text-lp-ink-2 flex flex-wrap gap-x-4.5 gap-y-2.5 text-[15.5px] lg:ml-auto lg:gap-5.5"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.key"
          :to="link.to"
          class="hover:text-lp-ink no-underline"
          exact-active-class="text-lp-ink! font-semibold underline!"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </footer>
</template>
