/** Whether the pricing section is shown (`NUXT_PUBLIC_PRICING_ENABLED`). */
export function usePricingEnabled() {
  const config = useRuntimeConfig()
  const pricingEnabled = computed(() => config.public.pricingEnabled === true)
  return { pricingEnabled }
}
