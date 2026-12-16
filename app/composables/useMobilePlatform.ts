import type { MobilePlatform } from '~/utils/appLink'

/** Phone platform of the visitor, read after hydration (null on the server and on a computer). */
export function useMobilePlatform() {
  const platform = ref<MobilePlatform | null>(null)

  onMounted(() => {
    platform.value = detectMobilePlatform(navigator.userAgent, navigator.maxTouchPoints)
  })

  return { platform }
}
