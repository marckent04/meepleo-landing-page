import { ref } from 'vue'
import { defineStore } from 'pinia'
import { joinWaitlist } from '~/services/waitlist'
import type { ApiError } from '~/utils/apiError'

/** Release waitlist: people asking to be notified when the app is out. */
export const useWaitlistStore = defineStore('waitlist', () => {
  const { $api } = useNuxtApp()

  const email = ref('')
  const subscribed = ref(false)
  const submitting = ref(false)
  const error = ref<ApiError | null>(null)

  let controller: AbortController | null = null

  /** Sends the address to the waitlist. Returns whether it succeeded. */
  async function subscribe(address: string): Promise<boolean> {
    controller?.abort()
    controller = new AbortController()
    submitting.value = true
    error.value = null
    try {
      await joinWaitlist($api, address, { signal: controller.signal })
      email.value = address
      subscribed.value = true
      return true
    } catch (cause) {
      error.value = toApiError(cause)
      return false
    } finally {
      submitting.value = false
    }
  }

  return { email, subscribed, submitting, error, subscribe }
})
