import { ref } from 'vue'
import { defineStore } from 'pinia'
import { joinWaitlist } from '~/services/waitlist'
import type { BetaPlatform } from '~/types/landing'
import type { ApiError } from '~/utils/apiError'

/** Beta signup: people asking to test the app before its release. */
export const useWaitlistStore = defineStore('waitlist', () => {
  const { $api } = useNuxtApp()

  const email = ref('')
  const platform = ref<BetaPlatform | null>(null)
  const subscribed = ref(false)
  const submitting = ref(false)
  const error = ref<ApiError | null>(null)

  let controller: AbortController | null = null

  /** Signs the address up for the beta on the given phone. Returns whether it succeeded. */
  async function subscribe(address: string, phone: BetaPlatform): Promise<boolean> {
    controller?.abort()
    controller = new AbortController()
    submitting.value = true
    error.value = null
    try {
      await joinWaitlist($api, { email: address, platform: phone }, { signal: controller.signal })
      email.value = address
      platform.value = phone
      subscribed.value = true
      return true
    } catch (cause) {
      error.value = toApiError(cause)
      return false
    } finally {
      submitting.value = false
    }
  }

  return { email, platform, subscribed, submitting, error, subscribe }
})
