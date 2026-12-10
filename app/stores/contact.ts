import { ref } from 'vue'
import { defineStore } from 'pinia'
import { sendContactMessage } from '~/services/contact'
import type { ApiError } from '~/utils/apiError'
import type { ContactRequest } from '~/utils/contact'

/** Contact form: feedback, feature requests, partnerships and account deletion requests. */
export const useContactStore = defineStore('contact', () => {
  const { $api } = useNuxtApp()

  const lastRequest = ref<ContactRequest | null>(null)
  const sent = ref(false)
  const submitting = ref(false)
  const error = ref<ApiError | null>(null)

  let controller: AbortController | null = null

  /** Sends the request to the API. Returns whether it succeeded. */
  async function send(request: ContactRequest): Promise<boolean> {
    controller?.abort()
    controller = new AbortController()
    submitting.value = true
    error.value = null
    try {
      await sendContactMessage($api, toContactMessageBody(request), { signal: controller.signal })
      lastRequest.value = request
      sent.value = true
      return true
    } catch (cause) {
      error.value = toApiError(cause)
      return false
    } finally {
      submitting.value = false
    }
  }

  return { lastRequest, sent, submitting, error, send }
})
