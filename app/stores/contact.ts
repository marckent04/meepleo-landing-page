import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { ContactRequest } from '~/utils/contact'

/** Contact form: feedback, feature requests, partnerships and account deletion requests. */
export const useContactStore = defineStore('contact', () => {
  const lastRequest = ref<ContactRequest | null>(null)
  const sent = ref(false)

  // TODO: send the request to the contact backend once the API layer exists.
  const send = (request: ContactRequest) => {
    lastRequest.value = request
    sent.value = true
  }

  return { lastRequest, sent, send }
})
